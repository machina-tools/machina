# BugCapture

Record your screen + microphone while you reproduce a bug. Get a single `.md` file with one screenshot every 3s and a Whisper transcript of what you said. Drop it into Claude/Cursor/Copilot and skip the "so, what's happening exactly?" ping-pong.

Part of [Machina](https://machina.chat) · MIT · Runs locally

**Demo (60s):** https://www.youtube.com/watch?v=Qb9yuSKKojU

---

## Why

Most AI coding sessions start with the developer paraphrasing a bug in text. The AI reads a description of a UI problem it can't see, or a race condition it can't hear you describe. BugCapture removes the paraphrase step: the AI sees the screen at each moment and reads the words you spoke — the same context a human colleague would get.

## How it works

1. Click **Record** in the browser (localhost:4327).
2. Reproduce the bug. Narrate what you're doing out loud.
3. Click **Stop**.
4. The server takes the recording, extracts one screenshot every 3 seconds with ffmpeg, and transcribes the audio with Whisper ONNX ([@xenova/transformers](https://github.com/xenova/transformers), runs in Node, no API key).
5. You get a `bug-YYYY-MM-DD-HH-MM.md` file with interleaved screenshots and transcript.

No cloud upload. No API key. Whisper runs locally the first time you record (downloads ~40MB model to `~/.cache/huggingface`).

## Quick start

```bash
git clone https://github.com/machina-tools/machina
cd machina/tools/bugcapture
npm install
node server.mjs
# open http://localhost:4327
```

**Requirements:** Node.js 18+, ffmpeg on PATH.

Optional `.env`:

```
BUGCAPTURE_PORT=4327
WHISPER_LANGUAGE=english
```

## Output format

```markdown
# Bug report — 2026-08-07 14:32

## Screenshot 00:00
![](frame-000.png)

> "OK so I click the save button here..."

## Screenshot 00:03
![](frame-001.png)

> "...and nothing happens, but only when the form has more than three items."
```

You paste the whole file into your agent. It has the visuals and the words. It fixes the bug.

## Roadmap ideas

- Image annotations (click coordinates, highlighted regions)
- JSON alongside markdown for programmatic ingestion
- Optional SSH server log capture during the recording window
- Multi-language Whisper models via config

Feedback welcome — open an issue or reply on [the HN thread](https://news.ycombinator.com/item?id=49214820).

## Sibling tools

- **ContextForge** — git diff + SSH logs + last BugCapture → one AI briefing
- **LearnBoard** — dashboard for your AI's persistent memory (`LEARNING.md`)
- **PromptBoard** — drag-and-drop canvas for building structured prompts

All in [machina-tools/machina](https://github.com/machina-tools/machina).
