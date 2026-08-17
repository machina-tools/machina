# Distribution copy — TestForge

Article: https://machina.chat/blog/posts/how-i-built-testforge/
Tool: https://machina.chat/tools/testforge/
GitHub: https://github.com/machina-tools/machina/tree/main/tools/testforge
Ready: 2026-08-18

Publish only after the deploy is confirmed live (curl for 200 on both URLs) and after recording a short YouTube demo (script in `testforge-youtube-script.md`).

---

## Hacker News — Show HN

**Title:**
Show HN: TestForge – describe a web app, get a prompt that scaffolds its E2E test suite

**Text:**
Bootstrapping an end-to-end test harness for a web app you didn't build takes a full day: exploring the site to find stable selectors, mapping roles to landing pages, writing a runner, wiring screenshots, gluing on a report generator. Every project repeats the same choreography with different plumbing.

TestForge is a single-file HTML tool that turns that day into a form. You describe the target — URL, tech stack (20 supported), user roles, workflow in plain language, reference documents. It generates a ~15,000-word self-contained prompt that instructs Claude Code (or Codex, Cursor, Aider) to explore the app with Playwright, ask you a consolidated list of clarifying questions, then scaffold a full local test harness with a runner UI, phase files, screenshots, and optional Word/HTML report.

The tool itself doesn't generate any code. It generates a well-structured brief for an agent that can do the recon. The interesting part of the prompt is a pre-flight checklist (users→roles mapping, doc paths, workflow specificity, DB access) that forces the agent to consolidate every unknown into one message before it starts writing code. That single change cut first-hour interactions from "AI does stuff → asks → does more stuff → asks" to "AI asks once, human answers once, AI works uninterrupted."

The prompt also mandates a schematic final report: What Was Built / Last Full Run / Unclear-or-Assumed / To Improve / Known Limitations. Forces the agent to enumerate what it guessed and what it needs next.

The tool is free, open-source (MIT), single HTML file, no install. Part of Machina — my collection of small AI dev tools that compose (BugCapture, ContextForge, LearnBoard, PromptBoard, Transcriber, and now TestForge).

Try it: https://machina.chat/tools/testforge/
Write-up: https://machina.chat/blog/posts/how-i-built-testforge/
Source: https://github.com/machina-tools/machina/tree/main/tools/testforge

Would love feedback on the prompt template — the value is entirely in how it structures the AI's work, and I've iterated it against two real portals but not much more.

---

## Reddit — /r/ClaudeAI

**Title:**
I built a tool that turns "describe your web app" into a Claude Code prompt that scaffolds an E2E test harness

**Body:**
Every time I need to write end-to-end tests for a web app I didn't build, day one disappears into recon and boilerplate: finding selectors, figuring out login, mapping roles, writing a runner, wiring screenshots.

I built TestForge to compress that. It's a form. Describe the target (URL, stack, roles, workflow), drop any reference docs, click generate. Out comes a 15k-word prompt that:

1. Forces Claude Code to do a mandatory Playwright recon step before writing code
2. Includes an architecture blueprint for a working test harness (Node SSE server + runner UI + phase files + reporters)
3. Has a pre-flight checklist that makes Claude consolidate every unknown into one clarifying message instead of asking piecemeal
4. Mandates a schematic final report so you can see what was built, what was guessed, and what to give it next

The prompt is stack-aware: 20+ frameworks (Joomla+Fabrik, WordPress, Laravel, Django, Spring, React SPA, etc.) with framework-specific selector hints and auth patterns.

Single HTML file, no install, no signup. Free, MIT.

Tool: https://machina.chat/tools/testforge/
Write-up: https://machina.chat/blog/posts/how-i-built-testforge/

Curious if others have hit the same "day one is always the same" problem and whether this approach helps.

---

## Reddit — /r/SideProject

**Title:**
TestForge — describe a web app, get a Claude Code prompt that builds its E2E test suite

**Body:**
Sixth tool in my open-source Machina toolkit. TestForge is a single-file HTML tool: you fill in a form describing a web app you want to test (URL, stack, user roles, workflow in plain language, reference documents), it generates a self-contained prompt that instructs any coding agent (Claude Code, Codex, Cursor, Aider) to explore the app with Playwright and scaffold a full local test harness — Node server with SSE-streamed runner UI, phase files with screenshots, optional Word/HTML report.

The prompt itself is where the value is. It includes:
- 20+ tech stacks with framework-specific selector hints
- A mandatory recon step before any code
- A pre-flight checklist that forces the agent to consolidate every unclear point into one message
- A schematic final-report template (What Was Built / Last Full Run / Unclear / To Improve / Known Limitations)

Free, MIT. No install. Runs entirely in your browser, no data leaves your machine.

Tool: https://machina.chat/tools/testforge/
Repo: https://github.com/machina-tools/machina/tree/main/tools/testforge
Full write-up: https://machina.chat/blog/posts/how-i-built-testforge/

Composes with the rest of the toolkit — BugCapture records the bug, TestForge scaffolds the harness that catches it.

---

## LinkedIn — Machina Tools company page

Building end-to-end tests for a web app you didn't build takes a full day of the same choreography: finding stable selectors, mapping roles, writing a runner, wiring screenshots.

TestForge is our new open-source tool that compresses that day. Describe your target in a form (URL, stack, roles, workflow, reference docs) and get a self-contained prompt that instructs Claude Code — or any coding agent — to explore the app with Playwright and scaffold a complete local test harness.

Three design choices that made it work:

→ A mandatory recon step. The agent walks the site before writing any code. No "compiles but doesn't work" tests.

→ A pre-flight checklist. If anything is unclear (users, doc paths, workflow specificity), the agent asks in one consolidated message. Not piecemeal across turns.

→ A schematic final report. The agent must enumerate what it built, what it guessed, and what to give it next. Nothing hides in prose.

20+ tech stacks supported with framework-specific hints (Joomla, WordPress, Laravel, Django, Spring, React SPA, and more).

Free · MIT · Single HTML file · No install

Try it → machina.chat/tools/testforge/
Write-up → machina.chat/blog/posts/how-i-built-testforge/

#opensource #testing #playwright #claude #ai #developertools

---

## Indie Hackers

**Title:**
Show IH: TestForge — bootstrap E2E test suites from a prompt

**Body:**
Just shipped the sixth tool in my open-source dev-tools suite (Machina — machina.chat). TestForge is a single-file HTML tool that turns "I need E2E tests for this web app" into a self-contained prompt for Claude Code / Codex / Cursor.

The workflow:
1. Fill in a form: target URL, tech stack, user roles, workflow description, reference documents.
2. Click generate.
3. Paste the resulting ~15k-word prompt into your AI coding agent.
4. The agent does a mandatory Playwright recon step, asks any clarifying questions in one message, then scaffolds a full local test harness: Node SSE server + runner UI + phase files + reporters.

The design work went into the prompt template. Two decisions that pay off:

- **Pre-flight checklist** before any code — forces the agent to consolidate all clarifying questions into one turn rather than asking piecemeal.
- **Schematic final report** the agent must produce — five fixed categories including "unclear/assumed" and "to improve", so you always know what to iterate on.

Stack-aware for 20+ frameworks. Free, MIT, no install, no signup, runs in your browser.

Tool: https://machina.chat/tools/testforge/
Write-up: https://machina.chat/blog/posts/how-i-built-testforge/

Part of a suite where the tools compose (BugCapture records the bug, TestForge scaffolds the regression harness). Feedback on the prompt design particularly welcome — it's iterated against two real portals so far.

---

## Newsletter Brevo (subject + body)

**Subject:** Turn "describe your app" into a working E2E test suite

**Preview text:** TestForge — the new Machina tool that scaffolds a Playwright test harness from a form.

**Body:**

Building end-to-end tests for a web app you didn't build takes a full day.

You explore the site to find selectors that don't break. You figure out how login works. You discover which role can do what. You decide on a folder structure. You write a runner. You bolt on screenshots. You glue in a report generator.

TestForge is a new tool in the Machina suite that turns that day into a form.

Describe your target — URL, tech stack, user roles, workflow in plain language. Drop any reference documents (specs, changelogs, PDFs). Click generate. You get a self-contained prompt that instructs Claude Code, Codex, or any capable coding agent to:

- Explore the app with Playwright and note stable selectors
- Ask you a single consolidated message with every clarifying question
- Scaffold a complete local test harness: Node SSE server, runner UI, phase files, screenshot pipeline, optional Word/HTML report
- Print a schematic final report so you know what was built, what it guessed, and what to give it next

Twenty tech stacks are supported with framework-specific hints — Joomla, WordPress, Laravel, Django, Spring, React SPA, and more.

Free · Open-source (MIT) · Single HTML file · No install · Runs entirely in your browser

**→ Try TestForge:** https://machina.chat/tools/testforge/  
**→ Full write-up:** https://machina.chat/blog/posts/how-i-built-testforge/  
**→ Source:** github.com/machina-tools/machina/tree/main/tools/testforge

Machina is a suite of six open-source AI dev tools that compose: BugCapture records the bug, ContextForge briefs your AI with git history, PromptBoard structures the request, TestForge scaffolds the regression harness that catches it next time.

Reply to this email with feedback — I read every message.

— Alex, contact@machina.chat
