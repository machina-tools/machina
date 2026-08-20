# TestForge Demo — Narration Script (ElevenLabs)

**Total duration:** ~75 seconds
**Tone:** calm, direct, developer-to-developer. Same voice used for BugCapture.
**Note:** `[Xs]` = seconds from PLAY click — use these to sync audio cuts in DaVinci Resolve.

Numbers are spelled out so ElevenLabs pronounces them cleanly (see BugCapture script for the same convention).

---

## Script

[0s]
Writing end-to-end tests for a web app you didn't build takes a full day.

[4s]
TestForge compresses it into a form.

[7s]
Section one: what you're testing. Name, URL, tech stack.

[12s]
Twenty stacks supported.

[15s]
Section two: roles and users.

[18s]
Existing accounts, database access if you want the AI to create them, or just paste raw notes — the AI will parse them.

[26s]
Section three: describe the workflow in plain English.

[31s]
Drop reference documents. For binaries, paste the local path — browsers can't read it automatically.

[38s]
Section four: where the AI should scaffold.

[41s]
Click generate.

[43s]
The prompt is a fifteen thousand word brief.

[46s]
Architecture blueprint, mandatory recon step, pre-flight checklist, final report schema.

[52s]
Paste it into Claude Code.

[55s]
The agent runs recon, consolidates every clarifying question into one message, then scaffolds.

[62s]
A Node server, runner UI with streamed output, phase files, reporters, recon notes.

[68s]
When done, the agent prints a schematic report — what was built, what it guessed, what to give it next.

[74s]
TestForge. Free, open source, single HTML file.

[78s]
machina dot chat.

---

## ElevenLabs settings

Match the BugCapture and PromptBoard demos so the channel has a consistent voice.

- **Model:** Eleven Turbo v2
- **Voice:** Adam (calm, clear American male) — same voice used for BugCapture
- **Stability:** 0.55 · **Similarity:** 0.75 · **Style:** 0.10
- Add 0.5s silence at the start
- Export: **WAV 44.1kHz** for DaVinci Resolve import

## Sync in DaVinci Resolve

Import the WAV, place on audio track. Use the `[Xs]` markers above to align each sentence to the corresponding scene from `testforge-youtube-script.md` (repo root). Total runtime should land at 80–82 seconds after the tail beat.
