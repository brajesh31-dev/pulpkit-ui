// node look.mjs URL TAG OUT.png "0.1:el.toggle()" "0,0.12,0.28,0.55,1.0"
// Pauses PulpKit, runs scheduled actions, steps deterministically at 60 fps and stitches frames side by side.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [URL_, TAG, OUT, ACTS = '', TIMES = '0,0.2,0.5,1.0'] = process.argv.slice(2);
if (!URL_ || !TAG || !OUT) {
  console.error('usage: node look.mjs URL TAG OUT.png "t:el.toggle(); t:el.value=3" "t0,t1,t2"');
  process.exit(1);
}

const pageURL = new URL(URL_);
if (!['http:', 'https:'].includes(pageURL.protocol) || pageURL.username || pageURL.password) {
  throw new Error('Use an HTTP(S) demo URL without credentials.');
}
if (!['pulpkit-toggle', 'pulpkit-stepper', 'pulpkit-button', 'pulpkit-matrix'].includes(TAG)) {
  throw new Error('Choose one of the four PulpKit element names.');
}
function timestamp(value) {
  const t = Number(value);
  if (!value.trim() || !Number.isFinite(t) || t < 0 || t > 60) throw new Error('Timestamps must be between 0 and 60 seconds.');
  return t;
}
function parseAction(spec) {
  const index = spec.indexOf(':');
  if (index < 1) throw new Error('Use t:action, for example 0.1:el.toggle().');
  const t = timestamp(spec.slice(0, index));
  const code = spec.slice(index + 1).trim();
  const method = /^el[.](toggle|burst|reset|clear)\(\)$/.exec(code);
  if (method) return { t, action: method[1], arg: null, done: false };
  const property = /^el[.](checked|value|confirmed|selected)\s*=\s*(.+)$/.exec(code);
  if (property) {
    const action = property[1], arg = JSON.parse(property[2]);
    const valid = action === 'value' ? Number.isInteger(arg) && arg >= 0 && arg <= 5
      : action === 'selected' ? Array.isArray(arg) && arg.length <= 6 && arg.every((name) => typeof name === 'string' && /^[a-zA-Z]+$/.test(name))
      : typeof arg === 'boolean';
    if (valid) return { t, action, arg, done: false };
  }
  throw new Error('Use an allowlisted PulpKit method or a supported property with a JSON value.');
}
const actions = ACTS.split(';').map((s) => s.trim()).filter(Boolean).map(parseAction);
const times = TIMES.split(',').map(timestamp).sort((a, b) => a - b);
if (times.length > 24 || actions.length > 48) throw new Error('Use up to 24 frames and 48 actions.');

const tmpBase = process.platform === 'linux' && existsSync('/tmp') ? '/tmp' : tmpdir();
const PROFILE = mkdtempSync(join(tmpBase, 'pulpkit-look-'));
const PORT = await new Promise((res) => { const s = createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((f) => existsSync(f)) || 'chromium';
const extra = process.platform === 'linux' ? ['--no-sandbox', '--disable-dev-shm-usage'] : [];
const env = process.platform === 'linux' ? { ...process.env, TMPDIR: tmpBase, XDG_RUNTIME_DIR: tmpBase } : process.env;
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-address=127.0.0.1', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--no-first-run', '--hide-scrollbars', '--enable-unsafe-swiftshader', ...extra, 'about:blank'], { env, stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
try {
  let targets;
  for (let i = 0; i < 60; i++) { try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (Array.isArray(targets) && targets.length) break; } catch {} await sleep(150); }
  const page = targets?.find((t) => t.type === 'page');
  if (!page) throw new Error('Chromium did not expose a page on its loopback debugging port.');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let cid = 0; const pending = new Map();
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++cid; pending.set(i, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: i, method, params })); });
  const invoke = async (functionDeclaration, ...values) => {
    const r = await send('Runtime.callFunctionOn', {
      objectId, functionDeclaration, arguments: values.map((value) => ({ value })), returnByValue: true, awaitPromise: true,
    });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  const perform = `function(tag, action, value) {
    const el = document.querySelector(tag);
    if (!el) throw new Error("PulpKit control not found.");
    switch (action) {
      case "toggle": el.toggle(); break;
      case "burst": el.burst(); break;
      case "reset": el.reset(); break;
      case "clear": el.clear(); break;
      case "checked": el.checked = value; break;
      case "value": el.value = value; break;
      case "confirmed": el.confirmed = value; break;
      case "selected": el.selected = value; break;
      default: throw new Error("Unsupported PulpKit action.");
    }
  }`;

  await send('Emulation.setDeviceMetricsOverride', { width: 800, height: 600, deviceScaleFactor: 2, mobile: false });
  await send('Page.enable');
  await send('Page.navigate', { url: pageURL.href });
  await sleep(1200);
  const { result: { objectId } } = await send('Runtime.evaluate', { expression: 'globalThis' });

  await invoke('function() { PulpKit.paused = true; }');
  const shots = [];
  let now = 0;
  const dt = 1 / 60;
  for (const targetT of times) {
    while (now + 1e-6 < targetT) {
      for (const a of actions) {
        if (!a.done && now + 1e-6 >= a.t) {
          a.done = true;
          await invoke(perform, TAG, a.action, a.arg);
        }
      }
      const step = Math.min(dt, targetT - now);
      await invoke('function(step) { PulpKit.advance(step); }', step);
      now += step;
    }
    for (const a of actions) {
      if (!a.done && now + 1e-6 >= a.t) {
        a.done = true;
        await invoke(perform, TAG, a.action, a.arg);
      }
    }
    const box = await invoke('function(tag) { const b = document.querySelector(tag).getBoundingClientRect(); return { x: b.left, y: b.top, width: b.width, height: b.height }; }', TAG);
    const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { ...box, scale: 1 } });
    shots.push({ t: targetT, data });
  }

  // Stitch horizontally inside the page via canvas so there are zero external dependencies.
  const b64 = await invoke(`async function(shots) {
    const imgs = await Promise.all(shots.map((s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = 'data:image/png;base64,' + s.data; })));
    const gap = 12, pad = 12, labH = 26;
    const w = pad * 2 + imgs.reduce((a, i) => a + i.width, 0) + gap * (imgs.length - 1);
    const h = pad * 2 + labH + Math.max(...imgs.map((i) => i.height));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.fillStyle = '#F1EAE0'; g.fillRect(0, 0, w, h);
    g.font = '600 18px system-ui, sans-serif'; g.fillStyle = '#1C1815';
    let x = pad;
    imgs.forEach((im, idx) => {
      g.drawImage(im, x, pad + labH);
      g.fillText('t = ' + shots[idx].t.toFixed(2) + 's', x, pad + 18);
      x += im.width + gap;
    });
    return c.toDataURL('image/png').split(',')[1];
  }`, shots);

  writeFileSync(OUT, Buffer.from(b64, 'base64'));
  console.log('wrote', OUT, `(${shots.length} frames)`);
} finally {
  ws?.close();
  chrome.kill();
  await sleep(200);
  rmSync(PROFILE, { recursive: true, force: true });
}
