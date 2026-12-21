import { pageUrl } from '../links';
import type { SeoPage } from '../types';

const page: SeoPage = {
  slug: 'monitor-multiple-ai-coding-agents',
  group: 'use-case',
  title: 'Monitor Multiple AI Coding Agents at Once | Agent Pulse',
  description: 'Monitor Claude Code, Codex and other coding agents on Windows, macOS or Linux. See who needs approval and set a desktop alert for long waits.',
  eyebrow: 'MULTI-AGENT WORKFLOWS',
  h1: 'How to monitor multiple AI coding agents at once',
  lede: 'Keep a small status bubble for each coding tool over your editor. When Claude Code pauses for permission while Codex runs tests, you can see which terminal needs attention without cycling through them all.',
  updated: '2026-12-21',
  screenshot: { file: 'bubbles.png', alt: 'Floating Agent Pulse status bubbles for multiple coding tools.' },
  sections: [
    {
      heading: 'Connect Claude Code and Codex',
      steps: [
        'Open **Settings → Hooks** in Agent Pulse. Select **Install Hook** for Claude Code and Codex. When each card shows **Hook Active**, enable its bubble.',
        'Start a fresh session in each tool. Ask Claude Code to summarize a module and Codex to run an existing test in a different project.',
        'Drag the bubbles beside your editor. Watch each tool as it starts work and finishes its turn. Repeat the setup for other supported tools you use.',
      ],
    },
    {
      heading: 'Decide which window to open first',
      bullets: [
        '**Blue** means the agent needs input. Open that session first and review the request before approving it.',
        '**Amber** means the agent is idle. After a turn ends, read the result and check the tests before treating the task as complete.',
        '**Still working?** Leave that session in the background. Check the timeline if you need to reconstruct what happened while you were away.',
      ],
      paragraphs: [
        'For longer tasks, open **Settings → Bubble** and enable **“Needs you” escalation** with a desktop notification. A 30-second delay gives you time to answer nearby prompts quietly.',
      ],
    },
    {
      heading: 'Using a workspace manager such as Herdr or T3 Code',
      paragraphs: [
        'Keep your workspace manager for opening projects and switching sessions. Agent Pulse listens for events from supported tools. To check whether your launcher passes those events through, run a short prompt inside it and watch the bubble. If it stays idle, repeat in a standalone terminal.',
        `A bubble identifies a tool. If you run three Claude Code sessions, keep your workspace tabs for telling those projects apart. For a walkthrough, [test a Claude Code permission alert](${pageUrl('claude-code-notification-when-done')}).`,
      ],
    },
    {
      heading: 'Check capacity before assigning another task',
      paragraphs: [
        `An idle agent can still be out of quota. Open **Plans & Limits** to check [Codex reset times](${pageUrl('codex-usage-limits')}), [Antigravity model quotas](${pageUrl('antigravity-quota-watcher')}) or [Cursor billing-cycle usage](${pageUrl('cursor-grok-build-usage')}) before starting another run.`,
      ],
    },
  ],
  faq: [
    {
      question: 'Can I monitor AI coding agents on Windows?',
      answer: 'Yes. Agent Pulse runs on Windows, macOS and Linux. Install the hooks for the coding tools you use on that machine.',
    },
    {
      question: 'Where do agent events go?',
      answer: 'Hooks send events to a local bridge on your computer. For local alerts, use desktop notifications and leave Slack and Discord webhooks off. Usage meters can contact the provider to refresh account data.',
    },
  ],
};

export default page;
