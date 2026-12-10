import type { SeoPage } from '../types';
import { homeAnchor, pageUrl } from '../links';

const page: SeoPage = {
  slug: 'claude-code-notification-when-done',
  group: 'use-case',
  title: 'How to Set Up Claude Code Notifications | Agent Pulse',
  description:
    'Set up Claude Code desktop or Slack alerts for permission prompts. Test a waiting alert and see how the bubble changes when Claude finishes a turn.',
  eyebrow: 'CLAUDE CODE',
  h1: 'Get notified when Claude Code needs your permission',
  lede:
    'Agent Pulse shows a blue bubble when Claude Code needs your input. You can give yourself time to answer, then get a desktop or chat alert if Claude is still waiting. When Claude finishes a turn, the bubble turns amber.',
  updated: '2026-12-10',
  screenshot: {
    file: 'claude-code-notification-settings.png',
    alt: 'Agent Pulse Bubble settings with a 30-second delay, Desktop notification enabled, and the Add webhook button below.',
  },
  sections: [
    {
      heading: 'Connect Claude Code and choose an alert',
      steps: [
        `With Claude Code installed, [download Agent Pulse](${homeAnchor('download')}) for your operating system and open it. In **Settings → Hooks**, find **Claude Code** and select **Install Hook**. When the card shows **Hook Active**, switch on its bubble and start a fresh Claude Code session.`,
        'Open **Settings → Bubble** and scroll to **“Needs you” escalation**. Turn on **Escalate when an agent waits for you**. Leave **Escalate after** at its default of 30 seconds for the first test.',
        'Under **On escalation**, turn on **Desktop notification**. It starts off. Leave **Intensify the bubble** on if you also want a bell badge when the timer expires.',
        'For an optional chat alert, select **+ Add webhook**, choose **Slack** or **Discord**, and paste an incoming webhook URL for your chosen channel. Leave the webhook enabled and select **Send test**. Look for **Agent Pulse test** in that channel before trying a real permission prompt.',
      ],
    },
    {
      heading: 'Test a permission prompt',
      steps: [
        'Open Claude Code in a scratch folder using a permission mode that asks before edits. Try this prompt: “Create a file named notification-test.txt containing the word hello.” If your session already allows file creation, use another harmless action that normally asks you for approval.',
        'When Claude shows the permission prompt, leave it open. The bubble should turn blue. Switch to another window and let the full delay pass without answering or clicking the bubble.',
        'Look for **Claude Code needs you** on your desktop or in the channel you configured. Agent Pulse sends one escalation per wait. Return to Claude and answer the prompt to continue.',
      ],
    },
    {
      heading: 'See what happens when a turn finishes',
      paragraphs: [
        'In the same session, ask Claude to “Reply with just the word hello.” Once the reply finishes, look for the amber **Idle (active)** bubble. You can leave Claude there while you work. A finished turn does not start the permission-alert timer.',
      ],
    },
  ],
  faq: [
    {
      question: 'The bubble turned blue. Why didn’t I get a desktop alert?',
      answer:
        'Check that **Desktop notification** and **Escalate when an agent waits for you** are both on. Start a fresh permission request and leave it open for the full delay. Answering early or clicking the bubble cancels the timer. If the bell badge appears but the desktop alert is missing, check your operating system’s notification permissions and Do Not Disturb settings.',
    },
    {
      question: 'What gets sent to my Slack or Discord channel?',
      answer:
        'An escalation includes the tool name, the configured wait time and the task summary when one is available. Choose a channel where that information belongs. **Send test** sends a sample message so you can check the destination.',
    },
    {
      question: 'Can I see my usage limits in the bubble too?',
      answer: `Yes. The Claude bubble also shows the five-hour and weekly limits. See [Track Claude Code usage on Windows](${pageUrl('claude-code-usage-tracker-windows')}).`,
    },
  ],
};

export default page;
