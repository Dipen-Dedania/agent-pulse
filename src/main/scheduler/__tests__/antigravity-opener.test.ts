// @vitest-environment node
import { mkdtempSync, rmSync, utimesSync } from 'fs';
import os from 'os';
import path from 'path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { AntigravityUsageSnapshot } from '../../../common/types';
import { isUnopenedGeminiWeek, openGeminiWeek } from '../antigravity-opener';

const week = 7 * 86400000;
const now = Date.now();
function quota(used = 0, reset = now + week): AntigravityUsageSnapshot {
  return { source: 'cli', models: [{ modelKey: 'gemini-weekly', displayName: 'Weekly', utilization: used, resetsAt: reset }] };
}

describe('weekly Gemini opener', () => {
  const directories: string[] = [];
  function tempDirectory() {
    const directory = mkdtempSync(path.join(os.tmpdir(), 'pulse-weekly-test-'));
    directories.push(directory);
    return directory;
  }
  afterEach(() => {
    for (const directory of directories.splice(0)) rmSync(directory, { recursive: true });
  });

  it('requires an unused CLI Gemini week resetting seven days from the poll', () => {
    expect(isUnopenedGeminiWeek(quota(), now)).toBe(true);
    expect(isUnopenedGeminiWeek(quota(0.001), now)).toBe(false);
    expect(isUnopenedGeminiWeek(quota(0, now + week / 2), now)).toBe(false);
    expect(isUnopenedGeminiWeek({ ...quota(), source: 'ide' }, now)).toBe(false);
    const blocked = quota();
    blocked.models.push({ ...blocked.models[0], modelKey: 'gemini-5h', exhausted: true });
    expect(isUnopenedGeminiWeek(blocked, now)).toBe(false);
  });

  it('reserves the attempt before sending and permits a new one next week', async () => {
    const directory = tempDirectory();
    const send = vi.fn(async () => {});
    expect(await Promise.all([openGeminiWeek(directory, send), openGeminiWeek(directory, send)]))
      .toEqual(['sent', 'already-attempted']);
    expect(send).toHaveBeenCalledTimes(1);
    const previousWeek = new Date(now - week - 1000);
    utimesSync(path.join(directory, 'last-attempt'), previousWeek, previousWeek);
    expect(await openGeminiWeek(directory, send)).toBe('sent');
    expect(send).toHaveBeenCalledTimes(2);
  });

  it('preserves the reservation if the outcome is unknown', async () => {
    const directory = tempDirectory();
    const send = vi.fn().mockRejectedValue(new Error('timeout'));
    expect(await openGeminiWeek(directory, send)).toBe('unconfirmed');
    expect(await openGeminiWeek(directory, send)).toBe('already-attempted');
    expect(send).toHaveBeenCalledTimes(1);
  });
});
