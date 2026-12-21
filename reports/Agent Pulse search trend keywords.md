# Win the limits-and-resets search wave

Google Trends (worldwide, pulled 2026-12-21) shows that Agent Pulse can realistically win searches about the limits, resets and quotas developers hit inside their coding agents, not searches about Claude, ChatGPT or Grok as brands. **ChatGPT still draws about 3-4x Claude's search interest, but its queries are consumer navigation** (login, free, app). **Claude is the fastest-growing big name, up about 2.6x from the first to the last quarter of the year.** Grok is small and shrinking, and its only developer signal is "Grok Build", the name Cursor officially took on Nov 30, 2026. On the agent side, **"claude limit" holds steady at roughly 4% of "claude code" volume**. "codex reset" is not the steady grower an earlier draft called it: it spiked in the third quarter and has fallen back to about a fifth of "claude limit". The mid-2026 "why did I hit the limit" queries are fading into "when and how do I get a reset" queries. Three changes drive that shift: Anthropic's new free limit resets and Ultra plan, OpenAI's banked and global Codex resets, and confusion over Antigravity's Starter quota. Agent Pulse has no page for Codex limits and resets, for monitoring several agents at once, or for the Cursor-to-Grok-Build change, and its one limits page predates the Oct 30 Ultra change. The plan fixes the existing pages first, then adds new pages in the order set out in the verification section directly below. That order replaces the 13-page order later in the report. It skips head terms such as "chatgpt", "claude vs chatgpt" and "best ai coding agent", where high-authority sites and AI Overviews take the clicks. All Trends figures below are relative indices, not search volumes, and several vendor facts change monthly.

## Verification pass (2026-12-21): what changed

The plan was audited after the report was written. Four things were checked: the site claims against the repo, the Trends series by quarter and for the US, ten live Google results pages, and the key vendor facts on their official help pages. **Where this section and the rest of the report disagree, this section wins.** Sentences the audit proved wrong have also been corrected in place.

### What held up

- **Site claims.** The homepage title, the Windows tracker page and the Tokens 4 Breakfast table still say "Cursor". The Claude reset page was last updated 2026-10-09 and still says the weekly limit "resets on its own 7-day cycle".
- **Trends figures.** Every number quoted in the report matches the raw pull. The US-only series has the same shape as the worldwide one.
- **Claude facts.** Ultra costs $200 a month, gives 10x Pro's weekly usage, and has no five-hour limit for verified accounts ([Claude Help Center](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)). Weekly limits reset at a fixed time assigned to each account ([Claude Help Center](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)).
- **Codex reset rules.** A banked reset needs a covered allowance under 80% remaining, or under 100% in its last 48 hours. The "Allow your assistant to use resets" setting needs 10% or less remaining ([OpenAI Help](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)).

### What was wrong

1. **The backlog copy does not break a rule.** The report's top "fix first" item said the reset page wrongly implies headless runs use the subscription window. Anthropic's help page, updated Oct 7, 2026, says the opposite of what the project's August note recorded: signed in with a Claude plan, `claude -p` and the Agent SDK draw from subscription limits ([Claude Help Center](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan)). The sentence can stay. Whether to retire the standing rule is the owner's call.
2. **"codex reset" is not a steady grower.** Its quarterly averages ran 3.7, 13.2, 50.3 and 18.2. It spiked in August and now runs at about a fifth of "claude limit". The Claude cluster is the larger and steadier one, so it moves ahead of Codex in the order.
3. **The Cursor rename is official**, not trade press only. Cursor became the Grok Build desktop app on Nov 30, 2026 ([Grok](https://grok.com/news/cursor-is-now-grok-build)).
4. **ChatGPT and Codex share one allowance**, officially, from December ([OpenAI Help](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)). The report listed this as unverified. OpenAI has also paused purchases of instant resets.
5. **Google answers several target queries itself.** The table below shows which. The report had only guessed at this.
6. **The Windows tracker page should keep its title.** It already sits on page 1 of Google for "claude code usage tracker windows". Change its body and description, not its title.
7. **Fifteen of the nineteen proposed titles break the site's own rule** of about 60 characters (`types.ts`). Trimmed versions are below.
8. **The name clash is different.** On Google the site ranks first for "agent pulse claude code". The same-name neighbours are AgentPulse (vibedash.dev), the jstuart0/agentpulse repo and an "agent-pulse" skill on mcpservers.org, not "CLI Pulse".
9. **Demand for the tracker category is tiny.** "ccusage" and "codexbar" each run at about 2% of "claude limit". One comparison page is enough.

### Demand, re-measured on one scale

Every term below was pulled in a set that included "claude limit", so the numbers share one scale. The index is the average of the latest eight full weeks (Oct 25 to Dec 19), with "claude limit" set to 100.

| Term | Index now | Quarterly averages, Q1 to Q4 | Read |
|---|---|---|---|
| herdr | 109 | 0, 1, 24, 39 | New tool for running several agents; as large as "claude limit" |
| claude limit | 100 | 41, 81, 51, 41 | Largest steady cluster that fits Agent Pulse |
| t3 code | 91 | 6, 10, 10, 29 | New and still rising |
| grok build | 91 since the rename, 18 before | 4, 20, 26, 15 | Jumped the week of Nov 29; top queries are "cursor grok build" and "is cursor now grok build" |
| claude ultra | 66 | 19, 34, 19, 21 | Mixed intent; includes "ultracode" searches |
| claude reset | 47 | 11, 23, 19, 21 | Steady, about double its first quarter |
| codex reset | 21 | 4, 13, 50, 18 | Past its spike |
| codex limit | 14 | 15, 30, 23, 8 | Falling |
| antigravity quota | 6 | 5, 5, 3, 2 | Small, but doubled in the last four weeks |
| codex usage limit | 5 | 2, 6, 8, 2 | Small |
| ccusage, codexbar, claude code usage limit | about 2 each | flat | Tiny |
| claude code notification, cursor usage limit | about 0 | | Gone |

Among head terms, "claude code" has cooled from a Q2 average of 75 to 25-28 in the latest two full weeks. "codex" now sits above it at 31-39, and "antigravity" has reached 22-28.

### What Google shows for the target queries

Checked on Google (US, English) on 2026-12-21, in a signed-in browser, so results may be personalised.

| Query | AI answer box | What ranks | What it means |
|---|---|---|---|
| claude limit reset | Yes, at the top, complete | Claude Help Center, a Claude reset tracker, Reddit, YouTube | A standalone "how to get a reset" page would win few clicks. Fold it into the existing reset page. |
| codex usage limit | Yes, plan by plan | OpenAI Help Center, pricing page, Reddit | The rules alone will not earn clicks. The page needs the personal readout. |
| is cursor now grok build | Yes, complete | Official announcement, Cursor forum, YouTube | Do not answer "is it". Answer "what happens to my usage meter". |
| herdr vs t3 code | Yes, with a table | OpenChamber, Upstash, Reddit, YouTube | Do not write tool-versus-tool pages. Position Agent Pulse as working alongside them. |
| antigravity quota watcher | Yes, mid-page, listing alternatives | GitHub extension, official `/usage` docs, Open VSX | A desktop tracker can earn a mention in that list. |
| codex reset | No | Live reset trackers, OpenAI Help Center, X and Reddit posts | Winnable only with an angle trackers lack: your own reset time. |
| monitor multiple ai coding agents | No | Reddit threads, one vendor guide (Vibe Island), Obot | The softest high-fit query. |
| claude code usage tracker windows | No | GitHub repos, Microsoft Store, **Agent Pulse on page 1** | Already working. Protect it. |
| when does claude code 5 hour limit reset | No | Claude Help Center, Reddit, social posts | The existing page was not seen in the top results. |

A `site:` search showed only 5 of the site's 10 URLs. The five pages published since Dec 10 are in the sitemap but not yet in Google's index.

### Revised order

**Week 1: existing pages and housekeeping**

1. Set up Google Search Console for the site, submit the sitemap and request indexing for the five newest pages. `index.html` has no verification tag yet.
2. Refresh `claude-code-5-hour-limit-reset`: Ultra and verified accounts, the fixed weekly reset time, and a new section on free limit resets in place of a separate page. Keep the scheduler section prominent. Starting a window automatically is a trick people already share widely.
3. Change "Cursor" to "Grok Build (formerly Cursor)" in the homepage title, meta and schema, the Windows tracker body and description, the Tokens 4 Breakfast table, `llms.txt` and the README.
4. Leave the backlog "spare capacity" sentence and the Windows tracker title alone.

**New pages, in order**

1. `monitor-multiple-ai-coding-agents`. No AI answer box, a soft results page, and the rising harness names (herdr, T3 Code, Orca) to draw on. Include "herdr windows" and the local, no-telemetry angle; "t3 code telemetry" is a Breakout query.
2. `codex-usage-limits`, one page covering limits and resets. Lead with what the answer box cannot give: your own windows, your next refresh time after a reset moves it, and the fact that ChatGPT chats now spend the same allowance. Write it from the two OpenAI help pages on the day it is published; the rules changed again within the last three days.
3. `cursor-grok-build-usage`, once the product facts below are checked.
4. `best-claude-code-usage-trackers`, one honest dated comparison. Search demand is small, but intent is high and AI answers cite lists like this. No separate ccusage page.
5. `antigravity-quota-watcher`, plus the Starter-quota and overage additions to the existing Antigravity page.

The banner-strings, overnight, guardrails, plan-comparison and autocompact pages wait until Search Console shows what the first five earn.

**Titles trimmed to the 60-character rule**

| Page | Title | Length |
|---|---|---|
| `claude-code-5-hour-limit-reset` | Claude Limit Reset: 5-Hour, Weekly and Ultra \| Agent Pulse | 58 |
| Homepage | Agent Pulse: Monitor Claude Code, Codex and Antigravity | 55 |
| `monitor-multiple-ai-coding-agents` | Monitor Multiple AI Coding Agents at Once \| Agent Pulse | 55 |
| `codex-usage-limits` | Codex Usage Limits and Resets Explained \| Agent Pulse | 53 |
| `cursor-grok-build-usage` | Cursor Is Now Grok Build: Track Usage Limits \| Agent Pulse | 58 |
| `best-claude-code-usage-trackers` | Claude Code and Codex Usage Trackers Compared (Dec 2026) | 56 |
| `antigravity-quota-watcher` | Antigravity Quota Watcher for Desktop \| Agent Pulse | 51 |
| `antigravity-free-weekly-quota` | Antigravity Quota: Starter, 5-Hour, Weekly \| Agent Pulse | 56 |
| `codexbar-vs-agent-pulse` | CodexBar Alternative for Windows \| Agent Pulse | 46 |

### Product facts that gate pages

- **The Grok usage meter is not released.** Its code (`src/main/grok-usage/`) is uncommitted and the latest release is v1.4.7. Do not publish a "weekly-pool meter" claim before it ships.
- **Banked Codex resets are one small step away.** The Codex usage response already carries `rate_limit_reset_credits` (it appears in the parser's test fixture), but the parser does not read it.
- **Ultra accounts.** An uncommitted change in `src/main/usage/parse.ts` accepts a five-hour window with no reset time. Check on a verified Ultra account how the meter then reads.
- **The Cursor usage source after the rename.** Not checked. The announcement says the core app is unchanged, but billing options are changing, so confirm the usage endpoint still answers.

### Still unchecked

- Search Console data: which queries the site already appears for. This is the largest remaining unknown and should guide every title change.
- The exact wording people use on Reddit.
- Whether the Google results above look the same in a signed-out browser.

## ChatGPT owns the volume, Claude the momentum, Grok neither

The Trends data comes from the Explore view (web search, all categories, worldwide). Each comparison set is scaled so its highest weekly point equals 100, so you can compare numbers only within the same set. In the brand set, **ChatGPT averaged 87 over twelve months against Claude's 20 and Grok's 4**. In the last quarter Claude climbed to 25.9 while ChatGPT drifted from 87.3 to 85.1 and Grok fell from 4.7 to 2.8 ([Google Trends](https://trends.google.com/trends/explore?date=today%2012-m&q=chatgpt,gemini,claude,grok,deepseek)). Gemini, for context, sits at about half of ChatGPT and is rising.

| Brand | 12-mo avg (brand set) | Q1 avg to Q4 avg | Direction | What people search most | Real rising signals | Noise to ignore |
|---|---|---|---|---|---|---|
| ChatGPT | 87 | 87.3 to 85.1 | Flat, slightly down; peak Apr 19-25 | ai chatgpt, chatgpt gemini, login, free, web, app, download, plus, pro, go, business; the only dev slice is "codex" / "chatgpt codex" (9) and "claude vs chatgpt" (4) | chatgpt dots (+90% in 30 days, +750% in 90 days) | chatgpt skydive/skydiver (news), generic "how to" lifestyle queries |
| Claude | 20 | 9.9 to 25.9 | Up about 2.6x; peak Nov 8-14 | ai claude, claude code (27), claude free, claude pro, download, app, login, desktop, skills, api, subscription, claude vs chatgpt, claude ultra | claude ship (+400%), what is claude duet (+250%), claude ultra (+50%), antigravity (+60%); under "claude limit": how to get claude limit resets (+1,500%), claude 5 hour limit removed (+800%), autocompact token limit (Breakout) | person names (e.g. Emilien Claude), lifestyle queries |
| Grok | 4 | 4.7 to 2.8 | Down; about a ninth of Claude in Q4; peak Jan 4-10 | ai grok, grok bot (75), claude (26), grok free, grok build (15), grok imagine, grok video, cursor (8) | grok build (+400%), grok build cli (+140%), grok 4.8 (+60%), grok vs claude (+40%); under "cursor": grok build (+1,550%) | "grok for builders" (Breakout, unverified), Grok Bot consumer chatter |

### Claude: consumer growth, shared limits

**Claude's growth is mostly general and consumer, not Claude Code**. Over the same year "claude code" cooled from 40.9 to 31.4 in the coding-agent set ([Google Trends](https://trends.google.com/trends/explore?date=today%2012-m&q=claude%20code,codex,cursor%20ai,github%20copilot,antigravity)). The rising Claude queries trace to five Q4 events. **Opus 5.5** launched Sep 22 ([Anthropic](https://anthropic.com/news/claude-opus-5-5)). Claude Code **mods** arrived Oct 1 ([Anthropic](https://claude.com/blog/claude-code-mods)). **Claude Duet**, a proactive agent app on iOS, Android and claude.ai, launched Oct 21 and draws on "the same usage limits as the rest of Claude" ([Anthropic](https://claude.com/resources/articles/claude-duet)). On Oct 30 Max 20x was renamed **Ultra** at $200 a month, with **no five-hour limit for verified accounts** but still a weekly limit, while Max at $100 keeps both windows ([Claude changelog](https://claude.com/changelog/ultra-plan)). On Dec 1 Claude Code v2.1.334 moved autocompact on 1M-context models to about 400K tokens ([Cyrus](https://www.atcyrus.com/stories/claude-code-autocompact-token-limit)). **Claude Ship** is a set of GitHub-only PR agents for Team and Enterprise, billed through usage credits ([Claude Code docs](https://code.claude.com/docs/en/claude-ship)). It overlaps little with Agent Pulse. Because claude.ai, Duet and Claude Code share one allowance, Claude's new consumer searchers also feel the limits. That makes "Claude limit" phrasing, not only "Claude Code limit", the right target.

### ChatGPT: navigation, not development

**ChatGPT's search demand is navigation.** The only development-relevant slice is "chatgpt codex". The rising "dots" are OpenAI's always-on ChatGPT agents, announced at DevDay on Sep 29 and extended to Plus on Dec 2 ([OpenAI](https://openai.com/index/introducing-dots/); [TechCrunch](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/)). They are a consumer product with no coding role. Agent Pulse should never target "chatgpt" itself. It should keep the project's "ChatGPT (Codex)" label in body copy and meta while titles lead with "Codex", the term people actually search. This matches OpenAI moving Codex pricing docs under learn.chatgpt.com ([OpenAI](https://learn.chatgpt.com/docs/pricing)).

### Grok: one developer signal, Grok Build

**Grok's developer demand is Grok Build and nothing else.** SpaceX exercised its option to buy Cursor's parent for about $60B on Aug 14 ([Engadget](https://engadget.com/2195265/spacex-is-buying-ai-coding-startup-cursor-for-60-billion)). **Cursor was officially renamed Grok Build on Nov 30, 2026.** Cursor became the Grok Build desktop app and the Grok Build TUI became its terminal companion ([Grok](https://grok.com/news/cursor-is-now-grok-build)). That explains why "cursor" now pulls "grok build" (+1,550%) and why "cursor ai" fell from 6.0 to 1.8. The Grok Build CLI (May 2026) supports hooks, skills and MCP "out of the box" ([Grok](https://grok.com/news/grok-build-cli)). Grok Bot is an always-on work agent with usage separate from Grok and Cursor plans ([Grok](https://grok.com/news/introducing-grok-bot)), and Grok 4.8 had not shipped broadly as of the latest reports ([TestingCatalog](https://testingcatalog.com/grok-4-8-teaser-hints-at-december-9-release-date)). "Grok for Builders" is a Breakout term, but nobody could verify it, so it should not get a page.

### Coding agents: two head terms, two growers, three in decline

| Term | 12-mo avg (set) | Q1 to Q4 | Direction | Notable rising queries | Read |
|---|---|---|---|---|---|
| codex | 51 (agent set) | 33.8 to 36.0 | Flat to up; peak May 31-Jun 6 | Codex extension "could not start" error (+2,300%), codex usage resets (+550%), codex reset tracker (+70%), t3 code, orca | Head term, partly ambiguous (Warhammer and herbal "codex") |
| claude code | 48 (agent set) | 40.9 to 31.4 | Cooling from Mar 29-Apr 4 peak | autocompact token limit (+3,950% in 30 days), what is ultracode (+600%), claude code mods (+550%), antigravity vs claude code (+60-90%), t3 code | The head term every Agent Pulse cluster is measured against |
| antigravity | 15 (agent set) | 15.9 to 18.7 | Rising; peak Nov 29-Dec 5 | antigravity quota watcher (+3,300%), orchestrator (Breakout), t3 code (+850%), many Chinese-language queries | Growing, with quota pain |
| opencode | 11 (CLI set) | 7.9 to 11.3 | Growing; about a third of Claude Code | opencode go (top query), opencode browse, rune, v2 | The growing open-source option |
| github copilot | 10 (agent set) | 10.8 to 4.5 | Declining | copilot fusion (+300%), harness (+120%), desktop app (+100%) | Feature news, not limit pain |
| cursor ai | 5 (agent set) | 6.0 to 1.8 | Collapsing | grok build (+200%), who owns cursor ai (+100%) | Demand moving to "grok build" |
| kiro | 4 (CLI set) | 3.3 to 3.7 | Flat | None notable | Niche |
| gemini cli | 2 (CLI set) | 3.0 to 1.1 | Declining | agy cli (+130%), antigravity cli (+50%) | Replaced by Antigravity CLI |
| grok build | 1 (CLI set) | 0 to 0.4 | New since May 2026 | download grok build, grok build vs cursor | Tiny, growing |

Sources: [agent set](https://trends.google.com/trends/explore?date=today%2012-m&q=claude%20code,codex,cursor%20ai,github%20copilot,antigravity), [CLI set](https://trends.google.com/trends/explore?date=today%2012-m&q=claude%20code,gemini%20cli,opencode,kiro,grok%20build), [codex related](https://trends.google.com/trends/explore?date=today%203-m&q=codex), [claude code related](https://trends.google.com/trends/explore?date=today%203-m&q=claude%20code).

The three declines have structural causes, not just fading interest. **Copilot moved from premium requests to usage-based AI credits on June 1** ([freeainews](https://freeainews.com/news/ai-coding-tools-pricing-github-copilot-usage-based-billing-june-2026/)). Cursor became Grok Build. **Google replaced Gemini CLI with the closed-source Antigravity CLI, `agy`, from May 19** ([Google Developers Blog](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)). The rising harness names are Agent Pulse's direct neighbours. T3 Code, Orca and herdr all supervise several agents at once, and herdr even shows blocked, working and done states. A late-November comparison marked notifications and usage tracking "not covered" for all of them ([CodePick](https://codepick.dev/en/guides/choose-orca-herdr-paseo-t3-code/)).

Five kinds of noise need filtering before any of this counts as signal. **Generic lifestyle queries** ("how to make sushi", "cheapest flights to tokyo", "best time to visit maldives") appear as Rising for almost every AI term. They are almost certainly automated agent-demo traffic, not human intent. Person names pollute "claude". "Codex", "cursor" and "orca" are ambiguous terms. Several Breakouts remain unexplained (grok for builders, gemini neon cli, freellmapi, ponytail). The latest weekly point (Dec 20-26) is partial, so the most recent values understate interest.

## Searches have shifted from hitting limits to chasing resets

Most pain-point searches peaked in mid-2026 and have since fallen. From the first quarter to the last, **"codex usage limit" eased from 19.7 to 16.8, "claude code usage limit" fell from 15.0 to 8.2, "cursor usage limit" collapsed from 14.8 to 1.9 and "ccusage" slid from 10.3 to 7.1** ([Google Trends](https://trends.google.com/trends/explore?date=today%2012-m&q=claude%20code%20usage%20limit,codex%20usage%20limit,cursor%20usage%20limit,claude%20code%20notification,ccusage)). Two series bucked that trend. **"codex reset" ended the year about four times above where it started, but only through a third-quarter spike**: its quarterly averages ran 3.7, 13.2, 50.3 and 18.2, and the latest eight weeks sit at 5-13. It peaked Aug 16-22 ([Google Trends](https://trends.google.com/trends/explore?date=today%2012-m&q=claude%20code%20usage%20limit,claude%20usage%20tracker,claude%20code%20status%20line,claude%20code%20reset,codex%20reset)). **"claude limit" held near 40** ([Google Trends](https://trends.google.com/trends/explore?date=today%2012-m&q=claude%20limit,codex%20reset,codex%20limit,antigravity%20quota,copilot%20premium%20requests)).

Shared terms let you roughly scale the clusters against each other. In Q4 "claude limit" ran about 2.8x "codex reset" (39.8 vs 14.4). "codex reset" ran about 2x "codex limit" (14.4 vs 6.9) and about 6x "antigravity quota" (14.4 vs 2.5). "copilot premium requests" fell to 0.2. **"codex reset" also ran about 5x "claude code reset" (17.5 vs 3.2)**: Claude users search "claude limit" and "claude reset", not "claude code reset". Against the head term, "claude limit" is about 4% of "claude code" and "codex reset" about 2% ([Google Trends](https://trends.google.com/trends/explore?date=today%2012-m&q=vibe%20coding,ai%20coding%20agent,claude%20code,codex%20reset,claude%20limit)). These are long-tail but high-intent queries. The product-category terms Agent Pulse might naively target ("claude usage tracker", "ai usage tracker", "claude code hooks", "grok usage limit") are too small for Trends to report. **People search for the problem, not the tool category**, so the pages have to answer the problem and end in the product.

Each rising query traces back to a vendor change.

**Claude.** Anthropic now hands out occasional **limit resets of three types: five-hour, weekly and Fable**. You redeem them through a "Reset for free" button in Settings > Usage, which "isn't currently available in Claude Code in your terminal or IDE". A reset still applies to Claude Code because limits are shared ([Claude Help Center](https://support.claude.com/en/articles/17007452-what-is-a-limit-reset.md)). Since v2.1.234 Claude Code **waits through a usage limit and continues on its own after the reset** ([Claude Code docs](https://code.claude.com/docs/en/interactive-mode#wait-for-a-usage-limit-to-reset)). Its status line now receives `rate_limits.five_hour` and `rate_limits.seven_day` with `resets_at` timestamps ([Claude Code docs](https://code.claude.com/docs/en/statusline#rate-limit-usage)).

**Codex.** OpenAI separates **banked resets**, which you save and redeem yourself, from **automatic global resets** applied to accounts. Neither is "guaranteed or scheduled". You redeem a banked reset with "Redeem reset" under `/usage` once a covered allowance is under 80% remaining. A desktop setting, "Allow your assistant to use resets", only works at 10% or less remaining. Pro tiers have only a weekly allowance ([OpenAI Help](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)). The breakout search string, "give codex the ability to use a reset when you explicitly request it … 10% or less remaining. resets are never used automatically", reads like that setting's in-app description. "Tibo" searches follow Codex lead Thibault Sottiaux, who announces global resets on X ([codex-resets.com](https://codex-resets.com/)). The Aug 16-22 "codex reset" peak lines up with the "Codex limits spark frustration among subscribers" thread, whose posts date from Aug 16-17. OpenAI's main rate-limit discussion thread had **1,080 replies and was still active on Dec 20** ([OpenAI Community](https://community.openai.com/t/codex-limits-spark-frustration-among-subscribers/1390408?page=2)). One developer described planning around resets as a "gambler's dilemma" and asked for an unused-reset count beside the usage icon ([OpenAI Community](https://community.openai.com/t/how-should-developers-plan-around-codex-resets/1395030)).

**Antigravity.** Free and Plus quotas refresh weekly. Pro and Ultra refresh every five hours up to a weekly cap. An "Enable AI credit overages" setting spends credits after quota runs out ([Antigravity docs](https://antigravity.google/docs/plans)). Paid users report being stuck on "Starter" quota ([Google AI Dev Forum](https://discuss.ai.google.dev/t/paid-google-ai-ultra-active-but-antigravity-remains-starter-quota/205531)), and unofficial quota-watcher extensions have multiplied in response ([wusimpl](https://github.com/wusimpl/AntigravityQuotaWatcher)). The "antigravity quota" series itself halved from 5.0 to 2.5 even as "antigravity" grew. The +3,300% on "quota watcher" is growth from a small base, so this cluster wins on low competition and product fit, not volume.

Searchers paste UI strings verbatim, and each string is a cheap long-tail target with a direct product tie-in:

- "usage limit reached ∙ resets [time] ∙ limits shared with claude code" (Breakout)
- "You've hit your org's monthly usage limit", which a GitHub bug reports on individual Pro accounts with no org ([claudeissues #52908](https://claudeissues.com/issue/52908-bug-youve-hit-your-orgs-monthly-usage-limit))
- the Claude Code messages "You've hit your session limit · resets 3:45pm" and "You've hit your weekly limit · resets Mon 12:00am" ([Claude Code docs](https://code.claude.com/docs/en/errors#youve-hit-your-session-limit))
- "Reset for free"
- "Redeem reset"
- the Codex 10% reset setting text
- "your antigravity starter quota" (+180%)
- "Individual quota reached"
- "Enable AI credit overages"

The notification cluster is the cautionary case. **"claude code notification" peaked Jul 26-Aug 1 and then fell 79% (25.3 to 5.3)**, which makes it the steepest drop among Agent Pulse's existing targets. Claude Code now has a built-in notification with a `preferredNotifChannel` setting ([Claude Code docs](https://code.claude.com/docs/en/terminal-config#play-a-sound-with-a-notification-hook)). The Desktop app sends OS notifications when a session finishes ([Claude Code docs](https://code.claude.com/docs/en/desktop#get-notified-when-a-session-finishes)), and `claude agents` shows running, needs-input and done states ([Claude Code docs](https://code.claude.com/docs/en/agent-view)). The basic need is met. Open feature requests still ask Anthropic to "notify differently for 'waiting on a permission prompt' and 'task finished'" ([#94373](https://claudeissues.com/issue/94373-feature-desktop-notify-differently-for-waiting-on-a-permission-prompt-and-task-f)) and to stop notifying "on every turn end" ([#87351](https://claudeissues.com/issue/87351-feature-desktop-app-option-to-notify-only-when-attention-is-needed-or-a-session)). Agent Pulse already separates those two cases: its bubble turns blue when Claude Code needs input and amber when a turn finishes. No vendor covers every agent at once.

Overnight runs and guardrails do not register in Trends, but the pain persists. A steady stream of data-loss incidents ran into Q4, including a production database and its snapshots deleted ([Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-code-deletes-developers-production-setup-including-its-database-and-snapshots-2-5-years-of-records-were-nuked-in-an-instant)). Quota-aware overnight runners such as claude-overnight exist only for macOS and Linux ([PyPI](https://pypi.org/project/claude-overnight/)). Anthropic's headless docs also note that **`--bare` mode ignores the claude.ai subscription login and needs an API key** ([Claude Code docs](https://code.claude.com/docs/en/headless.md)). For runs signed in with a Claude plan, though, Anthropic says `claude -p` and the Agent SDK draw from subscription limits ([Claude Help Center](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan)). So backlog runs spend the same windows the meter shows.

## Small vendors, not giants, hold the queries that fit Agent Pulse

More than 30 tools compete here, but the field is fragmented. Most are macOS-only menu-bar meters, terminal reporters in the ccusage family, single-provider reset trackers, IDE extensions or macOS-only session panels. The closest rivals are Caprock (free for individuals, cross-platform, sessions plus limits), CodeBurn (free, MIT, 42 tools), Token Monitor (usage plus running/waiting status for Claude Code and Codex) and Vibe Island (status, approvals and limits, but macOS-only and paid) ([Caprock](https://caprock.dev/guides/claude-code-usage-monitors/); [SessionWatcher](https://sessionwatcher.com/guides/best-claude-code-usage-trackers); [Vibe Island](https://vibeisland.app/guides/monitor-multiple-ai-coding-agents/)). Agent Pulse's honest differentiators are four. It combines live working/waiting/idle/error status with multi-provider limit meters in one free app for Windows, macOS and Linux. It covers Antigravity CLI and IDE, Grok Build, OpenCode, Kiro and Muse Code alongside the big four. Its command guardrails and its usage-gated headless backlog had no counterpart in any tool the research surfaced. And it is AGPL and fully local. **Windows and Linux are the clearest under-served platforms**: most polished meters are macOS-first, and Windows options are mostly small community ports or single-provider tray apps.

Who ranks depends on the cluster:

| Cluster | Who ranks today | What it means for Agent Pulse |
|---|---|---|
| "codex reset tracker", "codex reset today" | Live trackers that classify Tibo's posts automatically. codex-resets.com shows 78 events since Sep 17, 2025, an average 6.0-day interval, a REST API, an MCP server and alerts ([codex-resets.com](https://codex-resets.com/)). CostGoat and a dozen clones follow ([CostGoat](https://costgoat.com/resets/codex)). | A static page cannot beat them, and public trackers cannot see your account. Agent Pulse should own "your own Codex reset time on your desktop" and link out for announcements. |
| Claude reset | Anthropic's Help Center plus near-identical explainers, including a GitHub Pages site ([usagemeterclaude](https://usagemeterclaude-source.github.io/usage-meter-for-claude/claude-usage-limit-reset.html)) | A github.io domain is no barrier. |
| Antigravity quota | Forum threads and unofficial extensions, at least one apparently with a Google OAuth client secret in its README ([GitHub](https://github.com/sakethreddypingili/antigravity-quota-watcher)) | The softest cluster. |
| Trackers | Vendor-written "N tools compared" and "X alternative" pages from Caprock, SessionWatcher, Notchy, Vibe Island and Wburn ([Notchy](https://notchy.dev/alternatives/ccusage/); [Wburn](https://xakpc.dev/apps/wburn/ccusage-alternative-windows/)) | Agent Pulse has none of these formats. |
| Head comparisons | DataCamp, Augment Code, Firecrawl, Morph | Out of reach without backlinks. |
| Grok Build how-to | Already saturated | The open gap is Grok Build usage limits and monitoring, which no result covered. |

AI answers raise the bar further. Ahrefs found **position-1 click-through 58% lower when an AI Overview appears** ([Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks/)). For a definitional query like "when does claude weekly limit reset", the Overview likely answers outright. This is an inference: Overview presence could not be observed. Google says there is no special AI optimisation. Its guidance is to offer first-hand, non-commodity content, to "keep important information accurate and up to date", and to avoid creating large numbers of pages that target query variations ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). Answer engines lean on listicles, product pages, YouTube and Reddit ([Lightsite](https://www.lightsite.ai/blog/ai-citation-sources-study-2026)). The practical rule: **every page should end in something an AI answer cannot give**, such as a personal live readout of your own windows, resets or quota, an OS-specific screenshot, or an alert. That is exactly what Agent Pulse is.

## Keyword map: fifteen clusters, one strong page each

Demand figures are Trends indices from the sets cited above. Competition is qualitative, based on WebSearch/WebFetch checks rather than a logged-in Google results page. Priority P1 means the next two to four weeks, P2 the following month, and P3 opportunistic. Variants that share intent go to one page. For example, "codex reset", "codex limit reset", "will codex reset" and "codex reset today" all belong on one Codex reset page, not on separate thin pages.

| Cluster | Primary keyword | Secondary / long-tail (exact pasted strings in quotes) | Relative demand and trend | Competition | Target page | Priority |
|---|---|---|---|---|---|---|
| Codex resets | codex reset | codex limit reset, banked reset codex, codex free reset, will codex reset, codex reset today, tibo reset, codex usage reset(s), "Redeem reset", "Allow your assistant to use resets", "give codex the ability to use a reset when you explicitly request it … 10% or less remaining. resets are never used automatically" | Avg 21-26; Q1 to Q4 about 4x (3.7 to 14.4); about 2% of "claude code"; "codex usage resets" +550%; settings string Breakout | High for live "today/tracker" queries; Medium for explainers (OpenAI Help, small blogs) | New: `codex-reset` | P1 |
| Codex limits | codex usage limit | codex limit, codex rate limit, codex usage, codex token usage (+50%), chatgpt codex usage (+50%), codex pro 5 hour limit, codex usage tracker windows | Largest pain series (avg 37) but past its Jul 12-18 peak (19.7 to 16.8); "codex limit" 15.1 to 6.9 | Medium (fewer dedicated explainers than Claude; Windows results are GitHub repos) | New: `codex-usage-limits` | P1 |
| Claude limit timing and Ultra | claude limit reset | when does claude weekly limit reset (+80%), 5 hour limit claude (+60%), claude weekly limit, claude code weekly limit, claude 5 hour limit removed (+800%), claude ultra, claude max vs ultra limits, claude pro limit, claude session limit | "claude limit" is the largest Agent-Pulse-aligned term (avg 53, steady 41.4 to 39.8); "claude code usage limit" fading (15.0 to 8.2) | High (Help Center plus dozens of "explained (Month 2026)" posts) | Update: `claude-code-5-hour-limit-reset` | P1 |
| Claude free resets | how to get claude limit resets | claude reset for free (+160%), free claude reset (+120%), claude full reset (+140%), claude opus 5.5 reset (Breakout), claude fable reset, "Reset for free", "Limit resets" | Fastest risers inside "claude limit" and "claude reset" related queries | Medium (Help Center, ClaudeKit, herdbell) | New: `claude-limit-reset` | P1 |
| Claude limit banners | claude usage limit reached | "usage limit reached ∙ resets … ∙ limits shared with claude code" (Breakout), "You've hit your org's monthly usage limit" (Breakout), "You've hit your session limit", "You've hit your weekly limit · resets Mon 12:00am", "Continuing automatically at …" | Breakout strings under "claude usage limit" | Low to Medium (GitHub issues and mirrors) | New: `claude-usage-limit-messages` | P2 |
| Multi-agent awareness | monitor multiple ai coding agents | which claude code agent needs input, claude code agent view, run multiple claude code sessions, claude code and codex at the same time, t3 code / orca / herdr monitoring, "which one stopped and needs me" | Phrase too small for Trends; harness names rising (t3 code +200% to +850%, herdr Breakout, orca +90-180%) | Medium (Vibe Island guide, Orbtile, GitHub repos) | New: `monitor-multiple-ai-coding-agents` | P1 |
| Usage trackers | claude code usage tracker | best claude code usage tracker, claude usage tracker, codex usage tracker, ccusage alternative, ccusage windows, codexbar alternative windows | "ccusage" avg 14 but declining (10.3 to 7.1); "claude usage tracker" avg 1 | Medium to High, but all small vendors | New: `best-claude-code-usage-trackers`; New: `ccusage-alternative`; Update: `claude-code-usage-tracker-windows`, `codexbar-vs-agent-pulse` | P1 (comparison), P2 (ccusage page) |
| Antigravity quota | antigravity quota | antigravity quota watcher (+3,300%), antigravity reset (+200%), antigravity starter quota, "your antigravity starter quota" (+180%), "Enable AI credit overages", "Individual quota reached", antigravity model quota | Small and halving (5.0 to 2.5) while parent "antigravity" rises | Low (forums plus unofficial extensions) | Update: `antigravity-free-weekly-quota`; New: `antigravity-quota-watcher` | P1 (update), P2 (new) |
| Grok Build (formerly Cursor) | cursor grok build | grok build vs cursor, who owns cursor ai (+100%), grok build usage limit, grok build cli, grok build desktop, cursor usage limit | Tiny ("grok build" avg 1) but "grok build" +1,550% under "cursor"; "cursor usage limit" collapsed (14.8 to 1.9) | How-to: High; usage and monitoring: Low | New: `cursor-grok-build-usage`; sitewide wording sweep | P1 (wording), P2 (page) |
| Overnight runs | run claude code overnight | claude -p overnight, claude --bare, codex exec overnight, unattended claude code, night queue | Not measurable in Trends | Medium (dev.to write-ups, claude-overnight) | New: `run-claude-code-overnight` | P2 |
| Guardrails | block rm -rf claude code | claude code deleted my files, git push --force protection, is dangerously-skip-permissions safe, claude code safety hooks | Not measurable; steady incident news | Medium (dev.to, Docker blog); no competing tool | New: `block-dangerous-commands-claude-code-codex` | P2 |
| Notifications | claude code notification | notification permission vs done, "Claude is waiting for your input", slack alert claude code, codex notification | Collapsed (25.3 to 5.3) | High (official docs, many blogs) | Update: `claude-code-notification-when-done` | P3 (edit only) |
| Plan value and cost | claude max vs ultra | claude pro vs max vs ultra, is claude max worth it, claude code token usage (+80%), chatgpt plus vs pro for codex, google ai ultra vs claude max | Moderate; token-usage queries rising | High (pricing guides) | New: `claude-pro-vs-max-vs-ultra` | P3 |
| Autocompact | claude code autocompact token limit | autocompact 400k, "Context left until auto-compact", /autocompact 1M | +3,950% (30 days), Breakout under "claude limit" | Low (Cyrus, The New Stack) | New: `claude-code-autocompact-400k` | P3 |
| Head comparisons and consumer agents | claude vs chatgpt | antigravity vs claude code, opencode vs claude code, grok vs claude, best ai coding agent, claude duet vs grok bot, chatgpt dots | Moderate to high, mostly consumer | Very high (DataCamp, Augment, Firecrawl, Morph) | No dedicated page; add "usage limits" comparisons and a "Does Claude Duet use my Claude Code limits?" FAQ inside other pages | Skip |

Two splits need clean cross-links to avoid cannibalisation. The existing reset page owns *when* Claude limits reset (5-hour, weekly, Ultra). The new `claude-limit-reset` page owns *how to get* a free reset. On the Codex side, `codex-reset` answers "when do I get more" and `codex-usage-limits` answers "how much do I get". Each page should link to its pair in the first screen.

## A thirteen-page backlog, ordered by demand times fit

| # | Proposed title | Slug | Primary keyword | Angle using real Agent Pulse features | Format | Why now |
|---|---|---|---|---|---|---|
| 1 | Codex Reset Explained: Banked Resets, Global (Tibo) Resets and Your Own Reset Time | `codex-reset` | codex reset | The ChatGPT (Codex) meter shows your personal 5-hour and weekly windows, which public trackers cannot see. Explain "Redeem reset" (under 80% remaining), the 10% "Allow your assistant to use resets" setting, expiry, and Pro's weekly-only allowance. Link to codex-resets.com for announcements instead of cloning it. | Explainer, refreshed monthly | About 4x growth; settings-string Breakout; 1,080-reply thread still active |
| 2 | Codex Usage Limits by Plan (Dec 2026): Plus, Pro, Business and Go | `codex-usage-limits` | codex usage limit | Allowance shapes by plan (Go monthly; Plus and Business Standard 5-hour plus weekly; Pro weekly only), `/status` and Settings > Usage, then Agent Pulse's Codex meter and 20%-remaining warning on Windows, macOS and Linux. Token burn shown via the timeline as estimated API-equivalent cost. | Refreshed-monthly limits page | Largest pain series; Pro dropped its 5-hour window |
| 3 | When Does the Claude Limit Reset? 5-Hour, Weekly and Ultra (refresh) | `claude-code-5-hour-limit-reset` (existing) | claude limit reset | See page changes below: Ultra, auto-continue, weekly timing, corrected backlog copy | Refreshed-monthly limits page | Page predates the Oct 30 Ultra change; "claude 5 hour limit removed" +800% |
| 4 | Claude "Reset for Free": How to Get a Claude Limit Reset (and Why Claude Code Lacks the Button) | `claude-limit-reset` | how to get claude limit resets | The three reset types, where the button lives, and why a reset on claude.ai also refills Claude Code. The Agent Pulse meter confirms the refill without opening a browser. | Explainer | +1,500%; Opus 5.5 reset Breakout; Fable 5.2 offers |
| 5 | How to Monitor Multiple AI Coding Agents at Once (Windows, macOS, Linux) | `monitor-multiple-ai-coding-agents` | monitor multiple ai coding agents | Bubbles across Claude Code, ChatGPT (Codex), Antigravity, Grok Build, OpenCode, Copilot, Kiro and Muse Code. Blue for waiting, amber for finished. Discord/Slack alerts. Works alongside T3 Code, Orca and herdr. Honest table against Claude Code agent view, herdr and Vibe Island. | Guide plus comparison table | Harness names rising; harnesses lack notifications and usage tracking ([CodePick](https://codepick.dev/en/guides/choose-orca-herdr-paseo-t3-code/)); "re-entry tax" discussion ([Product Hunt](https://www.producthunt.com/p/vibecoding/your-ai-agent-is-waiting-for-you-your-attention-isn-t-how-much-time-do-you-lose-to-this)) |
| 6 | Claude Code and Codex Usage Trackers Compared (Dec 2026) | `best-claude-code-usage-trackers` | claude code usage tracker | Honest, dated table covering CodexBar, Win-CodexBar, ccusage, Caprock, CodeBurn, SessionWatcher, Vibe Island, Token Monitor, CodeZeno and Agent Pulse. Platforms, price, licence, status vs limits. First-party disclosure and a "checked" date. | Comparison listicle, re-checked monthly | Every competitor owns this format; Agent Pulse has none |
| 7 | Antigravity Quota Watcher for Your Desktop (CLI and IDE, Local Only) | `antigravity-quota-watcher` | antigravity quota watcher | The per-model Antigravity quota meter covers `agy` and the IDE from one window, runs locally and needs no pasted OAuth secret. Compare with the VS Code / Open VSX extensions. | Alternative page | +3,300%; weakest competition; extension security red flag |
| 8 | Cursor Is Now Grok Build: Usage Limits, Models and How to Track Both | `cursor-grok-build-usage` | cursor grok build | Agent Pulse monitors the Grok Build desktop app (the former Cursor billing-cycle meter) and the Grok Build CLI (weekly-pool meter). Explain that these are two different integrations. | Explainer | +1,550% under "cursor"; rebrand about three weeks old |
| 9 | Claude Usage Limit Messages Decoded | `claude-usage-limit-messages` | claude usage limit reached | Each banner as an H2 with exact punctuation, auto-continue at reset, the org-monthly string on Pro accounts, Opus/Sonnet-specific limits, and Claude Duet sharing the same limits | Error-string explainer | Two Breakout strings |
| 10 | Run Claude Code and Codex Overnight with Guardrails and a Usage Gate | `run-claude-code-overnight` | run claude code overnight | The Backlog Kanban runs Claude Code or Codex headlessly, the usage gate stops new cards near the limit, and guardrails block destructive commands. Runs on Windows too. Explain that `--bare` uses an API key. Say plainly that runs signed in with a Claude plan spend the same subscription limits the meter shows. | Guide | Incidents through Oct 2026; claude-overnight is macOS/Linux only |
| 11 | Block rm -rf and Force Pushes in Claude Code and Codex | `block-dangerous-commands-claude-code-codex` | block rm -rf claude code | The guardrails engine, the incident timeline, and how it compares with hand-written hooks or mods | How-to | No competing tool offers guardrails |
| 12 | Claude Pro vs Max vs Ultra: Measure Your Usage Before You Upgrade | `claude-pro-vs-max-vs-ultra` | claude max vs ultra | Analytics show estimated API-equivalent value and window pressure. Verified Ultra has no 5-hour window and has a separate Fable weekly limit ([Help Center](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)). | Comparison, refreshed on plan changes | Rename confused buyers; "claude code token usage" +80% |
| 13 | Claude Code Autocompact at 400K: Why Your 1M Context Compacts Early | `claude-code-autocompact-400k` | claude code autocompact token limit | The v2.1.334 change and how to revert it (`/autocompact 1M`); the timeline shows per-session token use (estimated) | Short explainer | +3,950% in 30 days |

The order of this table has been replaced by "Revised order" in the verification section near the top. Items 1 and 2 merge into one page, item 4 folds into the existing reset page, and items 9-13 wait.

**Defer a page on OpenCode Go limits until Agent Pulse meters Go.** Its dollar caps of $12 per 5 hours, $30 per week and $60 per month map well onto a meter ([OpenCode docs](https://opencode.ai/docs/go/)), and "opencode go" is that brand's top query.

Five product gaps would make several of these pages more truthful and more clickable. Each is an inference from the research, so verify it in the code before publishing:

- **Weekly-only meters.** Verified Ultra and Codex Pro accounts have no 5-hour window. The meter should hide or relabel the 5-hour bar rather than show 0% or a stale value.
- **Banked resets.** Show the count of unused Codex banked resets and their expiry, which is the exact ask in the OpenAI thread.
- **Antigravity tier and overages.** Show whether the account is on Starter or Pro and warn before overages begin.
- **Cursor usage source.** Confirm that the Cursor usage endpoint Agent Pulse reads still works after the Grok Build rebrand.
- **Copilot harness attribution.** Check attribution when a VS Code session runs the Claude or Codex harness under Copilot billing ([VS Code blog](https://code.visualstudio.com/blogs/2026/11/18/copilot-harness)).

Three site mechanics matter for every new page. Each needs a content file in `github-pages/src/pages/content/` **and** an entry in `links.ts`, because the prerender fails if the two disagree. The `updated` field feeds `dateModified` in the page's JSON-LD, so change it only when the content changes. The FAQ feeds `FAQPage` schema, which makes it the place for the exact question forms from Trends ("when does claude weekly limit reset", "will codex reset").

## Existing pages: retitle most, correct one

The Claude reset page needs the most work. It was last updated 2026-10-09, three weeks before Ultra removed the 5-hour limit for verified accounts. It still says the weekly limit "resets on its own 7-day cycle", but Anthropic describes a fixed weekly time per account shown in Settings > Usage ([Claude Help Center](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)). Its "Don't waste a window" section says backlog agents "can use that spare capacity". An earlier draft of this report called that a breach of the project's billing-pool rule. It is not. Anthropic's help page, updated Oct 7, 2026, says headless runs signed in with a Claude plan draw from subscription limits ([Claude Help Center](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan)). The sentence is accurate and can stay, and so can the README's "executes queued tasks during your idle windows".

| Page (live URL) | Current title / H1 | Proposed title | Proposed meta description | H1 and content focus |
|---|---|---|---|---|
| [`claude-code-5-hour-limit-reset`](https://dipen-dedania.github.io/agent-pulse/claude-code-5-hour-limit-reset/) | "When Does the Claude Code 5-Hour Limit Reset?" / same | When Does the Claude Limit Reset? 5-Hour, Weekly and Ultra \| Agent Pulse | Claude's 5-hour window resets five hours after your first message; the weekly limit resets at a fixed time per account. Verified Ultra has no 5-hour limit. | H1 "When do Claude and Claude Code limits reset?". Add H2 "Ultra has no 5-hour limit (verified accounts)": Max $100 keeps both windows; Ultra keeps a weekly cap plus a separate Fable weekly limit. Add H2 "Claude Code now waits and continues after a reset" (`autoContinueAtUsageLimit`). Fix the weekly-timing sentence. Keep the backlog sentence: it is accurate for runs signed in with a Claude plan. Note that the scheduler matters only on plans that still have a 5-hour window. Link to `claude-limit-reset`. Add FAQs "Was the Claude 5-hour limit removed?" and "Does Claude Duet use my Claude Code limits?". Bump `updated`. |
| [`claude-code-usage-tracker-windows`](https://dipen-dedania.github.io/agent-pulse/claude-code-usage-tracker-windows/) | "Claude Code Usage Tracker for Windows (Free)" / "A Claude Code usage tracker that runs on Windows" | Keep the current title. The page already sits on page 1 of Google for "claude code usage tracker windows" | See Claude Code 5-hour and weekly limits, ChatGPT (Codex), Grok Build (formerly Cursor) and Antigravity quotas live on Windows. Free, open source, local. | Keep the H1. Replace "Cursor's billing cycle" with "Grok Build (formerly Cursor) billing cycle", add the Grok weekly pool, add an "If you're on Ultra" note, and link to the tracker comparison. |
| [`claude-code-notification-when-done`](https://dipen-dedania.github.io/agent-pulse/claude-code-notification-when-done/) | "How to Set Up Claude Code Notifications" / "Get notified when Claude Code needs your permission" | Claude Code Notifications: "Needs Permission" vs "Done" \| Agent Pulse | Claude's desktop alerts can fire on every turn. Agent Pulse shows blue when Claude Code needs permission and amber when it's done, with Slack or Discord alerts. | H1 "Know when Claude Code needs permission, not just when it's done". Add an honest section on the built-in `preferredNotifChannel`, Desktop OS notifications and `claude agents`, then cover cross-agent alerts (Codex, Antigravity, Grok Build). Link to the multi-agent page. No new investment beyond this edit. |
| [`maximize-claude-code-codex-sessions`](https://dipen-dedania.github.io/agent-pulse/maximize-claude-code-codex-sessions/) | "Get More from Claude Code and Codex Sessions" / "How to get more from every Claude Code or Codex session" | Hit Your Claude Code Limit? How to Make It (and Codex) Last \| Agent Pulse | Read your meters before picking a task, cut retry waste, watch ultracode's token burn, and see which agent still has headroom: Claude Code, ChatGPT (Codex) or Antigravity. | H1 "How to make Claude Code and Codex limits last longer". Add a section on ultracode and dynamic workflows, which "can consume substantially more tokens" ([Anthropic](https://claude.com/blog/introducing-dynamic-workflows-in-claude-code)), and a cross-tool rationing section built on the meters. |
| [`antigravity-free-weekly-quota`](https://dipen-dedania.github.io/agent-pulse/antigravity-free-weekly-quota/) | "Maximize Your Free Antigravity Quota" / "How to get more from Antigravity's free weekly Gemini quota" | Antigravity Quota Explained: Starter, 5-Hour and Weekly Resets \| Agent Pulse | Free and Plus quotas refresh weekly; Pro and Ultra refresh every five hours up to a weekly cap. What Starter quota and AI credit overages mean, and how to track them. | H1 "How Antigravity's quota resets, and how to make the free week count". Add H2s "Your Antigravity Starter quota" and "Enable AI credit overages: when credits get spent", plus an FAQ on "Individual quota reached". Call the CLI Antigravity CLI (`agy`), not Gemini CLI. Link to `antigravity-quota-watcher`. |
| [`codexbar-vs-agent-pulse`](https://dipen-dedania.github.io/agent-pulse/codexbar-vs-agent-pulse/) | "CodexBar vs Agent Pulse: Usage Tracking and Agent Alerts" | CodexBar Alternative for Windows: CodexBar vs Agent Pulse | CodexBar runs on macOS and Linux with no Windows build. Compare it with Agent Pulse, a free Windows, macOS and Linux app with usage limits and agent status alerts. | Keep the comparison H1. Mention the community Win-CodexBar port honestly ([Win-CodexBar](https://github.com/nesszer/Win-CodexBar)). Re-check facts and dates. |
| [`tokens-4-breakfast-alternative`](https://dipen-dedania.github.io/agent-pulse/tokens-4-breakfast-alternative/) | "Tokens 4 Breakfast Alternative for Windows & Linux" / "Agent Pulse vs Tokens 4 Breakfast" | Keep | Keep | Change the table row "Codex, Cursor, Copilot usage" to "Codex, Grok Build (formerly Cursor), Copilot usage". Re-verify competitor facts (last checked 2026-10-09) before bumping `updated`. |
| [`claude-pulse-vs-agent-pulse`](https://dipen-dedania.github.io/agent-pulse/claude-pulse-vs-agent-pulse/) | "Claude Pulse vs Agent Pulse: Permission Alerts and Remote Approvals" | Keep | Keep, but say "Agent Pulse desktop app" once | Low demand; no change beyond brand disambiguation. |
| [`install-agent-pulse-mac`](https://dipen-dedania.github.io/agent-pulse/install-agent-pulse-mac/) | "How to Install Agent Pulse on Mac and Open It the First Time" / "Install Agent Pulse on your Mac" | Install Agent Pulse on Mac: Fix "Agent Pulse" Not Opened | Keep | Put the exact macOS dialog wording in an H2, since people paste it into search. Low priority. |
| [Homepage](https://dipen-dedania.github.io/agent-pulse/) (and og:title) | "Agent Pulse – Desktop Monitor for Claude Code, Codex and Cursor" | Agent Pulse: Free Desktop Monitor for Claude Code, Codex and Antigravity | Status bubbles and usage-limit meters for Claude Code, ChatGPT (Codex), Antigravity, Grok Build (formerly Cursor), Copilot and OpenCode. Windows, macOS, Linux. Local. | Swap "Cursor" for the rising "Antigravity" in the title, carry "Grok Build (formerly Cursor)" in the description and `SoftwareApplication` schema, and add "usage limits and resets" to the hero copy. |

## Off-site assets, freshness and Search Console close the loop

**The GitHub repo is itself a ranking asset.** In this space GitHub repositories rank directly for tool queries such as status lines, quota watchers and Windows Codex trays. Today the repo's description reads only "Know what your agents are doing". It has four topics (ai-agents, claude-code, codex, copilot) and 14 stars ([GitHub API](https://api.github.com/repos/Dipen-Dedania/agent-pulse)).

- **Description.** Rewrite it along the lines of "Free desktop status bubbles and usage-limit meters for Claude Code, Codex, Antigravity, Grok Build (formerly Cursor), Copilot and OpenCode. Windows, macOS, Linux."
- **Topics.** Expand toward the 20-topic maximum: usage-tracker, rate-limit, claude-code-usage, codex-usage, antigravity, grok-build, cursor, opencode, ai-coding-agent, desktop-app, electron, windows, notifications and mcp-server.
- **README.** Open with that keyword sentence instead of "Ambient, glanceable awareness of AI coding agents". Add H2s that match the clusters ("Usage limits and resets", "Monitor multiple AI coding agents", "Command guardrails"). Fix the "idle windows" backlog wording.

Off the site, three channels are worth the effort:

- **Directories.** List Agent Pulse on AlternativeTo against CodexBar, ccusage, Vibe Island and Tokens 4 Breakfast, and on Glama and other MCP directories, since it ships an MCP server. These listings already appear in results for adjacent queries ([AlternativeTo](https://alternativeto.net/software/codex-reset-tracker/about/); [Glama](https://glama.ai/mcp/connectors/dev.tokenusage/codex)).
- **Communities.** Answer genuinely, with authorship disclosed, in r/ClaudeAI, r/ClaudeCode and r/codex, the OpenAI rate-limit thread and the Google AI Developers Forum quota threads. Use Show HN for a release. The research could not reach Reddit directly, so check the wording people actually use there before finalising titles.
- **Video.** Record short demo videos (a reset landing on the meter, four agents with one turning blue). One study found Google's AI Overviews cite YouTube in most answers ([Lightsite](https://www.lightsite.ai/blog/ai-citation-sources-study-2026)).

**Freshness is a competitive edge.** Competitors' visible dates contradict themselves. CostGoat's header said "Last updated December 2, 2026" while listing a Dec 19 event ([CostGoat](https://costgoat.com/resets/codex)). Put a month in the title only on pages that are genuinely refreshed monthly (Codex limits, Claude limits, the tracker comparison). Keep the visible "Last updated" date matched to `updated`. Run a monthly re-check against five sources:

- the Claude Ultra and limit-reset Help Center articles
- OpenAI's Codex resets article and pricing page
- the Antigravity plans doc
- the Grok Build and Cursor status
- the competitor set in the comparison table

**The name clash is real, but not the one the first draft named.** On Google itself the site ranks first for "agent pulse claude code". The neighbours sharing the name are AgentPulse at vibedash.dev (phone control for agents), the jstuart0/agentpulse repo (a self-hosted dashboard for Claude Code and Codex sessions) and an "agent-pulse" skill listed on mcpservers.org. The "CLI Pulse" result came from a non-Google search tool. Use the phrase "Agent Pulse desktop app (Windows, macOS, Linux)" consistently in titles, descriptions and schema.

For measurement, verify a URL-prefix Search Console property for `https://dipen-dedania.github.io/agent-pulse/` with the HTML-tag method. A Domain property is impossible on github.io because you do not control its DNS. Then submit the sitemap and record a baseline before publishing. Use Performance > Search results > Query > Custom (regex) with these filters:

| Cluster | Query regex to watch | Pages | What to look for |
|---|---|---|---|
| Codex resets | `(?i)codex.*(reset\|banked\|redeem)\|tibo` | `codex-reset` | Impressions first; position climbing from 28-day window to window |
| Codex limits | `(?i)codex.*(limit\|usage\|rate\|token)` | `codex-usage-limits`, Windows tracker | Same |
| Claude limits and resets | `(?i)claude.*(limit\|reset\|ultra\|weekly\|5.?hour\|session)` | reset page, `claude-limit-reset`, banners page | Split timing vs free-reset queries to check the two pages don't cannibalise |
| Claude banners | `(?i)(hit your\|usage limit reached\|limits shared)` | `claude-usage-limit-messages` | Exact-string matches |
| Antigravity | `(?i)antigravity.*(quota\|reset\|starter\|overage\|credit)` | Antigravity pages | Low volume; expect few but high-intent clicks |
| Monitoring and trackers | `(?i)(monitor\|tracker\|ccusage\|codexbar\|multiple.*agent\|agent view)` | multi-agent page, comparison, alternatives | Click-through from comparison-type queries |
| Grok Build | `(?i)(grok build\|cursor)` | `cursor-grok-build-usage`, wording sweep | Whether "cursor" queries shift to "grok build" |
| Brand | `(?i)agent ?pulse` | Homepage | Impressions vs any "cli pulse" confusion |

Queries that AI Overviews answer will show impressions without clicks, so judge those pages by downstream signals as well. Those signals are GitHub release downloads (the README badge already tracks them), stars, and the referrer list in the repo's traffic insights. Re-pull the same Trends comparison sets each month to confirm the clusters are still growing.

## Caveats: relative indices, worldwide noise and moving targets

- **Trends shows relative interest, not search volumes.** Each comparison set is scaled so its own peak week equals 100. Cross-set comparisons in this report rely on shared anchor terms ("claude code", "codex reset", "claude limit"). Small values (1-3) are rounding-sensitive, so ratios built on them are rough.
- **Scope and noise.** The data is worldwide, all categories, web search only. It mixes languages: the many Chinese-language Antigravity queries show demand that English pages will not capture. Rising lists carry the noise described above (lifestyle queries, person names, ambiguous "codex", "cursor" and "orca"). The latest week is partial.
- **Results-page checks.** The competitor research used WebSearch and WebFetch, not Google. The verification pass then checked ten queries on Google itself (US, English) in a signed-in browser, so those results may be personalised. No backlink or volume tools were available. Reddit threads could not be opened directly.
- **Secondary-sourced or unverified facts.**
  - The May 2026 "doubled" Claude 5-hour limits are secondary-sourced only.
  - The Claude for Open Source "six months of Ultra" terms come from secondary sources.
  - The Opus 5.5 reset expiry date is secondary-sourced.
  - Grok Bot pricing is unclear.
  - "Starter quota" has no official Google definition.
  - Sources disagree on whether Claude's weekly reset is rolling or fixed.
  - "Grok for Builders", "gemini neon cli" and several harness Breakouts are unexplained.
- **Vendor limits change fast.** Ultra arrived Oct 30, autocompact changed Dec 1, Codex global resets landed Dec 2, 3, 12 and 19, and Copilot changed its billing model in June. Every limits page here needs the monthly re-check above, and the claim "no five-hour limit" must stay qualified to *verified* Ultra accounts.

## Conclusion

Agent Pulse's most defensible search asset is that it reads **personal state**: your own 5-hour and weekly windows, your Codex reset time, your Antigravity quota, which of your agents is waiting. Public reset trackers cannot see an account, and AI Overviews can only recite the generic rule. So the winning pattern is not "rank for the tracker category", which barely registers in Trends. It is to answer the limit or reset question honestly, then show the reader their own number. This reframes the comparison and alternative pages too. Most competitors are macOS-first meters or harnesses that skip notifications and usage, so "status plus limits on every OS" makes a sharper pitch than any feature list.

The second implication is about timing. Nearly every rising query here was created by a vendor policy change in the last ten weeks: Ultra, free resets, banked resets, the Grok Build rebrand, Starter quota, autocompact. Demand concentrates in the days after such changes and decays as official docs and AI answers catch up. A monthly re-check and a habit of publishing within days of a change will matter more than any single title tweak. So will the small product changes that keep pages truthful, such as weekly-only meters, banked-reset counts and Starter detection.
