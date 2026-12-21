// Polls Anthropic's undocumented OAuth usage endpoint at a user-configured
// interval and broadcasts the latest snapshot to renderer windows.
//
// CAVEAT — endpoint is undocumented and may change without notice. Every
// network failure path falls back to a non-throwing "unavailable"/"error"
// status so the rest of the app keeps working.
//
// Recovery path for a 401 (token expired): we cannot refresh the token
// ourselves. The user must run any Claude Code command (which triggers
// Claude Code's own refresh), then click Refresh in the settings panel.
//
// Two independent notification paths:
//   - capWarning: fires when REMAINING credit ≤ threshold (about to hit cap).
//   - nudge: fires when REMAINING ≥ threshold AND reset is within
//     NUDGE_LEAD_MS — "use it or lose it" reminder. Also broadcast as a
//     nudgeActive flag so the bubble can show a badge.

import { BrowserWindow, Notification, ipcMain } from 'electron';
import { logger } from '../../common/logger';
import { UsageStatus, UsageSnapshot, UsageNudgeFlags } from '../../common/types';
import { UsageConfig } from '../user-config';
import { readAccessToken } from './credentials';
import { mergeUsageSnapshot, parseUsageResponse } from './parse';

const ENDPOINT = 'https://api.anthropic.com/api/oauth/usage';
const BETA_HEADER = 'oauth-2025-04-20';
const MIN_INTERVAL_MS = 60_000;
const RATE_LIMIT_CAP_MS = 60 * 60_000;
const UNAVAILABLE_BACKOFF_MS = 60 * 60_000;
// Nudge fires only when the window is this close to resetting. Hard-coded
// in v1 — keeps the UI to one knob (the remaining-credit threshold).
const NUDGE_LEAD_MS = 30 * 60_000;

type WindowKey = 'fiveHour' | 'sevenDay';
const WINDOW_KEYS: WindowKey[] = ['fiveHour', 'sevenDay'];
const WINDOW_LABEL: Record<WindowKey, string> = {
  fiveHour: '5-hour',
  sevenDay: '7-day',
};

export type UsageStatusListener = (status: UsageStatus) => void;

export class UsagePoller {
  private status: UsageStatus = { state: 'unknown' };
  private timer: NodeJS.Timeout | null = null;
  private config: UsageConfig;
  private listeners: Set<UsageStatusListener> = new Set();
  /** Last reset timestamp we fired a cap-warning for, per window. */
  private lastCapNotified: Record<WindowKey, number | null> = { fiveHour: 0, sevenDay: 0 };
  /** Last reset timestamp we fired a nudge for, per window. */
  private lastNudgeNotified: Record<WindowKey, number> = { fiveHour: 0, sevenDay: 0 };
  /** Tracks whether the current scheduled wakeup is in a backoff state. */
  private currentDelayMs: number;
  private stopped = false;
  /** Last time a statusline push arrived (0 = never / manual refresh reset). */
  private lastExternalAt = 0;
  /** While a push is this fresh, skip the undocumented HTTP endpoint. */
  private static readonly EXTERNAL_FRESH_MS = 5 * 60_000;
  /** Min interval between status re-broadcasts for identical pushed data. */
  private static readonly INGEST_MIN_INTERVAL_MS = 15_000;

  constructor(config: UsageConfig) {
    this.config = config;
    this.currentDelayMs = Math.max(MIN_INTERVAL_MS, config.intervalMs);
  }

  public init() {
    ipcMain.handle('usage:get-current', () => this.status);
    ipcMain.on('usage:refresh-now', () => {
      logger.info('[UsagePoller] manual refresh requested');
      this.refreshNow();
    });
  }

  public start() {
    if (!this.config.enabled) {
      logger.info('[UsagePoller] disabled in config; not starting');
      return;
    }
    logger.info(
      `[UsagePoller] starting, interval=${this.config.intervalMs}ms ` +
      `cap=${this.config.capWarning.enabled ? this.config.capWarning.threshold + '%' : 'off'} ` +
      `nudge=${this.config.nudge.enabled ? this.config.nudge.threshold + '%' : 'off'}`,
    );
    this.stopped = false;
    // Run one poll immediately, then schedule the next.
    this.poll().catch((e) => logger.warn('[UsagePoller] initial poll error:', e));
  }

  public stop() {
    logger.info('[UsagePoller] stopping');
    this.stopped = true;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public applyConfig(config: UsageConfig) {
    const wasEnabled = this.config.enabled;
    this.config = config;
    this.currentDelayMs = Math.max(MIN_INTERVAL_MS, config.intervalMs);

    if (!wasEnabled && this.config.enabled) {
      this.start();
    } else if (wasEnabled && !this.config.enabled) {
      this.stop();
      this.setStatus({ state: 'unknown', message: 'Tracking disabled.' });
    } else if (this.config.enabled) {
      // Reschedule with the new interval if we're not in a paused state.
      if (this.status.state !== 'unauthenticated' && this.status.state !== 'unavailable') {
        this.scheduleNext(Math.max(MIN_INTERVAL_MS, config.intervalMs));
      }
    }
  }

  public refreshNow() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.currentDelayMs = Math.max(MIN_INTERVAL_MS, this.config.intervalMs);
    // Manual refresh always hits the endpoint, even when statusline pushes
    // are fresh — the user asked for an authoritative re-read.
    this.lastExternalAt = 0;
    this.poll().catch((e) => logger.warn('[UsagePoller] refresh error:', e));
  }

  /**
   * Pushed quota from the Claude Code statusline feed (POST /statusline).
   * Runs the same notify+broadcast path as a successful poll, so every
   * consumer — quota writer, scheduler, backlog gate, renderer — sees it
   * exactly like polled data. While pushes stay fresh the HTTP poll is
   * skipped (see poll()); it resumes automatically once Claude Code goes
   * quiet for EXTERNAL_FRESH_MS.
   *
   * A push may set 'ok' while the poller sits in 'unauthenticated' — that's
   * deliberate: pushed rateLimits are genuine Anthropic data relayed by
   * Claude Code, more truthful than a stale "sign in required". The rearm
   * below guarantees it self-corrects: once pushes go quiet, a real poll
   * runs and 'unauthenticated' resurfaces instead of freezing at stale 'ok'.
   */
  public ingestExternal(snapshot: UsageSnapshot): void {
    if (this.stopped || !this.config.enabled) return;
    // The 401/no-creds poll paths disarm the timer. Rearm it here (before the
    // dedupe early-return — post-401 pushes are typically identical) so the
    // endpoint is re-checked once pushes stop. `!this.timer` never stomps a
    // live 429-backoff or normal-cadence timer.
    if (!this.timer) {
      this.scheduleNext(Math.max(MIN_INTERVAL_MS, this.config.intervalMs));
    }
    const now = Date.now();
    const cur = this.status.snapshot;
    const unchanged = !!cur &&
      cur.fiveHour.utilization === snapshot.fiveHour.utilization &&
      cur.fiveHour.resetsAt    === snapshot.fiveHour.resetsAt &&
      cur.sevenDay.utilization === snapshot.sevenDay.utilization &&
      cur.sevenDay.resetsAt    === snapshot.sevenDay.resetsAt;
    if (unchanged && now - this.lastExternalAt < UsagePoller.INGEST_MIN_INTERVAL_MS) {
      // Statusline fires on every assistant message; identical data only
      // refreshes the freshness clock (keeps poll suppression alive) without
      // re-broadcasting or re-inserting quota samples.
      this.lastExternalAt = now;
      return;
    }
    this.lastExternalAt = now;
    // Pushes carry windows only; keep the HTTP-only credits / scoped limits /
    // plan from the last poll so the panel doesn't flicker between pushes.
    const merged = mergeUsageSnapshot(cur, snapshot);
    const nudgeActive = this.evaluateAndNotify(merged);
    this.setStatus({
      state: 'ok',
      snapshot: merged,
      lastUpdated: now,
      nudgeActive,
    });
  }

  public getStatus(): UsageStatus {
    return this.status;
  }

  /** Subscribe to every status update (used by the timeline quota writer). */
  public subscribe(listener: UsageStatusListener): () => void {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }

  // ─── Internals ────────────────────────────────────────────────────────────

  private async poll() {
    if (this.stopped || !this.config.enabled) return;

    // Fresh statusline pushes make the endpoint call redundant (and it's
    // undocumented — the less we hit it, the better). Just reschedule.
    if (Date.now() - this.lastExternalAt < UsagePoller.EXTERNAL_FRESH_MS) {
      this.scheduleNext(Math.max(MIN_INTERVAL_MS, this.config.intervalMs));
      return;
    }

    const creds = await readAccessToken();
    if (!creds.ok) {
      logger.warn(`[UsagePoller] credentials unavailable (${creds.reason}): ${creds.detail}`);
      this.setStatus({
        state: 'unauthenticated',
        message: creds.reason === 'signed-out'
          ? 'Claude Code\'s terminal sign-in has ended. Run "claude" in a terminal and use /login, then click Refresh. The Claude desktop app\'s sign-in is separate and can\'t be read here.'
          : 'No Claude Code credentials found. Sign in to Claude Code, then click Refresh.',
      });
      return; // pause until manual refresh
    }

    try {
      const res = await fetch(ENDPOINT, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${creds.token}`,
          'anthropic-beta': BETA_HEADER,
          'Accept': 'application/json',
        },
      });

      if (res.status === 401) {
        logger.warn('[UsagePoller] 401 unauthorized — pausing until manual refresh');
        this.setStatus({
          state: 'unauthenticated',
          message: 'Token expired. Run any Claude Code command to refresh it, then click Refresh.',
        });
        return;
      }

      if (res.status === 429) {
        const next = Math.min(this.currentDelayMs * 2, RATE_LIMIT_CAP_MS);
        logger.warn(`[UsagePoller] 429 rate-limited; backing off to ${next}ms`);
        this.setStatus({
          state: 'rate-limited',
          snapshot: this.status.snapshot,
          lastUpdated: this.status.lastUpdated,
          nudgeActive: this.status.nudgeActive,
          message: 'Anthropic rate-limited the usage endpoint. Backing off.',
        });
        this.scheduleNext(next);
        return;
      }

      if (res.status === 404 || res.status === 400) {
        logger.warn(`[UsagePoller] endpoint returned ${res.status}; treating as unavailable`);
        this.setStatus({
          state: 'unavailable',
          message: 'Anthropic\'s usage endpoint may have moved. Will retry in an hour.',
        });
        this.scheduleNext(UNAVAILABLE_BACKOFF_MS);
        return;
      }

      if (!res.ok) {
        logger.warn(`[UsagePoller] HTTP ${res.status}; will retry`);
        this.setStatus({
          state: 'network-error',
          snapshot: this.status.snapshot,
          lastUpdated: this.status.lastUpdated,
          nudgeActive: this.status.nudgeActive,
          message: `Upstream returned HTTP ${res.status}.`,
        });
        this.scheduleNext(Math.max(MIN_INTERVAL_MS, this.config.intervalMs));
        return;
      }

      const body = await res.json().catch(() => null);
      const snapshot = parseUsageResponse(body);
      if (!snapshot) {
        logger.warn('[UsagePoller] response shape unrecognized:', JSON.stringify(body)?.slice(0, 300));
        this.setStatus({
          state: 'unavailable',
          message: 'Usage endpoint returned an unexpected shape.',
        });
        this.scheduleNext(UNAVAILABLE_BACKOFF_MS);
        return;
      }

      if (creds.subscriptionType) snapshot.planType = creds.subscriptionType;

      this.currentDelayMs = Math.max(MIN_INTERVAL_MS, this.config.intervalMs);
      const nudgeActive = this.evaluateAndNotify(snapshot);
      this.setStatus({
        state: 'ok',
        snapshot,
        lastUpdated: Date.now(),
        nudgeActive,
      });
      this.scheduleNext(this.currentDelayMs);
    } catch (e: any) {
      logger.warn('[UsagePoller] network error:', e?.message ?? e);
      this.setStatus({
        state: 'network-error',
        snapshot: this.status.snapshot,
        lastUpdated: this.status.lastUpdated,
        nudgeActive: this.status.nudgeActive,
        message: 'Network error reaching the usage endpoint.',
      });
      this.scheduleNext(Math.max(MIN_INTERVAL_MS, this.config.intervalMs));
    }
  }

  private scheduleNext(delayMs: number) {
    if (this.stopped || !this.config.enabled) return;
    this.currentDelayMs = delayMs;
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.timer = null;
      this.poll().catch((e) => logger.warn('[UsagePoller] poll error:', e));
    }, delayMs);
    this.timer.unref?.();
  }

  private setStatus(status: UsageStatus) {
    this.status = status;
    this.broadcast();
  }

  private broadcast() {
    const windows = BrowserWindow.getAllWindows();
    logger.debug(`[UsagePoller] broadcasting state=${this.status.state} to ${windows.length} window(s)`);
    for (const win of windows) {
      if (!win.isDestroyed()) {
        win.webContents.send('usage:updated', this.status);
      }
    }
    for (const listener of this.listeners) {
      try { listener(this.status); }
      catch (e) { logger.warn('[UsagePoller] listener threw:', e); }
    }
  }

  /** Runs both notification paths and returns current nudge-active flags. */
  private evaluateAndNotify(snapshot: UsageSnapshot): UsageNudgeFlags {
    const flags: UsageNudgeFlags = { fiveHour: false, sevenDay: false };
    for (const key of WINDOW_KEYS) {
      const w = snapshot[key];
      const remaining = 100 - w.utilization;
      // An idle window (resetsAt null) has no reset to count down to, so the
      // "use it before it resets" nudge can't apply.
      const resetsAt = w.resetsAt;
      const msUntilReset = resetsAt === null ? null : resetsAt - Date.now();

      if (this.config.capWarning.enabled && remaining <= this.config.capWarning.threshold) {
        this.fireCapWarning(key, remaining, resetsAt);
      }

      if (
        this.config.nudge.enabled &&
        remaining >= this.config.nudge.threshold &&
        resetsAt !== null &&
        msUntilReset !== null &&
        msUntilReset > 0 &&
        msUntilReset <= NUDGE_LEAD_MS
      ) {
        flags[key] = true;
        this.fireNudge(key, remaining, resetsAt);
      }
    }
    return flags;
  }

  private fireCapWarning(key: WindowKey, remaining: number, resetsAt: number | null) {
    if (this.lastCapNotified[key] === resetsAt) return; // debounce per reset cycle
    this.lastCapNotified[key] = resetsAt;
    try {
      new Notification({
        title: `Claude usage: ${Math.round(remaining)}% left`,
        body: `Your ${WINDOW_LABEL[key]} window is almost out.${resetsAt === null ? '' : ` Resets ${formatRelative(resetsAt)}.`}`,
        silent: false,
      }).show();
    } catch (e) {
      logger.warn('[UsagePoller] cap notification failed:', e);
    }
  }

  private fireNudge(key: WindowKey, remaining: number, resetsAt: number) {
    if (this.lastNudgeNotified[key] === resetsAt) return; // debounce per reset cycle
    this.lastNudgeNotified[key] = resetsAt;
    try {
      new Notification({
        title: `${Math.round(remaining)}% Claude credit unused`,
        body: `Your ${WINDOW_LABEL[key]} window resets ${formatRelative(resetsAt)}. Use it before it's gone.`,
        silent: false,
      }).show();
    } catch (e) {
      logger.warn('[UsagePoller] nudge notification failed:', e);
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
