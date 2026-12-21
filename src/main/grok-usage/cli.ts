// Reads Grok plan usage by running the Grok CLI's own `grok usage --json`.
//
// Why the CLI rather than the billing endpoint the CLI itself calls
// (cli-chat-proxy.grok.com/v1/billing): the CLI keeps its own login fresh, so
// we never read or send the key in ~/.grok/auth.json. See grok-usage-plan.md.
//
// Failure modes (verified on Grok CLI 1.0.112, Windows):
//   - login expired → exit 1, stderr "`grok usage` can't show your plan's usage
//     here yet. Run /usage inside grok instead."
//   - CLI ≤ 1.0.41  → `usage` only prints per-session token usage; its --help
//     has no "plan's usage limit" wording. Feature-detected, not version-gated,
//     because the first release with plan mode is unknown.
//   - each call takes ~6s, so a generous timeout.

import { execFile } from 'child_process';
import { existsSync } from 'fs';
import os from 'os';
import path from 'path';
import { GrokUsageSnapshot } from '../../common/types';
import { whichAsync } from '../installer/which';
import { parseGrokUsage } from './parse';

export type GrokUsageErrorKind =
  | 'missing'          // no grok binary found
  | 'unsupported'      // CLI too old for plan usage
  | 'unauthenticated'  // CLI can't fetch plan usage (login expired / signed out)
  | 'timeout'
  | 'failed'           // any other non-zero exit
  | 'shape';           // exit 0 but unreadable JSON

export class GrokUsageError extends Error {
  constructor(public readonly kind: GrokUsageErrorKind, message: string) {
    super(message);
    this.name = 'GrokUsageError';
  }
}

export interface ExecResult { stdout: string; stderr: string }
export type ExecFn = (bin: string, args: string[], timeoutMs: number) => Promise<ExecResult>;

export interface GrokCliDeps {
  exec: ExecFn;
  resolveBinary: () => Promise<string | null>;
}

const VERSION_TIMEOUT_MS = 10_000;
const USAGE_TIMEOUT_MS = 25_000;

const UNAUTH_PATTERN = /can'?t show your plan'?s usage|not (?:signed|logged) in|sign in|log ?in|unauthori[sz]ed|expired/i;
const PLAN_MODE_PATTERN = /plan'?s usage limit/i;

/** Rejects with an Error carrying `stdout`, `stderr`, `code`, `killed`. */
const defaultExec: ExecFn = (bin, args, timeoutMs) =>
  new Promise((resolve, reject) => {
    execFile(
      bin,
      args,
      { timeout: timeoutMs, windowsHide: true, maxBuffer: 1024 * 1024, env: { ...process.env, NO_COLOR: '1' } },
      (err, stdout, stderr) => {
        if (err) reject(Object.assign(err, { stdout: String(stdout ?? ''), stderr: String(stderr ?? '') }));
        else resolve({ stdout: String(stdout ?? ''), stderr: String(stderr ?? '') });
      },
    );
  });

/**
 * GROK_HOME/bin first, then ~/.grok/bin, then PATH. A GUI-launched Electron
 * app often lacks ~/.grok/bin on PATH, which is where the installer puts it.
 */
export async function resolveGrokBinary(): Promise<string | null> {
  const exe = process.platform === 'win32' ? 'grok.exe' : 'grok';
  const homes = [process.env['GROK_HOME'], path.join(os.homedir(), '.grok')].filter(Boolean) as string[];
  for (const home of homes) {
    const candidate = path.join(home, 'bin', exe);
    if (existsSync(candidate)) return candidate;
  }
  return (await whichAsync('grok')) ?? null;
}

const defaultDeps: GrokCliDeps = { exec: defaultExec, resolveBinary: resolveGrokBinary };

/** "grok 1.0.112 (87734434fd21) [stable]" → "1.0.112". */
export function parseGrokVersion(output: string): string | null {
  const m = /(\d+\.\d+\.\d+(?:-[\w.]+)?)/.exec(output);
  return m ? m[1] : null;
}

// Plan-mode support per CLI version, so `usage --help` runs once per upgrade.
const planModeCache = new Map<string, boolean>();

export function resetGrokCliCacheForTests() {
  planModeCache.clear();
}

export async function readGrokUsage(deps: GrokCliDeps = defaultDeps): Promise<GrokUsageSnapshot> {
  const bin = await deps.resolveBinary();
  if (!bin) throw new GrokUsageError('missing', 'Grok CLI not found. Install Grok Build to see plan usage.');

  let version: string | null = null;
  try {
    version = parseGrokVersion((await deps.exec(bin, ['--version'], VERSION_TIMEOUT_MS)).stdout);
  } catch (e) {
    if (isEnoent(e)) throw new GrokUsageError('missing', 'Grok CLI not found. Install Grok Build to see plan usage.');
    // Version is only a cache key; carry on without it.
  }

  const cacheKey = version ?? bin;
  let supported = planModeCache.get(cacheKey);
  if (supported === undefined) {
    supported = await probePlanMode(deps, bin);
    planModeCache.set(cacheKey, supported);
  }
  if (!supported) {
    throw new GrokUsageError(
      'unsupported',
      `Grok CLI${version ? ' ' + version : ''} can't report plan usage. Run \`grok update\`, then Refresh.`,
    );
  }

  let out: ExecResult;
  try {
    out = await deps.exec(bin, ['usage', '--json'], USAGE_TIMEOUT_MS);
  } catch (e) {
    throw classifyFailure(e);
  }

  let json: unknown;
  try {
    json = JSON.parse(out.stdout);
  } catch {
    throw new GrokUsageError('shape', `grok usage --json returned unreadable output: ${out.stdout.slice(0, 200)}`);
  }
  const snapshot = parseGrokUsage(json, version ?? undefined);
  if (!snapshot) {
    throw new GrokUsageError('shape', `grok usage --json returned an unexpected shape: ${out.stdout.slice(0, 300)}`);
  }
  return snapshot;
}

async function probePlanMode(deps: GrokCliDeps, bin: string): Promise<boolean> {
  try {
    const { stdout, stderr } = await deps.exec(bin, ['usage', '--help'], VERSION_TIMEOUT_MS);
    return PLAN_MODE_PATTERN.test(stdout + '\n' + stderr);
  } catch (e) {
    // A failed --help is not proof the CLI is old; let the real call decide.
    if (isEnoent(e)) throw new GrokUsageError('missing', 'Grok CLI not found. Install Grok Build to see plan usage.');
    return true;
  }
}

export function classifyFailure(e: unknown): GrokUsageError {
  const err = e as { code?: unknown; killed?: boolean; signal?: unknown; stderr?: string; stdout?: string; message?: string };
  if (isEnoent(e)) return new GrokUsageError('missing', 'Grok CLI not found. Install Grok Build to see plan usage.');
  if (err?.killed || err?.signal === 'SIGTERM' || err?.code === 'ETIMEDOUT') {
    return new GrokUsageError('timeout', 'grok usage took too long to answer. Will retry.');
  }
  const text = `${err?.stderr ?? ''}\n${err?.stdout ?? ''}`;
  if (UNAUTH_PATTERN.test(text)) {
    return new GrokUsageError('unauthenticated', 'Grok can\'t show plan usage. Open Grok and sign in, then click Refresh.');
  }
  const detail = firstLine(err?.stderr) || firstLine(err?.message) || 'unknown error';
  return new GrokUsageError('failed', `grok usage failed: ${detail}`);
}

function isEnoent(e: unknown): boolean {
  return (e as { code?: unknown })?.code === 'ENOENT';
}

function firstLine(s: string | undefined): string {
  return (s ?? '').split(/\r?\n/).map((l) => l.trim()).find(Boolean)?.slice(0, 200) ?? '';
}
