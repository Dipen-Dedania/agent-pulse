import { execFile } from 'child_process';
import { promisify } from 'util';
import { AntigravityModelWindow, AntigravityUsageSnapshot } from '../../common/types';

const run = promisify(execFile);
const options = { timeout: 15_000, windowsHide: true, maxBuffer: 1024 * 1024 };

export function parseCliQuota(raw: unknown): AntigravityUsageSnapshot | null {
  const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
  if (!isRecord(raw) || raw.status !== 'SUCCESS' || !isRecord(raw.command) || !isRecord(raw.command.data)) return null;
  const groups = raw.command.data.groups;
  if (!Array.isArray(groups)) return null;
  const models: AntigravityModelWindow[] = [];
  for (const group of groups) {
    if (!isRecord(group) || typeof group.name !== 'string' || !Array.isArray(group.buckets)) continue;
    for (const bucket of group.buckets) {
      if (!isRecord(bucket) || bucket.disabled || typeof bucket.id !== 'string' || typeof bucket.name !== 'string') continue;
      const fraction = bucket.remaining_fraction;
      if (typeof fraction !== 'number' || !Number.isFinite(fraction) || fraction < 0 || fraction > 1) continue;
      const reset = typeof bucket.reset_time === 'string' ? Date.parse(bucket.reset_time) : NaN;
      models.push({
        modelKey: bucket.id,
        displayName: group.name + ' · ' + bucket.name,
        utilization: (1 - fraction) * 100,
        resetsAt: Number.isFinite(reset) && reset > 0 ? reset : null,
        exhausted: fraction === 0,
      });
    }
  }
  if (groups.length && !models.length) return null;
  models.sort((a, b) => b.utilization - a.utilization);
  return { source: 'cli', models };
}

export async function readCliQuota(): Promise<AntigravityUsageSnapshot> {
  // Older agy versions interpret unknown subcommands as interactive sessions.
  let version: string;
  try {
    version = (await run('agy', ['--version'], options)).stdout.trim();
  } catch {
    throw new Error('Install Antigravity CLI 1.5.22 or later to read quota for this IDE version.');
  }
  const match = /^v?(\d+)\.(\d+)\.(\d+)/.exec(version);
  const [major, minor, patch] = match ? match.slice(1).map(Number) : [0, 0, 0];
  const supportsUsage = major > 1 || (major === 1 && (minor > 5 || (minor === 5 && patch >= 22)));
  if (!supportsUsage) {
    throw new Error('Update Antigravity CLI to 1.5.22 or later to read quota.');
  }
  let output: string;
  try {
    output = (await run('agy', ['usage', '--json'], options)).stdout;
  } catch {
    throw new Error('Antigravity CLI could not fetch quota. Check the signed-in account with agy usage.');
  }
  let snapshot: AntigravityUsageSnapshot | null = null;
  try {
    snapshot = parseCliQuota(JSON.parse(output));
  } catch { /* Invalid CLI output. */ }
  if (!snapshot) throw new Error('Antigravity CLI did not return readable quota limits. Check agy usage.');
  return snapshot;
}
