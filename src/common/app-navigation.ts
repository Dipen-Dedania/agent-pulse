export const APP_TABS = ['home', 'hooks', 'bubble', 'usage', 'backlog', 'analytics', 'guardrails', 'updates'] as const;
export type AppTab = typeof APP_TABS[number];

/** An explicit destination bypasses welcome; a bare launch resolves welcome first. */
export function initialAppTab(view: string | null, tab: string | null): AppTab | undefined {
  if (tab && (APP_TABS as readonly string[]).includes(tab)) return tab as AppTab;
  if (view === 'settings') return 'hooks';
  if (view === 'home') return 'home';
  return undefined;
}
