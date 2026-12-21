import { describe, it, expect } from 'vitest';
import { parseCredentials } from '../credentials';

describe('parseCredentials', () => {
  it('returns the token, expiry and plan from a signed-in store', () => {
    const out = parseCredentials(JSON.stringify({
      claudeAiOauth: {
        accessToken: 'tok',
        refreshToken: 'ref',
        expiresAt: 1_800_000_000_000,
        subscriptionType: ' team ',
      },
    }));
    expect(out).toEqual({ ok: true, token: 'tok', expiresAt: 1_800_000_000_000, subscriptionType: 'team' });
  });

  // Shape Claude Code leaves behind once the terminal login ends (observed
  // 2026-12): the block survives, the tokens are blanked, `loginEnded` says why.
  it('reports signed-out when the login ended and the tokens were blanked', () => {
    const out = parseCredentials(JSON.stringify({
      mcpOAuth: { 'server|id': { accessToken: 'unrelated' } },
      claudeAiOauth: {
        accessToken: '',
        refreshToken: '',
        expiresAt: 0,
        subscriptionType: 'team',
        loginEnded: 'time_limit',
      },
    }));
    expect(out.ok).toBe(false);
    if (!out.ok) {
      expect(out.reason).toBe('signed-out');
      expect(out.detail).toContain('time_limit');
    }
  });

  it('reports signed-out for a blanked token even without a loginEnded marker', () => {
    const out = parseCredentials(JSON.stringify({ claudeAiOauth: { accessToken: '' } }));
    expect(out.ok).toBe(false);
    if (!out.ok) expect(out.reason).toBe('signed-out');
  });

  it('reports malformed when there is no claude.ai login block at all', () => {
    for (const raw of ['{}', JSON.stringify({ mcpOAuth: {} }), JSON.stringify({ claudeAiOauth: {} })]) {
      const out = parseCredentials(raw);
      expect(out.ok).toBe(false);
      if (!out.ok) expect(out.reason).toBe('malformed');
    }
  });

  it('reports malformed for invalid JSON', () => {
    const out = parseCredentials('{not json');
    expect(out.ok).toBe(false);
    if (!out.ok) expect(out.reason).toBe('malformed');
  });
});
