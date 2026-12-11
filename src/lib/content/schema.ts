import { z } from 'astro/zod';
import { CATEGORY_IDS } from '../../config/site';
import { ART_NAMES } from '../art/art';

export const LINK_RELS = ['sponsored', 'nofollow', 'follow'] as const;
export type LinkRel = (typeof LINK_RELS)[number];

export const articleFields = z
  .object({
    title: z.string().min(10).max(90),
    description: z.string().min(140).max(160),
    category: z.enum(CATEGORY_IDS),
    tags: z.array(z.string()).default([]),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** Ilustración animada de la cabecera y la tarjeta; sin ella se usa la de la sección. */
    art: z.enum(ART_NAMES).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sponsored: z
      .object({
        sponsor: z.string(),
        linkRel: z.enum(LINK_RELS).default('sponsored'),
        disclosure: z.string().optional(),
      })
      .optional(),
    draft: z.boolean().default(false),
  })
  .refine((a) => !a.cover || Boolean(a.coverAlt), {
    message: 'Si el artículo tiene "cover", "coverAlt" es obligatorio (texto alternativo de la imagen).',
    path: ['coverAlt'],
  });

export const authorFields = z.object({
  name: z.string(),
  role: z.string(),
  bio: z.string().min(80).max(400),
  avatar: z.string(),
  links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  pseudonym: z.boolean(),
});
