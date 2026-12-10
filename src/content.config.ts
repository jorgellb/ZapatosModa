import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { articleFields, authorFields } from './lib/content/schema';

// `safeExtend` conserva la regla cover → coverAlt (zod 4 no permite `.extend` sobre objetos con refinamientos).
const articulos = defineCollection({
  loader: glob({ base: './src/content/articulos', pattern: '**/[^_]*.mdx' }),
  schema: articleFields.safeExtend({ author: reference('autores') }),
});

const autores = defineCollection({
  loader: glob({ base: './src/content/autores', pattern: '*.json' }),
  schema: authorFields,
});

export const collections = { articulos, autores };
