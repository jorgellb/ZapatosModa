import type { APIRoute, GetStaticPaths } from 'astro';
import { CATEGORIES } from '../../config/site';
import { getPublishedArticles } from '../../lib/content/queries';
import { renderOgImage } from '../../lib/og/render';

export const getStaticPaths = (async () => {
  const articles = await getPublishedArticles();
  return [
    { params: { slug: 'default' }, props: { title: 'Cada pie tiene su zapato. Vamos a encontrarlo.', eyebrow: 'El universo del calzado' } },
    ...articles.map((a) => ({
      params: { slug: a.id },
      props: {
        title: a.data.title,
        eyebrow: a.data.sponsored ? 'Patrocinado' : (CATEGORIES.find((c) => c.id === a.data.category)?.label ?? 'ZapatosModa'),
      },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage(props as { title: string; eyebrow: string });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
