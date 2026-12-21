import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ExecFn,
  GrokCliDeps,
  GrokUsageError,
  classifyFailure,
  parseGrokVersion,
  readGrokUsage,
  resetGrokCliCacheForTests,
} from '../cli';

const OK_JSON = JSON.stringify({
  status: 'ok',
  plan: 'Free',
  period: null,
  usedPercent: 3.0,
  resetsAt: '2027-01-18T06:47:56Z',
  payAsYouGo: { mode: 'disabled' },
  partialFailure: null,
});

// `grok usage --help` on 1.0.112 vs the per-session-only command on 1.0.41.
const HELP_NEW = "Print your plan's usage limit, or a session's persisted token and cost usage";
const HELP_OLD = 'Print persisted token and cost usage for a session';

const EXPIRED_STDERR = "Error: `grok usage` can't show your plan's usage here yet. Run /usage inside grok instead.";

function execError(fields: Record<string, unknown>): Error {
  return Object.assign(new Error('Command failed'), fields);
}

/** Scripted exec: answers by the first argument after the binary. */
function makeDeps(opts: {
  version?: string;
  help?: string;
  usage?: () => Promise<{ stdout: string; stderr: string }>;
  bin?: string | null;
}): GrokCliDeps & { exec: ReturnType<typeof vi.fn> } {
  const exec = vi.fn<ExecFn>(async (_bin, args) => {
    if (args[0] === '--version') return { stdout: `grok ${opts.version ?? '1.0.112'} (87734434fd21) [stable]\n`, stderr: '' };
    if (args[0] === 'usage' && args[1] === '--help') return { stdout: opts.help ?? HELP_NEW, stderr: '' };
    if (args[0] === 'usage' && args[1] === '--json') {
      return opts.usage ? opts.usage() : { stdout: OK_JSON, stderr: '' };
    }
    throw new Error(`unexpected args ${args.join(' ')}`);
  });
  return {
    exec,
    resolveBinary: async () => (opts.bin === undefined ? 'C:/Users/me/.grok/bin/grok.exe' : opts.bin),
  };
}

beforeEach(() => resetGrokCliCacheForTests());

describe('parseGrokVersion', () => {
  it('reads the semver out of `grok --version`', () => {
    expect(parseGrokVersion('grok 1.0.112 (87734434fd21) [stable]')).toBe('1.0.112');
    expect(parseGrokVersion('grok 1.1.0-alpha.2 [alpha]')).toBe('1.1.0-alpha.2');
    expect(parseGrokVersion('garbage')).toBeNull();
  });
});

describe('readGrokUsage', () => {
  it('returns the parsed snapshot on success', async () => {
    const snap = await readGrokUsage(makeDeps({}));
    expect(snap.planName).toBe('Free');
    expect(snap.plan.utilization).toBe(3);
    expect(snap.cliVersion).toBe('1.0.112');
  });

  it('probes --help once per CLI version', async () => {
    const deps = makeDeps({});
    await readGrokUsage(deps);
    await readGrokUsage(deps);
    const helpCalls = deps.exec.mock.calls.filter(([, args]) => args[1] === '--help');
    expect(helpCalls).toHaveLength(1);
  });

  it('reports missing when no binary resolves', async () => {
    await expect(readGrokUsage(makeDeps({ bin: null }))).rejects.toMatchObject({ kind: 'missing' });
  });

  it('reports unsupported for a CLI without plan mode, without calling usage --json', async () => {
    const deps = makeDeps({ version: '1.0.41', help: HELP_OLD });
    await expect(readGrokUsage(deps)).rejects.toMatchObject({ kind: 'unsupported' });
    expect(deps.exec.mock.calls.some(([, args]) => args[1] === '--json')).toBe(false);
  });

  it('maps the expired-login error to unauthenticated', async () => {
    const deps = makeDeps({ usage: () => Promise.reject(execError({ code: 1, stderr: EXPIRED_STDERR })) });
    await expect(readGrokUsage(deps)).rejects.toMatchObject({ kind: 'unauthenticated' });
  });

  it('maps a killed process to timeout', async () => {
    const deps = makeDeps({ usage: () => Promise.reject(execError({ killed: true, signal: 'SIGTERM' })) });
    await expect(readGrokUsage(deps)).rejects.toMatchObject({ kind: 'timeout' });
  });

  it('maps unreadable output to shape', async () => {
    const deps = makeDeps({ usage: async () => ({ stdout: 'Plan: Free\nUsage: 3%', stderr: '' }) });
    await expect(readGrokUsage(deps)).rejects.toMatchObject({ kind: 'shape' });
    const deps2 = makeDeps({ usage: async () => ({ stdout: '{"status":"error"}', stderr: '' }) });
    await expect(readGrokUsage(deps2)).rejects.toMatchObject({ kind: 'shape' });
  });
});

describe('classifyFailure', () => {
  it('treats ENOENT as missing', () => {
    expect(classifyFailure(execError({ code: 'ENOENT' })).kind).toBe('missing');
  });

  it('falls back to failed with the first stderr line', () => {
    const err = classifyFailure(execError({ code: 2, stderr: '\nboom: something broke\nmore' }));
    expect(err).toBeInstanceOf(GrokUsageError);
    expect(err.kind).toBe('failed');
    expect(err.message).toContain('boom: something broke');
  });
});
