// Genera favicon, iconos e imágenes para compartir (1200×630) a partir de fotos reales y del logo vectorial.
// Uso: node scripts/og.mjs
import sharp from 'sharp';
import fs from 'node:fs';

const L = JSON.parse(fs.readFileSync('src/data/logo.json', 'utf8'));
const H = L.horizontal;
const MAG = '#df007a', AMA = '#f8ae33', NOCHE = '#150a1e', CREMA = '#fff3e3';
fs.mkdirSync('public/og', { recursive: true });

// bbox de un trazado (aprox. por sus coordenadas)
const bbox = (d) => {
  const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

// favicon: la S del logo en crema sobre círculo magenta
const S = H.letras[0];
const [x0, y0, x1, y1] = bbox(S);
const w = x1 - x0, h = y1 - y0, lado = Math.max(w, h) * 1.45;
const cx = x0 + w / 2, cy = y0 + h / 2;
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cx - lado / 2} ${cy - lado / 2} ${lado} ${lado}"><circle cx="${cx}" cy="${cy}" r="${lado / 2}" fill="${MAG}"/><path fill="${CREMA}" fill-rule="evenodd" d="${S}"/></svg>`;
fs.writeFileSync('public/favicon.svg', fav);
await sharp(Buffer.from(fav)).resize(32, 32).png().toFile('public/favicon.png');
await sharp(Buffer.from(fav.replace('<circle', `<rect x="${cx - lado / 2}" y="${cy - lado / 2}" width="${lado}" height="${lado}" fill="${MAG}"/><circle`))).resize(180, 180).png().toFile('public/apple-touch-icon.png');
for (const s of [192, 512]) await sharp(Buffer.from(fav)).resize(s, s).png().toFile(`public/icon-${s}.png`);

// logo para JSON-LD
const logoSvg = (color, ancho) => `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${Math.round((ancho * H.h) / H.w)}" viewBox="0 0 ${H.w} ${H.h}">${H.letras.map((d) => `<path fill="${color}" fill-rule="evenodd" d="${d}"/>`).join('')}</svg>`;
await sharp({ create: { width: 1200, height: 600, channels: 4, background: MAG } })
  .composite([{ input: Buffer.from(logoSvg(CREMA, 1000)), gravity: 'center' }])
  .png()
  .toFile('public/og/salseo-logo.png');

// imágenes para compartir: foto a sangre, velo y el logo en una banda magenta
const og = async (foto, nombre, pos = 'centre') => {
  const base = await sharp(`src/assets/fotos/${foto}.jpg`).resize(1200, 630, { fit: 'cover', position: pos }).toBuffer();
  const velo = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="${NOCHE}" stop-opacity="0"/><stop offset="1" stop-color="${NOCHE}" stop-opacity=".85"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="48" y="470" width="420" height="120" rx="60" fill="${MAG}"/></svg>`;
  await sharp(base)
    .composite([{ input: Buffer.from(velo) }, { input: Buffer.from(logoSvg(CREMA, 330)), left: 93, top: 530 - Math.round((330 * H.h) / H.w / 2) }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og/${nombre}.jpg`);
};
await og('photocall-corazones', 'salseo');
await og('noche-plaza', 'ayuntamientos');
await og('escenario-arcos-2', 'salas');
await og('escenario-pabellon', 'grandes-eventos');
await og('palomitas-chica', 'bodas', 'north');
await og('carpa-cuadrilla', 'quienes-somos');
await og('photocall-abanico', 'entradas');
console.log('ok', fs.readdirSync('public/og'));
