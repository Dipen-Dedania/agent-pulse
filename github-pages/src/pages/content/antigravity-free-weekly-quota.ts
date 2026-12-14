import { homeAnchor } from '../links';
import type { SeoPage } from '../types';

const page: SeoPage = {
  slug: 'antigravity-free-weekly-quota',
  group: 'guide',
  title: 'Maximize Your Free Antigravity Quota | Agent Pulse',
  description: 'Start your Gemini week automatically in Google Antigravity, track your free quota, and get a reminder before unused capacity resets.',
  eyebrow: 'GOOGLE ANTIGRAVITY',
  h1: 'How to get more from Antigravity’s free weekly Gemini quota',
  lede: 'Your Gemini allowance refreshes on Monday, but you don’t open Antigravity until Thursday. If the reset clock waits for your first prompt, your next week starts three days later than it could have. Agent Pulse can send that first message for you.',
  updated: '2026-12-14',
  sections: [
    {
      heading: 'When starting early helps',
      paragraphs: [
        'Google gives free personal accounts a [weekly Antigravity quota](https://antigravity.google/docs/plans/). On an unused Gemini allowance, you may see the reset time keep moving forward, always seven days away. The first message can fix that date in place.',
        'Say you code on Thursdays and Fridays. If a Monday message starts the clock, you can use Gemini on Thursday and Friday and have another reset due the following Monday. If you already send a prompt as soon as your quota refreshes, you’re doing this yourself.',
        'Google sets the size of your allowance. The **Antigravity Weekly Scheduler** uses a little of it to ask Gemini to reply “OK” without using tools. The benefit is the earlier start date.',
      ],
    },
    {
      heading: 'Turn on the weekly scheduler',
      steps: [
        'Sign in to the Antigravity CLI. Run `agy --version` to check you have version 1.5.22 or later, then run `agy usage` to confirm the account and weekly quota.',
        `[Download Agent Pulse](${homeAnchor('download')}) and open **Settings → Plans & Limits**. Select **Antigravity** and turn on **Antigravity IDE Usage**.`,
        'Click **Refresh now**. Look for the line about the account signed in to Antigravity CLI. The scheduler needs that CLI reading to recognize a fresh week.',
        'Turn on **Antigravity Weekly Scheduler** below the usage panel. Keep Agent Pulse running so it can check for a fresh allowance.',
      ],
      figure: {
        src: import.meta.env.BASE_URL + 'screenshots/antigravity-weekly.png',
        width: 1480,
        height: 1388,
        alt: 'Agent Pulse settings with the Gemini weekly meter, notification thresholds and Antigravity Weekly Scheduler enabled at the bottom.',
        caption: 'Agent Pulse settings with sample usage data. The scheduler is the last switch, below Refresh now.',
      },
    },
    {
      heading: 'What to do with the rest of the week',
      paragraphs: [
        'In the example above, you have **72% left and four days to go**. That’s a good time to tackle a change that might take a few rounds of review. Save a smaller job, like adding a regression test for a bug you’ve already fixed, for the end of the week.',
        'Set **Cap warning** to 20% if you want a heads-up before starting another big change. Set **Use-it-or-lose-it nudge** to 50% for a reminder when a tracked quota has at least half left and resets within 30 minutes. Pick a task you can review in that time.',
      ],
    },
  ],
  faq: [
    {
      question: 'Why didn’t the scheduler send a message at 100%?',
      answer: 'The meter rounds percentages. Agent Pulse checks for a completely unused Gemini weekly allowance, a reset about seven days away and no exhausted Gemini quota. If you’ve already sent a message, the week may already be underway.',
    },
    {
      question: 'How do I know it worked?',
      answer: 'Look for **Weekly ping sent.** under the switch, then check the reset date. Agent Pulse makes at most one attempt in seven days, even if Gemini never confirms the reply. You can also check the account directly with `agy usage`.',
    },
  ],
};

export default page;
