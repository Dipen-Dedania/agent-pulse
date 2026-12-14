import type { SeoPage } from './types';
import usageTrackerWindows from './content/claude-code-usage-tracker-windows';
import notificationWhenDone from './content/claude-code-notification-when-done';
import tokens4BreakfastAlternative from './content/tokens-4-breakfast-alternative';
import codexBarComparison from './content/codexbar-vs-agent-pulse';
import claudePulseComparison from './content/claude-pulse-vs-agent-pulse';
import limitReset from './content/claude-code-5-hour-limit-reset';
import installMac from './content/install-agent-pulse-mac';
import maximizeSessions from './content/maximize-claude-code-codex-sessions';
import antigravityQuota from './content/antigravity-free-weekly-quota';

/** Every standalone page, in the same order as pageLinks in ./links. */
export const seoPages: SeoPage[] = [
  usageTrackerWindows,
  notificationWhenDone,
  tokens4BreakfastAlternative,
  codexBarComparison,
  claudePulseComparison,
  limitReset,
  installMac,
  maximizeSessions,
  antigravityQuota,
];

export function findPage(slug: string): SeoPage | undefined {
  return seoPages.find((p) => p.slug === slug);
}
