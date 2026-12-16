// Capturas de revisión con Chrome real (protocolo DevTools, sin dependencias).
// Uso: node scripts/capturas.mjs <url> <salida.png> [ancho] [alto] [--mobile] [--full] [--scroll=px] [--wait=ms] [--calma] [--frames=n]
//   --calma: emula «reducir movimiento» (se ve la maqueta final, sin animaciones)
//   --frames=n: n capturas de pantalla bajando la página (salida-01.png, salida-02.png…)
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, w = '1440', h = '900', ...flags] = process.argv.slice(2);
const mobile = flags.includes('--mobile');
const full = flags.includes('--full');
const calma = flags.includes('--calma');
const framesFlag = flags.find((f) => f.startsWith('--frames='));
const frames = framesFlag ? Number(framesFlag.split('=')[1]) : 0;
const scrollFlag = flags.find((f) => f.startsWith('--scroll='));
const scrollY = scrollFlag ? Number(scrollFlag.split('=')[1]) : 0;
const waitFlag = flags.find((f) => f.startsWith('--wait='));
const waitMs = waitFlag ? Number(waitFlag.split('=')[1]) : 900;
const width = Number(w);
const height = Number(h);

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), 'salseo-cdp-'));
const chrome = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  'about:blank',
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    target = list.find((t) => t.type === 'page');
  } catch {}
}
if (!target) {
  console.error('Chrome no respondió');
  chrome.kill();
  process.exit(1);
}

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
const events = [];
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else if (msg.method) events.push(msg.method);
});
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const i = ++id;
    pending.set(i, resolve);
    ws.send(JSON.stringify({ id: i, method, params }));
  });

await send('Page.enable');
if (calma) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
if (mobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await send('Page.navigate', { url });
for (let i = 0; i < 100 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
await sleep(1200);
// carga diferida: bajar poco a poco para que entren todas las imágenes, y volver arriba
const { result: hRes } = await send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true });
const docH = hRes.result.value;
if (full) {
  for (let y = 0; y < docH; y += Math.floor(height * 0.8)) {
    await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${y})` });
    await sleep(120);
  }
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
  await sleep(900);
} else if (scrollY) {
  await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${scrollY})` });
  await sleep(waitMs);
}
if (frames) {
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
  await sleep(2400);
  for (let k = 0; k < frames; k++) {
    const y = Math.round(k * height * 0.85);
    await send('Runtime.evaluate', { expression: `window.scrollTo({ top: ${y}, behavior: 'instant' })` });
    await sleep(900);
    const f = await send('Page.captureScreenshot', { format: 'png' });
    const name = out.replace(/\.png$/, `-${String(k + 1).padStart(2, '0')}.png`);
    writeFileSync(name, Buffer.from(f.result.data, 'base64'));
  }
  console.log(`${frames} fotogramas · ${out}`);
  ws.close();
  chrome.kill();
  process.exit(0);
}
if (full) {
  // la ventana pasa a medir toda la página y se captura por tramos de 2000 px
  // (una sola captura de una página muy alta se cuelga en Chrome sin ventana)
  await send('Emulation.setDeviceMetricsOverride', { width, height: docH, deviceScaleFactor: 1, mobile });
  await sleep(1200);
  const tramos = Math.ceil(docH / 2000);
  let fallo = false;
  for (let k = 0; k < tramos && !fallo; k++) {
    const h = Math.min(2000, docH - k * 2000);
    const t = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: k * 2000, width, height: h, scale: 1 } });
    if (!t.result) fallo = true;
    else writeFileSync(out.replace(/\.png$/, `.tramo-${String(k + 1).padStart(2, '0')}.png`), Buffer.from(t.result.data, 'base64'));
  }
  if (fallo) {
    // algunos móviles altos no admiten el recorte: captura única de la ventana alta
    const t = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(out.replace(/\.png$/, '.tramo-01.png'), Buffer.from(t.result.data, 'base64'));
  }
  console.log(`${out} · ${width}×${docH} en ${tramos} tramos`);
  ws.close();
  chrome.kill();
  process.exit(0);
}
const shot = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
console.log(`${out} · ${width}×${full ? docH : height}`);
ws.close();
chrome.kill();
