import type { ToolId, ToolStatus, UsageState, UsageWindow, ClaudeUsageWindow, UsageStatus, CodexUsageStatus, CursorUsageStatus, CopilotUsageStatus, AntigravityUsageStatus, GrokUsageStatus } from '../../../common/types';
import type { BacklogSchedulerStatus } from '../../../common/backlog-types';
import { codexWindowLabel } from '../../../common/codexWindows';

export function agentsUsedToday(agents: ToolId[], statuses: Partial<Record<ToolId, ToolStatus>>, now: number) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return agents.filter((id) => {
    const updated = statuses[id]?.lastUpdated;
    return updated != null && updated >= start.getTime() && updated < end.getTime();
  }).sort((a, b) => Number(statuses[b]?.state === 'working') - Number(statuses[a]?.state === 'working')
    || (statuses[b]?.lastUpdated ?? 0) - (statuses[a]?.lastUpdated ?? 0));
}

export function mergeStatuses(current: Partial<Record<ToolId, ToolStatus>>, incoming: ToolStatus[], preferEqual = false) {
  const next = { ...current };
  for (const status of incoming) {
    const previous = next[status.toolId];
    if (!previous || status.lastUpdated > previous.lastUpdated || (preferEqual && status.lastUpdated === previous.lastUpdated)) next[status.toolId] = status;
  }
  return next;
}

export interface UsageSources {
  claude: UsageStatus;
  codex: CodexUsageStatus;
  cursor: CursorUsageStatus;
  copilot: CopilotUsageStatus;
  antigravity: AntigravityUsageStatus;
  grok?: GrokUsageStatus;
}
type Window = { label: string; utilization: number; resetsAt: number | null; unlimited?: boolean };
export interface Headroom {
  toolId: ToolId; state: UsageState; updated?: number; window?: Window;
}
export function usageHeadroom(sources: UsageSources): Headroom[] {
  const { claude, codex, cursor, copilot, antigravity } = sources;
  const grok: GrokUsageStatus = sources.grok ?? { state: 'unknown' };
  const named = (label: string, value?: UsageWindow | ClaudeUsageWindow): Window[] => value ? [{ label, ...value }] : [];
  const row = (toolId: ToolId, status: { state: UsageState; lastUpdated?: number }, windows: Window[]): Headroom => ({
    toolId, state: status.state, updated: status.lastUpdated,
    window: windows.filter((w) => Number.isFinite(w.utilization)).sort((a, b) => Number(!!a.unlimited) - Number(!!b.unlimited) || b.utilization - a.utilization)[0],
  });
  return [
    row('claude-code', claude, [...named('5-hour', claude.snapshot?.fiveHour), ...named('Weekly', claude.snapshot?.sevenDay)]),
    row('openai-codex', codex, [...named(codexWindowLabel(codex.snapshot?.primary.windowSeconds, 'primary'), codex.snapshot?.primary), ...named(codexWindowLabel(codex.snapshot?.secondary?.windowSeconds, 'secondary'), codex.snapshot?.secondary)]),
    row('cursor', cursor, named('Plan', cursor.snapshot?.plan)),
    row('vscode-copilot', copilot, copilot.snapshot?.quotas ?? []),
    row('antigravity-cli', antigravity, (antigravity.snapshot?.models ?? []).map((w) => ({ ...w, label: w.displayName }))),
    row('grok', grok, named(grok.snapshot?.period === 'weekly' ? 'Weekly' : grok.snapshot?.period === 'monthly' ? 'Monthly' : 'Plan', grok.snapshot?.plan)),
  ];
}

export function scheduleSummary(status: BacklogSchedulerStatus | null): string {
  if (!status) return 'Schedule status unavailable';
  if (status.runningCardId) return `Running: ${status.runningCardTitle ?? 'Backlog task'}`;
  if (!status.enabled) return 'Scheduling is off';
  if (status.waitingForIdle) return 'Waiting for your tools to become idle';
  const paused = Object.entries(status.usagePausedUntil).filter(([, until]) => until != null && until > Date.now());
  if (paused.length) return `Usage paused for ${paused.map(([agent]) => agent === 'claude' ? 'Claude Code' : agent === 'codex' ? 'Codex' : agent).join(', ')}`;
  if (status.windowActive) return status.queueReady ? 'Schedule window is active' : 'No ready tasks in this window';
  if (status.nextWindowStartAt) return `Starts ${new Date(status.nextWindowStartAt).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' })}`;
  return 'No upcoming schedule window';
}
