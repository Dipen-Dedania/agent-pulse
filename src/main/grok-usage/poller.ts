// Polls Grok plan usage via `grok usage --json` (see ./cli.ts) at a
// user-configured interval and broadcasts the latest status to renderer windows.
//
// Mirrors the Cursor poller (src/main/cursor-usage/poller.ts) in shape:
// one plan-wide window, one bar, one set of nudge flags. Differences:
//   - The source is a CLI subprocess (~6s per call), not fetch, so polls are
//     guarded against overlap and the floor is 5 minutes.
//   - "unauthenticated" (login expired) pauses polling until a manual refresh,
//     same as the other pollers' 401 handling.

import { BrowserWindow, Notification, ipcMain } from 'electron';
import { logger } from '../../common/logger';
import { GrokUsageStatus, GrokUsageSnapshot, GrokUsageNudgeFlags } from '../../common/types';
import { GrokUsageConfig } from '../user-config';
import { GrokUsageError, readGrokUsage } from './cli';

const MIN_INTERVAL_MS = 5 * 60_000;
const UNAVAILABLE_BACKOFF_MS = 60 * 60_000;
// Same lead as the other pollers, kept in sync for consistency.
const NUDGE_LEAD_MS = 30 * 60_000;

export type GrokUsageStatusListener = (status: GrokUsageStatus) => void;

export class GrokUsagePoller {
  private status: GrokUsageStatus = { state: 'unknown' };
  private timer: NodeJS.Timeout | null = null;
  private config: GrokUsageConfig;
  private listeners: Set<GrokUsageStatusListener> = new Set();
  private lastCapNotified = 0;
  private lastNudgeNotified = 0;
  private stopped = false;
  private inFlight: Promise<void> | null = null;

  constructor(config: GrokUsageConfig) {
    this.config = config;
  }

  public init() {
    ipcMain.handle('grok-usage:get-current', () => this.status);
    ipcMain.on('grok-usage:refresh-now', () => {
      logger.info('[GrokUsagePoller] manual refresh requested');
      this.refreshNow();
    });
  }

  public start() {
    if (!this.config.enabled) {
      logger.info('[GrokUsagePoller] disabled in config; not starting');
      return;
    }
    logger.info(
      `[GrokUsagePoller] starting, interval=${this.interval()}ms ` +
      `cap=${this.config.capWarning.enabled ? this.config.capWarning.threshold + '%' : 'off'} ` +
      `nudge=${this.config.nudge.enabled ? this.config.nudge.threshold + '%' : 'off'}`,
    );
    this.stopped = false;
    this.poll().catch((e) => logger.warn('[GrokUsagePoller] initial poll error:', e));
  }

  public stop() {
    logger.info('[GrokUsagePoller] stopping');
    this.stopped = true;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public applyConfig(config: GrokUsageConfig) {
    const wasEnabled = this.config.enabled;
    this.config = config;

    if (!wasEnabled && this.config.enabled) {
      this.start();
    } else if (wasEnabled && !this.config.enabled) {
      this.stop();
      this.setStatus({ state: 'unknown', message: 'Tracking disabled.' });
    } else if (this.config.enabled) {
      if (this.status.state !== 'unauthenticated' && this.status.state !== 'unavailable') {
        this.scheduleNext(this.interval());
      }
    }
  }

  public refreshNow() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.poll().catch((e) => logger.warn('[GrokUsagePoller] refresh error:', e));
  }

  public getStatus(): GrokUsageStatus {
    return this.status;
  }

  public subscribe(listener: GrokUsageStatusListener): () => void {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }

  // ─── Internals ────────────────────────────────────────────────────────────

  private interval(): number {
    return Math.max(MIN_INTERVAL_MS, this.config.intervalMs);
  }

  private poll(): Promise<void> {
    // A call takes ~6s; a refresh click during one joins it instead of
    // spawning a second CLI.
    if (this.inFlight) return this.inFlight;
    this.inFlight = this.pollOnce().finally(() => { this.inFlight = null; });
    return this.inFlight;
  }

  private async pollOnce() {
    if (this.stopped || !this.config.enabled) return;

    try {
      const snapshot = await readGrokUsage();
      if (this.stopped || !this.config.enabled) return;
      const nudgeActive = this.evaluateAndNotify(snapshot);
      this.setStatus({ state: 'ok', snapshot, lastUpdated: Date.now(), nudgeActive });
      this.scheduleNext(this.interval());
    } catch (e) {
      if (this.stopped || !this.config.enabled) return;
      const err = e instanceof GrokUsageError ? e : new GrokUsageError('failed', String((e as Error)?.message ?? e));
      logger.warn(`[GrokUsagePoller] ${err.kind}: ${err.message}`);
      switch (err.kind) {
        case 'unauthenticated':
          // Pause until the user signs in and clicks Refresh.
          this.setStatus({ state: 'unauthenticated', message: err.message });
          return;
        case 'missing':
        case 'unsupported':
        case 'shape':
          this.setStatus({ state: 'unavailable', message: err.message });
          this.scheduleNext(UNAVAILABLE_BACKOFF_MS);
          return;
        case 'timeout':
        case 'failed':
        default:
          // Keep the last good snapshot on screen; it's still roughly right.
          this.setStatus({
            state: 'network-error',
            snapshot: this.status.snapshot,
            lastUpdated: this.status.lastUpdated,
            nudgeActive: this.status.nudgeActive,
            message: err.message,
          });
          this.scheduleNext(this.interval());
      }
    }
  }

  private scheduleNext(delayMs: number) {
    if (this.stopped || !this.config.enabled) return;
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.timer = null;
      this.poll().catch((e) => logger.warn('[GrokUsagePoller] poll error:', e));
    }, delayMs);
    this.timer.unref?.();
  }

  private setStatus(status: GrokUsageStatus) {
    this.status = status;
    this.broadcast();
  }

  private broadcast() {
    const windows = BrowserWindow.getAllWindows();
    logger.debug(`[GrokUsagePoller] broadcasting state=${this.status.state} to ${windows.length} window(s)`);
    for (const win of windows) {
      if (!win.isDestroyed()) {
        win.webContents.send('grok-usage:updated', this.status);
      }
    }
    for (const listener of this.listeners) {
      try { listener(this.status); }
      catch (e) { logger.warn('[GrokUsagePoller] listener threw:', e); }
    }
  }

  private evaluateAndNotify(snapshot: GrokUsageSnapshot): GrokUsageNudgeFlags {
    const flags: GrokUsageNudgeFlags = { plan: false };
    const w = snapshot.plan;
    const remaining = 100 - w.utilization;
    const msUntilReset = w.resetsAt - Date.now();

    if (this.config.capWarning.enabled && remaining <= this.config.capWarning.threshold) {
      this.fireCapWarning(remaining, w.resetsAt);
    }

    const nudgeCondition =
      this.config.nudge.enabled &&
      remaining >= this.config.nudge.threshold &&
      msUntilReset > 0 &&
      msUntilReset <= NUDGE_LEAD_MS;

    if (nudgeCondition) {
      flags.plan = true;
      this.fireNudge(remaining, w.resetsAt);
    }
    return flags;
  }

  private fireCapWarning(remaining: number, resetsAt: number) {
    if (this.lastCapNotified === resetsAt) return;
    this.lastCapNotified = resetsAt;
    try {
      new Notification({
        title: `Grok usage: ${Math.round(remaining)}% left`,
        body: `Your Grok plan is almost used up. Resets ${formatRelative(resetsAt)}.`,
        silent: false,
      }).show();
    } catch (e) {
      logger.warn('[GrokUsagePoller] cap notification failed:', e);
    }
  }

  private fireNudge(remaining: number, resetsAt: number) {
    if (this.lastNudgeNotified === resetsAt) return;
    this.lastNudgeNotified = resetsAt;
    try {
      new Notification({
        title: `${Math.round(remaining)}% Grok usage unused`,
        body: `Your Grok plan resets ${formatRelative(resetsAt)}. Use it before it's gone.`,
        silent: false,
      }).show();
    } catch (e) {
      logger.warn('[GrokUsagePoller] nudge notification failed:', e);
    }
  }
}

function formatRelative(targetMs: number): string {
  const diff = targetMs - Date.now();
  if (diff <= 0) return 'now';
  const mins = Math.round(diff / 60_000);
  if (mins < 60) return `in ${mins}m`;
  const hours = Math.round(mins / 60);
  if (hours < 48) return `in ${hours}h`;
  const days = Math.round(hours / 24);
  return `in ${days}d`;
}
