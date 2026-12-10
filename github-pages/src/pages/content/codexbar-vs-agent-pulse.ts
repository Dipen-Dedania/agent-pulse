import type { SeoPage } from '../types';
import { pageUrl } from '../links';

const title = 'CodexBar vs Agent Pulse: Usage Tracking and Agent Alerts';

const page: SeoPage = {
  slug: 'codexbar-vs-agent-pulse',
  group: 'compare',
  title,
  h1: title,
  description:
    'Compare CodexBar and Agent Pulse on Windows, macOS and Linux. See how each displays usage limits and which alerts help when Claude Code needs permission.',
  eyebrow: 'COMPARE',
  lede:
    'Before a long coding session, you might want to know how much Claude or Codex quota you have left. Halfway through, you might want to know why the terminal has gone quiet. CodexBar puts provider limits and reset times within reach. Agent Pulse tracks usage too, and its desktop bubbles show when a coding agent needs you to act.',
  updated: '2026-12-10',
  screenshot: {
    file: 'usage.png',
    alt: 'Subscription usage meters in Agent Pulse Settings.',
  },
  sections: [
    {
      heading: 'What would interrupt your work?',
      paragraphs: [
        'Suppose you have 10% of a usage window left. Knowing when the window resets helps you decide whether to start a large refactor. CodexBar shows the windows available for each provider and offers quota notifications. On a Mac you can check the menu bar without leaving your editor. [CodexBar features](https://github.com/steipete/CodexBar#features)',
        'Now suppose Claude has plenty of quota, but is waiting for permission to edit a file. In Agent Pulse, the Claude Code hook turns its bubble blue as soon as the permission prompt appears. If you answer promptly, you can carry on quietly. If you leave the prompt open, Agent Pulse can send a desktop, Slack or Discord alert after a delay you choose.',
      ],
    },
  ],
  comparison: {
    competitor: 'CodexBar',
    rows: [
      { feature: 'Check remaining usage', agentPulse: 'Claude five-hour and weekly meters, Codex limits and reset times in Plans & Limits', them: 'Per-provider usage windows, reset countdowns and credits where available' },
      { feature: 'Know when to look again', agentPulse: 'Cap warnings, reset reminders and alerts when an agent is waiting for input', them: 'Quota notifications, upcoming Codex reset warnings and provider incident indicators' },
      { feature: 'Review costs', agentPulse: 'Local activity timeline with estimated API-equivalent costs', them: 'Local cost scans and provider spend or billing data where supported' },
    ],
    source: 'CodexBar features refer to the upstream project. Windows ports maintain their own feature lists. Reviewed 10 December 2026.',
  },
  afterSections: [
    {
      heading: 'Is Agent Pulse a CodexBar alternative for Windows?',
      paragraphs: [
        'Yes. Install the Agent Pulse Windows app if you want Claude and Codex usage meters and a floating indicator that stays visible over your editor. For a tray-based usage display, CodexBar’s maintainers link to two separate Windows projects. Win-CodexBar is a native Windows option. CodexBar for Windows provides a Windows tray interface and runs the upstream CLI through WSL2. [Win-CodexBar](https://github.com/nesszer/Win-CodexBar) · [CodexBar for Windows](https://github.com/hinneslung/CodexBar-for-Windows)',
        `To try Agent Pulse, sign in to Claude Code and open **Settings → Plans & Limits**. Check the five-hour meter and its reset time. Enable the Claude Code hook if you also want permission alerts. [Windows setup walkthrough](${pageUrl('claude-code-usage-tracker-windows')})`,
      ],
    },
    {
      heading: 'On macOS, choose where you want to look',
      paragraphs: [
        'CodexBar suits a Mac user who wants quota at the top of the screen. Give each provider its own menu-bar icon or combine them under one icon and switch between accounts and providers as needed. The upstream app runs on macOS 14 or later. [CodexBar for macOS](https://github.com/steipete/CodexBar#macos-app)',
        'Agent Pulse offers Mac downloads for Apple Silicon and Intel. Its bubbles sit over your other windows. If you run Claude Code and Codex side by side, you can leave both bubbles visible and see which agent is still working while you answer the other.',
      ],
    },
    {
      heading: 'On Linux, compare the desktop apps',
      paragraphs: [
        'CodexBar has a Qt desktop app for Wayland and X11. It uses the Linux CLI and offers usage and spending windows plus an optional tray icon. If your desktop environment hides tray icons, you can still open those windows directly. [CodexBar Linux installation guide](https://github.com/steipete/CodexBar/blob/main/Integrations/Linux/README.md)',
        'Agent Pulse ships as an AppImage. Use the bubble to see a waiting agent, or enable a desktop notification if you tend to work in another window. The screen-edge glow is available on Windows and macOS. On Linux, use the bubble, desktop notification or chat alert for that cue.',
      ],
    },
    {
      heading: 'Try a permission alert before you decide',
      steps: [
        'In Agent Pulse, open **Settings → Hooks**, install the Claude Code hook and enable its bubble. Start a fresh Claude Code session.',
        'Under **Settings → Bubble**, enable **Escalate when an agent waits for you** and **Desktop notification**. Leave the delay at 30 seconds for this test.',
        'In a scratch folder, ask Claude to create a file using a permission mode that prompts before edits. Switch windows while the prompt is open. Watch for a blue bubble immediately and a desktop notification after the delay. Once you approve the edit and Claude finishes the turn, the bubble turns amber.',
      ],
      paragraphs: [
        `If a reset countdown answers your question, CodexBar’s usage display is a good fit. If you regularly return to a terminal and find an unanswered permission prompt, try this Agent Pulse workflow. [Full notification walkthrough](${pageUrl('claude-code-notification-when-done')})`,
      ],
    },
  ],
};

export default page;
