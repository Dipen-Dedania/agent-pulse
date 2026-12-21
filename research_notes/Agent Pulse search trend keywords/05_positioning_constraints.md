# Product positioning constraints (from the project's own decisions, not web research)

These are standing decisions by the Agent Pulse owner. Any recommended blog copy, title or keyword must respect them.

1. **Headless backlog runs and billing pool are unconfirmed.** The Backlog "night session" runs `claude -p`
   headless. Anthropic's Agent SDK help article (checked 2026-08-05) said non-interactive `claude -p` is metered
   against a separate Agent SDK monthly credit (or API key), not the interactive 5-hour subscription window.
   The developer-pain-points research also could not confirm it. So: do NOT recommend copy like "use your idle
   nightly subscription quota" / "free tokens you already paid for". Sell "overnight runs with guardrails and a
   usage gate" without claiming which quota is spent.
2. **Cost figures are estimates at API list prices only**, never real subscription billing. Content should say
   "estimated API-equivalent cost", not "what you actually pay".
3. **Naming:** in user-facing copy the OpenAI agent/app is labelled "ChatGPT (Codex)" (OpenAI's desktop app is now
   branded ChatGPT as of Nov 2026); CLI-specific text keeps "Codex CLI" / `codex exec`. For SEO, "codex" remains the
   searched term (Trends: "codex", "codex reset", "codex usage limit"), so titles can lead with "Codex" and mention
   "ChatGPT (Codex)" in body/meta.
4. Per research note 04: Cursor was renamed **Grok Build** (Nov 30, 2026, after SpaceX/xAI acquisition) — existing
   Cursor copy on the site should read "Grok Build (formerly Cursor)" where relevant.
5. The site is GitHub Pages (https://dipen-dedania.github.io/agent-pulse/), Vite with prerendered SEO pages defined in
   `github-pages/src/pages/content/*.ts` (slug, title, description, h1, body). New blog posts = new content files.

## Correction, 2026-12-21 (verification pass)

Item 1 above is out of date. Anthropic's help page "Use the Claude Agent SDK with your Claude plan"
(https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan, updated Oct 7, 2026)
says that runs signed in with a Claude plan draw from subscription limits, including headless ones. The planned
change to a separate credit was paused on June 15, 2026. So copy saying backlog runs use spare window capacity is
accurate for plan-signed-in runs. Whether to retire the standing rule is the owner's decision.

Item 4: the Cursor rename is official (grok.com/news/cursor-is-now-grok-build, Nov 30, 2026).
