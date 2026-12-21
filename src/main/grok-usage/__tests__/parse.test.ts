import { describe, it, expect } from 'vitest';
import { parseGrokUsage } from '../parse';

// The exact `grok usage --json` output from Grok CLI 1.0.112, Free tier (2026-12-18).
const realWorld = {
  status: 'ok',
  plan: 'Free',
  period: null,
  usedPercent: 3.0,
  resetsAt: '2027-01-18T06:47:56Z',
  payAsYouGo: { mode: 'disabled' },
  partialFailure: null,
};

describe('parseGrokUsage', () => {
  it('parses the real 1.0.112 Free payload', () => {
    expect(parseGrokUsage(realWorld, '1.0.112')).toEqual({
      plan: { utilization: 3, resetsAt: Date.parse('2027-01-18T06:47:56Z') },
      planName: 'Free',
      period: null,
      payAsYouGo: 'disabled',
      partialFailure: null,
      cliVersion: '1.0.112',
    });
  });

  it('normalises a named period and accepts a numeric string percent', () => {
    const s = parseGrokUsage({ ...realWorld, period: 'WEEKLY', usedPercent: '42.5' });
    expect(s?.period).toBe('weekly');
    expect(s?.plan.utilization).toBe(42.5);
  });

  it('clamps the percent to 0–100', () => {
    expect(parseGrokUsage({ ...realWorld, usedPercent: 140 })?.plan.utilization).toBe(100);
    expect(parseGrokUsage({ ...realWorld, usedPercent: -5 })?.plan.utilization).toBe(0);
  });

  it('accepts an epoch-seconds resetsAt', () => {
    expect(parseGrokUsage({ ...realWorld, resetsAt: 1_800_000_000 })?.plan.resetsAt).toBe(1_800_000_000_000);
  });

  it('keeps a partial-failure note as text', () => {
    expect(parseGrokUsage({ ...realWorld, partialFailure: 'billing lagging' })?.partialFailure).toBe('billing lagging');
    expect(parseGrokUsage({ ...realWorld, partialFailure: { message: 'credits unavailable' } })?.partialFailure)
      .toBe('credits unavailable');
  });

  it('tolerates missing optional fields', () => {
    const s = parseGrokUsage({ status: 'ok', usedPercent: 10, resetsAt: '2027-01-01T00:00:00Z' });
    expect(s?.planName).toBeUndefined();
    expect(s?.payAsYouGo).toBeUndefined();
    expect(s?.plan.utilization).toBe(10);
  });

  it('rejects payloads it cannot trust', () => {
    expect(parseGrokUsage(null)).toBeNull();
    expect(parseGrokUsage('ok')).toBeNull();
    expect(parseGrokUsage({ ...realWorld, status: 'error' })).toBeNull();
    expect(parseGrokUsage({ ...realWorld, usedPercent: undefined })).toBeNull();
    expect(parseGrokUsage({ ...realWorld, usedPercent: 'NaN' })).toBeNull();
    expect(parseGrokUsage({ ...realWorld, resetsAt: 'not a date' })).toBeNull();
    expect(parseGrokUsage({ ...realWorld, resetsAt: null })).toBeNull();
  });
});
