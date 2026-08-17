# YouTube demo script — TestForge

Target length: **60–90 seconds** (matches the BugCapture and PromptBoard demos already on the channel).
Aspect ratio: 16:9, 1080p, screen capture.
No talking head — voice-over only.
Channel: @MachinaTools (UCq1vWURw6SpYmvr-IKZzngQ)

## Filename

`testforge-demo.mp4` — upload with title: **TestForge — bootstrap an E2E test suite from a prompt**

## Video description (for YouTube)

```
TestForge turns "describe a web app" into a self-contained prompt that instructs Claude Code (or Codex, Cursor, Aider) to scaffold a full Playwright test harness with a local runner UI, phase files, and optional Word/HTML report.

→ Try it: https://machina.chat/tools/testforge/
→ Write-up: https://machina.chat/blog/posts/how-i-built-testforge/
→ Source: https://github.com/machina-tools/machina/tree/main/tools/testforge

Part of Machina — an open-source suite of AI developer tools that compose. MIT license.
```

Tags: `testing, e2e, playwright, claude, ai, developertools, opensource, prompt engineering`

---

## Shot list

Total ~75s. Ten scenes.

### Scene 1 — 0:00–0:05 (title card)
Static: TestForge logo on the dark Machina background. Text below: **"Bootstrap an E2E test suite from a prompt."**

**Voice-over:** *"Writing end-to-end tests for a web app you didn't build takes a full day. TestForge compresses it into a form."*

### Scene 2 — 0:05–0:12 (the form, section 01)
Screen capture of https://machina.chat/tools/testforge/ scrolled to Section 01. Cursor fills the fields quickly:
- Project name: `demo-app`
- Target URL: `https://example.com/app`
- Tech stack: pick `Laravel (PHP)` from the dropdown
- UI language: leave English

**Voice-over:** *"Section one: what you're testing. Name, URL, tech stack. Twenty stacks supported."*

### Scene 3 — 0:12–0:22 (roles & users, tab switching)
Show Section 02. Click through all three tabs briefly:
- "Use existing users" — show a user card with username + password + notes field
- "Let AI create users" — show the DB fields
- "Other / paste raw" — paste a small user table

**Voice-over:** *"Section two: roles and users. Existing accounts, DB access if you want the AI to create them, or just paste raw notes — the AI will parse them."*

### Scene 4 — 0:22–0:35 (workflow + docs)
Section 03. Type a short workflow description in the textarea:
> *"The editor submits a request. The admin approves it. The reviewer signs it off."*

Then drag-drop a PDF onto the drop zone. Show the file appearing in the list with the "needs path" badge and the inline path input. Paste `/home/user/spec.pdf` into it.

**Voice-over:** *"Section three: describe the workflow in plain English. Drop reference documents. For binaries, paste the local path — browsers can't read it automatically."*

### Scene 5 — 0:35–0:42 (output + generate)
Section 04: type `/home/user/tests/demo-app` in the project directory.
Scroll to the right pane. Click **Generate prompt**. Show the character count animating: `0 → 15,842 chars`.

**Voice-over:** *"Section four: where the AI should scaffold. Click generate."*

### Scene 6 — 0:42–0:50 (the prompt, scrolling)
Scroll through the generated prompt in the right pane. Slow scroll — let the viewer see section headers flash by:
- `## Deliverable`
- `## Architecture reference (AIUnitTest DNA)`
- `## Before you write any code — pre-flight check`
- `## Final report — output in this exact schema`

**Voice-over:** *"The prompt is a 15,000-word brief with an architecture blueprint, a mandatory recon step, a pre-flight checklist, and a final-report schema."*

### Scene 7 — 0:50–0:58 (copy → paste into Claude Code)
Click **Copy**. Show the "Copied" toast. Cut to a terminal with Claude Code open. Paste. Show the first few lines of Claude Code's response — ideally the pre-flight questions.

**Voice-over:** *"Paste it into Claude Code. The agent runs recon, consolidates every clarifying question into one message, then scaffolds."*

### Scene 8 — 0:58–1:06 (the scaffolded harness)
Cut to a terminal showing `tree` or `ls` of the generated directory:
```
demo-app/
├── server.js
├── start.sh
├── public/index.html
├── e2e/phases/
├── reporters/
└── docs/recon.md
```
Then a browser showing the runner UI at localhost:3131.

**Voice-over:** *"Node server, runner UI with SSE-streamed output, phase files, reporters, recon notes."*

### Scene 9 — 0:66–1:14 (final report block)
Cut to a terminal showing the final report the agent printed:
```
▸ WHAT WAS BUILT
▸ LAST FULL RUN
▸ UNCLEAR / ASSUMED
▸ TO IMPROVE
▸ KNOWN LIMITATIONS
```

**Voice-over:** *"When done, the agent prints a schematic report so you know exactly what was built, what it guessed, and what to give it next."*

### Scene 10 — 1:14–1:20 (outro)
Machina logo on dark background. Text:
- **machina.chat/tools/testforge/**
- **Free · MIT · No install**

**Voice-over:** *"Free, open-source, single HTML file. Part of Machina — small AI dev tools that compose."*

---

## Notes for recording

- Use dark browser theme (default on machina.chat).
- Terminal: pick a legible monospace font at 16pt+.
- Voice-over: neutral tone, no music. Match BugCapture demo pacing.
- The scenes with Claude Code output can be pre-recorded and cut in — no need for a live agent run during the demo.
- Trim to under 90 seconds. Under 60 is better for social sharing.

## Publishing checklist

- [ ] Record raw screen capture
- [ ] Voice-over pass
- [ ] Cut to ~75 seconds
- [ ] Add title card + outro
- [ ] Export 1080p H.264
- [ ] Upload to YouTube (@MachinaTools)
- [ ] Set thumbnail (screenshot of the form + prompt output split)
- [ ] Copy `youtube: "VIDEOID"` into `blog/src/pages/posts/how-i-built-testforge.md` frontmatter
- [ ] Add YouTube link to `tools/testforge/README.md` (near the top, in the same style as `bugcapture/README.md`)
- [ ] Re-commit and re-deploy
