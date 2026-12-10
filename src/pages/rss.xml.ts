import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { getPublishedArticles } from '../lib/content/queries';

export const GET: APIRoute = async (context) => {
  const articles = await getPublishedArticles();
  return rss({
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    trailingSlash: true,
    customData: '<language>es-es</language>',
    items: articles.map((a) => ({
      title: a.data.title,
      link: `/${a.id}/`,
      pubDate: a.data.publishDate,
      description: a.data.description,
      categories: a.data.sponsored ? ['Patrocinado', a.data.category] : [a.data.category],
    })),
  });
};
