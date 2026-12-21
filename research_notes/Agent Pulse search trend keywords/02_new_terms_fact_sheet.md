# New AI product names and limit/reset mechanics in Q4 2026 Google Trends: fact sheet for Agent Pulse blog posts

Researched 2026-12-21 with WebSearch/WebFetch only. Official vendor pages are preferred and labelled. Where only trade press or community posts exist, that is stated. "AP relevance" lines say how each term relates to Agent Pulse (AP) features: status monitoring, usage limits/resets, notifications, guardrails, multi-agent.

## Q1. Anthropic terms (Claude Duet, Claude Ship, Claude Ultra, ultracode, Claude Code mods, Opus 5.5 / Fable resets, "5 hour limit removed", autocompact spike) and current Claude limit and reset rules

### Takeaway
Most rising Claude queries trace to five Q4 2026 events: Opus 5.5 (Sep 22) came with a free "limit reset". Claude Code mods arrived Oct 1. Claude Duet, a proactive agent app, launched Oct 21. On Oct 30 the Max 20x plan was renamed **Ultra**, and verified Ultra accounts lost the 5-hour limit. On Dec 1, Claude Code v2.1.334 cut the default autocompact point on 1M-context models from about 1M to about 400K tokens. The 5-hour limit was removed **only for verified Ultra accounts**. Pro and Max still have 5-hour plus weekly limits. Claude Code now waits through a limit and resumes on its own after the reset.

### Cited Findings

**Claude Duet** (Anthropic's proactive agent app; not a coding tool)
- Research preview opened October 21, 2026. Anthropic calls it "a new app where Claude works as a proactive agent" that checks in, completes tasks, keeps working while you are away, and asks before acting. A December 10, 2026 update says it has left research preview. — [Anthropic: Introducing Claude Duet](https://claude.com/resources/articles/claude-duet)
- Platforms are **iOS, Android and claude.ai**. The official page lists no Mac or Windows desktop app. It is available on Pro, Max, Ultra and Team "with no waitlist" in supported countries, but not in the EEA, UK or Switzerland. It is built around Claude Opus 5.5. — [Anthropic](https://claude.com/resources/articles/claude-duet)
- At launch it was a waitlist preview for US Pro and Max subscribers, with invites in waves via claude.com/product/claude-duet, and not on Team or Enterprise. — [9to5Mac, Oct 21, 2026](https://9to5mac.com/2026/10/21/anthropic-takes-on-chatgpt-dots-and-meta-muse-with-claude-duet)
- Duet uses **the same usage limits as the rest of Claude**. Background checks count toward them, and larger tasks take more model turns. — [Anthropic](https://claude.com/resources/articles/claude-duet). Background work could mean users hit limits "sooner than with chat alone." — [9to5Mac](https://9to5mac.com/2026/10/21/anthropic-takes-on-chatgpt-dots-and-meta-muse-with-claude-duet)
- Press frames it as a professional/work agent: "a proactive AI agent for professionals". — [SiliconANGLE, Oct 22, 2026](https://siliconangle.com/2026/10/22/anthropic-introduces-claude-duet-a-proactive-ai-agent-for-professionals/). Press also positions it against OpenAI Dots, Meta Muse and "Instinct". — [CXOToday](https://cxotoday.com/ai/claude-duet-anthropics-riposte-to-meta-muse-openai-dots-and-instinct/)
- A "Claude Duet promotional credit" help article exists. — [Claude Help Center](https://support.claude.com/en/articles/18518702-claude-duet-promotional-credit) (contents not fetched)

**Claude Ship** (PR agents for GitHub; Team/Enterprise)
- "Claude Ship is a set of agents that help get your team's GitHub pull requests ready to merge". It has three parts. **Code Review** posts severity-ranked inline findings and is GA. **PR Steward** pushes fixes for failing checks, conflicts and review comments, and is in public beta. **Claude Approvals** checks PRs against a `.claude/approvals.yml` policy and is in public beta. — [Claude Code docs: Claude Ship](https://code.claude.com/docs/en/claude-ship)
- It runs on Team and Enterprise only and is not available with Zero Data Retention, HIPAA or customer-managed keys. Each agent bills on tokens through org **usage credits, separately from plan included usage**. Locally, `/ship` in Claude Code gives a review and fixes on your own PR. — [Claude Code docs](https://code.claude.com/docs/en/claude-ship)
- **GitLab is not supported.** The hosted agents are GitHub-only. GitLab's Claude integrations (GitLab Duo Agent Platform, Claude Code in GitLab CI/CD) are separate products. — [Claude Code docs](https://code.claude.com/docs/en/claude-ship); [GitLab marketplace listing](https://claude.com/marketplace/agents-products/gitlab); [GitLab blog](https://about.gitlab.com/blog/claude-code-and-gitlab/)
- Launch coverage: [InfoWorld](https://www.infoworld.com/article/4252505/anthropic-launches-claude-ship-extending-ai-assisted-development-to-pull-request-approvals.html); [The New Stack](https://thenewstack.io/anthropic-claude-ship-approvals/). The exact launch date was not confirmed; a third-party post dated Dec 3, 2026 discusses it. — [SpotDev](https://www.spotdev.co.uk/blog/claude-ship-pr-review-approval-agents)
- "Ship your first managed agent" is probably Anthropic's separate **Managed Agents** API product (server-hosted agents with a managed sandbox), not Claude Ship. This is not verified against an Anthropic page in this research; see Gaps.

**Claude Ultra plan** (renamed Max 20x)
- Changelog dated **Oct 30, 2026**: Max 20x is renamed Ultra, and subscribers move "automatically with no price change". **Ultra is $200/month** (web) and "includes 10 times the Pro plan's usage every week". It has "no five-hour limit for verified accounts. If your account isn't verified yet, a temporary limit applies." **Max is $100/month** with "five times Pro's usage every five hours and every week". Both include Claude Code. — [Claude changelog: Ultra plan](https://claude.com/changelog/ultra-plan)
- Verification happens automatically from account and payment history; adding a phone number does not count. If Settings > Usage shows no "Current session" bar, the account is verified. Ultra has a weekly limit across all models **plus a separate weekly limit for Fable**. It is sold monthly only. — [Help Center: What is the Ultra plan?](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)
- **"Claude Ultra 6 months free"** comes from the **Claude for Open Source** program, not a public promo. Approved open-source maintainers and contributors get six months of Ultra (about $1,200 at list price). The program launched as six months of Max 20x before the rename. — [FourWeekMBA](https://fourweekmba.com/ai-anthropic-offers-free-claude-ultra-to-open-source-developers/); [aiera.blog](https://aiera.blog/claude-ultra-free-for-6-months/); [HotUKDeals](https://www.hotukdeals.com/deals/claude-6-months-of-claude-max-20x-free-for-open-source-developers-and-more-4985192). The eligibility thresholds (e.g. 500+ dependent repos) come from secondary sources only.
- "google ai ultra vs claude max" is a comparison query: Google AI Ultra is Google's top consumer plan and gets Antigravity's highest quota (see Q5). No dedicated source compared the two.

**"claude 5 hour limit removed"**
- True only for **verified Ultra accounts**, rolling out in stages from Oct 30, 2026. The Help Center says "Verified Ultra accounts don't have a five-hour limit." Max ($100) keeps a 5-hour limit, and the weekly limit stays on all plans. — [Claude changelog](https://claude.com/changelog/ultra-plan); [Help Center](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan); [Online Tech Tips](https://www.online-tech-tips.com/anthropic-claude-code-five-hour-limit-removed-ultra/); [Crypto Briefing](https://cryptobriefing.com/anthropic-removes-five-hour-limit-ultra/)
- Earlier and separate: on about May 6, 2026, Anthropic **doubled** Claude Code 5-hour limits for Pro, Max, Team and Enterprise and dropped the peak-hours reduction. It did not remove them. — [Appwrite blog](https://appwrite.io/blog/post/anthropic-doubles-claude-code-rate-limits) (secondary; not confirmed on an Anthropic page here)
- One outlet reported confusion over whether the 5-hour limit was removed or only hidden. — [Emergent](https://emergent.sh/news/claude-removes-5-hour-usage-limit-display). Official pages contradict that reading for verified Ultra.

**Limit resets ("claude limit reset", "claude opus 5.5 reset", "claude fable reset", "free claude reset", "claude full reset")**
- The official "What is a limit reset?" article says resets are "given occasionally to eligible plans". There are three types. A **five-hour reset** refills the session limit. A **weekly reset** refills the weekly limit. A **Fable limit reset** returns the weekly usage spent on Fable models and also refills the 5-hour limit. You use one with the **"Reset for free"** button in Settings > Usage (web, Desktop, mobile) or on the limit-hit message. It cannot be undone, and weekly limits still reset on their usual schedule. — [Help Center: What is a limit reset?](https://support.claude.com/en/articles/17007452-what-is-a-limit-reset.md)
- "The 'Reset for free' button isn't currently available in Claude Code in your terminal or IDE". Limits are shared across the account, though, so a reset applies to Claude Code too. Unused resets expire on the date shown. — [Help Center](https://support.claude.com/en/articles/17007452-what-is-a-limit-reset.md)
- **Opus 5.5** launched **Tuesday Sep 22, 2026**. Anthropic says it performs close to Fable 5.1 at about 40% lower cost than Opus 5, priced at $4/$20 per MTok. — [Anthropic news](https://anthropic.com/news/claude-opus-5-5); [TechCrunch](https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/). Several outlets say Pro, Max and Team subscribers got a one-time free reset with the launch, expiring **Oct 22, 2026**. — [pasqualepillitteri.it](https://pasqualepillitteri.it/en/news/17905/claude-free-usage-limit-reset-opus-5-5); [findskill.ai](https://findskill.ai/blog/claude-reset-for-free-button-limits-explained/); [mydealz](https://www.mydealz.de/deals/claude-limit-reset-einmalig-bis-22102026-2842786). Reports differ on whether Enterprise was included.
- **Fable** is Anthropic's top model line above Opus. The **Fable 5.2 launch offer began Nov 9, 2026**. Max, Ultra and premium Team/Enterprise seats got all Fable models for one week, capped at 50% of weekly limits, plus one to three Fable limit resets depending on subscriber tenure. Pro and standard Team seats got Fable inside weekly limits through Nov 16, 2026, then back to usage credits. — [Help Center: Claude Fable 5.2 launch offers](https://support.claude.com/en/articles/17506494-claude-fable-5-2)
- In Claude Code, Fable can bill to usage credits instead of plan limits, depending on plan and seat. The `/model` picker then shows "Requires usage credits". — [Claude Code docs: model config](https://code.claude.com/docs/en/model-config#fable-and-usage-credits)

**Current Claude limit and reset rules (Pro / Max / Ultra), as documented for Claude Code**
- Claude Code shows these limit messages: "You've hit your session limit · resets 3:45pm", "You've hit your weekly limit · resets Mon 12:00am", and Opus- or Sonnet-specific limits. Session and weekly limits are **shared across all models**, while Opus/Sonnet limits apply per model family. "Usage counts against the session and weekly allowances at the same time." It warns earlier with, e.g., "You've used 85% of your session limit". `/usage` shows plan limits and reset times. — [Claude Code docs: errors](https://code.claude.com/docs/en/errors#youve-hit-your-session-limit)
- Since **v2.1.234**, Claude Code **waits through a usage limit and continues the task on its own after the reset** (`autoContinueAtUsageLimit`, default true; "Continue automatically at usage limit" in /config). It shows "Usage limit reached · limit resets 3:45pm / Continuing automatically at 3:45pm". It stops after three automatic continuations. — [Claude Code docs: interactive mode](https://code.claude.com/docs/en/interactive-mode#wait-for-a-usage-limit-to-reset); [settings reference](https://code.claude.com/docs/en/settings-reference#autocontinueatusagelimit)
- The Desktop Code tab has an "Auto-continue when limits reset" checkbox and a usage ring. Workflows pause at limits and resume on v2.1.271+. — [Claude Code docs: errors](https://code.claude.com/docs/en/errors#youve-hit-your-session-limit); [workflows](https://code.claude.com/docs/en/workflows#when-a-run-hits-your-usage-limit)
- The status line JSON has `rate_limits.five_hour` and `rate_limits.seven_day`, each with `used_percentage` and `resets_at` (Unix epoch), for Pro, Max and Ultra subscribers. — [Claude Code docs: status line](https://code.claude.com/docs/en/statusline#rate-limit-usage)
- The 5-hour session clock starts with the first message, per the Help Center as quoted by third parties. Sources disagree on whether weekly resets follow a rolling 7-day cycle or a fixed per-account day/time. — [ucstrategies](https://ucstrategies.com/news/claude-usage-limits/); [contextbolt](https://contextbolt.com/blog/claude-usage-limits/). The Claude Code docs example ("resets Mon 12:00am") suggests a fixed weekly time per account.
- An error string people search, "usage limit reached ∙ resets pm ∙ limits shared with claude code", matches this shared-limit design. That inference rests on the docs above. The exact claude.ai banner text was not verified.

**ultracode** ("what is ultracode in claude code")
- Ultracode is a Claude Code setting picked in the effort menu: "it sets the effort level to xhigh, while letting Claude decide automatically when to use a workflow". **Dynamic workflows** write orchestration scripts that run "tens to hundreds of parallel subagents in a single session". They "can consume substantially more tokens than a typical Claude Code session". Workflows are on by default for Max, Ultra, Team and Enterprise; Pro users enable them in /config. — [Anthropic blog: dynamic workflows](https://claude.com/blog/introducing-dynamic-workflows-in-claude-code). The page is dated May 28, 2026 but mentions Ultra, so it was updated after Oct 30.
- Disabling workflows (`disableWorkflows`, `CLAUDE_CODE_DISABLE_WORKFLOWS=1`) removes ultracode from /effort. — [pilot-shell](https://pilot-shell.com/blog/ultracode) and other third-party guides (not confirmed in official docs here)

**Claude Code mods**
- Published **Oct 1, 2026**. Mods are "small TypeScript functions that change how Claude Code works", shipped inside plugins for the CLI and desktop app. They can rewrite prompts, block or rewrite tool calls, approve or deny permissions, redact secrets, add UI (e.g. a CI/CD status pane beside the conversation), and replace built-ins (`/diff` is now a mod). Unlike hooks, they "can rewrite events, draw new UI, or replace features". They are not sandboxed. On Team/Enterprise a built-in `sec-default` mod blocks risky actions. — [Anthropic blog: Customize Claude Code with mods](https://claude.com/blog/claude-code-mods); [docs](https://code.claude.com/docs/en/plugins/mods/overview)
- Mods can raise notifications through `$.ui.notify`, which fires the `plugin_notification` Notification-hook type. — [Claude Code docs: hooks](https://code.claude.com/docs/en/hooks#notification)

**"claude code autocompact token limit"** (30-day breakout)
- **Claude Code v2.1.334 (Dec 1, 2026)** changed "auto-compact's per-model auto setting to near 400K on most current 1M models". The in-product notice says it "now autocompacts near 400k tokens instead of 1m to lower the cost of long sessions." Compaction now starts at about 367K. To revert, use `/autocompact 1M`, `"autoCompactWindow": 1000000` in settings, `CLAUDE_CODE_AUTO_COMPACT_WINDOW=1000000`, or `--autocompact 1M`. The model's 1M window did not change. — [Cyrus, Dec 9, 2026](https://www.atcyrus.com/stories/claude-code-autocompact-token-limit); [The New Stack](https://thenewstack.io/claude-code-400k-autocompact/) (403 on fetch; headline only)

### Inferences
- AP relevance, **Ultra / 5-hour removal**: AP's Claude meter shows 5-hour and 7-day windows. Verified Ultra users have no 5-hour window (no `five_hour` data / no "Current session" bar), so AP should hide or relabel that meter instead of showing 0% or a stale value. "Claude 5 hour limit removed" and "Claude Max vs Ultra limits" are strong explainer topics, and AP's existing 5-hour reset page should be updated.
- AP relevance, **limit resets**: "How to get Claude limit resets", "Reset for free button not in Claude Code" and "Fable limit reset" are explainer topics. AP's meter is a natural place to tell users a reset is available or a window has refilled.
- AP relevance, **auto-continue at reset**: Claude Code now resumes on its own at reset and fires `quota_auto_resume_*` Notification hooks. AP already listens to Notification hooks, so it could surface "Claude resumed after limit reset" events. This partly overlaps AP's "Cowork scheduler keeping the 5-hour window warm" pitch.
- AP relevance, **ultracode / dynamic workflows**: these burn usage fast across many subagents. That gives AP a "watch your limits while ultracode runs" angle, and multi-agent status matters more when one session fans out.
- AP relevance, **mods**: mods can draw panes and raise notifications inside Claude Code, so a usage-meter mod could compete with AP's Claude features. It also opens a path for an "Agent Pulse mod". Low urgency but worth tracking.
- AP relevance, **autocompact**: indirect. The change exists to cut cost per long session, so it ties to token analytics. A short "why Claude Code compacts at 400K now" post could rank on this breakout term.
- AP relevance, **Claude Duet**: consumer/work agent with no coding role. Its only tie to AP is that Duet's background work draws from the same Claude limits, so heavy Duet use can exhaust Claude Code's window. That is a usable angle: "Claude Duet uses your Claude Code limits."
- AP relevance, **Claude Ship**: PR review in the cloud with separate credit billing. Little overlap beyond guardrails/approvals. Not a priority keyword.

### Gaps
- I could not confirm a Claude Duet Mac or PC desktop app. Official and 9to5Mac sources list only iOS, Android and web, so "claude duet for mac" may be wishful searching or a later rollout.
- I could not confirm a GitLab version of Claude Ship or an exact Claude Ship launch date.
- I did not verify "ship your first managed agent" against an Anthropic page; the link to the Managed Agents API is inferred.
- I found no official source for the Claude for Open Source "6 months of Ultra" terms (secondary sources only).
- The official Max-plan usage article returned 404, so Pro/Max weekly-reset timing (rolling vs fixed) is not confirmed from Anthropic. Third parties conflict.
- The May 2026 "doubled 5-hour limits" change is secondary-sourced only.
- The release dates of v2.1.234 (auto-continue) and the Opus 5.5 reset terms come partly from secondary sources.

## Q2. OpenAI Codex: limits and resets, banked resets, the "use a reset when you explicitly request it" setting, "Tibo", ChatGPT Dots / codex dot, and the "Codex could not start" error

### Takeaway
Codex limits are 5-hour plus weekly on Plus and Business Standard, a shared weekly allowance only on the Pro tiers ($100/$200/$500) and Business Premium, and monthly on Go. Resets are unscheduled gifts. **Banked resets** are saved and redeemed by the user. **Automatic/global resets** are applied by OpenAI, usually announced on X by Codex lead **Thibault "Tibo" Sottiaux**, which explains the "tibo reset" searches. The breakout settings string matches the desktop setting "Allow your assistant to use resets", which only works at 10% or less remaining.

### Cited Findings

**Codex limits (current)**
- The resets help article lists allowance shapes. **Go**: monthly allowance. **Plus and Business Standard**: 5-hour and weekly allowances. **Pro 100, Pro 200, Pro 500 and Business Premium**: shared weekly allowance. — [OpenAI Help: How resets work in Codex](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
- Pricing page: "Pro plans currently have no five-hour limit." Plus is $20/mo. Pro runs "from $100/month" at $100, $200 or $500. Per-5-hour message estimates by model are given for Plus/Business (e.g. GPT-6 Luna 350-3,000 local messages; GPT-6.3 Astra 18-150), and weekly limits may also apply. Credits extend usage on Plus/Pro. Usage is visible in ChatGPT Settings > Usage, at chatgpt.com/codex/settings/usage, and via `/status` in the CLI. — [OpenAI/ChatGPT pricing docs](https://learn.chatgpt.com/docs/pricing) (developers.openai.com/codex/pricing now redirects here)
- A community thread asks "Has the 5-hour usage session been removed from Codex CLI?", which fits the Pro change. — [OpenAI Community](https://community.openai.com/t/has-the-5-hour-usage-session-been-removed-from-codex-cli/1387701)

**Banked resets and automatic ("global") resets**
- A **banked reset** is a free, one-time reset saved to your account, including from referral promotions. Getting one does not refresh usage; you choose when to use it. An **automatic reset** ("global reset") is applied directly to selected accounts and limits and never enters the banked balance. Neither type is "guaranteed or scheduled". — [OpenAI Help](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
- To redeem: Desktop app > Settings > Usage & billing, or "Usage settings" on web (not mobile); in the CLI, `/usage` > "Redeem reset". At least one covered allowance must be under 80% remaining, or under 100% in the last 48 hours before expiry. A reset restores each covered allowance below 100%. On plans with both windows it can refill the 5-hour allowance without restarting the weekly period. "Purchases of instant resets are paused." — [OpenAI Help](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
- History is under Settings > Usage & billing > "Usage limit resets" > History (30 days; "Reset received" / "Reset used"). Support gives no courtesy resets and no extensions. A Nov 24, 2026 ChatGPT Business banked reset expired seven days after it was granted. — [OpenAI Help](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
- **The breakout settings string**: the desktop app setting is labelled **"Allow your assistant to use resets"**. "This option requires your main 5-hour or weekly allowance to have 10% or less remaining." Codex must get the user's confirmation each time, and the setting is not listed for the CLI. The searched text ("give Codex the ability to use a reset when you explicitly request it ... 10% or less remaining. Resets are never used automatically") reads like that setting's in-app description; the help article does not contain the phrase "never used automatically". — [OpenAI Help](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
- Users report confusion and complaints: resets used unexpectedly, banked capacity wiped by a global reset, and a weekly timer not restarting with a reset. — [Unexpected Automatic Reset Usage](https://community.openai.com/t/unexpected-automatic-reset-usage-in-codex/1387581); [Automatic Codex resets are wasting paid Pro usage](https://community.openai.com/t/automatic-codex-resets-are-wasting-paid-pro-usage/1389671); [Why does an extra Codex reset affect the regular weekly reset?](https://community.openai.com/t/why-does-an-extra-codex-reset-affect-the-regular-weekly-reset/1422917)

**"Tibo" / "tibo reset"**
- Thibault "Tibo" Sottiaux (@thsottiaux) leads the Codex team at OpenAI and is the main public source of Codex limit-reset announcements on X. Some resets compensated for bugs, e.g. image inefficiencies in long sessions or a title generator draining usage; others marked user milestones. A fan site ("TiboGPT") answers whether he has reset limits. — [knightli.com: reset history](https://knightli.com/en/2026/05/17/codex-usage-limit-reset-history/); [ifanr](https://www.ifanr.com/1672101); [TechNews.tw, Jul 21, 2026](https://technews.tw/2026/07/21/who-is-tibo/); [Digg: Tibo resets Codex and ChatGPT Work usage limits](https://digg.com/tech/5m7xox8d); [Digg: Codex team to reset rate limits tomorrow](https://digg.com/ai/xsatjzys) (mostly secondary)
- One Digg item says a Tibo reset covered "Codex and ChatGPT Work", so resets now sometimes span ChatGPT's work products. — [Digg](https://digg.com/tech/5m7xox8d)

**ChatGPT Dots / OpenAI dots / codex dot**
- **Dots** are OpenAI's always-on agents inside ChatGPT, announced at **DevDay, Sep 29, 2026** on GPT-6 Astra. Each dot has its own cloud computer, keeps working between conversations, and connects to 4,000+ apps; local computer access is optional and off by default. — [OpenAI: Introducing dots](https://openai.com/index/introducing-dots/); [Tom's Guide](https://www.tomsguide.com/ai/openai-gave-chatgpt-a-virtual-computer-to-run-errands-for-you)
- It launched for Pro and Business Premium and expanded to **ChatGPT Plus on Dec 2, 2026**. Texting a dot is limited to some Pro users in the US, Canada and Mexico. — [TechCrunch, Dec 2, 2026](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/)
- **"codex dot"**: TestingCatalog found Dots support in the Codex CLI alpha source, a `/dot` command behind the `tui_dots` flag (under development, off by default). It is unannounced and has no release date. — [TestingCatalog](https://testingcatalog.com/openai-preparing-to-release-dots-support-for-codex-cli); [Crypto Briefing](https://cryptobriefing.com/openai-codex-cli-dots-personal-ai-agents/)

**"Codex could not start ... the extension could not start its user interface"**
- This is the Codex IDE extension (VS Code / Cursor) showing a generic page when its sidebar webview does not report ready within about 30 seconds. Known triggers: **Cursor 3.27.22** rejecting the extension's secondary-sidebar container; extension version 26.1021.22027, with users rolling back to 26.1007.21434 and disabling auto-update; and a Remote Extension Host inheriting an HTTP proxy. The usual workaround is the CLI or desktop app. — [Cursor forum](https://forum.cursor.com/t/cursor-3-27-22-rejects-the-codex-ide-extension-secondary-sidebar-container-and-the-codex-ui-does-not-start/176467); [openai/codex issue #37458](https://github.com/openai/codex/issues/37458); [OpenAI Community](https://community.openai.com/t/error-in-vs-while-connecting-codex/1410267); [DevelopersDigest guide](https://www.developersdigest.tech/blog/codex-could-not-start-extension-user-interface-fix-2026)

### Inferences
- AP relevance, **Codex resets**: this is the strongest cluster for AP. AP already meters Codex. It could show both windows (or just the weekly one on Pro), flag "a reset is available / expires in X", and note when a global reset just refilled the meter. That is effectively the "codex reset tracker" people search for. Content ideas: "How Codex banked resets work", "What does 'Allow your assistant to use resets' do?", "Will Codex reset today? (and why you can't predict it)", "Who is Tibo?".
- AP relevance, **Pro has no 5-hour window**: like Claude Ultra, AP's Codex meter should handle a weekly-only allowance.
- AP relevance, **extension error**: an error-string explainer is cheap long-tail traffic. It ties to AP only loosely (AP monitors Codex CLI/desktop activity, which still works when the extension UI fails).
- AP relevance, **Dots**: consumer/work agent with no direct link. "codex dot" may become a Codex CLI feature, so watch for its release.
- Naming note: AP labels the agent "ChatGPT (Codex)", which matches how OpenAI now places Codex under ChatGPT plans and docs (learn.chatgpt.com).

### Gaps
- I could not find the exact in-app wording of the reset setting description on an official page.
- I could not identify which reset caused the Aug 16-22, 2026 "codex reset" peak in Trends.
- Per-tier weekly numbers for Pro 100/200/500 are not published on the pricing page.
- "codex reset tracker" sites were not individually verified.

## Q3. xAI / SpaceXAI: Grok Build, Grok Build CLI, Grok for Builders, Grok Bot / grokbot, Grok 4.7 / 4.8, and the Cursor link

### Takeaway
Searches link "cursor" and "grok build" because **SpaceX bought Cursor's parent Anysphere for about $60B (option exercised Aug 14, 2026)**. On about **Dec 1, 2026, Cursor was rebranded as Grok Build**, consolidating xAI's (now "SpaceXAI") coding products under the Grok brand. The Grok Build terminal agent had already launched in May 2026. **Grok Bot** (Aug 11, 2026) is a separate always-on work-agent product bundled with SuperGrok and Cursor plans. **Grok 4.8** had not shipped broadly as of the latest sources; Grok 4.7 is the newest API model.

### Cited Findings

**Grok Build (terminal agent / "Grok Build CLI")**
- Unveiled May 14, 2026 as xAI's first coding agent, initially for SuperGrok Heavy ($300/mo) in early beta. — [Bloomberg](https://bloomberg.com/news/articles/2026-05-14/musk-s-xai-unveils-first-coding-agent-in-bid-to-rival-anthropic); [Engadget](https://engadget.com/2173482/xai-coding-agent-grok-build)
- Official post (May 25, 2026): "a new coding agent that runs right from your terminal", in early beta for "all SuperGrok and X Premium Plus subscribers". It has plan mode with diffs, and "Your AGENTS.md, plugins, hooks, skills, and MCP servers all work out of the box". Other features: parallel subagents with optional worktrees, headless `-p`, and ACP support. Install: `curl -fsSL https://grok.com/product/build/install.sh | bash`. — [Grok news: Grok Build CLI](https://grok.com/news/grok-build-cli) (x.ai/news now redirects to grok.com)
- **Grok Build 0.1** is the coding model, public beta on the xAI API May 29, 2026. — [xAI: Grok Build 0.1](https://x.ai/news/grok-build-0-1)

**Cursor ownership and the Grok Build rebrand ("who owns cursor ai", "cursor grok build", "grok build vs cursor")**
- An April 2026 partnership gave Cursor access to SpaceX compute plus a purchase option. SpaceX exercised it **Aug 14, 2026** in a deal valued at about **$60B** implied equity. — [American Bazaar, Dec 1, 2026](https://americanbazaaronline.com/2026/12/01/spacex-rebrands-cursor-grok-build-ai-coding-493530/); [9to5Mac, Apr 22, 2026](https://9to5mac.com/2026/04/22/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/); [Engadget](https://engadget.com/2195265/spacex-is-buying-ai-coding-startup-cursor-for-60-billion)
- On Dec 1, 2026, SpaceX **rebranded Cursor as Grok Build**. Former Cursor CEO Michael Truell and head of engineering Andrew Milich announced it on X. Existing features, sessions and cloud agents keep working. A redesigned Agents Window entered open beta Nov 30, and third-party models (Anthropic, Google) remain. — [American Bazaar](https://americanbazaaronline.com/2026/12/01/spacex-rebrands-cursor-grok-build-ai-coding-493530/)
- Trade press: Cursor becomes the **Grok Build desktop app** with the Grok Build terminal interface as its companion, and the terminal picks up Cursor's agent harness, persistent memory and subagent messaging. OpenAI models were missing from the Grok Build model-picker demo. — [The New Stack](https://thenewstack.io/spacex-cursor-grok-build/); [Dealroom](https://dealroom.co/news/177300-spacex-folds-cursor-into-grok-build-after-60b-deal/); [Mac Observer](https://www.macobserver.com/?p=496929)
- xAI is now referred to as **SpaceXAI**. — [tbreak](https://tbreak.com/grok-4-6-cursor-spacexai-acquisition/); [TechCrunch](https://techcrunch.com/2026/07/08/spacexai-releases-grok-4-5-which-elon-describes-as-an-opus-class-model/)

**Grok Bot / grokbot**
- Launched as an early beta **Aug 11, 2026**. "Grok Bot is your team of always-on agents ... They have their own computer, work inside tools and apps like you do, and keep working 24/7." It runs on desktop (macOS) and iOS. Beta access is included with SuperGrok, SuperGrok Plus and SuperGrok Heavy; Cursor Pro, Pro+ and Ultra; and Cursor Teams Standard and Premium. Enterprise has a waitlist. "Grok Bot comes with its own usage, separate from your Grok and Cursor plans". — [Grok news: Introducing Grok Bot](https://grok.com/news/introducing-grok-bot)
- Later coverage cites Windows, macOS, Linux and iOS, plus a "Grok Bot 1.0" with Slack, Teams and video-call teammates. — [Livedoor/ITmedia-style report](https://news.livedoor.com/article/detail/32046787/); [Windows Report](https://windowsreport.com/grok-bot-1-0-launches-with-proactive-ai-teammates-for-slack-microsoft-teams-and-video-calls/). A Dec 18, 2026 grok.com post covers "Team Bots" in Salesforce. — [grok.com news nav](https://grok.com/news/grok-build-cli)
- **Pricing is unclear.** VentureBeat's headline says "$120 per month". — [VentureBeat](https://venturebeat.com/ai/spacexais-grok-bot-turns-agents-into-persistent-digital-coworkers-that-can-operate-your-apps-for-120-per-month/). Another outlet describes a "$200 plan and the uncapped meter". — [eesel](https://www.eesel.ai/blog/grok-bot-pricing). Yet another compares a "$30 seat vs Claude's $25". — [FourWeekMBA](https://fourweekmba.com/ai-grok-bot-1-0-takes-work-unasked-seat-30-vs-claudes-25/). The official launch post lists no prices.

**Grok 4.7 / 4.8**
- Grok 4.5 shipped Jul 8, 2026 and Grok 4.6 Aug 12, 2026. — [TechCrunch](https://techcrunch.com/2026/07/08/spacexai-releases-grok-4-5-which-elon-describes-as-an-opus-class-model/); [SiliconANGLE](https://siliconangle.com/2026/08/12/spacexai-releases-flagship-grok-4-6-model-advanced-reasoning-capabilities/)
- Grok 4.7 launched on the API Sep 21, 2026 and is still the newest text model in developer release notes. Grok 4.8 got a soft rollout to some Bot users in mid-November. A teaser hinted at Dec 9, but there are no official benchmarks or pricing. Musk called it a 2.5T model on a new C++ stack (his claim). — [TestingCatalog](https://testingcatalog.com/grok-4-8-teaser-hints-at-december-9-release-date); [TeslaNorth, Nov 10, 2026](https://teslanorth.com/2026/11/10/grok-4-8-coming-this-week-rebuild/); [RuntimeWire](https://runtimewire.com/article/spacexai-grok-4-8-reinforcement-learning-cpp-stack)

**"Grok for Builders"**
- I found no page or coverage under this exact name.

### Inferences
- AP relevance, **high**: AP monitors both "Cursor" and "Grok Build / Grok CLI". The rebrand means Cursor users may now see "Grok Build" as the desktop app name, so AP's labels, docs and SEO pages should bridge the names ("Cursor (now Grok Build)") and make clear the Grok Build terminal agent is a different integration from the desktop app. "grok build vs cursor" and "who owns cursor" are good explainer queries for a site that supports both.
- AP relevance, Grok Bot: a work agent, not a coding tool, with usage separate from Grok/Cursor plans. Its only relevance is that searchers compare it with Claude Duet, Dots and Muse. Low priority.
- "Grok for Builders" (Breakout) is probably a new program or plan name, perhaps tied to the Cursor/Grok Build merger. Don't write about it until it can be verified.

### Gaps
- I could not verify "Grok for Builders".
- No official Grok Bot pricing or "marketplace" was found.
- The exact current SKU names and prices for Grok Build (desktop) after the rebrand are unknown.
- Whether the Cursor app binary/name and its usage API changed (relevant to AP's Cursor usage source) was not confirmed.
- Grok 4.8's GA date is unconfirmed.

## Q4. Meta "Muse" / "Muse AI agent" / Muse Code

### Takeaway
"Muse" is two Meta products. **Muse Code** (early Aug 2026) is a terminal coding agent on Muse Spark 1.2. **Muse** (Sep 8, 2026) is a consumer personal agent app. Searches pairing "muse" with Grok Bot or Claude Duet refer to the consumer agent.

### Cited Findings
- **Muse Code** launched in beta in early August 2026. It is a terminal coding agent from Meta Superintelligence Labs, powered by **Muse Spark 1.2** (co-trained with the agent), with persistent background subagents. It runs on macOS and Linux, installs via curl, has no dedicated GUI, and is pay-as-you-go at lower token prices than rivals. — [VentureBeat](https://venturebeat.com/ai/meta-enters-the-ai-coding-wars-with-muse-spark-1-2-and-muse-code-with-persistent-async-background-agents/); [InfoWorld](https://www.infoworld.com/article/4206084/meta-launches-muse-code-for-complex-software-work-with-persistent-ai-agents.html); [Engadget](https://engadget.com/2231285/meta-introduces-muse-code-its-take-on-a-coding-agent); [Dealroom](https://dealroom.co/news/143618-meta-launches-muse-code-coding-agent-undercutting-rivals-on-price/)
- **Muse (consumer agent)** launched Sep 8, 2026, US-only and 18+. It ships as iOS and Android apps, on the web at muse.ai, and in WhatsApp, and runs on Muse Spark. Pricing is freemium with **Power $20/mo** and **Maximum $100/mo**. It acts across email, calendar, payments and smart home, keeps working after the app closes, and asks before sending or buying. Each user gets a dedicated VM. — [Meta newsroom](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/); [TechCrunch](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/); [Axios](https://axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent)

### Inferences
- AP relevance: **Muse Code** is already an AP-supported agent (status bubbles), and its pay-as-you-go billing means a cost/token meter beats a quota meter. "Muse Code notifications / status" and "Muse Code vs Claude Code" are niche but low-competition topics. The consumer **Muse** has no AP relevance beyond comparison-query noise.

### Gaps
- No official Meta page for Muse Code pricing per token or usage limits was fetched.

## Q5. Google Antigravity: starter quota, AI credit overages, orchestrator, agy CLI, Gemini 4 codenames, and whether Gemini CLI is being replaced

### Takeaway
Gemini CLI **has been replaced** by the closed-source **Antigravity CLI (`agy`)**, announced May 19, 2026. Antigravity's quota is weekly-refresh for Free/Plus and 5-hour-refresh-to-weekly-cap for Pro/Ultra, with optional purchased **AI credit overages**. The **Orchestrator** (about November 2026) switches between Gemini 4 models (e.g. Carbon planning, Hydrogen executing) inside one session. Gemini 4 models carry element names (Argon, Carbon, Hydrogen, Neon, Helium).

### Cited Findings
- **Antigravity CLI replaces Gemini CLI.** Google announced the transition May 19, 2026. The CLI runs as `agy`, without 1:1 parity at first, carrying over skills, hooks, subagents, and extensions (now called "plugins"). Gemini CLI stays reachable via paid Gemini API / Enterprise keys. `agy plugin import gemini` migrates settings. — [Google Developers Blog](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/); [Flutter docs](https://docs.flutter.dev/ai/antigravity-cli); [The Register](https://www.theregister.com/ai-ml/2026/05/20/bye-bye-gemini-cli-google-nudges-devs-toward-antigravity/5243605). One source says personal free/Pro/Ultra access to Gemini CLI was retired 2026-06-18. — [The New Stack](https://thenewstack.io/gemini-cli-antigravity-replacement/) (secondary)
- **Plans and quota (official)**: Free and Google AI Plus get "A meaningful quota, refreshed weekly" plus a weekly rate limit, with **Gemini Helium and Gemini Hydrogen**. Paid Google AI Pro gets a high quota "refreshed every five hours until the weekly limit is reached". Google AI Ultra gets "The highest, most generous quota, refreshed every five hours" and the highest weekly limits. Limits "are subject to modification". — [Antigravity docs: Plans](https://antigravity.google/docs/plans)
- **AI credit overages (official)**: for Pro/Ultra, the setting is labelled **"Enable AI credit overages"** (Settings > Models) in the app, or "Use AI Credits" in the CLI's `/config`. When on, Antigravity "uses your AI credits once you're out of model quota" and switches back when quota refreshes. Credits bill at Gemini Enterprise consumption pricing. Quota is viewable on the Settings page, with a `/usage` CLI command. — [Antigravity docs: Plans](https://antigravity.google/docs/plans). Credits went on sale in March 2026 at $25 for 2,500. — [The Register](https://www.theregister.com/2026/03/12/users_protest_as_google_antigravity/)
- **"Starter quota"** is not named in official docs. Forum users call "Antigravity Starter" the base tier for Free/Plus accounts and report Pro subscribers seeing "Starter Quota", possibly a fallback after hitting the weekly cap (unconfirmed). — [Google AI Dev forum](https://discuss.ai.google.dev/t/antigravity-starter-gemini-quota-dropped-to-0-instantly-with-no-output-generated/174127); [forum](https://discuss.ai.google.dev/t/google-ai-pro-active-but-antigravity-shows-starter-quota/179827)
- **Orchestrator**: a multi-model mode pairing a planner and an executor within one session (e.g. Gemini 4 Carbon plans, Hydrogen edits and tests). Google claims near-Carbon success on Terminal-Bench 4.0, 19% faster, with **24% less quota**. It follows the Nov 10, 2026 preview of Gemini 4 Carbon and `/swarm` (parallel agents). Access reports conflict: Ultra-only, or Argon-as-planner for Pro too. One report says the planner can be Gemini 4 Neon, Carbon, Argon or Claude Opus 5.5. — [InfoWorld](https://www.infoworld.com/article/4248403/google-adds-multi-model-orchestrator-gemini-4-hydrogen-to-antigravity.html); [Thurrott](https://thurrott.com/a-i/google-gemini-a-i/343840/google-brings-an-orchestrator-to-antigravity); [Unite.AI](https://unite.ai/google-antigravity-rolls-out-orchestrator-for-dynamic-model-handoffs); [AlphaSignal](https://alphasignal.ai/news/google-s-antigravity-orchestrator-lets-developers-mix-gemini-and-claude-models)
- **Gemini 4 codenames**: Google names Gemini 4 releases after chemical elements (Argon, Carbon, Hydrogen, Neon). Argon was reportedly first (Sep 30, 2026), and Neon is described as better, cheaper and faster than Carbon. — [MindStudio](https://www.mindstudio.ai/blog/google-gemini-4-model-lineup). A blog said Helium was not in the API model list as of Nov 19, 2026. — [orcarouter blog](https://www.orcarouter.ai/he/blog/gemini-helix-helium-naming-leak). The **official Antigravity plans page does list "Gemini Helium"** for Free/Plus, which contradicts that blog. — [Antigravity docs](https://antigravity.google/docs/plans)

### Inferences
- AP relevance, **high**: AP shows Antigravity per-model quota. Rising "antigravity quota watcher" and "antigravity reset" queries show demand for exactly that meter. Content ideas: "Antigravity starter quota explained", "What 'Enable AI credit overages' does (and when credits get spent)", "Antigravity 5-hour vs weekly quota", "Gemini CLI to agy migration". AP should make sure its Antigravity CLI integration is described as `agy` / Antigravity CLI, not Gemini CLI.
- The Orchestrator's "24% less quota" claim and `/swarm` both touch quota burn and multi-agent work, so they fit AP's multi-agent monitoring story.

### Gaps
- No official definition of "starter quota" was found.
- No official orchestrator docs or access tiers were found (press only).
- Official Gemini 4 release dates were not verified.
- The "gemini neon cli" breakout is not explained beyond Neon being a Gemini 4 model.

## Q6. GitHub Copilot: Fusion, harness, desktop app

### Takeaway
**Copilot Fusion** (GA Oct 28, 2026 at Universe) auto-routes each task across models. "Harness" means VS Code's choice of agent harness (Copilot, Claude or Codex), with the Copilot harness now the default. The **GitHub Copilot app** is a desktop app for managing agents, GA June 17, 2026.

### Cited Findings
- **Fusion**: pick Fusion plus an effort level, and Copilot routes each task to one or more models. It is GA on all Copilot plans in VS Code, the Copilot app, Copilot CLI and JetBrains, and admins can restrict its models. — [GitHub changelog, 2026-10-28](https://github.blog/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion); [Neowin](https://neowin.net/news/github-copilot-fusion-combines-multiple-ai-models-to-write-better-code-at-lower-cost). One article cites Dec 7 instead; the changelog date is preferred.
- **Harness**: VS Code lets users choose an agent harness (Copilot, Claude, Codex) separately from the model. The Copilot harness runs on the GitHub Copilot SDK, the same runtime as Copilot CLI and the Copilot app, and a Nov 18, 2026 VS Code blog says it is now the default for new agent sessions. Third-party agents (Claude, Codex) run under a Copilot subscription on Pro, Pro+, Business and Enterprise (public preview). — [VS Code docs: Choose an agent harness](https://code.visualstudio.com/docs/agents/agent-harnesses); [VS Code blog, Nov 18, 2026](https://code.visualstudio.com/blogs/2026/11/18/copilot-harness); [GitHub Docs: third-party agents](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/agents/about-third-party-agents)
- **Copilot desktop app**: announced at Microsoft Build 2026. Technical preview May 14, 2026; **GA June 17, 2026** on macOS, Windows and Linux. It is a desktop hub for coding agents, issues, PRs and sessions. — [GitHub changelog: GA](https://github.blog/changelog/2026-06-17-github-copilot-app-generally-available); [GitHub blog](https://github.blog/news-insights/product-news/github-copilot-app-the-agent-native-desktop-experience/); [TechTarget](https://www.techtarget.com/searchapparchitecture/news/366644857/GitHub-Copilot-desktop-released-amid-reliability-and-pricing-concerns)

### Inferences
- AP relevance: AP supports Copilot in VS Code via hooks. With the harness choice, a VS Code session may now run Claude or Codex harnesses under Copilot billing. AP's hook detection and usage attribution should be checked against that, and "Claude agent in VS Code via Copilot" is a likely confusion topic. The Copilot desktop app and Copilot CLI are new surfaces AP does not yet cover. Fusion hides which model ran, which affects AP's model analytics for Copilot (already weak; Copilot hooks give no model name per AP's own notes).

### Gaps
- Whether Copilot app / CLI sessions fire the same VS Code hooks AP relies on was not researched.
- No 2026 information was gathered on Copilot premium-request changes.

## Q7. OpenCode Go / OpenCode v2

### Takeaway
**OpenCode Go** is OpenCode's own $10/month subscription for hosted open-source models, which explains why "opencode go" tops OpenCode queries. **v2** is a beta release line with its own docs.

### Cited Findings
- Go is $10/month. Go Plus is $40/month and Go Teams $20/member/month, with 3/6/12-month terms up to 10% cheaper. Setup: subscribe in OpenCode Zen, copy the API key, `/connect` in the TUI, and pick `opencode-go/<model-id>`. Models listed include MiniMax M3, Qwen3.8 Max and Hy3, and the lineup changes over time. — [OpenCode docs: Go](https://opencode.ai/docs/go/); [docs.opencode.ai](https://docs.opencode.ai/docs/go)
- The v2 docs describe a beta install and mention Go as "a $10/month subscription plan that grants you access to the best open source models". — [OpenCode v2 docs](https://opencode.ai/v2/docs/)
- Go reportedly passed 301,000 active subscribers. — [RuntimeWire](https://runtimewire.com/article/opencode-go-301000-active-subscribers) (secondary)

### Inferences
- AP relevance: AP supports OpenCode via its plugin. Go has its own "generous limits", a new quota AP does not meter yet. "OpenCode Go limits" and "OpenCode Go usage" could become meter and content targets if Go exposes usage data.

### Gaps
- Go's actual limit numbers and reset cadence were not found.
- OpenCode v2's changes (e.g. plugin API changes that could break AP's integration) were not researched.

## Q8. New coding-agent harnesses and IDEs: t3 code, orca, herdr, omniroute, deepseek harness, pi coding agent, hermes agent

### Takeaway
Several of these are **direct neighbours of Agent Pulse**: T3 Code, Orca and herdr all supervise several coding agents at once, and herdr even shows per-agent blocked/working/done state. OmniRoute is a quota-fallback gateway. DeepSeek Harness, Pi and Hermes are agent runtimes or harnesses.

### Cited Findings
- **T3 Code**: a free, open-source (MIT) app by Theo Browne and Julius Marminge (pingdotgg/t3code) for running and supervising coding agents from one interface. It has no agent of its own; it uses your existing logins for Claude Code, Codex, Cursor, Grok Build, OpenCode and Google Antigravity. A local server feeds web, desktop and mobile clients, with git worktrees and a cross-provider `delegate_task`. It reportedly passed 20,000 GitHub stars Aug 27, 2026. — [README (GitHub raw)](https://raw.githubusercontent.com/pingdotgg/t3code/HEAD/README.md); [Better Stack guide](https://betterstack.com/community/guides/ai/t3-code/); [Flavio Copes](https://flaviocopes.com/t3-code)
- **Orca**: a free MIT desktop app (stablyai/orca) for running several CLI agents (Claude Code, Codex, etc.) in parallel, each in its own git worktree. It adds SSH remote worktrees, diff annotation and a mobile companion. — [GitHub: stablyai/orca](https://github.com/stablyai/orca); [Better Stack](https://betterstack.com/community/guides/ai/orca-ai/)
- **herdr**: an open-source (AGPL-3.0, commercial licence available) Rust terminal multiplexer for coding agents. It shows each agent's state (**blocked, working, done**) next to tmux-style panes, auto-detects Claude Code, Codex and OpenCode, persists sessions across detach and SSH, and has a socket API so agents can spawn and wait on each other. Official repo: ogulcancelik/herdr. It made the Thoughtworks Technology Radar in Nov 2026. — [Better Stack](https://betterstack.com/community/guides/ai/herdr-ai-agent/); [Thoughtworks Radar](https://www.thoughtworks.com/en-au/radar/tools/herdr)
- **OmniRoute**: a self-hosted open-source gateway exposing one OpenAI-compatible endpoint (e.g. localhost:20128/v1) in front of many providers, with **automatic fallback when quotas run out** and free-tier routing. It supports Claude Code, Codex, Cursor, Cline and Copilot. Provider counts conflict (231-353). — [GitHub: diegosouzapw/OmniRoute](https://github.com/diegosouzapw/OmniRoute); [CoddyKit](https://www.coddykit.com/blog/omniroute-the-free-ai-gateway-that-routes-231-providers-through-one-endpoint-nev-512883)
- **DeepSeek Harness ("dsh")**: DeepSeek's MIT plugin-based agent runtime, open-sourced Aug 2026. Its model adapter, tool registry, session log and loop are all swappable. It can call Claude Code or Codex as subagents. A Nov 2026 leaderboard had it tied for first overall but sixth on Terminal-Bench. — [The New Stack](https://thenewstack.io/deepseek-harness-open-source-plugins/); [DataCamp](https://www.datacamp.com/blog/what-is-deepseek-harness)
- **Pi (pi coding agent)**: Mario Zechner's minimal open-source (MIT) terminal agent with four tools (read, write, edit, bash) and a system prompt under 1,000 tokens. It moved to Earendil in April 2026 (github.com/earendil-works/pi, pi.dev) and underpins OpenClaw. — [Mario Zechner's post](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/) (2025, older); [Armin Ronacher, Jan 31, 2026](https://lucumr.pocoo.org/2026/1/31/pi/); [Flavio Copes](https://flaviocopes.com/pi/)
- **Hermes Agent**: Nous Research's MIT "self-improving" general agent, launched Feb 2026 (older than Q4). It creates and refines skills (agentskills.io format), keeps cross-session memory, and works with any OpenAI-compatible endpoint; Nous Portal is an optional paid tier. — [Hermes Agent docs](https://hermes-agent.nousresearch.com/docs); [Nous Research](https://nousresearch.com/?p=5667)

### Inferences
- AP relevance, **competitive**: herdr (terminal) and T3 Code / Orca (GUI) all target "supervise many agents", AP's core value. Comparison pages ("herdr vs Agent Pulse", "T3 Code alternative", "Orca vs Agent Pulse") mirror AP's existing comparison pages. AP's points of difference: ambient always-on-top bubbles that don't replace your terminal or IDE, cross-vendor usage meters, guardrails, and 100% local.
- AP relevance, **OmniRoute**: quota-exhaustion fallback is the same pain AP's meters address ("never hit rate limits"). It is a complementary-content angle.
- DeepSeek Harness, Pi and Hermes are new agents AP does not monitor. Watch for rising demand before adding integrations.

### Gaps
- Star counts and usage numbers are secondary.
- I did not check whether herdr, T3 Code or Orca show usage/limit meters.
- "orca" is an ambiguous term in Trends (also orcarouter, whales).

## Q9. Did Claude Code ship native desktop/OS notifications around July-August 2026?

### Takeaway
**Not confirmed.** Current Claude Code has a **built-in notification** (with `preferredNotifChannel`, including `terminal_bell` and `notifications_disabled`). The Desktop app sends OS notifications when a session finishes, and mobile push via Remote Control arrived around April 2026 (v2.1.111). I found no dated July-August 2026 release of native desktop notifications. The week-30 digest (Jul 20-24) covers Opus 5, not notifications.

### Cited Findings
- Docs: "Hooks run alongside the built-in notification rather than replacing it, so terminals that do not receive a desktop notification, such as Warp or the VS Code integrated terminal, can use a hook or set `preferredNotifChannel` to `"terminal_bell"` instead." — [Claude Code docs: terminal config](https://code.claude.com/docs/en/terminal-config#play-a-sound-with-a-notification-hook)
- Notification hook events fire even with desktop notifications off ("`preferredNotifChannel`, including `notifications_disabled`, changes only how you're alerted"). Types include `permission_prompt` (about 6 s), `idle_prompt` (about 60 s), `agent_needs_input`, `agent_completed`, `quota_auto_resume_fired/stale/disabled` (v2.1.234+) and `plugin_notification` (mods). — [Claude Code docs: hooks](https://code.claude.com/docs/en/hooks#notification)
- The official hooks guide still teaches DIY desktop notifications (osascript, notify-send, PowerShell). — [Claude Code docs: hooks guide](https://code.claude.com/docs/en/hooks-guide#get-notified-when-claude-needs-input)
- Desktop app: "sends an OS notification when a Code session finishes a task and you aren't currently viewing that session." — [Claude Code docs: desktop](https://code.claude.com/docs/en/desktop#get-notified-when-a-session-finishes)
- Mobile push ("Push when Claude decides", "Push when actions required" / `inputNeededNotifEnabled`) works while Remote Control is connected. It was added in v2.1.111, around week 16 of 2026. — [Claude Code docs: remote control](https://code.claude.com/docs/en/remote-control#mobile-push-notifications); [What's new 2026-w16](https://code.claude.com/docs/en/whats-new/2026-w16.md)
- Week 30 (Jul 20-24, 2026, v2.1.214-219): Opus 5 became the default Opus, plus the iOS Simulator pane and Claude Security plugin. No notification feature. — [What's new 2026-w30](https://code.claude.com/docs/en/whats-new/2026-w30.md)
- Third-party desktop notification plugins exist (e.g. claude-code-notify v1.0.0, Jan 23, 2026). — [PyPI](https://pypi.org/project/claude-code-notify/)

### Inferences
- The Jul 26-Aug 1 peak for "claude code notification" lines up with the Opus 5 launch week and probably a surge of new users, not a feature launch. The collapse afterwards fits built-in notifications plus Desktop OS notifications meeting the basic need. This is an inference; the release date of the built-in terminal notification was not found.
- AP relevance: the basic "notify me when done" need is now largely met natively, so AP's notification content should push what native lacks: one place for **many agents across vendors**, "needs you" alerts with edge glow and sound, Discord/Slack, and alerts tied to usage/reset events (`quota_auto_resume_*`). Don't invest in more generic "Claude Code notification setup" pages.

### Gaps
- I could not find the version or date when Claude Code's built-in desktop/terminal notification (`preferredNotifChannel`) first shipped.
- The week-31 digest returned 404.
- I could not verify the cause of the Trends spike.
