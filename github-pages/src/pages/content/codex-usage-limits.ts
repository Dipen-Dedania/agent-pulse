import { pageUrl } from '../links';
import type { SeoPage } from '../types';

const page: SeoPage = {
  slug: 'codex-usage-limits',
  group: 'guide',
  title: 'Codex Usage Limits and Resets Explained | Agent Pulse',
  description: 'Find your next Codex reset, check five-hour and weekly limits, and see when you can redeem a banked reset on a shared ChatGPT allowance.',
  eyebrow: 'CHATGPT (CODEX)',
  h1: 'When do my Codex usage limits reset?',
  lede: 'Open Usage in Codex and look for the reset time beside the allowance you’ve exhausted. If your plan shows both five-hour and weekly limits, you need room in both to continue on included usage.',
  updated: '2026-12-21',
  sections: [
    {
      heading: 'Which limit is stopping you?',
      paragraphs: [
        'Imagine your five-hour allowance has 35% left and refreshes at 3 pm. Your weekly allowance is empty until Friday. The 3 pm refresh gives you a full short window, but the weekly cap still blocks included usage until Friday.',
        'On [plans with shared ChatGPT and Codex usage](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits), work in ChatGPT can also bring the meter down while your editor is closed.',
      ],
      bullets: [
        '**Plus and Business Standard** have five-hour and weekly allowances. Check both reset times.',
        '**Pro 100, 200 and 500 and Business Premium** have a weekly shared allowance. Look for a separate notice if a particular model or feature stops working.',
      ],
    },
    {
      heading: 'Track your next reset on the desktop',
      steps: [
        'Sign in to the Codex CLI with the ChatGPT account you use for coding.',
        'In Agent Pulse, open **Settings → Plans & Limits** and turn on **ChatGPT (Codex) Subscription Usage**.',
        'Check the time and percentage remaining for each window your account reports. After a reset, select **Refresh now** and check the new times before starting a long task.',
      ],
    },
    {
      heading: 'When can I redeem a banked Codex reset?',
      paragraphs: [
        'In the Codex desktop app, open **Settings → Usage & billing**. If you have a banked reset, check its expiry and the allowances it covers before choosing **Redeem reset**. Agent Pulse displays usage windows. Manage resets in Codex.',
        'Under [OpenAI’s reset rules](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex), one covered allowance must have less than 80% remaining. In the final 48 hours before expiry, any covered allowance below 100% qualifies.',
        'For example, with 85% left in every window and three days until expiry, you need to wait. With the same usage and one day left, you can redeem it. Asking the assistant to redeem one has a stricter threshold of 10% or less remaining on a main window and requires the desktop setting.',
      ],
    },
    {
      heading: 'Planning around a reset',
      paragraphs: [
        `If you’re close to the cap, ask for a summary of the files changed, tests run and remaining work. That gives you a place to resume. See [how to make Claude Code and Codex sessions last longer](${pageUrl('maximize-claude-code-codex-sessions')}) for more ways to reduce repeat work.`,
      ],
    },
  ],
  faq: [
    {
      question: 'Is there a scheduled global Codex reset?',
      answer: 'OpenAI sometimes grants extra resets, but publishes no guaranteed schedule. Use the refresh time on your own account when planning work.',
    },
    {
      question: 'Why did my Codex reset time change?',
      answer: 'Redeeming a reset can start a new usage period. Recheck Usage after redemption, especially if you planned around an earlier weekly refresh.',
    },
    {
      question: 'Does a five-hour reset refill the weekly limit?',
      answer: 'No. Each period refreshes independently. If your weekly allowance is empty, the next five-hour refresh alone won’t restore included usage.',
    },
  ],
};

export default page;
