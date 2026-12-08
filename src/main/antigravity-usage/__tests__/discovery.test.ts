import { describe, expect, it } from 'vitest';
import { latestLaunch } from '../credentials';
import { parseCliQuota } from '../cli';

describe('quota discovery across IDE versions', () => {
  const token = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
  const legacy = '[LS Main] Args: --csrf_token ' + token + '\nLocal: https://127.0.0.1:1234/';
  it('keeps a matching pair from one launch', () => {
    expect(latestLaunch(legacy)).toEqual({ token, port: 1234 });
  });
  it('drops the token when a later launch omits it', () => {
    expect(latestLaunch(legacy + '\nSpawning: language_server\nLocal: https://127.0.0.1:1234/')).toEqual({token: null, port: 1234});
    expect(latestLaunch(legacy + '\nLocal: https://127.0.0.1:2345/')).toEqual({token: null, port: 2345});
  });
  it('reads a zero balance without inventing a reset', () => {
    const groups = [{name: 'Gemini', buckets: [{id: 'weekly', name: 'Weekly', remaining_fraction: 0}]}];
    expect(parseCliQuota({status: 'SUCCESS', command: {data: {groups}}})?.models[0]).toMatchObject({
      utilization: 100, exhausted: true, resetsAt: null,
    });
  });
});
