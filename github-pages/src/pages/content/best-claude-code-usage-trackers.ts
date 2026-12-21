import { pageUrl } from '../links';
import type { SeoPage } from '../types';

const page: SeoPage = {
  slug: 'best-claude-code-usage-trackers',
  group: 'compare',
  title: 'Best Claude Code Usage Trackers for Your Workflow',
  description: 'Compare ccusage, CodexBar and Agent Pulse for Claude Code and Codex. Choose between terminal reports, menu bar reset timers and desktop permission alerts.',
  eyebrow: 'TRACKER COMPARISON',
  h1: 'Which Claude Code usage tracker fits your workflow?',
  lede: 'Choose ccusage to review token history, CodexBar to watch reset times in the Mac menu bar, or Agent Pulse to see usage and permission prompts while you work in another window.',
  updated: '2026-12-21',
  screenshot: { file: 'usage.png', alt: 'Claude Code subscription usage windows in Agent Pulse settings.' },
  sections: [
    {
      heading: 'What do you want to measure?',
      paragraphs: [
        'A token report can tell you which day saw the most activity. A subscription meter tells you whether you have enough allowance to keep working. You can’t reliably convert yesterday’s token count into today’s remaining percentage.',
        'We build Agent Pulse. This comparison uses the tools’ published features and our own app as of December 21, 2026. We looked at what each tool shows, where you see it and what you need to connect.',
      ],
    },
    {
      heading: 'ccusage for token and cost reports',
      paragraphs: [
        'If a refactor took most of the week, use [ccusage](https://ccusage.com/guide/) to compare daily totals or drill into sessions. It reads local logs, so it’s useful for reviewing work on the machine that ran it. Its [installation guide](https://ccusage.com/guide/installation) covers Windows, macOS and Linux.',
        'Choose it when you want a terminal report you can revisit. Treat cost estimates as a way to compare workloads. Your subscription invoice and remaining allowance come from the provider.',
      ],
    },
    {
      heading: 'CodexBar for menu bar reset times',
      paragraphs: [
        'On a Mac, [CodexBar](https://codexbar.app/) keeps provider usage windows and reset countdowns in the menu bar. It’s a good fit if your main question before opening the editor is whether Claude or Codex has more room.',
        `Check which data each provider supports. If you also need to know when a tool is waiting on you, see [CodexBar vs Agent Pulse](${pageUrl('codexbar-vs-agent-pulse')}).`,
      ],
    },
    {
      heading: 'Agent Pulse for usage and agent status',
      paragraphs: [
        'On Windows, macOS and Linux, Agent Pulse combines subscription meters with floating status bubbles. Connect the usage meter to see when your allowance refreshes. Install the Claude Code hook to see a blue bubble when a permission prompt interrupts a task.',
        `If you only need a weekly report, a terminal command involves less setup. If you often leave the editor while agents work, try the [Windows usage tracker walkthrough](${pageUrl('claude-code-usage-tracker-windows')}) or [set up multiple agents](${pageUrl('monitor-multiple-ai-coding-agents')}).`,
      ],
    },
  ],
  faq: [
    {
      question: 'What is the best Claude Code usage tracker for Windows?',
      answer: 'For terminal reports, ccusage supports Windows. For always-visible subscription meters and permission alerts, Agent Pulse has a Windows desktop app.',
    },
    {
      question: 'Can I track Claude Code and Codex together?',
      answer: 'Yes. CodexBar and Agent Pulse both support these providers. Check each account separately because Claude and Codex have independent usage windows.',
    },
    {
      question: 'Can I use ccusage alongside a desktop tracker?',
      answer: 'Yes. Use the desktop meter to decide when to start a task, then review local session history in ccusage to see where the tokens went.',
    },
  ],
};

export default page;
