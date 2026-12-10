// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config/site.ts';
import { rehypeLinkRel } from './src/lib/content/rehype-link-rel.ts';

export default defineConfig({
  site: 'https://zapatosmoda.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Procesador unified (no Sätteri): necesario para que corra rehypeLinkRel. MDX lo hereda.
  markdown: {
    processor: unified({ rehypePlugins: [[rehypeLinkRel, { siteHost: SITE.host }]] }),
  },
  integrations: [
    mdx(),
    preact(),
    sitemap({ filter: (page) => !page.endsWith('/buscar/') && !page.includes('/404') }),
  ],
});
