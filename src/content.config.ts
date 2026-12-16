import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const diario = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diario' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      entradilla: z.string(),
      descripcion: z.string(),
      fecha: z.coerce.date(),
      lugar: z.string(),
      recinto: z.string(),
      portada: image(),
      portadaAlt: z.string(),
      etiqueta: z.string(),
      /** Solo si el evento lo organizó Salseo (para el JSON-LD) */
      organizaSalseo: z.boolean().default(false),
    }),
});

export const collections = { diario };
