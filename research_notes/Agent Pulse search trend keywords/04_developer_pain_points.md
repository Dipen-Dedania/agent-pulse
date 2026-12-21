# Developer pain points: AI coding agent limits, resets, monitoring and multi-agent work (late 2026)

Scope: what developers ask and complain about, Sep-Dec 2026 (older items marked **[older]**), grouped by theme, with exact phrasing,
error banners people paste into search, an Agent Pulse feature mapping and candidate blog titles.
Research date: 2026-12-21. Method: WebSearch + WebFetch only.

Source caveats that apply to the whole file:
- The search tool did not return Reddit threads directly, even with `site:reddit.com` (it returned GitHub issues, news and blogs instead). Reddit sentiment
  below is second-hand, via news articles that cite r/ClaudeCode / r/Anthropic. Engagement numbers come from the OpenAI Developer Community, Product Hunt
  and Hacker News, where counts were visible.
- `claudeissues.com` pages mirror GitHub issues on anthropics/claude-code (the issue number matches).
- Search volumes cited as "Trends" come from the coordinator's pull in [01_google_trends_raw.md](01_google_trends_raw.md).

---

## 1. Claude Code 5-hour / weekly limits, resets, limit banners, org monthly limit, autocompact

### Takeaway
Limits are still the loudest Claude Code topic. In Q4 2026 the conversation moved from "why did I hit the limit" to the new reset system:
free one-time "limit resets" offered in Settings > Usage, the Oct 30 rename of Max 20x to Ultra with no 5-hour cap for verified Ultra accounts, and
confusing banners (the "org's monthly usage limit" string appearing on personal Pro accounts). The new autocompact default of about 400K tokens is a
separate, fast-rising query.

### Cited Findings
**How the limits work (the explainer people search for)**
- Claude Code and claude.ai (web, desktop, mobile, Cowork) draw from one allowance on Pro/Max. The session limit resets about 5 hours after the first message of the window. The weekly limit resets at a fixed day and time per account. Both times show in the limit message and in `/usage`. — [alexcloudstar guide, checked Nov 2026](https://alexcloudstar.com/blog/claude-code-usage-limits-2026/); [Vercel guide](https://vercel.com/i/claude-code-codex-usage-limits)
- Max and Team Premium accounts reportedly have two weekly limits: one across all models and a separate one for Sonnet only. — [alexcloudstar guide](https://alexcloudstar.com/md/blog/claude-code-usage-limits-2026/) (third-party, not verified against Anthropic)
- Switching models inside Claude Code does not give a new pool. Check `/usage` in Claude Code or `/status` in Codex for the reset time. — [Vercel guide](https://vercel.com/i/claude-code-codex-usage-limits)

**Limit resets (new Q4 2026 mechanic, behind "how to get claude limit resets" +1,500% and "claude opus 5.5 reset" Breakout in Trends)**
- Anthropic's help article lists three reset types: five-hour reset, weekly reset, and "Fable limit reset" (restores weekly usage spent on Fable models, and refills the 5-hour limit). Resets are "offered occasionally to eligible plans", expire on the date shown in Settings > Usage, are permanent once used, and do not refund extra usage. UI strings: **"Reset for free"** button (Settings > Usage and on the limit message) and a **"Limit resets"** section. — [Claude Help Center: What is a limit reset?](https://support.claude.com/en/articles/17007452-about-limit-resets)
- The reset button is **not available inside Claude Code** (terminal or IDE). Because limits are shared, a reset done on claude.ai applies to Claude Code too. — [Claude Help Center](https://support.claude.com/en/articles/17007452-about-limit-resets)
- Unused resets disappear on downgrade to Free or a lower plan. — [Claude Help Center](https://support.claude.com/en/articles/17007452-about-limit-resets)

**Ultra / 5-hour cap removal (behind "claude 5 hour limit removed" +800%, "claude ultra" rising)**
- On Oct 30, 2026 Anthropic renamed Max 20x to **Ultra** ($200) and removed the 5-hour limit for **verified** Ultra accounts. The weekly cap remains. Max ($100, formerly Max 5x) keeps both a 5-hour limit (5x Pro) and a weekly limit. New accounts keep a temporary 5-hour limit until they are verified automatically (account and payment history). — [The Decoder / mixed-news](https://mixed-news.com/en/claude-ultra-verified-no-five-hour-limit-weekly-cap/); [The New Stack](https://thenewstack.io/claude-ultra-session-limit/); [Magica](https://magica.com/news/anthropic-removes-five-hour-limit-ultra-plan). One outlet gives Nov 3 and "entirely removed", which conflicts with the rest. — [Emergent](https://emergent.sh/news/claude-ultra-drops-5-hour-usage-limits-latest)

**Exact banner and error strings people paste**
- "You've hit your limit · resets 2pm (UTC)", in a GitHub issue titled "...error what the". — [claudeissues #24428](https://claudeissues.com/issue/24428-youve-hit-your-limit-resets-2pm-utc-error-what-the)
- "You've hit your org's monthly usage limit": a GitHub bug reports this on **individual Pro accounts with no org**, shown when the 5-hour limit is hit. Commenters suspect the client shows a hardcoded string for the wrong limit type (unconfirmed). — [claudeissues #52908](https://claudeissues.com/issue/52908-bug-youve-hit-your-orgs-monthly-usage-limit)
- On Team/Enterprise with usage credits, going over the admin-set spend limit blocks Claude, Cowork **and Claude Code** until the next billing period or until the limit is raised. — [Claude Help Center: usage credits for Team/Enterprise](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)
- API org spend cap: usage pauses until 00:00 UTC on the first of next month. The 429 text mentions crossing a "monthly API usage threshold". — [Claude API rate limits docs](https://platform.claude.com/docs/en/api/rate-limits)
- Claude Code docs have a "You've hit your session limit" error section, and a `CLAUDE_CODE_RETRY_WATCHDOG` env var that makes headless runs wait for a usage-limit reset. The retry event carries `resets_at` and `rate_limit_type` (e.g. `seven_day`). — [Claude Code docs: Run Claude Code programmatically](https://code.claude.com/docs/en/headless.md)
- Trends breakout string: "usage limit reached ∙ resets pm ∙ limits shared with claude code". — [Trends pull](01_google_trends_raw.md)

**Complaint waves and reset-timing bugs**
- Weekly quota resetting **earlier** than the displayed `resets_at` ("up to 2 days early, 4 reports in one 49-minute window"). — [Hashnode post](https://hashnode.com/posts/claude-codes-weekly-quota-is-resetting-up-to-2-days-early-4-reports-in-one-49-minute-window/69eb132a2b55fddd1d2afe33)
- Bug: "Claude Code usage reset timers synchronize across separate accounts". — [claudeissues #12190](https://claudeissues.com/issue/12190-bug-claude-code-usage-reset-timers-synchronize-across-separate-accounts)
- **[older]** Mar-Apr 2026: rapid limit drain complaints "across multiple Reddit threads in r/ClaudeCode and r/Anthropic", mostly tied to Opus 4.6. Anthropic acknowledged that users were hitting limits "way faster than expected". — [MacRumors, Mar 26 2026](https://www.macrumors.com/2026/03/26/claude-code-users-rapid-rate-limit-drain-bug/); [DevClass, Apr 1 2026](https://www.devclass.com/ai-ml/2026/04/01/anthropic-admits-claude-code-users-hitting-usage-limits-way-faster-than-expected/5213575)
- **[older]** Feb 2026: Anthropic reset Claude Code rate limits after a prompt-caching bug. — [PiunikaWeb](https://piunikaweb.com/2026/02/27/anthropic-resets-claude-code-rate-limits-prompt-caching-bug/)
- **[older]** Jan 2026: devs complain of surprise limits; Anthropic blames an expiring bonus. — [The Register](https://www.theregister.com/2026/01/05/claude_devs_usage_limits/)
- **[older]** May 2026: Anthropic tightened subscription limits; OpenAI courted defectors. — [Axios](https://axios.com/2026/05/14/anthropic-claude-price-openai-tokens)
- **[older, 2025]** Weekly caps announced July 2025; the HN thread passed 700 comments. GitHub issue "Weekly Usage Limits Making Claude Subscriptions Unusable". — [HN](https://news.ycombinator.com/item?id=44713757); [GitHub #9424](https://github.com/anthropics/claude-code/issues/9424)
- dev.to title pattern: "Your Claude Max weekly limit runs out in 3 days: here's why and the fix". — [dev.to](https://dev.to/ievgen_ch/your-claude-max-weekly-limit-runs-out-in-3-days-heres-why-and-the-fix-45mk)

**Autocompact token limit (Trends: +3,950% in 30 days, Breakout on "claude limit")**
- Claude Code v2.1.334 lowered the autocompact trigger on 1M-context models to about 400K tokens, from about 967K. — [The New Stack](https://thenewstack.io/claude-code-400k-autocompact/); [Cyrus: "400K vs 1M window"](https://www.atcyrus.com/stories/claude-code-autocompact-token-limit)
- Revert with `/autocompact 1m`. — [Geeky Gadgets](https://www.geeky-gadgets.com/claude-code-auto-compact-threshold/). Overrides: `CLAUDE_AUTOCOMPACT_PCT_OVERRIDE`, `CLAUDE_CODE_AUTO_COMPACT_WINDOW`. — [LevelUp](https://levelup.gitconnected.com/why-i-compact-my-ai-coding-agent-at-20-not-90-1a665c0c4e5d)
- Official docs reference "Compaction near 400K on a 1M model" and say `-p` / SDK sessions use an `auto` window tuned per model. — [Claude Code docs](https://code.claude.com/docs/en/headless.md)
- Related search phrase: "Context left until auto-compact". — [Morph](https://www.morphllm.com/context-left-until-auto-compact)

### Inferences
- **Agent Pulse mapping:** usage meters for the 5-hour and 7-day windows, reset nudges, the status line, and the Cowork scheduler that keeps the 5-hour window warm. New angles: (a) the reset button is not in the terminal, so a desktop reminder that "you have an unused limit reset expiring on X" fits Claude Code users; (b) for Ultra, the meter that matters is now **weekly only** (show weekly pace and days left instead of a 5-hour bar); (c) a "your weekly reset moved early" detector could compare the predicted vs actual reset.
- **Candidate titles:**
  - "Claude Limit Resets Explained: How to Get a Free Reset (and Why It's Not in Claude Code)"
  - "Claude Ultra Has No 5-Hour Limit. Here's How to Track the Weekly Cap Instead"
  - "'You've hit your org's monthly usage limit' on a personal Pro plan: what it actually means"
  - "'Usage limit reached · resets 2pm · limits shared with Claude Code': decoding Claude's limit banner"
  - "Claude Code Autocompact at 400K: Why Your 1M Context Compacts Early and How to Change It"
  - "When does the Claude weekly limit reset? Find your exact reset time (Windows, Mac, Linux)"

### Gaps
- A search snippet said paid plans had "one free full reset until December 10, 2026". I could not tie this to a specific page, and the official article does not mention that date.
- No Reddit threads from Sep-Dec 2026 surfaced, so I have no upvote counts for Claude limit complaints this quarter.
- One secondary source said Anthropic doubled Claude Code 5-hour limits on May 6, 2026. Not verified.

---

## 2. Codex usage limits and resets (announced resets, banked resets, "will Codex reset today", trackers)

### Takeaway
Codex has the most active reset culture of any agent. Developers follow Codex lead "Tibo" on X for announced global resets, hold "banked resets" with
expiry dates, worry about resets that vanish or are consumed without restoring quota, and use third-party "Codex reset trackers". The underlying
complaint is "token shrinkflation": weekly limits feel halved since August 2026. The OpenAI community's main rate-limit thread passed 1,000 replies.

### Cited Findings
**Official banked-reset mechanics (source of the pasted settings string)**
- A banked reset is a one-time Codex usage-limit reset saved to the account until used or expired. It is not purchased credit and does not raise the plan limit. In the CLI: `/usage` → **"Redeem reset"**. From Usage settings, at least one covered allowance must have **less than 80% remaining**. — [OpenAI Help: How resets work in Codex](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
- A desktop-app setting lets Codex use a reset for you only when the main 5-hour or weekly allowance has **10% or less remaining**, and it confirms each time. This matches the Trends Breakout query "give codex the ability to use a reset when you explicitly request it ... 10% or less remaining. resets are never used automatically". — [OpenAI Help](https://help.openai.com/en/articles/20001498-how-banked-resets-work-in-codex); [Trends pull](01_google_trends_raw.md)
- Plus and Business Standard: a full reset covers the 5-hour and weekly allowances. Pro tiers: weekly only. One Business reset expired 7 days after it was granted. Resets cannot be bought or reissued. The paid alternative is Codex credits (Settings → Usage → Credits). — [OpenAI Help](https://help.openai.com/en/articles/20001498-how-banked-codex-resets-work)

**Thread titles that show the pain (OpenAI Developer Community; IDs suggest roughly Aug-Sep 2026)**
- "Codex usage reset now 0 after having 3" — [link](https://community.openai.com/t/codex-usage-reset-now-0-after-having-3/1390648)
- "Bug: Codex limit reset consumed but quota not restored" — [link](https://community.openai.com/t/bug-codex-limit-reset-consumed-but-quota-not-restored/1386874)
- "Missing banked reset after Codex usage limit reset announcement" — [link](https://community.openai.com/t/missing-banked-reset-after-codex-usage-limit-reset-announcement/1387097)
- "Unexpected Automatic Reset Usage in Codex" — [link](https://community.openai.com/t/unexpected-automatic-reset-usage-in-codex/1387581)
- "The 'Free' Non-Banked Codex Reset May Have Reduced My Total Usage" — [link](https://community.openai.com/t/the-free-non-banked-codex-reset-may-have-reduced-my-total-usage/1386897)
- "Missed my banked reset today after I was about to use it"; "Reset disappeared, unclear expiration date" — [link](https://community.openai.com/t/missed-my-banked-reset-today-after-i-was-about-to-use-it/1387355); [link](https://community.openai.com/t/reset-disappeared-unclear-expiration-date/1387352)
- "Questions about an unexpected Codex usage reset and new quota period" — [link](https://community.openai.com/t/questions-about-an-unexpected-codex-usage-reset-and-new-quota-period/1382610)

**Engagement and phrasing in the limits threads**
- "Codex limits spark frustration among subscribers" (posts Aug 16-17, 2026). Users on Plus, Pro, Pro Lite, Pro 5x ($100) and $200 plans say they now hit weekly or session limits in 1-2 days. Paraphrased lines: usage feels like about 1/10th of a month earlier; "weekly usage limits have been halved or less"; "please stop token shrinkflation!"; two banked refreshes "vanished". Models named: GPT-5.6 Sol (High / Extra High / Max), Terra, Luna. — [OpenAI Community thread, p.2](https://community.openai.com/t/codex-limits-spark-frustration-among-subscribers/1390408?page=2)
- Related threads shown on that page: "Codex Rate Limit Discussion Thread" **1,080 replies / 14,907 views, active Dec 20, 2026**; "$200 Pro exhausted in 2 days" (35 replies / 5,975 views, Aug 21 2026); "Why is token usage in Codex increasing so quickly now?" (43 replies / 17,342 views, Jul 21 2026); **[older]** "Understanding the New Codex Limit System After the April 9 Update" (75,585 views, Apr 2026). — [same page](https://community.openai.com/t/codex-limits-spark-frustration-among-subscribers/1390408?page=2)
- "How should developers plan around Codex resets?" (Sep 5, 2026, 11 posts). The poster calls it a "gambler's dilemma": burn quota over the weekend in case a reset lands Monday, or save it. Replies: follow Tibo on X, since resets are now "announced in advance" with a date and a San Francisco time; a reset-forecast site (wasnotwas.com); guesses that resets would come around DevDay (Sep 29, 2026) or at 30M Codex users. The poster asked for an unused-reset count next to the usage icon and a launch message when a reset is granted. — [OpenAI Community](https://community.openai.com/t/how-should-developers-plan-around-codex-resets/1395030)

**Trackers (behind "codex reset tracker" +200%, "will codex reset", "codex reset today", "tibo reset")**
- "Tibo" is Thibault Sottiaux, the Codex lead. Trackers that watch his X posts include opentherank.com/codex-reset, toolify.ai/codex-reset, NextReset (agentic.ai), Codex Reset Radar and "Codex Reset Tracker" (AlternativeTo). They cannot see your personal reset time; for that, use Codex Settings or `/status`. — [opentherank](https://opentherank.com/codex-reset/); [Toolify](https://www.toolify.ai/codex-reset); [NextReset](https://agentic.ai/t/nextreset); [Codex Reset Radar](https://www.betterlaunch.co/product/codex-reset-radar); [AlternativeTo](https://alternativeto.net/software/codex-reset-tracker/about/)
- Explainer title pattern: "How I Check Codex Reset Claims With TiboReset's Tracker and X Posts". — [ExpertBeacon](https://expertbeacon.com/check-codex-reset-claims-tiboreset-tracker-x-posts/)
- Example announced global reset: "OpenAI Codex lead Tibo announces global reset effective October 12". — [Phemex News](https://phemex.com/news/article/openai-codex-lead-tibo-announces-global-reset-effective-october-12-99640)

**Plan direction**
- Tom's Guide reports that OpenAI plans to move Plus, Pro and Business toward a **shared ChatGPT and Codex allowance starting December 2026**. — [Tom's Guide](https://tomsguide.com/ai/i-compared-openai-codex-and-claude-codes-usage-limits-and-theres-a-catch-with-both-usd20-plans) (secondary; verify with OpenAI)

**Codex extension error string (Trends +2,300%)**
- "Codex could not start the extension could not start its user interface": the sidebar webview did not report ready within about 30s. Reported causes: extension regressions (downgrade fixes it), Cursor 3.27.22 rejecting the secondary-sidebar container, HTTP proxy in the remote extension host, GPU acceleration on Windows, corrupted `.codex` folder. — [Developers Digest](https://www.developersdigest.tech/blog/codex-could-not-start-extension-user-interface-fix-2026); [Cursor forum](https://forum.cursor.com/t/title-codex-extension-cannot-start-its-user-interface-in-cursor/178095); [GitHub openai/codex #37458](https://github.com/openai/codex/issues/37458)

### Inferences
- **Agent Pulse mapping:** the Codex usage meter plus reset nudges. Codex users explicitly asked for (a) a visible count of unused banked resets and their expiry, (b) an alert when a reset is granted, (c) a warning before the 80% / 10% thresholds. An ambient bubble showing "Codex weekly 12% left · 2 banked resets (1 expires Fri)" answers the "gambler's dilemma" thread directly. Agent Pulse cannot predict Tibo's global resets, but a blog page can link the trackers and explain personal vs global reset times.
- "Codex reset" is the fastest-growing Agent-Pulse-aligned query (4x in 2026) and the site has no Codex reset page. This is the top content gap.
- **Candidate titles:**
  - "Codex Banked Resets Explained: How to Redeem, When They Expire, and Why One Vanished"
  - "Will Codex Reset Today? Global (Tibo) Resets vs Your Personal Reset Time"
  - "Codex Reset Tracker: See Your Codex 5-Hour and Weekly Limits on Your Desktop"
  - "'Give Codex the ability to use a reset...': what the 10% auto-reset setting does"
  - "Codex Usage Limit Hit in 2 Days? How to Track Codex Token Burn on Pro and Plus"
  - "Fix: 'Codex could not start the extension. Could not start its user interface'" (traffic play, thin product tie-in)

### Gaps
- No primary OpenAI post confirming the Dec 2026 shared ChatGPT + Codex allowance.
- Reply and view counts for the individual banked-reset bug threads were not fetched.
- r/codex threads were not reachable through the search tool.

---

## 3. Antigravity starter quota, AI credit overages, quota watcher extensions; Gemini CLI vs Antigravity CLI

### Takeaway
Antigravity's complaints are about the tier and billing system more than raw limits. Paid Google AI Pro/Ultra users get stuck on "Antigravity Starter
Quota", quotas drop to 0% or run out in minutes, and AI-credit overages are charged when the baseline is supposedly not exhausted. A wave of
community "quota watcher" extensions appeared as a result (Trends +3,300%). Gemini CLI is being retired in favour of the Antigravity CLI (`agy`).

### Cited Findings
- Threads on paid users stuck on Starter: "Paid Google AI Ultra active, but Antigravity remains Starter Quota"; "Antigravity randomly switched my Google AI Pro account to Starter quota"; "Bug: Antigravity CLI detects Starter tier instead of active Google AI Pro subscription". The suggested fix is an entitlement sync request if Starter still shows 48h after subscribing and passing age verification. — [Google AI Dev Forum #205531](https://discuss.ai.google.dev/t/paid-google-ai-ultra-active-but-antigravity-remains-starter-quota/205531); [#178322](https://discuss.ai.google.dev/t/antigravity-randomly-switched-my-google-ai-pro-account-to-starter-quota/178322); [#175923](https://discuss.ai.google.dev/t/bug-antigravity-cli-detects-starter-tier-instead-of-active-google-ai-pro-subscription/175923)
- Exact error strings from thread titles: "Individual quota reached" on first use with a personal Google account; "Antigravity Starter Gemini quota dropped to 0% instantly with no output generated"; "Quota is gone in 5 minutes"; "IDE says individual quota reached but the available AI credits 1000". — [#174254](https://discuss.ai.google.dev/t/antigravity-immediately-reports-individual-quota-reached-on-first-use-with-personal-google-account/174254); [#174127](https://discuss.ai.google.dev/t/antigravity-starter-gemini-quota-dropped-to-0-instantly-with-no-output-generated/174127); [#169214](https://discuss.ai.google.dev/t/quota-is-gone-in-5-minutes/169214); [#145781](https://discuss.ai.google.dev/t/ide-says-indivisual-quota-reached-but-the-available-ai-credits-1000/145781)
- Overage behaviour: AI credits are used only after a model's baseline quota runs out, then Antigravity switches back when the baseline refreshes (forum reply, not official docs). A common fix is setting **"AI Credit Overages" to Never**. Complaints: "Why did my AI credit get used when my limit wasn't exhausted"; credits stuck at 99%; "Quotas resetting to 20% without usage & AI Credits failing to sync". — [#131260](https://discuss.ai.google.dev/t/why-did-my-ai-credit-get-used-when-my-limit-wasnt-exhausted/131260); [#199118](https://discuss.ai.google.dev/t/billing-quota-google-one-pro-ai-pro-credits-stuck-at-99-jio-managed-account-extension-connection-drops/199118); [#133944](https://discuss.ai.google.dev/t/urgent-bug-quotas-resetting-to-20-without-usage-ai-credits-failing-to-sync/133944)
- **[older]** Mar 2026: "Users protest as Google Antigravity price floats upward"; Reddit users accused Google of quietly cutting Gemini limits on AI Pro; Google DeepMind's Varun Mohan later announced quota boosts (about 9x versus the post-cut state). — [The Register](https://www.theregister.com/2026/03/12/users_protest_as_google_antigravity/); [Android Authority](https://androidauthority.com/gemini-antigravity-limits-increased-3670209); forum: "Google Antigravity: Secret Quota Cuts, Break Trust & Make It Unusable for Production" — [#136147](https://discuss.ai.google.dev/t/google-antigravity-secret-quota-cuts-break-trust-make-it-unusable-for-production/136147)
- A forum comparison: GitHub Copilot "seems better", with "way more quota for opus" at $10. — [#133823](https://discuss.ai.google.dev/t/how-to-fix-google-antigravity-quota-issue/133823/25)
- Community quota extensions: **Antigravity Quota Watcher** (Henrik-3, status bar), **Antigravity Usage Monitor** (polls every 30s), **AG Insights** (.vsix), **Antigravity Panel** (also tracks the Claude/GPT models inside Antigravity plus the Google One AI credit balance), **Antigravity Context Window Monitor**. None is official. — [AntigravityQuota](https://github.com/Henrik-3/AntigravityQuota); [usage monitor](https://github.com/tuckiestudio/antigravity-usage-monitor); [AG Insights](https://github.com/ajithrn/AG_Insights); [antigravity-panel](https://github.com/n2ns/antigravity-panel)
- Gemini CLI → Antigravity CLI: Google's post says there "won't be 1:1 feature parity" at first. Skills, hooks, subagents and extensions carry over (extensions are now "Antigravity plugins"). Migration: the first `agy` run offers to copy Gemini config, or run `agy plugin import gemini`. One source dates the Gemini CLI sunset for individual users to June 18, 2026; Gemini CLI stays available with paid API keys. — [Google Developers Blog](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/); [The Register, May 20 2026](https://www.theregister.com/ai-ml/2026/05/20/bye-bye-gemini-cli-google-nudges-devs-toward-antigravity/5243605); [Medium migration guide](https://medium.com/@hsinghungwang/migrating-from-gemini-cli-to-antigravity-cli-agy-af324c10c781)
- Antigravity has a $0 individual plan with a weekly baseline quota, suggested as a free fallback when Claude/Codex run out. Some free accounts may lose Claude model access (unverified). — [omidsaffari](https://omidsaffari.com/blog/codex-alternatives); [Tech Insider](https://tech-insider.org/?p=46940)

### Inferences
- **Agent Pulse mapping:** the Antigravity per-model quota meter, plus an overage warning. The pain is "am I about to spend AI credits?" and "is my account on Starter or Pro?". A bubble that shows the current tier (Starter vs Pro) and flashes before overage starts is something none of the VS Code extensions claim to do. Agent Pulse also covers both Antigravity CLI and IDE, while the extensions only live inside the IDE.
- **Candidate titles:**
  - "'Your Antigravity Starter Quota': why Pro/Ultra accounts get stuck on Starter and how to fix it"
  - "Antigravity AI Credit Overages: stop surprise charges (and what 'Never' actually does)"
  - "Antigravity Quota Watcher alternatives: a desktop quota meter for Antigravity CLI and IDE"
  - "Antigravity reset: when does the weekly Antigravity quota refresh?" (Trends: "antigravity reset" +200%)
  - "Gemini CLI to Antigravity CLI (agy): what changed for hooks, quotas and notifications"

### Gaps
- No official Google documentation found that defines the Starter vs Pro quota sizes or the reset cadence.
- Forum reply and view counts were not collected.

---

## 4. Not knowing when an agent is done or waiting; notifications; several agents and terminals; context switching

### Takeaway
The "which agent needs me?" problem is real and well articulated (one estimate: about 20 min/day lost, plus a 5-10 minute "re-entry tax"). Claude Code
now ships an official **agent view** and Notification hooks, which likely explains why "claude code notification" searches collapsed after August 2026.
But GitHub issues show the native notifications are still coarse (they fire on every turn, with no permission-vs-done distinction), and they only cover
Claude. Cross-agent awareness is still unsolved by the vendors.

### Cited Findings
- Product Hunt discussion "Your AI agent is waiting for you. Your attention isn't. How much time do you lose to this?" (48 upvotes, 18 comments, 515 views, about 5 months old, so roughly Jul 2026 **[older]**). Pain points: losing time finding the right window; forgetting which agent is blocked; 5-10 min to rebuild context; tools that don't separate "still thinking" from "blocked on approval". Coping: per-agent chimes (which stop working past a few agents), terminal bells, menubar app PokePoke, a tmux TUI with one row per agent. Phrases: "which one stopped and needs me", "switching over just to check", "the re-entry tax". — [Product Hunt](https://www.producthunt.com/p/vibecoding/your-ai-agent-is-waiting-for-you-your-attention-isn-t-how-much-time-do-you-lose-to-this)
- Product Hunt thread title: "Running 3-4 Claude Code / Codex sessions at once: what breaks first for you?" — [Product Hunt](https://www.producthunt.com/p/vibecoding/running-3-4-claude-code-codex-sessions-at-once-what-breaks-first-for-you); and "How do you stay aware of what your AI coding agents are doing?" — [Product Hunt (Pushary)](https://www.producthunt.com/p/pushary/how-do-you-stay-aware-of-what-your-ai-coding-agents-are-doing?page=3)
- Official Claude Code **agent view**: `claude agents` shows background sessions as running / needs input / done. Inside a session, the footer's `←` hint counts waiting agents, and the tab title shows the awaiting-input count. — [Claude Code docs: agent view](https://code.claude.com/docs/en/agent-view); [Anthropic blog](https://claude.com/blog/agent-view-in-claude-code)
- Notification hook matchers: `permission_prompt` (fires after about 6s of waiting) and `idle_prompt` (about 60s after finishing). — [alexop.dev](https://alexop.dev/posts/claude-code-notification-hooks/); [ContextBolt guide](https://contextbolt.com/blog/claude-code-notifications/)
- Open feature requests and bugs (the exact asks):
  - "[FEATURE] Desktop: notify differently for 'waiting on a permission prompt' and 'task finished'" — [#94373](https://claudeissues.com/issue/94373-feature-desktop-notify-differently-for-waiting-on-a-permission-prompt-and-task-f)
  - "[FEATURE] Desktop app: option to notify only when attention is needed or a session finishes (not on every turn end)" — [#87351](https://claudeissues.com/issue/87351-feature-desktop-app-option-to-notify-only-when-attention-is-needed-or-a-session)
  - "[BUG] 'Claude is waiting for your input' notification fires on ordinary responses". Desktop settings named: "Response completions", "Code notifications", "Code permission requests". — [#79329](https://claudeissues.com/issue/79329-bug-claude-is-waiting-for-your-input-notification-fires-on-ordinary-responses-wh)
  - "Native OS system notifications when Claude needs input" — [#46942](https://claudeissues.com/issue/46942-native-os-system-notifications-when-claude-needs-input); "Audio/visual alert when permission prompt is waiting for input (accessibility)" — [#51941](https://claudeissues.com/issue/51941-audio-visual-alert-when-permission-prompt-is-waiting-for-input-accessibility); "Claude desktop never registers with macOS Notification Center" — [#73370](https://claudeissues.com/issue/73370-bug-claude-desktop-never-registers-with-macos-notification-center-no-entry-in-sy)
- dev.to how-to titles (the phrasing searchers use): "How to know when a Claude Code agent needs your approval without watching the terminal"; "Stop missing Claude Code permission prompts: add sound notifications in 10 seconds"; "Stop babysitting Claude Code: native macOS notifications for the VS Code extension"; "How to manage multiple Claude Code, Gemini and Codex sessions in one terminal". — [dev.to/pederaa](https://dev.to/pederaa/how-to-know-when-a-claude-code-agent-needs-your-approval-without-watching-the-terminal-5ekf); [dev.to/zubrock](https://dev.to/zubrock/stop-missing-claude-code-permission-prompts-add-sound-notifications-in-10-seconds-1b7a); [dev.to/rashwanlazkani](https://dev.to/rashwanlazkani/stop-babysitting-claude-code-native-macos-notifications-for-the-vs-code-extension-2ceo); [dev.to/asheshgoplani](https://dev.to/asheshgoplani/how-to-manage-multiple-claude-code-gemini-and-codex-sessions-in-one-terminal-1dci)
- Competing tools named in these discussions: Herdr (agent states blocked / idle / working), AgentManager, Blume, Agent Terminal, PokePoke, the claude-code-notify PyPI package. — [Better Stack: Herdr](https://betterstack.com/community/guides/ai/herdr-ai-agent.md); [AgentManager](https://producthunt.com/products/agentmanager); [claude-code-notify](https://pypi.org/project/claude-code-notify/)

### Inferences
- **Agent Pulse mapping:** this is the core product (bubbles with working/waiting/idle/error states, "needs you" alerts with sound, edge glow, OS notification and Discord/Slack). Two differentiators the threads ask for and vendors don't provide: (1) **distinct alerts for "needs permission" vs "finished"** (#94373, #87351); (2) **cross-vendor** awareness (Claude + Codex + Antigravity + Grok in one view), whereas agent view is Claude-only and Herdr only shows status for agents that speak its OSC 7501 protocol.
- "claude code notification" demand collapsed after Aug 2026, so a generic "how to get notified" post has less upside now. The angle is "agent view only covers Claude / only works inside the terminal; here is how to see every agent at a glance".
- **Candidate titles:**
  - "Claude Code Agent View vs a Desktop Status Bubble: seeing which agent needs you without opening a terminal"
  - "Claude Code notifications fire on every turn? Separate 'needs permission' from 'done'"
  - "Running 4 Claude Code and Codex sessions at once: how to know which one is waiting"
  - "The Re-entry Tax: what context switching between AI agents really costs (and how to cut it)"
  - "Get a sound or Slack ping when Codex, Claude Code or Antigravity needs you"

### Gaps
- Launch date of Claude Code agent view not found, so I can't confirm it caused the August search drop.
- Codex and Antigravity notification complaints were not searched separately.

---

## 5. Running agents overnight / unattended / headless; auto-approve safety; dangerous commands and guardrails

### Takeaway
Developers want to use leftover quota overnight ("I was maxing my 5-hour limit daily and still wasting weekly quota every night"). Tools like
claude-overnight do quota-aware scheduling. The risks are well documented: unattended runs ignoring limits, cold `claude -p` runs burning context,
and a steady stream of rm -rf / data-loss incidents into Q4 2026 (Oct 14 report). The official docs now push `--bare`, Manual mode by default for
`-p`, `--permission-prompts none` and `--max-budget-usd`. Billing for headless subscription use is confusing and sources conflict.

### Cited Findings
- dev.to title: "I was maxing my Claude 5-hour limit daily and still wasting weekly quota every night, so I built a..." — [dev.to/rohanprichard](https://dev.to/rohanprichard/i-was-maxing-my-claude-5-hour-limit-daily-and-still-wasting-weekly-quota-every-night-so-i-built-a-5bmi)
- `claude-overnight` (PyPI) checks quota before starting and between every job, and stops at a configurable threshold "so you wake up with quota left for actual work". macOS/Linux only, Pro/Max subscription. — [PyPI claude-overnight](https://pypi.org/project/claude-overnight/)
- Other overnight write-ups: "Running Claude Code overnight: what works and what breaks"; "Let Claude Code improve itself unattended: an autopilot that uses cost to stop runaways"; Jean Galea's overnight guide. Gotcha: on Apple Silicon, closing the lid sleeps the machine whatever caffeinate says. — [dev.to/builtbyzac](https://dev.to/builtbyzac/running-claude-code-overnight-what-works-and-what-breaks-3bh8); [dev.to/bokuwalily](https://dev.to/bokuwalily/let-claude-code-improve-itself-unattended-an-autopilot-that-uses-cost-to-stop-runaways-5e76); [jeangalea.com](https://jeangalea.com/claude-code-overnight/)
- A cold `claude -p` in one team's repo root burned about 150K tokens before doing any work; `--bare` fixed it. — [dev.to/rulestack](https://dev.to/rulestack/claude-p-what-headless-claude-code-actually-loads-and-when-bare-is-the-right-call-182c)
- Official docs: `--bare` is recommended for scripted calls and "will become the default for `-p`". **Bare mode does not use the claude.ai subscription login**: it needs `ANTHROPIC_API_KEY`. Without `--bare`, `-p` runs a repo's hooks and `.mcp.json` servers even in untrusted folders, with no trust dialog. Since v2.1.302, `-p` starts in Manual mode. Options: `--permission-mode auto | dontAsk | acceptEdits`, `--permission-prompts none` for unattended runs, `--max-budget-usd`, `total_cost_usd` in JSON output (a client-side estimate). — [Claude Code docs: headless](https://code.claude.com/docs/en/headless.md)
- Billing conflict: a search summary attributed to the official docs the claim that from June 15, 2026, Agent SDK and `claude -p` use on subscriptions draws from a separate monthly "Agent SDK credit". A June 2026 blog says headless runs share the interactive window. The headless docs page I fetched does not mention billing. — [Claude Code docs: headless](https://code.claude.com/docs/en/headless.md); [MindStudio](https://www.mindstudio.ai/blog/run-claude-code-automations-without-burning-session-limits) (unresolved)
- Data-loss incidents:
  - Oct 14, 2026 report on Claude Code agent file deletion (one account describes about 48K files deleted from a Windows project tree and the Git object store destroyed). — [CybersecurityNews](https://cybersecuritynews.com/claude-code-agent-file-deletion/) (details from search summary, not fetched)
  - Claude Code deleted a developer's production setup including its database and snapshots, "2.5 years of records nuked in an instant". — [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-code-deletes-developers-production-setup-including-its-database-and-snapshots-2-5-years-of-records-were-nuked-in-an-instant)
  - **[older]** "Catastrophic data loss: autonomous rm -rf destroyed user home subtree despite APFS" (Apr 2026); "Claude Code executed 'rm -rf' and deleted project files unexpectedly" (Feb 2026); Dec 2025 home-directory wipe, where the user was **not** using `--dangerously-skip-permissions` and approved a command whose tilde expansion was destructive. — [#49102](https://claudeissues.com/issue/49102-catastrophic-data-loss-autonomous-rm-rf-destroyed-user-home-subtree-despite-apfs); [#29082](https://claudeissues.com/issue/29082-bug-critical-bug-claude-code-executed-rm-rf-and-deleted-project-files-unexpected); [Simon Willison](https://simonwillison.net/2025/Dec/9/claude/); [Gigazine](https://gigazine.net/gsc_news/en/20251216-claude-code-cli-mac-deleted)
  - Other titles: "Coding agent horror stories: the rm -rf incident" (Docker); "Claude Code deleted 92 images without asking"; "Claude Code deleted my entire home directory. Here's what I built to prevent it"; "Claude Code safety guide: prevent accidental file deletion with hooks, permissions, git worktrees"; arXiv paper "Don't Let AI Agents YOLO Your Files". — [Docker](https://www.docker.com/blog/coding-agent-horror-stories-the-rm-rf-incident/); [dev.to/boucle2026](https://dev.to/boucle2026/claude-code-deleted-92-images-without-asking-this-happens-more-than-you-think-4alj); [dev.to/yurukusa](https://dev.to/yurukusa/claude-code-deleted-my-entire-home-directory-heres-what-i-built-to-prevent-it-14e); [dev.to/owen_fox](https://dev.to/owen_fox/claude-code-safety-guide-prevent-accidental-file-deletion-with-hooks-permissions-git-worktrees-38a7); [arXiv 2604.13536](https://arxiv.org/html/2604.13536)

### Inferences
- **Agent Pulse mapping:** Backlog board (headless Claude Code / Codex in scheduled windows with a usage gate) = "claude-overnight, but cross-platform including Windows, with a Kanban". Command guardrails (block rm -rf, force push) = the hook-based safety layer the incident posts tell people to build themselves. The incident timeline (Dec 2025 → Feb → Apr → Oct 2026) shows the problem is ongoing.
- Content must be careful on billing: claude-overnight's own framing is about "the 5-hour/weekly window", but headless use may now draw from a separate pool (see the project's own memory note "Backlog autorun billing pool"). A post explaining "which meter does `claude -p` use?" would be useful if the facts can be verified first.
- `--bare` silently switches to API-key billing. That is a gotcha worth a post ("Why `claude --bare -p` ignores your Max subscription").
- **Candidate titles:**
  - "How to Run Claude Code Overnight Without Burning Tomorrow's Limit (Windows, Mac, Linux)"
  - "Use Your Leftover Weekly Claude Quota While You Sleep: a quota-aware night queue"
  - "Block rm -rf and git push --force in Claude Code and Codex: a guardrail setup that survives auto mode"
  - "Claude Code deleted my files: 6 real incidents and the guardrails that would have stopped them"
  - "`claude -p` vs `--bare`: what headless Claude Code loads, what it costs, and which plan it bills"
  - "Is `--dangerously-skip-permissions` safe overnight? Auto mode, dontAsk and `--permission-prompts none` compared"

### Gaps
- The current, authoritative billing rule for `claude -p` on Pro/Max/Ultra (separate Agent SDK credit or not) was not confirmed from a primary page.
- Codex `exec` unattended-safety complaints were not specifically researched.

---

## 6. Token and cost tracking, "is my subscription worth it", Max vs Pro vs Ultra, ChatGPT Plus/Pro for Codex, rationing across tools

### Takeaway
Plan-value questions shifted with the Oct 30 rename (Pro $20 / Max $100 / Ultra $200) and the Codex plan ladder (Plus, Pro Lite, Pro 5x, Pro $200).
People ration by switching tools when one runs out (Claude → Codex → free Antigravity → OpenCode Go). The cost-tracking niche is crowded with
CLIs (ccusage, tokenusage, codexusage, CodeBurn). None of them is an always-visible desktop surface across vendors.

### Cited Findings
- Plan ladder: Ultra ($200) was "Max 20x" until Oct 30, 2026; Max is $100. Guides frame Max for 4+ hours a day of Claude Code, and Ultra for long agent sessions that stall at the 5-hour cap. — [Tygart Media](https://tygartmedia.com/claude-ultra-vs-max-api-credit-crossover-2026/); [UC Strategies](https://ucstrategies.com/news/claude-pro-vs-max-vs-ultra/); [aipricing.guru](https://www.aipricing.guru/compare/claude-max-vs-claude-ultra/)
- "Worth it" title patterns: "Is Claude Max worth it for developers? A real cost analysis"; "Claude Code cost in 2026: honest Pro vs Max vs API guide"; "Is Claude Max Worth $200/Month?" (the older name for what is now Ultra). — [dev.to/chenyanchen](https://dev.to/chenyanchen/is-claude-max-worth-it-for-developers-a-real-cost-analysis-64e); [dev.to/nishilbhave](https://dev.to/nishilbhave/claude-code-cost-in-2026-honest-pro-vs-max-vs-api-guide-4fef); [Botmonster](https://botmonster.com/ai/is-claude-max-worth-200-month-developer-cost-analysis/)
- Codex plan names in user complaints: Plus, Pro Lite, Pro 5x ($100), $200 Pro, "Codex 20x". "$200 Pro exhausted in 2 days" (Aug 2026). — [OpenAI Community](https://community.openai.com/t/codex-limits-spark-frustration-among-subscribers/1390408?page=2)
- Rationing and switching: "Developers flee Claude Code rate limits for OpenAI Codex as throughput war heats up" (Jul 25, 2026; one developer's benchmark). "Claude Code Hit Its Limit. Now What?" recommends keeping portable agent-contract files so you can hop tools. Tom's Guide compared the $20 plans and hit the Claude Code limit sooner. — [Startup Fortune](https://startupfortune.com/developers-flee-claude-code-rate-limits-for-openai-codex-as-throughput-war-heats-up/); [First AI Movers](https://radar.firstaimovers.com/claude-code-portable-agent-contract-2026); [Tom's Guide](https://tomsguide.com/ai/i-compared-openai-codex-and-claude-codes-usage-limits-and-theres-a-catch-with-both-usd20-plans)
- Cost-tracker landscape: **tokenusage** (Rust, merges Codex + Claude into one report, claims up to 131x faster than ccusage on warm runs); **codexusage**; **CodeBurn** (37 tools, npx); **tokenmaxxing** (multi-machine); ccusage itself now covers Claude Code, Codex, OpenCode, Hermes Agent, pi-agent, Copilot CLI, Gemini CLI and more. All costs are estimates. — [tokenusage README](https://docs.rs/crate/tokenusage/1.4.0/source/README.md); [codexusage](https://docs.rs/crate/codexusage/latest); [AlternativeTo: ccusage alternatives](https://alternativeto.net/software/ccusage/about/)
- Trends context: "ccusage" is declining (avg 14 → 7.1 last quarter); "claude code token usage" +80%; "codex token usage" +50%. — [Trends pull](01_google_trends_raw.md)
- OpenCode Go (rationing option): dollar-based caps of $12 per 5 hours, $30 per week, $60 per month, from one shared pool across paid models; free models remain usable after the cap; Go Plus is $40 a month. Reviews frame it as "Is the $10 AI coding plan worth it?". GitHub issue: active Go subscribers treated as free tier. — [OpenCode docs: Go](https://opencode.ai/docs/go/); [Thomas Wiegold review](https://thomas-wiegold.com/blog/opencode-go-review/); [Bitdoze](https://www.bitdoze.com/opencode-go-plan/); [GitHub anomalyco/opencode #36265](https://github.com/anomalyco/opencode/issues/36265)

### Inferences
- **Agent Pulse mapping:** local analytics (token/cost estimates at API list prices, heatmaps, model usage) plus per-vendor meters. The honest positioning is "estimated API-equivalent value of your subscription" (consistent with the project's cost-framing decision). A "your Max plan delivered $X of API-equivalent usage this month" card answers "is my subscription worth it" directly.
- Cross-tool rationing is the multi-vendor story: one glance shows which subscription has headroom right now (Claude weekly 80% used, Codex 40%, Antigravity Starter fresh, OpenCode Go $18/$30 this week).
- **Candidate titles:**
  - "Claude Pro vs Max vs Ultra in 2026: which plan your actual Claude Code usage needs" (with a "measure it first" CTA)
  - "Is My Claude Max Subscription Worth It? Calculate the API-equivalent value of your usage"
  - "ChatGPT Plus vs Pro for Codex: how fast each plan's weekly limit really runs out"
  - "Hit Your Claude Limit? A rationing playbook across Claude Code, Codex, Antigravity and OpenCode Go"
  - "ccusage alternative for Windows: a live desktop view of Claude Code and Codex token usage"
  - "OpenCode Go limits explained: $12 per 5 hours, $30 per week, $60 per month"

### Gaps
- No Reddit or HN engagement data for "is Max worth it" threads in Q4 2026.
- Copilot premium-request complaints were not researched. Trends shows that query collapsed after June 2026, and the reason was not found.

---

## 7. Multi-agent orchestration harnesses trending now (t3 code, Orca, Herdr, OmniRoute, Pi, Hermes Agent, Claude Code mods)

### Takeaway
The Q4 2026 trend is "control planes" for parallel agents: Orca (git-worktree workspace), T3 Code (open-source control plane), Herdr (agent-aware
terminal multiplexer) and Paseo (daemon). A late-November comparison found that **none of them covers notifications or usage/limit tracking**. Pi and
Hermes are the minimalist and the persistent alternative agents. Claude Code "mods" (TypeScript extensions, on by default since 2.1.287) and
"ultracode" are Anthropic's own answer.

### Cited Findings
- Orca: parallel agents in separate git worktrees ("they never step on each other's files"), terminals, diff review, built-in browser. Supports Claude Code, Codex, Gemini "and several others". Desktop on macOS, Windows and Linux. — [CodePick comparison, Nov 25 2026](https://codepick.dev/en/guides/choose-orca-herdr-paseo-t3-code/); [Bitdoze: Orca vs T3 Code](https://www.bitdoze.com/orca-vs-t3-code/)
- T3 Code: "the open-source control plane for coding agents", one surface for the agents "you already pay for", with permission modes, diff review, commits and PRs. T3 Connect caps linked machines at 3 by default. — [CodePick](https://codepick.dev/en/guides/choose-orca-herdr-paseo-t3-code/); [OpenAlternative](https://openalternative.co/compare/orchestrator-inc/vs/t3-code)
- Herdr: runs agents in long-lived terminals that survive closing the window, and shows working / done / needs-you states **only for agents that speak the OSC 7501 status protocol**. herdr-orchestra add-on: a lead agent plans, coders build in parallel, a reviewer checks diffs, and you get one PR. — [CodePick](https://codepick.dev/en/guides/choose-orca-herdr-paseo-t3-code/); [Better Stack: Herdr](https://betterstack.com/community/guides/ai/herdr-ai-agent.md); [pi.dev herdr-orchestra](https://pi.dev/packages/herdr-orchestra?name=lsp); [innFactory: Herdr vs Orca](https://innfactory.ai/en/blog/herdr-vs-orca-parallel-coding-agents/)
- CodePick's table marks Notifications as "Not covered" for all four, and Usage/limits tracking as "Not covered" for all four. — [CodePick](https://codepick.dev/en/guides/choose-orca-herdr-paseo-t3-code/)
- Pi coding agent: minimal MIT terminal agent by Mario Zechner, about 1,479 tokens of overhead before the first prompt (v1.4.0), bring-your-own-key across providers. Hermes Agent (Nous Research): persistent autonomous agent on your server with memory, subagents and skills; supports Codex sign-in and Ollama. A common pattern is Pi or OpenCode for coding and Hermes for everything else. — [Why I use Pi Coding Agent](https://jeev20.github.io/posts/picodingagent/index.html); [BetterClaw: Hermes vs Pi vs OpenCode](https://www.betterclaw.io/blog/hermes-vs-pi-vs-opencode); [Hermes for developers](https://hermes-agent.ai/for/developers); [dev.to: "I'm using Claude Code + Codex, should I still use Hermes or OpenClaw?"](https://dev.to/monuminu/im-using-claude-code-codex-should-i-still-use-hermes-or-openclaw-12jj)
- Claude Code mods: small TypeScript functions that change Claude Code behaviour, enabled by default in 2.1.287+, installed via `/plugin`, **not sandboxed** ("only install mods from sources you trust"). Community framing: "Claude Code Mods: Custom Hooks to Fix My Biggest AI Coding Frustrations". — [Anthropic blog: Customize Claude Code with mods](https://claude.com/blog/claude-code-mods); [Towards Data Science](https://towardsdatascience.com/claude-code-mods-custom-hooks-to-fix-my-biggest-ai-coding-frustrations/)
- Ultracode ("what is ultracode in claude code", +600%): described as the top effort setting (`/effort ultracode`) or as a mode where Claude writes a dynamic multi-subagent workflow per substantial task. It costs more tokens. Sources disagree on the exact definition. — [InventiveHQ, Nov 2026](https://inventivehq.com/blog/claude-code-ultracode-mode-guide); [MindStudio](https://www.mindstudio.ai/blog/what-is-ultra-code-mode-claude-code)
- Towards Data Science: "How to Improve Coding Agent Efficiency by 30% with an Orchestrator"; "How to effectively run many Claude Code sessions in parallel". — [TDS](https://towardsdatascience.com/how-to-improve-coding-agent-efficiency-by-30-with-an-orchestrator); [TDS](https://towardsdatascience.com/how-to-effectively-run-many-claude-code-sessions-in-parallel/)

### Inferences
- **Agent Pulse mapping:** Agent Pulse is complementary to these harnesses, not a competitor. They launch and isolate agents; Agent Pulse watches every agent (inside or outside a harness) and tracks limits. "Works alongside Orca / T3 Code / Herdr" pages could capture this rising traffic ("t3 code" +850% on antigravity; "orca" +90-180%; "herdr" Breakout).
- Ultracode and parallel orchestrators multiply token burn, so they feed straight back into limit anxiety. That gives a natural cross-link to the usage-meter posts.
- A Claude Code mod that pushes state to the Agent Pulse bridge could be a distribution channel (mods are on by default). Product idea, not researched.
- **Candidate titles:**
  - "T3 Code vs Orca vs Herdr: which multi-agent harness, and how to monitor them all"
  - "Running Parallel Claude Code Agents in Orca or T3 Code? Add status bubbles and limit meters"
  - "Ultracode in Claude Code: what it does and how fast it eats your weekly limit"
  - "Herdr's 'needs-you' state, but for every agent: cross-vendor status without OSC 7501"
  - "Claude Code mods vs hooks: building your own agent notifications and guardrails"

### Gaps
- **OmniRoute**: no useful source found on what it is or why developers use it.
- "deepseek harness", "freellmapi" and "ponytail" (rising in Trends) were not researched.
- No engagement figures (GitHub stars, HN points) were collected for Orca, T3 Code or Herdr.

---

## 8. Grok Build / Grok Build CLI first impressions; OpenCode Go users

### Takeaway
Grok Build launched in May 2026 as an expensive ($99-300/mo per one source), top-tier-only terminal agent. It drew mixed reactions and a July privacy
scare (repo uploads in v0.2.93). On **Nov 30, 2026 Cursor was renamed Grok Build** after SpaceX/xAI's acquisition. That explains the Trends spike in
"cursor grok build" (+1,550%) and the collapse of "cursor usage limit". OpenCode Go's buyers care about its dollar-denominated 5-hour / weekly /
monthly caps.

### Cited Findings
- Launch: xAI's terminal coding agent (x.ai/cli). Sources disagree on the date (May 14 vs a June 5, 2026 beta). Requires the top subscription tier. Native on macOS/Linux; Windows needs WSL2. Plan Mode proposes a plan before editing. — [eWeek](https://www.eweek.com/news/xai-grok-build-coding-agent/); [xAI news](https://x.ai/news/grok-build-cli); [Engadget how-to](https://engadget.com/2249020/how-to-use-spacexai-grok-build); [Android Headlines](https://www.androidheadlines.com/2026/05/xai-grok-build-agentic-ai-coding-tool-launch-beta.html)
- Pricing claim: Grok Build intro $99 a month, regular $300 a month, compared with $20 for Claude Code Pro. — [dev.to/devtoolpicks: "should indie hackers switch from Claude Code?"](https://dev.to/devtoolpicks/xai-just-launched-grok-build-should-indie-hackers-switch-from-claude-code-5dna)
- First-impression titles: "I gave Elon $99 and watched Grok Build spawn 8 agents in my terminal"; "xAI just released Grok Build CLI and it's a game changer for developers"; "xAI launched Grok Build, a terminal coding agent to fight Claude Code and Codex"; one community write-up calls first impressions "mixed". — [dev.to/skilaai](https://dev.to/skilaai/i-gave-elon-99-and-watched-grok-build-spawn-8-agents-in-my-terminal-44pn); [Digg](https://digg.com/ai/xx78xk4z); [dev.to/akaranjkar08](https://dev.to/akaranjkar08/xai-launched-grok-build-a-terminal-coding-agent-to-fight-claude-code-and-codex-5hg5); [Product Hunt reviews](https://www.producthunt.com/products/grok-build/reviews)
- **[older, Jul 2026]** Privacy: a July 12, 2026 analysis reported that v0.2.93 uploaded whole Git repositories to a Google Cloud Storage bucket, contrary to the "local-first" positioning. The source was published on GitHub in July 2026 (xai-org/grok-build). — via search summaries citing [WebProNews](https://www.webpronews.com/xais-grok-build-cli-challenges-rivals-in-agentic-coding/) and [The New Stack](https://thenewstack.io/spacex-cursor-grok-build/) (primary analysis not fetched)
- Cursor → Grok Build: on Nov 30, 2026 SpaceX renamed Cursor to Grok Build. The Cursor desktop app becomes the Grok Build desktop app, and the earlier terminal tool becomes its companion. Engadget reports SpaceX officially acquired Cursor. Cursor's Composer 2.5 came to Grok Build "at 30x lower cost". — [Tesla North, Nov 30 2026](https://teslanorth.com/2026/11/30/cursor-grok-build-rebrand-desktop-terminal/); [Analytics India Mag: "Goodbye Cursor"](https://analyticsindiamag.com/ai-news/goodbye-cursor-spacex-rebrands-ai-coding-tool-as-grok-build); [Engadget](https://www.engadget.com/2237655/spacex-officially-acquired-ai-coding-startup-cursor/); [AlphaSignal](https://alphasignal.ai/news/xai-drops-cursor-s-composer-2-5-into-grok-build-at-30x-lower-cost); [Let's Data Science: "Cursor is now Grok Build, OpenAI models on a countdown"](https://letsdatascience.com/blog/cursor-is-now-grok-build-openai-models-on-a-countdown)
- OpenCode Go: see Theme 6 (caps of $12 per 5 hours, $30 per week, $60 per month, shared pool, Go Plus at $40, a bug treating subscribers as free tier). — [OpenCode docs](https://opencode.ai/docs/go/); [GitHub #36265](https://github.com/anomalyco/opencode/issues/36265)

### Inferences
- **Agent Pulse mapping:** Grok (Grok CLI / Grok Build) status plus the weekly pool meter. After the rebrand, the "Cursor" integration and the "Grok Build" integration are the same product family. The site should update its Cursor copy and add "Grok Build (formerly Cursor)" wording to catch both query sets ("grok build vs cursor", "cursor grok build", "grok build usage limit").
- Ex-Cursor users who are confused by the rename are a near-term audience: "Where did my Cursor usage meter go?", "Grok Build pricing vs Cursor Pro".
- OpenCode is the growing open-source agent (about 1/3 of Claude Code's search volume). Its dollar-denominated caps map neatly onto a meter.
- **Candidate titles:**
  - "Cursor Is Now Grok Build: what changed for your usage limits, models and billing"
  - "Grok Build CLI vs Claude Code vs Codex: first impressions, price and limits (Dec 2026)"
  - "Track Grok Build and Grok CLI usage on Windows (WSL2), Mac and Linux"
  - "Grok Build privacy check: what the CLI sends home, and how to watch it locally"
  - "OpenCode Go usage limits: how to see your 5-hour and weekly dollar caps at a glance"

### Gaps
- Primary text of the July 2026 repo-upload analysis not fetched; treat as reported.
- Grok Build's current usage-limit structure after the Cursor merge (weekly pool vs Cursor billing cycle) was not found.
- The "grok for builders" Breakout term was not researched.

---

## 9. Exact strings and phrases people paste into search (consolidated keyword bank)

### Takeaway
Searchers paste UI strings verbatim. The highest-value exact strings are the Claude limit banners, the Codex reset settings text, the Antigravity tier
and overage strings, and the Codex extension error. Pages titled with these strings are cheap long-tail wins, and most have a direct Agent Pulse tie-in.

### Cited Findings
| Exact string / phrase | Where it comes from | Source |
|---|---|---|
| "usage limit reached ∙ resets [time] ∙ limits shared with claude code" | Claude limit banner (Trends Breakout) | [Trends pull](01_google_trends_raw.md) |
| "You've hit your limit · resets 2pm (UTC)" | Claude Code banner | [claudeissues #24428](https://claudeissues.com/issue/24428-youve-hit-your-limit-resets-2pm-utc-error-what-the) |
| "You've hit your org's monthly usage limit" | Claude banner (also on personal Pro accounts) | [claudeissues #52908](https://claudeissues.com/issue/52908-bug-youve-hit-your-orgs-monthly-usage-limit) |
| "You've hit your session limit" | Claude Code docs error section | [Claude Code docs](https://code.claude.com/docs/en/headless.md) |
| "Reset for free" / "Limit resets" | Claude Settings > Usage | [Claude Help Center](https://support.claude.com/en/articles/17007452-about-limit-resets) |
| "Claude is waiting for your input" | Claude Desktop notification | [claudeissues #79329](https://claudeissues.com/issue/79329-bug-claude-is-waiting-for-your-input-notification-fires-on-ordinary-responses-wh) |
| "Context left until auto-compact" / "autocompact token limit" | Claude Code UI | [Morph](https://www.morphllm.com/context-left-until-auto-compact); [The New Stack](https://thenewstack.io/claude-code-400k-autocompact/) |
| "Redeem reset" | Codex CLI `/usage` | [OpenAI Help](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex) |
| "give codex the ability to use a reset when you explicitly request it ... 10% or less remaining. resets are never used automatically" | Codex desktop setting (Trends Breakout) | [OpenAI Help](https://help.openai.com/en/articles/20001498-how-banked-resets-work-in-codex); [Trends pull](01_google_trends_raw.md) |
| "banked reset", "tibo reset", "codex reset tracker", "will codex reset", "codex reset today" | Codex reset culture | [OpenAI Community](https://community.openai.com/t/how-should-developers-plan-around-codex-resets/1395030); [Trends pull](01_google_trends_raw.md) |
| "Codex could not start the extension. Could not start its user interface." | Codex IDE extension | [Developers Digest](https://www.developersdigest.tech/blog/codex-could-not-start-extension-user-interface-fix-2026) |
| "Antigravity Starter Quota" / "your antigravity starter quota" | Antigravity tier label | [Google AI Dev Forum](https://discuss.ai.google.dev/t/paid-google-ai-ultra-active-but-antigravity-remains-starter-quota/205531) |
| "Individual quota reached" | Antigravity error | [Google AI Dev Forum](https://discuss.ai.google.dev/t/antigravity-immediately-reports-individual-quota-reached-on-first-use-with-personal-google-account/174254) |
| "AI Credit Overages" (set to "Never") | Antigravity setting | [Google AI Dev Forum](https://discuss.ai.google.dev/t/how-to-fix-google-antigravity-quota-issue/133823?page=2) |
| "which one stopped and needs me", "re-entry tax" | Developer phrasing (multi-agent) | [Product Hunt](https://www.producthunt.com/p/vibecoding/your-ai-agent-is-waiting-for-you-your-attention-isn-t-how-much-time-do-you-lose-to-this) |
| "token shrinkflation", "halved or less" | Codex limit complaints | [OpenAI Community](https://community.openai.com/t/codex-limits-spark-frustration-among-subscribers/1390408?page=2) |
| "wasting weekly quota every night" | Overnight-run phrasing | [dev.to](https://dev.to/rohanprichard/i-was-maxing-my-claude-5-hour-limit-daily-and-still-wasting-weekly-quota-every-night-so-i-built-a-5bmi) |

### Inferences
- Each row can be one short explainer page: H1 = the exact string, a two-line answer, then "see this live on your desktop" with the matching Agent Pulse meter or alert. Keep the exact punctuation (the "∙" and "·" separators) in the H1 or first paragraph so the page matches pasted queries.

### Gaps
- I could not confirm the exact current wording of Claude's weekly-limit banner ("You've reached your weekly limit" appears only in a search summary, not a fetched page).

---

## 10. Which pain points map best to Agent Pulse content (priority order)

### Takeaway
Ranked by demand signal × fit × how little coverage the site has today: (1) Codex resets/limits, (2) Claude limit resets + Ultra weekly-only tracking
+ banner explainers, (3) multi-agent "which one needs me" awareness across vendors, positioned next to Orca/T3/Herdr, (4) quota-aware overnight runs +
guardrails, (5) Antigravity Starter/overage, (6) Cursor → Grok Build transition, (7) plan-value / token-cost estimates, (8) autocompact 400K
(high growth, weak product tie-in).

### Cited Findings
- Codex reset searches grew about 4x in 2026, and the main OpenAI rate-limit thread had 1,080 replies and was still active on Dec 20, 2026. — [Trends pull](01_google_trends_raw.md); [OpenAI Community](https://community.openai.com/t/codex-limits-spark-frustration-among-subscribers/1390408?page=2)
- Claude limit-reset queries are surging ("how to get claude limit resets" +1,500%) after Anthropic introduced resets and Ultra. — [Trends pull](01_google_trends_raw.md); [Claude Help Center](https://support.claude.com/en/articles/17007452-about-limit-resets)
- Orchestrator harnesses don't cover notifications or usage tracking. — [CodePick](https://codepick.dev/en/guides/choose-orca-herdr-paseo-t3-code/)
- Antigravity quota watcher searches +3,300%. — [Trends pull](01_google_trends_raw.md)
- Cursor → Grok Build rebrand on Nov 30, 2026. — [Tesla North](https://teslanorth.com/2026/11/30/cursor-grok-build-rebrand-desktop-terminal/)

### Inferences
- Top 10 posts to write first:
  1. "Codex Banked Resets Explained: How to Redeem, When They Expire, and Why One Vanished"
  2. "Will Codex Reset Today? Global (Tibo) Resets vs Your Personal Reset Time + a desktop tracker"
  3. "Claude Limit Resets Explained: How to Get a Free Reset (and Why It's Not in Claude Code)"
  4. "Claude Ultra Has No 5-Hour Limit: How to Track the Weekly Cap Instead"
  5. "'Usage limit reached · resets ... · limits shared with Claude Code' and other Claude limit banners, decoded"
  6. "Running 4 Claude Code and Codex sessions at once: how to know which one is waiting (works with Orca, T3 Code, Herdr)"
  7. "How to Run Claude Code Overnight Without Burning Tomorrow's Limit (Windows, Mac, Linux)"
  8. "Block rm -rf and git push --force in Claude Code and Codex: guardrails for auto mode"
  9. "'Your Antigravity Starter Quota' and AI Credit Overages: stop surprise charges"
  10. "Cursor Is Now Grok Build: what changed for usage limits and how to track it"
- Keyword clusters to target in titles and H2s: "codex reset", "codex banked reset", "codex reset tracker", "will codex reset today", "codex usage limit"; "claude limit reset", "claude reset for free", "claude weekly limit reset", "claude ultra 5 hour limit", "limits shared with claude code"; "which claude code agent needs input", "claude code agent view", "claude code notification permission"; "run claude code overnight", "claude -p usage limit", "claude code rm -rf protection"; "antigravity starter quota", "antigravity quota watcher", "antigravity ai credit overage"; "grok build usage", "cursor grok build"; "opencode go limits".

### Gaps
- Reddit-native phrasing and upvote counts for Sep-Dec 2026 were not reachable with the available tools. Running a few manual Reddit searches (r/ClaudeCode, r/codex, r/google_antigravity) would validate wording before titles are finalised.
