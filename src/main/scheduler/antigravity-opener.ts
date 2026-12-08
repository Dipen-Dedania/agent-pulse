import { execFile } from 'child_process';
import { mkdirSync, statSync, writeFileSync } from 'fs';
import path from 'path';
import { promisify } from 'util';
import { AntigravityUsageSnapshot } from '../../common/types';

const run = promisify(execFile);
const WEEK_MS = 7 * 24 * 60 * 60_000;
const POLL_SKEW_MS = 60_000;

export function isUnopenedGeminiWeek(snapshot: AntigravityUsageSnapshot, now: number): boolean {
  if (snapshot.source !== 'cli') return false;
  const weekly = snapshot.models.find(model => model.modelKey === 'gemini-weekly');
  // While unused, the service reports a moving reset exactly one week ahead.
  // Check the unrounded balance: even a small first turn fixes the reset.
  if (!weekly || weekly.utilization !== 0 || weekly.resetsAt === null) return false;
  if (Math.abs(weekly.resetsAt - now - WEEK_MS) > POLL_SKEW_MS) return false;
  return !snapshot.models.some(model => model.modelKey.startsWith('gemini-') && model.exhausted);
}

async function sendGeminiPing(cwd: string): Promise<void> {
  const args = [
    '-p', 'Reply only OK. Do not use tools.',
    '--model', 'gemini-4-hydrogen-low', '--print-timeout', '90s', '--output-format', 'json',
  ];
  const { stdout } = await run('agy', args, { cwd, windowsHide: true, timeout: 100_000, maxBuffer: 1024 * 1024 });
  if (JSON.parse(stdout)?.status !== 'SUCCESS') throw new Error('Gemini did not confirm the turn.');
}

export async function openGeminiWeek(
  directory: string,
  send = sendGeminiPing,
): Promise<'sent' | 'already-attempted' | 'unconfirmed'> {
  mkdirSync(directory, { recursive: true });
  const marker = path.join(directory, 'last-attempt');
  const last = statSync(marker, { throwIfNoEntry: false });
  if (last && Date.now() - last.mtimeMs < WEEK_MS) return 'already-attempted';

  // Agent Pulse runs a single main process. Reserve synchronously before the
  // first await so overlapping polls and restarts cannot repeat a paid turn.
  writeFileSync(marker, '');
  try {
    await send(directory);
    return 'sent';
  } catch {
    // A timeout can occur after the service has accepted the message.
    return 'unconfirmed';
  }
}
