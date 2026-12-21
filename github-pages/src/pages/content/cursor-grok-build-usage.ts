import { pageUrl } from '../links';
import type { SeoPage } from '../types';

const page: SeoPage = {
  slug: 'cursor-grok-build-usage',
  group: 'guide',
  title: 'Cursor Is Now Grok Build: Check Usage Limits | Agent Pulse',
  description: 'Check what your Cursor billing-cycle meter covers after the Grok Build rename. Compare desktop and terminal usage and troubleshoot a missing reading.',
  eyebrow: 'CURSOR AND GROK BUILD',
  h1: 'What happens to my Cursor usage meter in Grok Build?',
  lede: 'The Cursor meter in Agent Pulse shows the billing-cycle allowance reported by your Cursor account. After moving to Grok Build, compare that reading with your current plan before relying on it for a long coding session.',
  updated: '2026-12-21',
  sections: [
    {
      heading: 'Which Grok Build app are you using?',
      paragraphs: [
        'On November 30, 2026, [Grok announced the Cursor rename](https://grok.com/news/cursor-is-now-grok-build). The editor became the Grok Build desktop app. The Grok Build TUI is its terminal companion. Where you run a task matters when you check its usage.',
      ],
      bullets: [
        '**Desktop editor** — Look for your current plan, billing period and included usage in the account dashboard. Use these details to check the Cursor reading.',
        '**Terminal** — Run `grok usage` in the signed-in CLI. Check the period shown there before comparing it with the editor’s billing cycle.',
      ],
    },
    {
      heading: 'Check the Cursor meter in Agent Pulse',
      steps: [
        'Sign in to the desktop editor and confirm which account or team you are using.',
        'In Agent Pulse, open **Settings → Plans & Limits → Cursor**. Enable **Cursor Subscription Usage** and select **Refresh now**.',
        'Look for **Billing cycle**. Compare the plan and reset date with your account dashboard. The bar shows how much room you have left, so a full bar means the allowance is still available.',
      ],
    },
    {
      heading: 'Why the percentages can look different',
      paragraphs: [
        'Suppose the desktop dashboard says 70% used and the Cursor bar shows 30% remaining. Those readings agree if they cover the same allowance. A terminal reading of 60% remaining for a week describes a different period. Keep the two percentages separate.',
        'If the Cursor meter is unavailable after migration, check your sign-in and refresh once. Agent Pulse depends on a readable Cursor session and usage response. Compatibility with migrated accounts is unconfirmed. Use the provider dashboard if the dates disagree or the reading stays blank.',
      ],
    },
    {
      heading: 'Check activity separately',
      paragraphs: [
        `A working status bubble confirms that an agent sent an event. It tells you nothing about how much allowance remains. See [how to monitor several coding agents](${pageUrl('monitor-multiple-ai-coding-agents')}) to check the hooks separately.`,
      ],
    },
  ],
  faq: [
    {
      question: 'Is Cursor now Grok Build?',
      answer: 'Yes. Grok Build is the new name for the Cursor desktop app. You may still see the Cursor label in Agent Pulse settings.',
    },
    {
      question: 'Does a blank Cursor meter mean I hit my usage limit?',
      answer: 'No. A missing reading means Agent Pulse could not confirm the allowance. Check the signed-in account for a limit notice and a reset date.',
    },
  ],
};

export default page;
