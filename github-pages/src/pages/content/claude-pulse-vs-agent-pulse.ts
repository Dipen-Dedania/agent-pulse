import type { SeoPage } from '../types';
import { pageUrl } from '../links';

const title = 'Claude Pulse vs Agent Pulse: Permission Alerts and Remote Approvals';
const upstream = 'https://github.com/nikitadoudikov/claude-pulse';

const page: SeoPage = {
  slug: 'claude-pulse-vs-agent-pulse',
  group: 'compare',
  title,
  h1: title,
  eyebrow: 'COMPARE',
  description:
    'See how Claude Pulse handles tool approvals from your phone and how Agent Pulse flags waiting agents on Windows, macOS and Linux.',
  updated: '2026-12-10',
  lede:
    'Claude Code asks permission to edit a file while you’re away from the terminal. Claude Pulse can put that decision on your phone. Agent Pulse can tell you which agent is waiting, then let you review the edit in the original session. Which fits depends on where you want to make the decision.',
  sections: [
    {
      heading: 'Approve the edit from your phone with Claude Pulse',
      paragraphs: [
        `The project compared here is [nikitadoudikov/claude-pulse](${upstream}). With its Claude Code permission hook installed and the dashboard running, a tool request can appear as an approval card. You can review the request in the local browser dashboard or in the optional macOS notch overlay.`,
        `For phone approvals, configure an ntfy topic and subscribe to it on your phone. The notification lets you allow or deny the pending request. If you miss the approval window, Claude Code falls back to its terminal prompt. Anyone with access to an unprotected topic may see requests and respond, so review the project’s topic access settings before enabling this for work. [Phone approval setup](${upstream}#approve-tools-from-the-dashboard-and-your-phone)`,
      ],
    },
    {
      heading: 'Find the waiting agent with Agent Pulse',
      paragraphs: [
        'Suppose Claude Code is editing a file and Codex is running tests in another terminal. With both hooks and bubbles enabled, Claude’s bubble turns blue when it needs permission. You can still see Codex working. Return to the Claude Code session to inspect the proposed edit and answer the prompt.',
        `If you want a reminder, enable **Desktop notification** under **Settings → Bubble → “Needs you” escalation**, or add a Slack or Discord webhook. With the default 30-second delay, answering in ten seconds clears the timer. Leaving Claude waiting sends one alert through each enabled channel. The chat message identifies the agent and can include its task summary. You give permission in Claude Code. [Try the permission-prompt walkthrough](${pageUrl('claude-code-notification-when-done')})`,
      ],
    },
  ],
  comparison: {
    competitor: 'Claude Pulse',
    rows: [
      { feature: 'Where you see a waiting session', agentPulse: 'Floating desktop bubbles on Windows, macOS and Linux', them: 'Local browser dashboard and optional macOS notch overlay' },
      { feature: 'What you can do from your phone', agentPulse: 'Receive a Slack or Discord reminder to return to the session', them: 'Allow or deny a pending Claude Code tool call through ntfy' },
      { feature: 'When you come back later', agentPulse: 'Review activity by tool and project in the Pulse Timeline', them: 'Review the activity heatmap, search past sessions and recover transcripts from local logs' },
    ],
    source: 'Claude Pulse details are based on the nikitadoudikov/claude-pulse documentation. Reviewed 10 December 2026.',
  },
  afterSections: [
    {
      heading: 'Choose based on the interruption you want to handle',
      paragraphs: [
        'If you step away from your desk and want a Claude Code job to continue as soon as you approve an edit, Claude Pulse’s phone approval flow fits that workflow. Its session search is also useful when you remember a filename but have forgotten which conversation touched it.',
        'If you stay at your desk while several coding agents work, Agent Pulse gives you a visible cue to switch back to the right one. You can leave chat alerts off during a short task, or turn them on when you expect to be away long enough to miss a prompt.',
      ],
    },
  ],
};

export default page;
