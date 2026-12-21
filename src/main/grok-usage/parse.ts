// Parses `grok usage --json` (Grok CLI 1.0.112+) into a GrokUsageSnapshot.
//
// Observed shape (Free tier, 2026-12-18):
//   {
//     "status": "ok",
//     "plan": "Free",
//     "period": null,
//     "usedPercent": 3.0,
//     "resetsAt": "2027-01-18T06:47:56Z",
//     "payAsYouGo": { "mode": "disabled" },
//     "partialFailure": null
//   }
//
// Only `status`, `usedPercent` and `resetsAt` are required. Everything else is
// optional, so a shape drift degrades a field rather than the whole tab.
// Returns null when the payload can't be read; the caller reports "unavailable".

import { GrokUsageSnapshot } from '../../common/types';

export function parseGrokUsage(raw: unknown, cliVersion?: string): GrokUsageSnapshot | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (obj.status !== 'ok') return null;

  const used = coerceNumber(obj.usedPercent);
  if (used === null) return null;
  const resetsAt = parseResetsAt(obj.resetsAt);
  if (resetsAt === null) return null;

  const snapshot: GrokUsageSnapshot = {
    plan: { utilization: Math.max(0, Math.min(100, used)), resetsAt },
  };
  if (typeof obj.plan === 'string' && obj.plan.trim()) snapshot.planName = obj.plan.trim();
  if (typeof obj.period === 'string' && obj.period.trim()) snapshot.period = obj.period.trim().toLowerCase();
  else if (obj.period === null) snapshot.period = null;

  const payg = obj.payAsYouGo;
  if (payg && typeof payg === 'object' && typeof (payg as Record<string, unknown>).mode === 'string') {
    snapshot.payAsYouGo = (payg as Record<string, unknown>).mode as string;
  }

  snapshot.partialFailure = describePartialFailure(obj.partialFailure);
  if (cliVersion) snapshot.cliVersion = cliVersion;
  return snapshot;
}

/** `partialFailure` is null today; tolerate a string or an object with a message. */
function describePartialFailure(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value.trim() || null;
  if (typeof value === 'object') {
    const msg = (value as Record<string, unknown>).message;
    if (typeof msg === 'string' && msg.trim()) return msg.trim();
    try { return JSON.stringify(value).slice(0, 200); } catch { return null; }
  }
  return String(value);
}

function coerceNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

function parseResetsAt(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return value > 1e12 ? value : value * 1000;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const ms = Date.parse(value);
    if (!Number.isNaN(ms)) return ms;
  }
  return null;
}
