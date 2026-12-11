import type { SeoPage } from '../types';
import { homeAnchor, pageUrl } from '../links';

const page: SeoPage = {
  slug: 'maximize-claude-code-codex-sessions',
  group: 'guide',
  title: 'Get More from Claude Code and Codex Sessions | Agent Pulse',
  description: 'Make the most of Claude Code or Codex on your ChatGPT plan. Read your usage meters, save tokens on retries, and choose one more task before reset.',
  eyebrow: 'FIELD GUIDE',
  h1: 'How to get more from every Claude Code or Codex session',
  lede: 'Your next task is a refactor. Your usage window resets in 25 minutes. Is it worth starting? One useful move is to ask your agent for the regression test first. You get something you can review now, and the next session starts with a failing test that tells it exactly what to fix.',
  updated: '2026-12-11',
  sections: [
    {
      heading: 'Read the meter before you pick the task',
      paragraphs: [
        'Open Settings → Plans & Limits in Agent Pulse. For Claude Code, check both the five-hour meter and the weekly meter. If the week is nearly spent, a five-hour reset still leaves you with little room. [See how Claude resets work](' + pageUrl('claude-code-5-hour-limit-reset') + ').',
        'If you use Codex with your ChatGPT plan, look at the Codex meter. Agent Pulse shows the usage percentage and reset time for the windows your account reports. A percentage helps you judge how ambitious to be. It can’t tell you exactly how many tokens a refactor will take.',
      ],
    },
    {
      heading: 'Make the first prompt earn its tokens',
      paragraphs: [
        'Suppose a CSV import drops the last row. “Fix the importer” leaves the agent to find the entry point, reproduce the bug, and guess what success looks like. If you already know those details, give them to it.',
        'Try this prompt in Claude Code or Codex. “The CSV importer drops the final row when the file ends without a newline. Start in importCsv.ts. Add a failing test with a two-row input and assert that both rows are returned. Stop after running that test.”',
        'That stopping point buys you a decision. If the test reproduces the bug and you have room left, ask for the fix in the same session. If the test passes, check your example before spending another round of tokens on the wrong diagnosis.',
      ],
    },
    {
      heading: 'Keep one small task ready for the end of a window',
      paragraphs: [
        'Keep a short list of work you would genuinely want reviewed today. A regression test for a known bug, a CLI help example for a flag you just shipped, or a reproduction of a reported error can each stand on its own. Give each task a finish line so you can pick it up between larger changes.',
        'For Claude Code, you can turn on the optional reminder in Agent Pulse for windows about to reset with usage left. When it appears, pick a task from your list. If your weekly meter is low, save that capacity for the work you already have planned.',
      ],
    },
    {
      heading: 'Try it with your next coding session',
      paragraphs: [
        `[Download Agent Pulse for your desktop](${homeAnchor('download')}), open **Settings → Plans & Limits**, and check the reset time for the tool you’re using. Pick one task you’d like to finish before then. Agent Pulse is free and open source.`,
      ],
    },
  ],
};

export default page;
