import React from 'react';
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { agentsUsedToday, mergeStatuses, scheduleSummary, usageHeadroom, type UsageSources } from '../dashboard-model';
import { useLiveStatuses } from '../useLiveStatuses';
import { HomeDashboard } from '../HomeDashboard';
import { useBacklogStore } from '../../../store/useBacklogStore';
import type { ToolStatus } from '../../../../common/types';
import type { BacklogCard, BacklogSchedulerStatus } from '../../../../common/backlog-types';

vi.mock('../../Settings/analytics/LifetimeTokensCard', () => ({ LifetimeTokensCard: () => <div>Token stats</div> }));
const emptyUsage: UsageSources = { claude: { state: 'unknown' }, codex: { state: 'unknown' }, cursor: { state: 'unknown' }, copilot: { state: 'unknown' }, antigravity: { state: 'unknown' } };
const waiting: ToolStatus = { toolId: 'claude-code', state: 'waiting', activeAgents: 2, lastUpdated: 100 };
let listeners: Map<string, (...args: any[]) => void>;
beforeEach(() => {
  listeners = new Map();
  window.electron = { platform: 'win32', invoke: vi.fn().mockResolvedValue([]), send: vi.fn(), on: vi.fn((channel, fn) => listeners.set(channel, fn)), off: vi.fn((channel) => listeners.delete(channel)) };
  useBacklogStore.setState({ loaded: true, available: true, cards: [], projects: [], status: null });
});
afterEach(cleanup);

describe('dashboard data', () => {
  it('uses local calendar boundaries and puts working tools first', () => {
    const midnight = new Date(2026, 11, 8).getTime();
    const statuses = {
      'claude-code': { ...waiting, lastUpdated: midnight - 1 },
      cursor: { ...waiting, toolId: 'cursor', state: 'working', lastUpdated: midnight },
      'openai-codex': { ...waiting, toolId: 'openai-codex', state: 'idle', lastUpdated: midnight + 1000 },
    } as Record<string, ToolStatus>;
    expect(agentsUsedToday(['claude-code', 'openai-codex', 'cursor', 'kiro'], statuses, midnight + 2000)).toEqual(['cursor', 'openai-codex']);
    expect(agentsUsedToday(['cursor'], statuses, new Date(2026, 11, 9).getTime())).toEqual([]);
  });
  it('keeps newer pushes when an older initial snapshot arrives, including timestamp ties', () => {
    const current = { 'claude-code': waiting };
    expect(mergeStatuses(current, [{ ...waiting, state: 'idle', lastUpdated: 99 }])['claude-code']).toEqual(waiting);
    expect(mergeStatuses(current, [{ ...waiting, state: 'idle' }])['claude-code']).toEqual(waiting);
  });
  it('subscribes before hydration, reconciles the race, and cleans up', async () => {
    let resolve!: (value: ToolStatus[]) => void;
    vi.mocked(window.electron.invoke).mockImplementation(() => new Promise((done) => { resolve = done; }));
    const { result, unmount } = renderHook(useLiveStatuses);
    expect(result.current.state).toBe('loading');
    act(() => listeners.get('status-update')!(null, waiting));
    await act(async () => resolve([{ ...waiting, state: 'idle', lastUpdated: 90 }]));
    expect(result.current.state).toBe('ready');
    expect(result.current.statuses['claude-code']?.state).toBe('waiting');
    act(() => listeners.get('status-update')!(null, { ...waiting, state: 'working' }));
    expect(result.current.statuses['claude-code']?.state).toBe('working');
    unmount();
    expect(listeners.has('status-update')).toBe(false);
  });
  it('distinguishes missing usage from zero and chooses the limiting window', () => {
    expect(usageHeadroom(emptyUsage).every((row) => row.window === undefined)).toBe(true);
    const rows = usageHeadroom({ ...emptyUsage, codex: { state: 'network-error', snapshot: { primary: { utilization: 0, resetsAt: 1 }, secondary: { utilization: 87, resetsAt: 2, windowSeconds: 604800 } } } });
    expect(rows.find((row) => row.toolId === 'openai-codex')).toMatchObject({ state: 'network-error', window: { label: 'Weekly', utilization: 87 } });
  });
  it('adds a Grok row from the plan window, labelled by period', () => {
    expect(usageHeadroom(emptyUsage).find((row) => row.toolId === 'grok')).toMatchObject({ state: 'unknown', window: undefined });
    const rows = usageHeadroom({ ...emptyUsage, grok: { state: 'ok', snapshot: { plan: { utilization: 3, resetsAt: 5 }, period: null } } });
    expect(rows.find((row) => row.toolId === 'grok')).toMatchObject({ state: 'ok', window: { label: 'Plan', utilization: 3 } });
    const weekly = usageHeadroom({ ...emptyUsage, grok: { state: 'ok', snapshot: { plan: { utilization: 40, resetsAt: 5 }, period: 'weekly' } } });
    expect(weekly.find((row) => row.toolId === 'grok')?.window?.label).toBe('Weekly');
  });
  it('shows scheduler states without implying a run will start', () => {
    const status = { enabled: true, windowActive: false, nextWindowStartAt: null, runningCardId: null, waitingForIdle: false, queueReady: 0, usagePausedUntil: { claude: null, codex: null } } as BacklogSchedulerStatus;
    expect(scheduleSummary(null)).toContain('unavailable');
    expect(scheduleSummary({ ...status, enabled: false })).toBe('Scheduling is off');
    expect(scheduleSummary({ ...status, waitingForIdle: true })).toContain('Waiting');
    expect(scheduleSummary({ ...status, windowActive: true })).toContain('No ready tasks');
    expect(scheduleSummary({ ...status, runningCardId: '1', runningCardTitle: 'Tests' })).toBe('Running: Tests');
  });
});

describe('dashboard actions', () => {
  it('hides older tools until expanded and supports collapsing again', async () => {
    vi.mocked(window.electron.invoke).mockResolvedValue([
      { ...waiting, state: 'idle', lastUpdated: Date.now() },
      { ...waiting, toolId: 'kiro', state: 'idle', lastUpdated: 100 },
    ]);
    render(<HomeDashboard tools={{}} loading={false} usage={emptyUsage} onNavigate={() => {}} />);
    await screen.findByRole('heading', { name: 'Claude Code' });
    expect(screen.queryByRole('heading', { name: 'Kiro' })).toBeNull();
    const more = screen.getByRole('button', { name: 'Show more (1)' });
    expect(more.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(more);
    expect(screen.getByRole('heading', { name: 'Kiro' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
    expect(screen.queryByRole('heading', { name: 'Kiro' })).toBeNull();
  });
  it('renders one card per tool and routes review, usage and scheduling without executing work', async () => {
    vi.mocked(window.electron.invoke).mockResolvedValue([{ ...waiting, lastUpdated: Date.now() }]);
    useBacklogStore.setState({ cards: [
      { id: 'review', title: 'Review me', state: 'done', taskType: 'execution', worktreePath: '/worktree', appliedAt: null } as BacklogCard,
      { id: 'shipped', state: 'done', taskType: 'execution', worktreePath: '/worktree', appliedAt: 100 } as BacklogCard,
    ] });
    const navigate = vi.fn();
    render(<HomeDashboard tools={{ 'claude-code': { enabled: true, appInstalled: true, hookInstalled: true } }} loading={false} usage={emptyUsage} onNavigate={navigate} />);
    await screen.findByText('Needs input');
    expect(screen.getAllByRole('heading', { name: 'Claude Code' })).toHaveLength(2); // live + usage
    fireEvent.click(screen.getAllByRole('button', { name: 'Open tool' })[0]);
    expect(window.electron.send).toHaveBeenCalledWith('focus-tool', { toolId: 'claude-code' });
    fireEvent.click(screen.getByRole('button', { name: 'Review tasks' }));
    expect(navigate).toHaveBeenLastCalledWith('backlog', 'review');
    expect(screen.getByText('1 completed task')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'View usage →' }));
    expect(navigate).toHaveBeenLastCalledWith('usage', 'claude-code');
    fireEvent.click(screen.getByRole('button', { name: 'View schedule' }));
    expect(navigate).toHaveBeenLastCalledWith('backlog', 'scheduler');
    expect(window.electron.invoke).toHaveBeenCalledTimes(1);
  });
  it('does not show all-clear when either source is unavailable', async () => {
    vi.mocked(window.electron.invoke).mockRejectedValue(new Error('offline'));
    useBacklogStore.setState({ loaded: false });
    render(<HomeDashboard tools={{}} loading={false} usage={emptyUsage} onNavigate={() => {}} />);
    await waitFor(() => expect(screen.getByText('Agent status unavailable')).toBeTruthy());
    expect(screen.queryByText('Nothing needs your attention right now.')).toBeNull();
  });
});
