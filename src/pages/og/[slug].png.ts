import type { APIRoute, GetStaticPaths } from 'astro';
import { CATEGORIES } from '../../config/site';
import { getPublishedArticles } from '../../lib/content/queries';
import { renderOgImage } from '../../lib/og/render';

export const getStaticPaths = (async () => {
  const articles = await getPublishedArticles();
  return [
    { params: { slug: 'default' }, props: { title: 'Cada pie tiene su zapato. Vamos a encontrarlo.', eyebrow: 'El universo del calzado' } },
    { params: { slug: 'herramientas' }, props: { title: 'Herramientas para elegir bien tu calzado', eyebrow: 'Herramientas' } },
    { params: { slug: 'herramientas-conversor-tallas' }, props: { title: 'Conversor de tallas: EU, UK, US y cm', eyebrow: 'Herramienta' } },
    { params: { slug: 'herramientas-colorimetria' }, props: { title: '¿Qué zapato va con lo que llevas puesto?', eyebrow: 'Herramienta' } },
    { params: { slug: 'herramientas-test-pisada' }, props: { title: 'Test de pisada: neutra, pronadora o supinadora', eyebrow: 'Herramienta' } },
    { params: { slug: 'pasos' }, props: { title: '5 pasos para elegir el mejor calzado', eyebrow: 'Paso a paso' } },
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
