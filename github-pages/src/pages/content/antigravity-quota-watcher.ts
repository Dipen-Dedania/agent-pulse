import { pageUrl } from '../links';
import type { SeoPage } from '../types';

const page: SeoPage = {
  slug: 'antigravity-quota-watcher',
  group: 'use-case',
  title: 'Antigravity Quota Watcher for Desktop | Agent Pulse',
  description: 'Track Google Antigravity quota by model on Windows, macOS and Linux. Check Gemini reset times, set a low-quota warning and troubleshoot missing readings.',
  eyebrow: 'GOOGLE ANTIGRAVITY',
  h1: 'Set up an Antigravity quota watcher on your desktop',
  lede: 'Open Plans & Limits in Agent Pulse to see how much Antigravity quota each model has left. Set a warning before you run out and check the reset time before starting another long task.',
  updated: '2026-12-21',
  sections: [
    {
      heading: 'Connect the Antigravity IDE or CLI',
      steps: [
        'Open the signed-in Antigravity IDE, or sign in to the Antigravity CLI and run `agy usage` to check which account it reports.',
        'In Agent Pulse on Windows, macOS or Linux, open **Settings → Plans & Limits → Antigravity** and enable **Antigravity IDE Usage**. The same switch covers CLI readings.',
        'Select **Refresh now**. Under **Models with active quotas**, find the model you plan to use. Read the percentage remaining and the reset time, when available.',
      ],
      figure: {
        src: import.meta.env.BASE_URL + 'screenshots/antigravity-weekly.png',
        width: 1480,
        height: 1388,
        alt: 'Gemini weekly quota and warning threshold controls in Antigravity settings.',
        caption: 'Sample Gemini reading in Agent Pulse. You can monitor quota with the weekly scheduler switched off.',
      },
    },
    {
      heading: 'Get a warning before Gemini runs out',
      paragraphs: [
        'Set **Cap warning** to 20% remaining as a starting point. If you tend to run several rounds of tests and revisions, raise the threshold so you have time to finish a review.',
        'For example, if Gemini shows 12% remaining and resets in 40 minutes, use that time to inspect the current diff. Check the meter again after the reset before starting the next change. A different model’s percentage won’t tell you how many Gemini prompts remain.',
      ],
    },
    {
      heading: 'Why does my quota say Starter or show a different balance?',
      bullets: [
        'Check the account in the IDE against the one shown by `agy usage`. A personal login and a work login can have different allowances.',
        'Compare the same model and time period. Check [Google’s Antigravity plans](https://antigravity.google/docs/plans) and your account settings for the plan and any AI credit overage options.',
        'If the account still shows Starter unexpectedly, check with Google before relying on paid capacity. A cap warning in Agent Pulse cannot disable overages or change your plan.',
      ],
    },
    {
      heading: 'Watching quota versus starting a new week',
      paragraphs: [
        `For a read-only check, leave the scheduler off. If you want Agent Pulse to send a short prompt when a fresh Gemini week becomes available, follow the [Antigravity weekly quota guide](${pageUrl('antigravity-free-weekly-quota')}).`,
      ],
    },
  ],
  faq: [
    {
      question: 'Can I check Antigravity quota with the IDE closed?',
      answer: 'Yes, if your signed-in Antigravity CLI provides usage data. Run `agy usage` first, then refresh the Antigravity panel in Agent Pulse.',
    },
    {
      question: 'Why is the reset time missing?',
      answer: 'Some readings include a remaining percentage without a reset timestamp. Refresh the panel and check the same model in Antigravity before assuming a reset date.',
    },
    {
      question: 'Does the quota watcher require an IDE extension?',
      answer: 'No. Agent Pulse is a separate desktop app. It can read usage from the running IDE or the signed-in CLI.',
    },
  ],
};

export default page;
