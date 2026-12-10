export const SITE = {
  name: 'ZapatosModa',
  url: 'https://zapatosmoda.org',
  host: 'zapatosmoda.org',
  lang: 'es',
  locale: 'es_ES',
  tagline: 'El universo del calzado',
  description:
    'Guías, herramientas y tendencias para elegir bien tu calzado: talla, pisada, ocasión y color.',
  email: 'publicidad@zapatosmoda.org',
  ogDefault: '/og/default.png',
} as const;

export type Site = typeof SITE;

export const CATEGORY_IDS = ['guias', 'tendencias', 'salud-del-pie', 'marcas', 'running'] as const satisfies [
  string,
  ...string[],
];

export type CategoryId = (typeof CATEGORY_IDS)[number];

export const CATEGORIES: readonly { id: CategoryId; label: string; description: string }[] = [
  { id: 'guias', label: 'Guías', description: 'Cómo elegir, medir y cuidar tu calzado, explicado paso a paso.' },
  { id: 'tendencias', label: 'Tendencias', description: 'Lo que se lleva en calzado esta temporada y cómo combinarlo.' },
  {
    id: 'salud-del-pie',
    label: 'Salud del pie',
    description: 'Pisada, horma y comodidad: información orientativa para cuidar tus pies.',
  },
  { id: 'marcas', label: 'Marcas', description: 'Marcas de calzado, sus hormas, materiales y cómo tallan.' },
  { id: 'running', label: 'Running', description: 'Zapatillas para correr: amortiguación, drop, pisada y uso.' },
];

export const RESERVED_SLUGS: readonly string[] = [
  ...CATEGORY_IDS,
  'herramientas',
  'pasos',
  'autor',
  'buscar',
  'og',
  'pagefind',
  'sobre-nosotros',
  'politica-editorial',
  'publicidad',
  'contacto',
  'aviso-legal',
  'privacidad',
  'cookies',
  '404',
  'rss.xml',
  'sitemap-index.xml',
  'robots.txt',
  '_astro',
];
