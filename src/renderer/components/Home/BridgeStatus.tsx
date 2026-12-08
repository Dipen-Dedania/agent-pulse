import React, { useEffect, useState } from 'react';
import { Badge } from '../Shared';

export const BridgeStatus: React.FC = () => {
  const [status, setStatus] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    const load = () => {
      window.electron.invoke('home:get-bridge-state').then((value: boolean) => { if (alive) setStatus(value); }).catch(() => { if (alive) setStatus(null); });
    };
    load();
    window.addEventListener('focus', load);
    return () => { alive = false; window.removeEventListener('focus', load); };
  }, []);
  return <Badge tone={status === true ? 'ok' : status === false ? 'warn' : 'neutral'}>{status === true ? 'Bridge connected' : status === false ? 'Bridge offline' : 'Bridge status unavailable'}</Badge>;
};
