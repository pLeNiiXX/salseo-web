// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFileSync } from 'node:fs';

import { antiguas } from './redirecciones.mjs';

// Astro, en estático, solo sabe hacer redirecciones con meta refresh (código 200). Para que Google vea 301 de verdad,
// se escribe además un _redirects (Netlify, Cloudflare Pages) con las dos variantes de cada URL, con y sin barra final.
// La vista previa de Vercel lo convierte en «redirects» de vercel.json (scripts/vista-previa-vercel.sh).
const redireccionesHost = {
  name: 'redirecciones-host',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const reglas = Object.entries(antiguas).flatMap(([de, a]) => [`${de} ${a} 301`, `${de}/ ${a} 301`]);
      writeFileSync(new URL('_redirects', dir), reglas.join('\n') + '\n');
    },
  },
};

export default defineConfig({
  site: 'https://www.salseoproducciones.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
  redirects: Object.fromEntries(Object.entries(antiguas).map(([de, a]) => [de, { status: 301, destination: a }])),
  integrations: [
    redireccionesHost,
    sitemap({
      filter: (page) => !/\/(gracias|404|es)(\/|$)/.test(new URL(page).pathname),
    }),
  ],
});
