// Busca desbordamiento horizontal en todas las páginas del build a varios anchos.
// Uso: node scripts/desbordes.mjs http://localhost:4352
import { spawn } from 'node:child_process';
import { mkdtempSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = process.argv[2] ?? 'http://localhost:4352';
const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(DIST)
  .filter((f) => f.endsWith('.html'))
  .map((f) => '/' + relative(DIST, f).replace(/index\.html$/, ''));

const port = 9800 + Math.floor(Math.random() * 100);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'sl-'))}`, 'about:blank',
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pend = new Map(); let loaded = false;
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else if (m.method === 'Page.loadEventFired') loaded = true; });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');
const problems = [];
for (const w of [360, 390, 768, 1024]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 768 });
  for (const p of pages) {
    loaded = false;
    await send('Page.navigate', { url: base + p });
    for (let i = 0; i < 80 && !loaded; i++) await sleep(50);
    await sleep(150);
    const r = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => { const vw = document.documentElement.clientWidth; const sw = document.documentElement.scrollWidth;
        const offenders = sw > vw ? [...document.querySelectorAll('body *')].filter(el => { const b = el.getBoundingClientRect(); return b.right > vw + 1 && b.width > 0 && getComputedStyle(el).position !== 'fixed'; }).slice(0, 4).map(el => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ').join('.') : '') + ' → ' + Math.round(el.getBoundingClientRect().right)) : [];
        return { vw, sw, offenders }; })()`,
    });
    const v = r.result.result.value;
    if (v.sw > v.vw) problems.push(`${w}px ${p}: scrollWidth ${v.sw} > ${v.vw} · ${v.offenders.join(' | ')}`);
  }
}
console.log(`Páginas: ${pages.length} × 4 anchos`);
console.log(problems.length ? problems.join('\n') : 'Sin desbordamientos horizontales');
ws.close(); chrome.kill();
