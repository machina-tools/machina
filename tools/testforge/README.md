# TestForge

Describe a web app you want to test end-to-end. Get a self-contained prompt that instructs Claude Code (or Codex, Cursor, Aider) to explore the app with Playwright and scaffold a full local test harness — server, runner UI, phase files, screenshot pipeline, optional Word/HTML report.

Part of [Machina](https://machina.chat) · MIT · Single-file HTML · No install

**Try it live:** https://machina.chat/tools/testforge/
**Demo (95s):** https://www.youtube.com/watch?v=LsaWGmWG-_g

---

## Why

Bootstrapping an E2E test suite for a web app you didn't build takes a full day. You explore the site to find selectors, figure out how login works, discover which role can do what, decide on a folder layout, write a runner, wire up screenshots, glue on a report generator. Every single portal repeats the same pattern with slightly different plumbing.

TestForge collapses that day into a form. You describe the target — URL, stack, roles, workflow, reference docs. TestForge generates a ~15,000-word instruction set with an explicit recon step, an architecture blueprint, stack-specific selector hints for 20+ frameworks, a pre-flight checklist that forces the AI to ask before assuming, and a schematic final report the AI must print when done.

The AI does the actual work. TestForge just makes sure it doesn't miss anything.

## How it works

1. Open [testforge](https://machina.chat/tools/testforge/) in a browser.
2. Fill five sections: target project, users (existing / let AI create / paste raw notes), workflow to test, output directory, optional advanced tuning.
3. Drop reference documents (specs, PDFs, changelogs, screenshots of the app). Text files are embedded in the prompt; binaries are referenced by path.
4. Click **Generate prompt** → copy or download the `.md`.
5. Paste into Claude Code / Codex / your agent of choice.
6. The AI runs a mandatory recon step, asks any clarifying questions in one consolidated message, scaffolds the harness, validates it, and prints a schematic completion report.

## What the generated harness looks like

```
your-project-e2e/
├── server.js               ← Node HTTP server, SSE stream, local runner
├── start.sh                ← launches server + opens browser
├── public/
│   └── index.html          ← runner UI: phases, users, terminal, run config
├── e2e/
│   ├── e2e_main.js         ← Playwright orchestrator
│   ├── phases/             ← one file per phase (idempotent, 3+ screenshots each)
│   ├── helpers/            ← login, logout, hideDebugBar, acceptCookies, wait
│   └── fixtures/           ← sample form values, test PDFs
├── reporters/
│   ├── docx.py             ← Word report (python-docx)
│   └── html.js             ← self-contained HTML report
├── docs/recon.md           ← the AI's findings from step 1
└── README.md
```

The runner UI lets you pick which phases to run, which credentials to use per role, and whether to produce a Word report or HTML — decisions made at run time, not baked into the scaffold.

## Supported stacks

The prompt includes framework-specific selector hints, auth patterns, and workarounds for:

Joomla + Fabrik · WordPress · Laravel · Symfony · PHP generic · Django · Flask · Python generic · Spring / Java EE · JSF / PrimeFaces · ASP.NET / .NET · Ruby on Rails · Node / Express · Next.js · React SPA · Vue SPA · Angular · Static HTML · Auto-detect

For unknown stacks, the recon step includes a framework-fingerprint walkthrough (response headers, meta tags, common script paths).

## The pre-flight check

Before it writes any code, the AI is required to verify:

- Users → roles mapping for every workflow role
- Passwords available (or env-var references)
- Absolute local path for every binary reference document
- Workflow steps concrete enough to translate into Playwright phases
- DB credentials (if it was asked to create users)
- Base URL reachability

Missing anything? Ask in one consolidated message. Wait for answers. Then proceed. Skipping recon is the #1 cause of tests that "compile but do not work" — the prompt is written to prevent that.

## The final report

When the AI finishes, it must print a schematic block:

```
▸ WHAT WAS BUILT       (dir, phases, roles, reporters, runner URL)
▸ LAST FULL RUN        (pass/fail, per-phase, artifacts)
▸ UNCLEAR / ASSUMED    (what it had to guess)
▸ TO IMPROVE           (what to give it next)
▸ KNOWN LIMITATIONS    (flaky selectors, external systems unreachable)
```

You read one block and know what to iterate on.

## Quick start (local)

TestForge is a single HTML file. No install:

```bash
git clone https://github.com/machina-tools/machina
cd machina/tools/testforge
xdg-open index.html   # or open index.html on macOS
```

## Composability

TestForge composes with the rest of Machina:

- **BugCapture** — record a bug reproduction with screenshots and voice → drop into the workflow description
- **ContextForge** — pull git diff and server logs from the target app source → include in reference documents
- **PromptBoard** — build a visual brief of the workflow → export as reference material

## Sibling tools

- **BugCapture** — screen + voice recorder that produces AI-ready `.md`
- **ContextForge** — git diff + logs + BugCapture → one AI briefing
- **LearnBoard** — dashboard for your AI's persistent memory (`LEARNING.md`)
- **PromptBoard** — drag-and-drop canvas for building structured prompts
- **Transcriber** — local Whisper server for voice input across tools

All in [machina-tools/machina](https://github.com/machina-tools/machina).

## License

MIT. Runs entirely in your browser. No data leaves your machine.
