/*
 * TestForge demo recorder — Playwright pipeline.
 * Same style as record-promptboard.js: launch chromium at 1920x1080,
 * drive the real tools/testforge/index.html with cursor + caption
 * overlays, record to WebM, then ffmpeg → H.264 MP4 + mux the
 * ElevenLabs narration.
 */

const { chromium } = require('playwright');
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const REPO       = path.resolve(__dirname, '..');
const TOOL_HTML  = path.join(REPO, 'tools/testforge/index.html');
const AUDIO_MP3  = process.env.TESTFORGE_AUDIO ||
  '/home/alex/Scaricati/ElevenLabs_2026-08-20T23_25_42_Liam - Energetic, Social Media Creator_pre_sp100_s50_sb75_v3.mp3';

const OUT_DIR    = __dirname;
const WEBM_OUT   = path.join(OUT_DIR, 'testforge-video.webm');
const MP4_SILENT = path.join(OUT_DIR, 'testforge-video-silent.mp4');
const MP4_OUT    = path.join(OUT_DIR, 'testforge-video-final.mp4');

const DURATION_MS = 97000; // 95.6s narration + tail

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  if (!fs.existsSync(AUDIO_MP3)) {
    console.error('Audio not found:', AUDIO_MP3);
    process.exit(1);
  }

  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
    recordVideo: { dir: OUT_DIR, size: { width: 1920, height: 1080 } },
  });
  const page = await context.newPage();

  console.log('Loading TestForge...');
  await page.goto(`file://${TOOL_HTML}`);
  await page.waitForSelector('#f-name', { timeout: 10000 });

  // ── Inject overlays (cursor, cards, caption, progress) ──────────────
  await page.addStyleTag({ content: `
    html, body { scroll-behavior: smooth !important; }
    #tf-cursor {
      position: fixed; width: 22px; height: 22px; border-radius: 50%;
      background: #fff; border: 2px solid rgba(255,255,255,.5);
      z-index: 99999; pointer-events: none;
      box-shadow: 0 0 24px rgba(20,184,166,.9), 0 0 8px rgba(255,255,255,.9);
      transition: left .8s cubic-bezier(.22,.61,.36,1), top .8s cubic-bezier(.22,.61,.36,1), transform .18s;
      left: 960px; top: 540px;
    }
    #tf-cursor.click { transform: scale(1.8); background: #14b8a6; }
    #tf-cursor.fast { transition-duration: .35s; }
    #tf-cursor.slow { transition-duration: 1.4s; }
    #tf-cursor.instant { transition: none !important; }

    #tf-fade {
      position: fixed; inset: 0; background: #07080e; z-index: 99998;
      opacity: 0; pointer-events: none;
      transition: opacity .55s ease;
    }
    #tf-fade.on { opacity: 1; pointer-events: all; }

    /* full-screen scene overlay (title, outro, mock terminal) */
    #tf-scene {
      position: fixed; inset: 0; background: #07080e; z-index: 99997;
      opacity: 0; pointer-events: none;
      display: flex; align-items: center; justify-content: center;
      flex-direction: column; text-align: center;
      transition: opacity .5s ease;
      font-family: 'Inter', system-ui, sans-serif; color: #f0f4ff;
      padding: 60px;
    }
    #tf-scene.on { opacity: 1; pointer-events: all; }
    #tf-scene .brand { font-size: 92px; font-weight: 800; color: #14b8a6; letter-spacing: -2px; margin-bottom: 24px; }
    #tf-scene .tagline { font-size: 34px; font-weight: 500; color: #cbd5e1; max-width: 1200px; line-height: 1.35; }
    #tf-scene .cta { margin-top: 44px; font-size: 22px; color: #38bdf8; font-family: 'JetBrains Mono', monospace; }
    #tf-scene .footnote { margin-top: 22px; font-size: 18px; color: #64748b; }

    /* terminal panel scene */
    #tf-scene.terminal {
      background: #0b0e17;
      justify-content: flex-start;
      align-items: flex-start;
      padding: 60px 100px;
    }
    #tf-scene.terminal .term-title {
      font-family: 'JetBrains Mono', monospace;
      font-size: 22px; color: #64748b; margin-bottom: 24px;
    }
    #tf-scene.terminal .term-body {
      font-family: 'JetBrains Mono', monospace;
      font-size: 28px; line-height: 1.5;
      color: #e2e8f0; text-align: left;
      background: #0f1117; border: 1px solid #1f2937; border-radius: 12px;
      padding: 40px 48px; width: 100%; max-width: 1600px;
      white-space: pre;
    }
    #tf-scene.terminal .term-body .prompt { color: #14b8a6; }
    #tf-scene.terminal .term-body .comment { color: #64748b; }
    #tf-scene.terminal .term-body .accent { color: #38bdf8; }
    #tf-scene.terminal .term-body .amber { color: #f59e0b; }

    #tf-caption {
      position: fixed; bottom: 44px; left: 50%; transform: translateX(-50%);
      background: rgba(0,0,0,.72); color: #f0f4ff;
      padding: 14px 26px; border-radius: 10px;
      font-family: 'Inter', system-ui, sans-serif; font-size: 22px; font-weight: 500;
      z-index: 99996;
      max-width: 1400px; text-align: center;
      opacity: 0; transition: opacity .3s ease;
      border: 1px solid rgba(20,184,166,.35);
      backdrop-filter: blur(8px);
    }
    #tf-caption.on { opacity: 1; }

    #tf-progress {
      position: fixed; bottom: 0; left: 0; height: 4px;
      background: #14b8a6; width: 0%; z-index: 99995;
      transition: width .5s linear;
      box-shadow: 0 -1px 10px rgba(20,184,166,.6);
    }

    /* focus ring on the active section */
    .section.tf-focus {
      box-shadow: 0 0 0 3px rgba(20,184,166,.55), 0 0 40px rgba(20,184,166,.2) !important;
      border-radius: 12px;
      transition: box-shadow .35s ease;
    }
  ` });

  await page.evaluate(() => {
    const cursor = document.createElement('div'); cursor.id = 'tf-cursor';
    document.body.appendChild(cursor);
    const fade = document.createElement('div'); fade.id = 'tf-fade';
    document.body.appendChild(fade);
    const scene = document.createElement('div'); scene.id = 'tf-scene';
    scene.innerHTML = '';
    document.body.appendChild(scene);
    const caption = document.createElement('div'); caption.id = 'tf-caption';
    document.body.appendChild(caption);
    const progress = document.createElement('div'); progress.id = 'tf-progress';
    document.body.appendChild(progress);
  });

  // ── Helpers exposed on page ─────────────────────────────────────────
  await page.exposeFunction('__log', (msg) => console.log('  ·', msg));

  const start = Date.now();
  const totalMs = DURATION_MS;
  const waitUntil = async (targetMs) => {
    const now = Date.now() - start;
    const remain = targetMs - now;
    if (remain > 0) await delay(remain);
  };
  const progressTimer = setInterval(async () => {
    const elapsed = Date.now() - start;
    const pct = Math.min(100, (elapsed / totalMs) * 100);
    try {
      await page.evaluate((p) => {
        const el = document.getElementById('tf-progress');
        if (el) el.style.width = p + '%';
      }, pct);
    } catch {}
  }, 250);

  const moveCursor = async (x, y, speed = 'normal') => {
    await page.evaluate(([x, y, speed]) => {
      const c = document.getElementById('tf-cursor');
      c.classList.remove('fast', 'slow', 'instant');
      if (speed !== 'normal') c.classList.add(speed);
      c.style.left = x + 'px';
      c.style.top = y + 'px';
    }, [x, y, speed]);
  };
  const clickCursor = async () => {
    await page.evaluate(() => {
      const c = document.getElementById('tf-cursor');
      c.classList.add('click');
      setTimeout(() => c.classList.remove('click'), 200);
    });
  };
  const showCaption = async (text) => {
    await page.evaluate((t) => {
      const c = document.getElementById('tf-caption');
      c.textContent = t;
      c.classList.add('on');
    }, text);
  };
  const hideCaption = async () => {
    await page.evaluate(() => {
      document.getElementById('tf-caption').classList.remove('on');
    });
  };
  const focusSection = async (idx) => {
    await page.evaluate((n) => {
      document.querySelectorAll('.section').forEach((s) => s.classList.remove('tf-focus'));
      const el = document.querySelectorAll('.section')[n];
      if (el) {
        el.classList.add('tf-focus');
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, idx);
  };
  const setScene = async (html, extraClass = '') => {
    await page.evaluate(([h, cls]) => {
      const s = document.getElementById('tf-scene');
      s.innerHTML = h;
      s.className = cls;
      s.classList.add('on');
    }, [html, extraClass]);
  };
  const hideScene = async () => {
    await page.evaluate(() => {
      document.getElementById('tf-scene').classList.remove('on');
    });
  };
  const typeInto = async (selector, text, cps = 45) => {
    await page.focus(selector);
    const delayPer = Math.round(1000 / cps);
    for (const ch of text) {
      await page.type(selector, ch, { delay: 0 });
      await delay(delayPer);
    }
  };

  // ═════════════════════════ SEQUENCE ═════════════════════════════════

  // Initial: hide the real UI behind the title scene
  await setScene(`
    <div class="brand">TestForge</div>
    <div class="tagline">Bootstrap a Playwright E2E test suite<br>from a single prompt.</div>
    <div class="footnote">machina.chat / tools / testforge</div>
  `);

  // 0–4s: title card
  await waitUntil(4000);

  // 4–7s: fade to tool
  await hideScene();
  await moveCursor(500, 400, 'instant');
  await showCaption('Writing E2E tests for a web app you did not build takes a full day.');
  await waitUntil(7000);
  await hideCaption();

  // 7–15s: Section 01 — target project
  await focusSection(0);
  await showCaption('Section 1 — what you are testing.');
  await moveCursor(760, 420, 'fast');
  await delay(400);
  await clickCursor();
  await typeInto('#f-name', 'demo-app', 30);
  await delay(400);
  await moveCursor(760, 500, 'fast');
  await clickCursor();
  await typeInto('#f-url', 'https://example.com/app', 30);
  await delay(400);
  await moveCursor(760, 590, 'fast');
  await clickCursor();
  await page.selectOption('#f-stack', { label: 'Laravel (PHP)' }).catch(async () => {
    await page.evaluate(() => {
      const sel = document.getElementById('f-stack');
      const opt = [...sel.options].find(o => /laravel/i.test(o.text));
      if (opt) { sel.value = opt.value; sel.dispatchEvent(new Event('change')); }
    });
  });
  await waitUntil(15000);
  await hideCaption();

  // 15–26s: Section 02 — roles & users
  await focusSection(1);
  await showCaption('Section 2 — roles and users. Three modes.');
  await delay(1500);
  await page.click('.tab[data-tab="existing"]').catch(() => {});
  await moveCursor(500, 480, 'fast');
  await clickCursor();
  await delay(2500);
  await page.click('.tab[data-tab="create"]').catch(() => {});
  await moveCursor(760, 480, 'fast');
  await clickCursor();
  await delay(2500);
  await page.click('.tab[data-tab="other"]').catch(() => {});
  await moveCursor(1020, 480, 'fast');
  await clickCursor();
  await delay(1200);
  await typeInto('#f-users-raw',
    'editor: ada / pass123\nadmin: alan / pass456\nreviewer: grace / pass789',
    28);
  await waitUntil(26000);
  await hideCaption();

  // 26–38s: Section 03 — workflow
  await focusSection(2);
  await showCaption('Section 3 — describe the workflow in plain English.');
  await delay(1000);
  await moveCursor(760, 500, 'fast');
  await clickCursor();
  await typeInto('#f-workflow',
    'The editor submits a request. The admin approves it. The reviewer signs it off.',
    28);
  await delay(500);
  await hideCaption();
  await showCaption('Drop reference documents. Paste the local path for binaries.');
  await waitUntil(38000);
  await hideCaption();

  // 38–43s: Section 04 — output dir + Generate
  await focusSection(3);
  await showCaption('Section 4 — where the AI will scaffold.');
  await moveCursor(760, 520, 'fast');
  await clickCursor();
  await typeInto('#f-dir', '/home/user/tests/demo-app', 30);
  await delay(300);
  await hideCaption();

  await showCaption('Click generate.');
  await page.evaluate(() => {
    const btn = document.getElementById('btn-generate');
    const r = btn.getBoundingClientRect();
    window.__genXY = [r.left + r.width/2, r.top + r.height/2];
  });
  const gen = await page.evaluate(() => window.__genXY);
  await moveCursor(gen[0], gen[1], 'fast');
  await delay(400);
  await clickCursor();
  await page.click('#btn-generate');
  await waitUntil(43000);
  await hideCaption();

  // 43–52s: show prompt output — scroll through it
  await page.evaluate(() => {
    const out = document.getElementById('output-box');
    if (out) out.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  await showCaption('A 15,000-word brief — architecture, recon, pre-flight, report schema.');
  // slow-scroll through the output box until 52s
  const scrollStart = Date.now() - start;
  const scrollWindow = 52000 - scrollStart;
  const steps = 10;
  for (let i = 0; i < steps; i++) {
    await page.evaluate(() => {
      const out = document.getElementById('output-box');
      if (out) out.scrollTop += 260;
    });
    await delay(Math.max(200, Math.floor(scrollWindow / steps)));
  }
  await waitUntil(52000);
  await hideCaption();

  // 52–62s: Claude Code paste terminal scene
  await setScene(`
    <div class="term-title">~/tests/demo-app  ·  claude code</div>
    <pre class="term-body"><span class="prompt">$</span> claude &lt;&lt; paste

<span class="accent">▸ Reading TestForge prompt (15,842 chars)…</span>
<span class="comment"># Recon phase</span>
  Probing https://example.com/app …
  Detected: Laravel 10 · Blade · CSRF · session cookie
  Login form: <span class="amber">/login</span>  fields: <span class="amber">email, password</span>
  Fabrik forms: 3 · workflows: 2

<span class="comment"># One consolidated clarification</span>
  <span class="prompt">?</span> Confirm test env URL, port for runner, and DOCX report?
</pre>
  `, 'terminal on');
  await waitUntil(62000);

  // 62–68s: scaffold tree
  await setScene(`
    <div class="term-title">demo-app/  ·  scaffolded harness</div>
    <pre class="term-body"><span class="accent">demo-app/</span>
├── <span class="amber">server.js</span>          <span class="comment">Node runner · SSE stream</span>
├── <span class="amber">start.sh</span>
├── public/
│   └── index.html      <span class="comment">runner UI · phase toggles</span>
├── <span class="accent">e2e/phases/</span>
│   ├── 01-login.spec.js
│   ├── 02-editor-submit.spec.js
│   ├── 03-admin-approve.spec.js
│   └── 04-reviewer-sign.spec.js
├── reporters/
│   ├── html-report.js
│   └── docx-report.js
└── docs/recon.md
</pre>
  `, 'terminal on');
  await waitUntil(68000);

  // 68–74s: final report
  await setScene(`
    <div class="term-title">final report  ·  printed by the agent</div>
    <pre class="term-body"><span class="accent">▸ WHAT WAS BUILT</span>
  4 phase specs · runner UI on :3131 · HTML+DOCX reports

<span class="accent">▸ LAST FULL RUN</span>
  4/4 phases green · 12.3s · screenshots saved

<span class="amber">▸ UNCLEAR / ASSUMED</span>
  reviewer sign-off endpoint guessed from URL pattern

<span class="amber">▸ TO IMPROVE</span>
  add teardown for created requests

<span class="comment">▸ KNOWN LIMITATIONS</span>
  MFA disabled in test env — skipped
</pre>
  `, 'terminal on');
  await waitUntil(74000);

  // 74–96s: outro
  await setScene(`
    <div class="brand">TestForge</div>
    <div class="tagline">Free · Open source · Single HTML file.<br>Part of Machina — small AI dev tools that compose.</div>
    <div class="cta">machina.chat / tools / testforge</div>
    <div class="footnote">github.com / machina-tools / machina</div>
  `);
  await waitUntil(DURATION_MS);

  clearInterval(progressTimer);

  console.log('Saving WebM...');
  const video = await page.video();
  await context.close();
  await browser.close();

  const savedPath = await video.path();
  fs.renameSync(savedPath, WEBM_OUT);

  console.log('Converting to MP4 (silent)...');
  execSync(
    `ffmpeg -y -i "${WEBM_OUT}" -c:v libopenh264 -b:v 5M -pix_fmt yuv420p "${MP4_SILENT}"`,
    { stdio: 'inherit' }
  );

  console.log('Muxing narration audio...');
  execSync(
    `ffmpeg -y -i "${MP4_SILENT}" -i "${AUDIO_MP3}" -c:v copy -c:a aac -b:a 192k -shortest "${MP4_OUT}"`,
    { stdio: 'inherit' }
  );

  fs.unlinkSync(WEBM_OUT);
  fs.unlinkSync(MP4_SILENT);
  console.log(`\n✓ Done: ${MP4_OUT}`);
})();
