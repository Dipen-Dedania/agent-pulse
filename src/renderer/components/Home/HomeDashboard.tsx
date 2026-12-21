import React, { useEffect, useState } from 'react';
import { TOOL_META } from '../../../common/toolMeta';
import type { ToolId } from '../../../common/types';
import { isAwaitingReview } from '../../../common/backlog-types';
import { useBacklogStore } from '../../store/useBacklogStore';
import { Button, Badge, Meter } from '../Shared';
import { LifetimeTokensCard } from '../Settings/analytics/LifetimeTokensCard';
import { formatRelativeReset } from '../Settings/usage/UsageShared';
import { useLiveStatuses } from './useLiveStatuses';
import { agentsUsedToday, scheduleSummary, usageHeadroom, type UsageSources } from './dashboard-model';

export type HomeIntent = ToolId | 'review' | 'scheduler' | `card:${string}`;
interface Props {
  tools: Partial<Record<ToolId, { enabled: boolean; appInstalled: boolean; hookInstalled: boolean }>>;
  loading: boolean;
  usage: UsageSources;
  onNavigate: (tab: 'hooks' | 'backlog' | 'analytics' | 'usage', intent?: HomeIntent) => void;
}
const STATE_LABEL = { waiting: 'Needs input', working: 'Working', idle: 'Idle', 'idle-active': 'Idle', error: 'Error' } as const;
const Panel: React.FC<React.PropsWithChildren<{ title: string; action?: React.ReactNode }>> = ({ title, action, children }) => (
  <section className='glass-primary p-4 min-w-0 text-strong'>
    <div className='flex items-center justify-between gap-3 mb-3'><h2 className='text-base font-semibold text-strong'>{title}</h2>{action}</div>
    {children}
  </section>
);
export const HomeDashboard: React.FC<Props> = ({ tools, loading, usage, onNavigate }) => {
  const { statuses, state, refresh } = useLiveStatuses();
  const backlog = useBacklogStore();
  const [showAllAgents, setShowAllAgents] = useState(false);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const updateDay = () => {
      clearTimeout(timer);
      const current = Date.now();
      setNow(current);
      const midnight = new Date(current);
      midnight.setHours(24, 0, 0, 0);
      timer = setTimeout(updateDay, midnight.getTime() - current);
    };
    updateDay();
    window.addEventListener('focus', updateDay);
    return () => { clearTimeout(timer); window.removeEventListener('focus', updateDay); };
  }, []);
  const agents = (Object.keys(TOOL_META) as ToolId[]).filter((id) => tools[id]?.hookInstalled || tools[id]?.enabled || statuses[id]);
  const todayAgents = agentsUsedToday(agents, statuses, now);
  const otherAgents = agents.filter((id) => !todayAgents.includes(id));
  const visibleAgents = showAllAgents ? [...todayAgents, ...otherAgents] : todayAgents;
  const attention = agents.filter((id) => statuses[id]?.state === 'waiting' || statuses[id]?.state === 'error');
  const reviews = backlog.cards.filter(isAwaitingReview).length;
  const blocked = backlog.cards.filter((card) => card.state === 'blocked');
  const usageRows = usageHeadroom(usage).filter((row) => tools[row.toolId]?.appInstalled || tools[row.toolId]?.enabled || row.window);
  const openTool = (id: ToolId) => window.electron.send('focus-tool', { toolId: id });
  return (
    <div className='flex flex-col gap-4'>
      <LifetimeTokensCard compact onOpenAnalytics={() => onNavigate('analytics')} />
      <Panel title={`Needs you${attention.length + reviews + blocked.length ? ` · ${attention.length + reviews + blocked.length}` : ''}`}>
        <div className='space-y-2'>
          {state === 'loading' && <p className='text-sm text-muted'>Loading agent status…</p>}
          {state === 'unavailable' && <div className='flex justify-between items-center gap-2'><p className='text-sm text-muted'>Agent status unavailable</p><Button size='sm' variant='secondary' onClick={refresh}>Retry</Button></div>}
          {attention.map((id) => <div key={id} className='glass-secondary p-3 flex items-center justify-between gap-3'>
            <p className='text-sm'><strong>{TOOL_META[id].label}</strong> {statuses[id]?.state === 'waiting' ? 'needs your input' : 'reported an error'}</p>
            <Button size='sm' onClick={() => openTool(id)}>Open tool</Button>
          </div>)}
          {!backlog.loaded ? <p className='text-sm text-muted'>Loading task reviews…</p> : !backlog.available ? <p className='text-sm text-muted'>Task reviews unavailable</p> : reviews > 0 && <div className='glass-secondary p-3 flex items-center justify-between gap-3'>
            <p className='text-sm'><strong>{reviews} completed {reviews === 1 ? 'task' : 'tasks'}</strong> ready to review</p>
            <Button size='sm' onClick={() => onNavigate('backlog', 'review')}>Review tasks</Button>
          </div>}
          {backlog.available && blocked.map((card) => <div key={card.id} className='glass-secondary p-3 flex items-center justify-between gap-3'>
            <div className='min-w-0'><p className='text-sm font-medium break-words'>{card.title}</p><p className='text-xs text-muted break-words'>{card.blockedReason || 'Blocked task needs attention'}</p></div>
            <Button size='sm' variant='secondary' className='shrink-0' onClick={() => onNavigate('backlog', `card:${card.id}`)}>View task</Button>
          </div>)}
          {state === 'ready' && backlog.loaded && backlog.available && !attention.length && !reviews && !blocked.length && <p className='text-sm text-muted'>Nothing needs your attention right now.</p>}
        </div>
      </Panel>
      <Panel title='Live agents' action={<Button variant='ghost' size='sm' onClick={() => onNavigate('hooks')}>Manage tools →</Button>}>
        <p className='text-xs text-muted mb-3'>Used today · Working tools first</p>
        <div id='home-live-agents' className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3'>
          {visibleAgents.map((id) => {
            const status = statuses[id];
            return <div key={id} className='glass-secondary p-3 min-w-0'>
              <div className='flex items-center gap-2 mb-2'><img src={TOOL_META[id].icon} alt='' className='w-7 h-7 object-contain' /><h3 className='text-sm font-semibold'>{TOOL_META[id].label}</h3></div>
              <Badge tone={status?.state === 'error' ? 'danger' : status?.state === 'waiting' ? 'warn' : status?.state === 'working' ? 'info' : 'neutral'}>{status ? STATE_LABEL[status.state] : state === 'loading' ? 'Loading…' : state === 'unavailable' ? 'Status unavailable' : 'No activity yet'}</Badge>
              <p className='text-xs text-muted mt-2 break-words line-clamp-2'>{status?.currentTask || (status ? 'Latest reported tool status' : state === 'unavailable' ? 'Could not retrieve activity' : 'Waiting for the first hook event')}</p>
              {status && <p className='text-xs text-faint mt-1'>Last event {new Date(status.lastUpdated).toLocaleString([], { ...(todayAgents.includes(id) ? {} : { month: 'short', day: 'numeric' }), hour: 'numeric', minute: '2-digit' })}{status.activeAgents > 0 ? ` · ${status.activeAgents} subagents` : ''}</p>}
              <Button size='sm' variant='secondary' className='mt-3' onClick={() => openTool(id)}>Open tool</Button>
            </div>;
          })}
        </div>
        {!visibleAgents.length && <p className='text-sm text-muted'>{loading || state === 'loading' ? 'Loading agent activity…' : state === 'unavailable' ? 'Live agents unavailable. Retry agent status above.' : agents.length ? 'No tool activity today yet.' : 'Connect a tool in Hooks to see its activity here.'}</p>}
        {otherAgents.length > 0 && <Button variant='ghost' size='sm' className='mt-3' aria-expanded={showAllAgents} aria-controls='home-live-agents' onClick={() => setShowAllAgents((value) => !value)}>{showAllAgents ? 'Show less' : `Show more (${otherAgents.length})`}</Button>}
      </Panel>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <Panel title='Usage headroom'>
          <p className='text-xs text-muted mb-3'>Most used limit for each provider</p>
          {!usageRows.length && <p className='text-sm text-muted'>{loading ? 'Loading usage…' : 'No provider usage available yet.'}</p>}
          <div className='space-y-4'>{usageRows.map((row) => {
            const remaining = row.window ? Math.max(0, Math.min(100, 100 - row.window.utilization)) : null;
            const expired = row.window?.resetsAt != null && row.window.resetsAt <= Date.now();
            return <div key={row.toolId}>
              <div className='flex justify-between gap-2 items-center'><h3 className='text-sm font-medium'>{TOOL_META[row.toolId].label}</h3><Button variant='ghost' size='xs' onClick={() => onNavigate('usage', row.toolId)}>View usage →</Button></div>
              {row.window ? <>
                <p className='text-xs text-muted my-1'>{row.window.label} · {row.window.unlimited ? 'Unlimited' : `${Math.round(remaining!)}% left`}{row.state !== 'ok' || expired ? ' · Last known usage' : ''}</p>
                {!row.window.unlimited && <Meter ariaLabel={`${TOOL_META[row.toolId].label} remaining quota`} value={remaining!} size='md' fillClass={remaining! <= 10 ? 'bg-amber-500' : 'bg-emerald-500'} />}
                <p className='text-xs text-faint mt-1'>{expired ? 'Reset passed · awaiting updated usage' : row.window.resetsAt ? `Resets ${new Date(row.window.resetsAt).toLocaleString([], { month: 'short', day: 'numeric', ...(new Date(row.window.resetsAt).getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}), hour: 'numeric', minute: '2-digit' })} · ${formatRelativeReset(row.window.resetsAt)}` : 'Reset time unavailable'}</p>
              </> : <p className='text-xs text-muted'>{row.state === 'unknown' ? 'Usage not received yet' : row.state === 'unauthenticated' ? 'Sign-in required' : 'Usage unavailable'}</p>}
              {row.updated && <p className='text-xs text-faint'>Updated {new Date(row.updated).toLocaleString()}</p>}
            </div>;
          })}</div>
          {!usageRows.length && <Button variant='ghost' size='sm' onClick={() => onNavigate('usage')}>Set up usage →</Button>}
        </Panel>
        <Panel title='Next scheduled run'>
          <p className='text-sm font-medium'>{!backlog.loaded ? 'Loading schedule…' : !backlog.available ? 'Schedule unavailable' : scheduleSummary(backlog.status)}</p>
          {backlog.available && backlog.status && <p className='text-sm text-muted mt-2'>{backlog.status.queueReady} tasks ready in the queue</p>}
          {backlog.available && <div className='space-y-2 mt-3'>{backlog.cards.filter((card) => ['todo', 'paused', 'rework'].includes(card.state)).slice(0, 3).map((card) => <div key={card.id} className='glass-secondary p-2'>
            <p className='text-sm font-medium break-words'>{card.title}</p><p className='text-xs text-muted'>{backlog.projects.find((project) => project.id === card.projectId)?.name ?? 'Backlog'} · {card.state}</p>
          </div>)}</div>}
          <div className='flex flex-wrap gap-2 mt-4'><Button variant='secondary' size='sm' onClick={() => onNavigate('backlog', 'scheduler')}>View schedule</Button><Button variant='ghost' size='sm' onClick={() => onNavigate('backlog')}>Open backlog →</Button></div>
        </Panel>
      </div>
    </div>
  );
};
