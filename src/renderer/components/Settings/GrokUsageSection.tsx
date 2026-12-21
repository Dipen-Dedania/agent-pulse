import React from 'react';
import { GrokUsageStatus } from '../../../common/types';
import {
  UsageNotificationUI,
  UsageProviderPanel,
  QuotaBar,
  UsageMessage,
  NotificationsGroup,
  PollIntervalInput,
  formatRelativeReset,
} from './usage/UsageShared';

export interface GrokUsageConfigUI {
  enabled: boolean;
  intervalMs: number;
  capWarning: UsageNotificationUI;
  nudge: UsageNotificationUI;
}

interface Props {
  config: GrokUsageConfigUI;
  status: GrokUsageStatus;
  onChange: (partial: Partial<GrokUsageConfigUI>) => void;
  onRefresh: () => void;
}

/** "weekly" → "Weekly limit"; null / unknown → "Plan limit". */
export function grokPeriodLabel(period: string | null | undefined): string {
  if (period === 'weekly') return 'Weekly limit';
  if (period === 'monthly') return 'Monthly limit';
  return 'Plan limit';
}

/** "disabled" → "off", "enabled" → "on", anything else verbatim. */
function payAsYouGoLabel(mode: string | undefined): string | null {
  if (!mode) return null;
  if (mode === 'disabled') return 'off';
  if (mode === 'enabled') return 'on';
  return mode;
}

export const GrokUsageSection: React.FC<Props> = ({ config, status, onChange, onRefresh }) => {
  const snapshot = status.snapshot;
  const remaining = snapshot ? 100 - snapshot.plan.utilization : null;
  const payg = payAsYouGoLabel(snapshot?.payAsYouGo);
  const sub = [
    `Resets ${formatRelativeReset(snapshot?.plan.resetsAt)}`,
    payg ? `Pay-as-you-go ${payg}` : null,
  ].filter(Boolean).join(' · ');

  return (
    <UsageProviderPanel
      title='Grok Plan Usage'
      subtitle={
        <>
          Read with <code className='font-mono'>grok usage</code> from the Grok CLI you're signed in
          to. One usage pool covers Grok Build, chat, Imagine and Voice; xAI reports it only as a
          percentage.
        </>
      }
      state={status.state}
      stateLabels={{ unavailable: 'CLI unavailable' }}
      enabled={config.enabled}
      onToggleEnabled={() => onChange({ enabled: !config.enabled })}
      toggleLabel='Toggle Grok usage tracking'
      onRefresh={onRefresh}
    >
      {config.enabled && (
        <div className='mt-5 grid gap-4 grid-cols-1'>
          <QuotaBar
            label={`${grokPeriodLabel(snapshot?.period)}${snapshot?.planName ? ` · ${snapshot.planName}` : ''}`}
            remaining={remaining}
            sub={sub}
          />
          {snapshot?.partialFailure && (
            <p className='text-xs text-muted'>Grok reported a partial result: {snapshot.partialFailure}</p>
          )}
        </div>
      )}

      <UsageMessage message={status.message} state={status.state} />

      {config.enabled && (
        <>
          <NotificationsGroup
            capWarning={config.capWarning}
            nudge={config.nudge}
            capHint='Notify when remaining Grok usage drops to or below this level.'
            nudgeHint='Notify when at least this much usage is unused and the limit resets within 30 minutes.'
            onCapChange={(next) => onChange({ capWarning: next })}
            onNudgeChange={(next) => onChange({ nudge: next })}
          />
          <PollIntervalInput
            intervalMs={config.intervalMs}
            minSec={300}
            fallbackSec={600}
            onChange={(intervalMs) => onChange({ intervalMs })}
          />
        </>
      )}
    </UsageProviderPanel>
  );
};
