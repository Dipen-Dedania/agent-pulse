import { useEffect, useState } from 'react';
import type { ToolId, ToolStatus } from '../../../common/types';
import { mergeStatuses } from './dashboard-model';

export function useLiveStatuses() {
  const [statuses, setStatuses] = useState<Partial<Record<ToolId, ToolStatus>>>({});
  const [state, setState] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let cancelled = false;
    const receive = (_event: unknown, status: ToolStatus) => setStatuses((previous) => mergeStatuses(previous, [status], true));
    // Subscribe first so a newer push cannot be lost to snapshot hydration.
    window.electron.on('status-update', receive);
    setState('loading');
    window.electron.invoke('home:get-statuses').then((snapshot: ToolStatus[]) => {
      if (cancelled) return;
      setStatuses((previous) => mergeStatuses(previous, snapshot));
      setState('ready');
    }).catch(() => { if (!cancelled) setState('unavailable'); });
    return () => { cancelled = true; window.electron.off('status-update', receive); };
  }, [retry]);
  return { statuses, state, refresh: () => setRetry((n) => n + 1) };
}
