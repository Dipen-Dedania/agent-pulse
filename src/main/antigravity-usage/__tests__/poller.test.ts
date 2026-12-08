import { expect, it, vi } from 'vitest';
import { AntigravityUsagePoller } from '../poller';
import { readCsrfToken } from '../credentials';
import { readCliQuota } from '../cli';

vi.mock('electron', () => ({ BrowserWindow: { getAllWindows: () => [] } }));
vi.mock('../credentials', () => ({ readCsrfToken: vi.fn() }));
vi.mock('../cli', () => ({ readCliQuota: vi.fn() }));

it('recognizes an authentication error in headers with an empty HTTP 200 body', async () => {
  vi.mocked(readCsrfToken).mockResolvedValue({ ok: true, token: 'test', port: 1234 });
  vi.mocked(readCliQuota).mockResolvedValue({ source: 'cli', models: [] });
  const config = {
    enabled: true, intervalMs: 300000,
    nudge: { enabled: false, threshold: 50 }, capWarning: { enabled: false, threshold: 20 },
  };
  const poller = new AntigravityUsagePoller(config);
  vi.spyOn(poller as unknown as { request(): Promise<unknown> }, 'request').mockResolvedValue({
    status: 200, headers: { 'grpc-status': '16' }, body: Buffer.alloc(0),
  });
  try {
    const status = await new Promise<ReturnType<typeof poller.getStatus>>(resolve => {
      poller.subscribe(resolve);
      poller.start();
    });
    expect(readCliQuota).toHaveBeenCalledOnce();
    expect(status.state).toBe('ok');
    expect(status.snapshot?.source).toBe('cli');
  } finally {
    poller.stop();
  }
});
