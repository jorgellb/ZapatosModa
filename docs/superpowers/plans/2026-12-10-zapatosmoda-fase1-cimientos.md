# ZapatosModa · Fase 1: cimientos, portada base y despliegue — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dejar en Cloudflare (URL `workers.dev`, sin indexar) una web Astro estática con la identidad "Universo del calzado", el sistema de artículos MDX con patrocinados, las páginas de confianza y legales y todo el SEO técnico, desplegada automáticamente desde GitHub.

**Architecture:** Astro 7 genera HTML estático en `dist/`. Cloudflare Workers con Static Assets lo sirve sin código de servidor. Toda la lógica que decide algo (meta, JSON-LD, `rel` de enlaces, slugs, publicación, relacionados, imagen OG, comprobación del `dist`) va en módulos TypeScript puros bajo `src/lib/`, con pruebas Vitest. Los componentes `.astro` solo componen. Las animaciones son SVG y CSS más un script vanilla mínimo.

**Tech Stack:** Node ≥ 22.23 (`.node-version` = 24) · astro ^7.5.0 · @astrojs/mdx ^8.2.0 · @astrojs/preact ^6.1.7 + preact ^11.3.0 · @astrojs/sitemap ^3.7.7 · @astrojs/rss ^4.0.20 · @astrojs/check ^0.9.12 · typescript ^6.0.3 (no 7: @astrojs/check solo admite 5 o 6) · vitest ^5.1.2 · pagefind ^1.6.0 · satori ^0.64.3 + @resvg/resvg-js ^2.6.2 · @fontsource-variable/anybody, /geist, /geist-mono ^5.3.1 · @fontsource/anybody, @fontsource/geist ^5.3.1 (WOFF estáticos para la imagen OG) · wrangler ^4.173.1

**Spec:** `docs/superpowers/specs/2026-12-10-zapatosmoda-web-design.md` (y las maquetas `docs/design/mockups/universo-v2.html` y `tipografia.html`, opción B).

**Fases del proyecto.** Esta es la 1 de 3, y cada fase tiene su propio plan, que se escribe al terminar la anterior:
1. **Esta fase:** cimientos, artículos, SEO, páginas legales y de confianza, portada base y despliegue en `workers.dev`.
2. Portada completa (rueda de colorimetría y sendero de 5 pasos), las tres herramientas (conversor de tallas, colorimetría con el test de estación, test de pisada), `/herramientas/` y `/pasos/`.
3. Contenido inicial (unos 10 artículos), migración del dominio antiguo (inventario en Wayback y 301) y lanzamiento: dominio propio, registros DNS, redirección de `www`, Email Routing, Search Console, Bing y Web Analytics, y la comprobación de lanzamiento: Lighthouse móvil ≥ 95, validación de datos estructurados, ajuste de bloqueo de bots de IA en Cloudflare, sin `[[PENDIENTE` en `dist/`, sin `noindex` y con `workers_dev: false`.

## Global Constraints

- Idioma `es` y locale `es_ES`. Toda la interfaz va en español de España.
- `site: 'https://zapatosmoda.org'`, `trailingSlash: 'always'` y `build.format: 'directory'`. Todas las URLs internas terminan en `/`, salvo los ficheros (`.xml`, `.png`, `.txt`).
- Paleta exacta: `night #160C29`, `velvet #1F1238`, `plum #2B1846`, `star #F4EEFF`, `mute #B7A9D6`, `gold #F2C46D`, `iris #7EE0FF → #B69CFF → #FF9AD5 → #FFD27A`.
- Fuentes autoalojadas con fontsource, sin Google Fonts: titulares `'Anybody Variable'` (anchura 50–150 %, peso 100–900), texto `'Geist Variable'` y etiquetas `'Geist Mono Variable'`.
- Ninguna cookie y ningún script de terceros en esta fase.
- Respetar `prefers-reduced-motion`. Ninguna animación puede ser el LCP: el titular del hero es HTML.
- Los enlaces externos de un artículo patrocinado llevan por defecto `rel="sponsored"`.
- Los borradores (`draft: true`) y los artículos con fecha futura no se publican en producción.
- Coste cero: plan gratuito de Workers, sin endpoints.
- En esta fase **no se toca el DNS** de `zapatosmoda.org` y toda la web sale con `X-Robots-Tag: noindex`.
- **El repositorio de GitHub es público.** No se suben secretos ni datos personales que no vayan a ser públicos en la web.
- Commits con el pie: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`

## Review Focus

1. **Un `<a href>` escrito en HTML o JSX dentro de un MDX patrocinado** (muy habitual cuando el anunciante envía su texto) no pasa por el mapeo `components` de MDX. Aun así debe salir con `rel="sponsored"`. → La comprobación del `dist` de la Tarea 9 falla la compilación si en un artículo con política de enlaces hay algún enlace externo sin ese `rel`.
2. **Un archivo con mayúsculas, acentos o "ñ"** (`Tallas-Niño.mdx`) daría una URL fea o codificada. → `assertValidSlugs` (Tarea 4) rompe la compilación con un mensaje que nombra el archivo.
3. **Un artículo con fecha futura** no debe aparecer hasta esa fecha (como mínimo, no antes del siguiente despliegue posterior a ella). → Prueba de `isPublished` (Tarea 4).
4. **Una categoría sin artículos** debe dar una página 200 con un mensaje claro, no un error ni una página vacía. → Paso de verificación en la Tarea 5.
5. **Un título de 90 caracteres** (el máximo del esquema) en la imagen OG no debe desbordar ni romper. → Prueba de `renderOgImage` (Tarea 8).

---

## Estructura de archivos

```
.node-version                     24
package.json  astro.config.mjs  tsconfig.json  vitest.config.ts  wrangler.jsonc
public/
  _headers  robots.txt  favicon.svg
scripts/
  check-dist.mjs                  ejecuta checkDist() sobre dist/ (postbuild)
src/
  config/site.ts                  SITE, CATEGORIES, RESERVED_SLUGS
  lib/seo/meta.ts                 buildMeta()
  lib/seo/jsonld.ts               organizationLd, websiteLd, articleLd, breadcrumbLd, faqLd, personLd
  lib/content/schema.ts           articleFields, authorFields (zod sin reference)
  lib/content/links.ts            relForLink()
  lib/content/publish.ts          isPublished(), assertValidSlugs(), sortByDateDesc(), relatedArticles()
  lib/og/render.ts                renderOgImage()
  lib/quality/check-dist.ts       checkDist()
  content.config.ts               colecciones articulos y autores
  content/articulos/*.mdx         (borradores de ejemplo en esta fase)
  content/autores/*.json
  styles/tokens.css  styles/global.css  styles/prose.css
  components/
    Seo.astro  Header.astro  Footer.astro  Logo.astro  Breadcrumbs.astro
    ArticleCard.astro  SponsoredNotice.astro  Faq.astro  Constellations.astro
    content/makeContentLink.tsx   componente "a" para MDX (Preact SSR, sin JS en cliente)
  layouts/
    BaseLayout.astro  PageLayout.astro  ArticleLayout.astro  CategoryPage.astro
  pages/
    index.astro  [slug].astro  autor/[slug].astro  buscar.astro  404.astro
    guias.astro  tendencias.astro  salud-del-pie.astro  marcas.astro  running.astro
    sobre-nosotros.mdx  politica-editorial.mdx  publicidad.mdx  contacto.mdx
    aviso-legal.mdx  privacidad.mdx  cookies.mdx
    rss.xml.ts  og/[...slug].png.ts
```

Las pruebas van junto al módulo: `src/lib/**/x.test.ts`.

---

### Task 1: Proyecto Astro, herramientas y configuración del sitio

**Files:**
- Create: `.node-version`, `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `src/config/site.ts`, `src/pages/index.astro` (provisional)
- Test: `src/config/site.test.ts`

**Interfaces:**
- Produces:
  - `SITE: { name: 'ZapatosModa'; url: 'https://zapatosmoda.org'; host: 'zapatosmoda.org'; lang: 'es'; locale: 'es_ES'; tagline: 'El universo del calzado'; description: string; email: 'publicidad@zapatosmoda.org'; ogDefault: '/og/default.png' }`
  - `type CategoryId = 'guias' | 'tendencias' | 'salud-del-pie' | 'marcas' | 'running'`
  - `CATEGORIES: readonly { id: CategoryId; label: string; description: string }[]`, con las etiquetas `Guías`, `Tendencias`, `Salud del pie`, `Marcas` y `Running`
  - `CATEGORY_IDS: [CategoryId, ...CategoryId[]]` (para `z.enum`)
  - `RESERVED_SLUGS: readonly string[]`

- [ ] **Step 1: Instalar.** `npm init -y`. Después, `npm i astro@^7.5.0 @astrojs/mdx@^8.2.0 @astrojs/preact@^6.1.7 preact@^11.3.0 @astrojs/sitemap@^3.7.7 @astrojs/rss@^4.0.20 @fontsource-variable/anybody@^5.3.1 @fontsource-variable/geist@^5.3.1 @fontsource-variable/geist-mono@^5.3.1` y `npm i -D typescript@^6.0.3 @astrojs/check@^0.9.12 vitest@^5.1.2 pagefind@^1.6.0 satori@^0.64.3 @resvg/resvg-js@^2.6.2 @fontsource/anybody@^5.3.1 @fontsource/geist@^5.3.1 wrangler@^4.173.1`. En `package.json` poner `"type": "module"`, `"private": true` y `"engines": { "node": ">=22.23" }`, y estos scripts:
  - `"dev": "astro dev"`
  - `"build": "astro build && pagefind --site dist && node scripts/check-dist.mjs"`
  - `"preview": "wrangler dev"`
  - `"test": "vitest run"`
  - `"check": "astro check && vitest run"`
  - `"deploy": "wrangler deploy"`

  Hasta la Tarea 9, el script `build` es solo `astro build && pagefind --site dist`.
- [ ] **Step 2: Configuración.** `astro.config.mjs` con `site`, `trailingSlash: 'always'`, `build: { format: 'directory' }` e `integrations: [mdx(), preact(), sitemap({ filter: p => !p.endsWith('/buscar/') && !p.includes('/404') })]`. `tsconfig.json` extiende `astro/tsconfigs/strict`, con `"jsx": "react-jsx"` y `"jsxImportSource": "preact"`. `vitest.config.ts` usa `getViteConfig` de `astro/config` con `test.include: ['src/**/*.test.ts']`.
- [ ] **Step 3: Escribir la prueba que falla** en `src/config/site.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { SITE, CATEGORIES, CATEGORY_IDS, RESERVED_SLUGS } from './site';

describe('site config', () => {
  it('uses the apex https origin without trailing slash', () => {
    expect(SITE.url).toBe('https://zapatosmoda.org');
    expect(new URL(SITE.url).host).toBe(SITE.host);
  });
  it('declares the five launch categories in order', () => {
    expect(CATEGORY_IDS).toEqual(['guias', 'tendencias', 'salud-del-pie', 'marcas', 'running']);
    expect(CATEGORIES.map(c => c.label)).toEqual(['Guías', 'Tendencias', 'Salud del pie', 'Marcas', 'Running']);
  });
  it('reserves every top-level route so articles cannot collide', () => {
    for (const s of ['herramientas', 'pasos', 'autor', 'buscar', 'og', 'pagefind', 'sobre-nosotros',
      'politica-editorial', 'publicidad', 'contacto', 'aviso-legal', 'privacidad', 'cookies', '404'])
      expect(RESERVED_SLUGS).toContain(s);
    for (const id of CATEGORY_IDS) expect(RESERVED_SLUGS).toContain(id);
  });
});
```

- [ ] **Step 4:** `npx vitest run src/config/site.test.ts`. Esperado: FAIL (no se encuentra `./site`).
- [ ] **Step 5: Implementar `src/config/site.ts`** con las interfaces de arriba.
  - `SITE.description` = "Guías, herramientas y tendencias para elegir bien tu calzado: talla, pisada, ocasión y color."
  - Las descripciones de categoría son una frase cada una.
  - `RESERVED_SLUGS` = los slugs de la prueba más los `CATEGORY_IDS` y `'rss.xml'`, `'sitemap-index.xml'`, `'robots.txt'` y `'_astro'`.
- [ ] **Step 6:** `npx vitest run`. Esperado: PASS.
- [ ] **Step 7:** `index.astro` provisional con un `<h1>ZapatosModa</h1>`. `npm run build`. Esperado: `dist/index.html` y `dist/pagefind/` existen, y la salida no tiene errores.
- [ ] **Step 8:** `git add -A && git commit` → "chore: scaffold Astro 7 project with tooling and site config"

---

### Task 2: Meta SEO y JSON-LD

**Files:**
- Create: `src/lib/seo/meta.ts`, `src/lib/seo/jsonld.ts`
- Test: `src/lib/seo/meta.test.ts`, `src/lib/seo/jsonld.test.ts`

**Interfaces:**
- Consumes: `SITE` (Task 1)
- Produces:
  - `type MetaInput = { title: string; description: string; path: string; image?: string; type?: 'website' | 'article'; noindex?: boolean }`
  - `type Meta = { title: string; description: string; canonical: string; ogImage: string; ogType: 'website' | 'article'; robots: string }`
  - `buildMeta(input: MetaInput, site = SITE): Meta`
  - `organizationLd(site = SITE)`, `websiteLd(site = SITE)`
  - `articleLd(a: { url: string; title: string; description: string; publishDate: Date; updatedDate?: Date; authorName: string; authorUrl: string; image: string }, site = SITE)`
  - `breadcrumbLd(items: { name: string; url: string }[])`
  - `faqLd(faq: { q: string; a: string }[]): object | null`
  - `personLd(p: { name: string; url: string; description: string; image?: string; sameAs: string[] })`
  - Todas devuelven objetos planos con `@context: 'https://schema.org'`.

- [ ] **Step 1: Escribir las pruebas que fallan.**

```ts
// meta.test.ts
import { buildMeta } from './meta';
it('adds trailing slash to canonical paths but not to files', () => {
  expect(buildMeta({ title: 'Guías', description: 'd', path: '/guias' }).canonical).toBe('https://zapatosmoda.org/guias/');
  expect(buildMeta({ title: 'RSS', description: 'd', path: '/rss.xml' }).canonical).toBe('https://zapatosmoda.org/rss.xml');
});
it('appends the brand once', () => {
  expect(buildMeta({ title: 'Tabla de tallas', description: 'd', path: '/x/' }).title).toBe('Tabla de tallas · ZapatosModa');
  expect(buildMeta({ title: 'ZapatosModa — El universo del calzado', description: 'd', path: '/' }).title).toBe('ZapatosModa — El universo del calzado');
});
it('resolves images absolute and falls back to the default OG', () => {
  expect(buildMeta({ title: 't', description: 'd', path: '/' }).ogImage).toBe('https://zapatosmoda.org/og/default.png');
  expect(buildMeta({ title: 't', description: 'd', path: '/', image: '/og/a.png' }).ogImage).toBe('https://zapatosmoda.org/og/a.png');
});
it('sets robots', () => {
  expect(buildMeta({ title: 't', description: 'd', path: '/' }).robots).toBe('index,follow,max-image-preview:large');
  expect(buildMeta({ title: 't', description: 'd', path: '/buscar/', noindex: true }).robots).toBe('noindex,follow');
});
```

```ts
// jsonld.test.ts
import { articleLd, breadcrumbLd, faqLd, organizationLd } from './jsonld';
it('article has author Person, ISO dates and publisher', () => {
  const ld = articleLd({ url: 'https://zapatosmoda.org/a/', title: 'T', description: 'D', publishDate: new Date('2026-12-01'),
    authorName: 'Dolores Martínez', authorUrl: 'https://zapatosmoda.org/autor/dolores-martinez/', image: 'https://zapatosmoda.org/og/a.png' }) as any;
  expect(ld['@type']).toBe('Article');
  expect(ld.author).toEqual({ '@type': 'Person', name: 'Dolores Martínez', url: 'https://zapatosmoda.org/autor/dolores-martinez/' });
  expect(ld.datePublished).toBe('2026-12-01T00:00:00.000Z');
  expect(ld.dateModified).toBe(ld.datePublished);
  expect(ld.publisher['@type']).toBe('Organization');
  expect(ld.inLanguage).toBe('es-ES');
});
it('breadcrumb positions start at 1', () => {
  const ld = breadcrumbLd([{ name: 'Inicio', url: 'https://zapatosmoda.org/' }, { name: 'Guías', url: 'https://zapatosmoda.org/guias/' }]) as any;
  expect(ld.itemListElement.map((i: any) => i.position)).toEqual([1, 2]);
});
it('faq is null when empty', () => { expect(faqLd([])).toBeNull(); });
it('organization names the site', () => { expect((organizationLd() as any).name).toBe('ZapatosModa'); });
```

- [ ] **Step 2:** `npx vitest run src/lib/seo`. Esperado: FAIL (módulos inexistentes).
- [ ] **Step 3: Implementar `meta.ts` y `jsonld.ts`.**
  - Una ruta es un "fichero" si su último segmento contiene un punto.
  - El sufijo de marca es ` · ZapatosModa` y no se añade si el título ya contiene `ZapatosModa`.
  - El `logo` de la organización es `https://zapatosmoda.org/favicon.svg`.
- [ ] **Step 4:** `npx vitest run src/lib/seo`. Esperado: PASS.
- [ ] **Step 5:** Commit → "feat(seo): meta builder and JSON-LD helpers"

---

### Task 3: Sistema de diseño, layout base, cabecera, pie y 404

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/prose.css`, `src/components/Seo.astro`, `Logo.astro`, `Header.astro`, `Footer.astro`, `src/layouts/BaseLayout.astro`, `src/layouts/PageLayout.astro`, `src/pages/404.astro`, `public/favicon.svg`

**Interfaces:**
- Consumes: `buildMeta`, `organizationLd`, `websiteLd` (Task 2); `SITE`, `CATEGORIES` (Task 1)
- Produces:
  - `<BaseLayout meta={MetaInput} jsonLd?={object[]}>` con slot. Este layout importa las fuentes y estilos, pinta `<Seo>`, `<Header>`, `<main id="contenido">` y `<Footer>`.
  - `<PageLayout>`: para páginas de texto (MDX). Acepta frontmatter `title`, `description` y `noindex?`, y aplica `prose.css`.
  - Clases utilitarias globales: `.eyebrow`, `.display` y `.container` (ancho máximo 1200 px, padding lateral 48 px en escritorio y 20 px en móvil).

- [ ] **Step 1: `tokens.css`.** Las variables CSS de la paleta (Global Constraints) más:
  - `--font-display: 'Anybody Variable', system-ui, sans-serif`
  - `--font-body: 'Geist Variable', system-ui, sans-serif`
  - `--font-mono: 'Geist Mono Variable', ui-monospace, monospace`
  - Escala tipográfica (de la maqueta de tipografía B): h1 hero 68 px / 0,96 / -0,025em / peso 750 / `font-stretch: 108%`; h2 36–48 px peso 700 `font-stretch: 110%`; texto 18 px / 1,7; eyebrow 12 px mono, `letter-spacing` .2em, mayúsculas, color `gold`.
- [ ] **Step 2: `global.css`.**
  - Reset mínimo, `body` con fondo `night` y color `star`, foco visible (`outline: 2px solid #7EE0FF`), enlace "Saltar al contenido".
  - Clase `.holo` con el degradado iris animado: `background-size: 220%` y desplazamiento de 6 s. Va desactivada con `prefers-reduced-motion`.
  - `@keyframes breathe`: `font-stretch` de 100 % a 118 %, 7 s, alternado. Solo en el `h1` del hero.
- [ ] **Step 3: Fuentes en `BaseLayout.astro`.**
  - Importar `@fontsource-variable/anybody/standard.css`, `@fontsource-variable/anybody/standard-italic.css`, `@fontsource-variable/geist/index.css` y `@fontsource-variable/geist-mono/index.css`.
  - Precargar `anybody-latin-standard-normal.woff2` (importado con `?url`) mediante `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- [ ] **Step 4: `Seo.astro`.** Pinta `<title>`, `description`, `canonical`, `robots`, `og:*` (`og:locale` = `es_ES`, `og:site_name`), `twitter:card=summary_large_image`, `<link rel="alternate" type="application/rss+xml" href="/rss.xml">` y cada objeto de `jsonLd` como `<script type="application/ld+json">` (con `set:html={JSON.stringify(x)}`). En todas las páginas añade `organizationLd()` y `websiteLd()`.
- [ ] **Step 5: `Logo.astro`, `Header.astro`, `Footer.astro` y `favicon.svg`.**
  - **Logo:** estrella de 4 puntas dorada que gira (9 s) más "zapatos*moda*" en Anybody, con "moda" en cursiva y dorado.
  - **Navegación:** Guías, Tendencias, Salud del pie, Marcas, Running y Buscar (enlace a `/buscar/`). En móvil, un `<details>` con el menú, sin JS.
  - **Pie:**
    - las 5 categorías;
    - "Sobre nosotros", "Política editorial", "Publicidad" y "Contacto";
    - "Aviso legal", "Privacidad" y "Cookies";
    - el texto "© 2026 ZapatosModa".
  - **favicon:** la misma estrella sobre `night`.
- [ ] **Step 6: `404.astro`.** Título "Este zapato no está en la caja", texto con enlaces a la portada y a `/buscar/`, y `noindex`.
- [ ] **Step 7: Verificar.** `npm run build`, y después `grep -c 'rel="canonical" href="https://zapatosmoda.org/"' dist/index.html`. Esperado: `1`. Además, `test -f dist/404.html`.
- [ ] **Step 8: Verificación visual.** Con `npm run dev`, capturar `/` y `/no-existe/` con Chrome headless (`google-chrome --headless=new --screenshot`) a 1440 px y a 390 px. Comparar con la cabecera de `docs/design/mockups/universo-v2.html`: logo, navegación y colores. No hay desbordamiento horizontal en 390 px.
- [ ] **Step 9:** Commit → "feat(ui): design tokens, base layout, header, footer, 404"

---

### Task 4: Modelo de contenido y reglas de publicación

**Files:**
- Create: `src/lib/content/schema.ts`, `src/lib/content/links.ts`, `src/lib/content/publish.ts`, `src/content.config.ts`, `src/content/autores/dolores-martinez.json`, `src/content/autores/redaccion.json`, `src/content/articulos/ejemplo-guia.mdx`, `src/content/articulos/ejemplo-patrocinado.mdx`
- Test: `src/lib/content/schema.test.ts`, `links.test.ts`, `publish.test.ts`

**Interfaces:**
- Consumes: `CATEGORY_IDS`, `RESERVED_SLUGS`, `SITE` (Task 1)
- Produces:
  - `type LinkRel = 'sponsored' | 'nofollow' | 'follow'`
  - `articleFields`: un `z.object` con estos campos:
    - `title`: string de 10 a 90
    - `description`: string de 140 a 160
    - `category`: `z.enum(CATEGORY_IDS)`
    - `tags`: string[], por defecto `[]`
    - `publishDate` y `updatedDate?`: coerce date
    - `cover?` y `coverAlt?`; si hay `cover`, `coverAlt` es obligatorio
    - `faq`: `{ q, a }[]`, por defecto `[]`
    - `sponsored?`: `{ sponsor: string; linkRel: LinkRel = 'sponsored'; disclosure?: string }`
    - `draft`: boolean, por defecto `false`
    - **Sin `author`**, que se añade en `content.config.ts` con `reference('autores')`.
  - `authorFields`: un `z.object` con `name`, `role`, `bio` (de 80 a 400), `avatar` (ruta en `public/`), `links`: `{ label, url }[]` (por defecto `[]`) y `pseudonym`: boolean.
  - `relForLink(href: string, siteHost: string, linkRel?: LinkRel): string | undefined`
  - `isPublished(a: { draft: boolean; publishDate: Date }, now: Date, includeDrafts: boolean): boolean`
  - `assertValidSlugs(ids: string[], reserved: readonly string[]): void`. Lanza un `Error` que lista **todos** los ids inválidos o reservados.
  - `sortByDateDesc<T extends { publishDate: Date }>(xs: T[]): T[]`. No muta la entrada.
  - `relatedArticles<T extends { id: string; category: string; tags: string[]; publishDate: Date }>(current: T, all: T[], n = 3): T[]`

- [ ] **Step 1: Escribir las pruebas que fallan.**

```ts
// links.test.ts
import { relForLink } from './links';
const H = 'zapatosmoda.org';
it.each([
  ['/guias/', 'sponsored', undefined],
  ['https://zapatosmoda.org/x/', 'sponsored', undefined],
  ['https://www.zapatosmoda.org/x/', 'sponsored', undefined],
  ['#faq', 'sponsored', undefined],
  ['mailto:a@b.es', 'sponsored', undefined],
  ['https://marca.es/botas', 'sponsored', 'sponsored'],
  ['https://marca.es/botas', 'nofollow', 'nofollow'],
  ['https://marca.es/botas', 'follow', undefined],
  ['https://marca.es/botas', undefined, undefined],
  ['//cdn.marca.es/x', 'sponsored', 'sponsored'],
])('%s with %s → %s', (href, rel, out) => { expect(relForLink(href, H, rel as any)).toBe(out); });
```

```ts
// publish.test.ts
import { isPublished, assertValidSlugs, relatedArticles, sortByDateDesc } from './publish';
const now = new Date('2026-12-10T12:00:00Z');
it('hides drafts and future posts unless drafts are included', () => {
  expect(isPublished({ draft: false, publishDate: new Date('2026-12-01') }, now, false)).toBe(true);
  expect(isPublished({ draft: true, publishDate: new Date('2026-12-01') }, now, false)).toBe(false);
  expect(isPublished({ draft: false, publishDate: new Date('2026-12-11') }, now, false)).toBe(false);
  expect(isPublished({ draft: true, publishDate: new Date('2026-12-11') }, now, true)).toBe(true);
});
it('rejects reserved, uppercase, accented and ñ slugs, listing all of them', () => {
  expect(() => assertValidSlugs(['buena-guia', 'publicidad', 'Tallas-Nino', 'tallas-niño'], ['publicidad']))
    .toThrow(/publicidad[\s\S]*Tallas-Nino[\s\S]*tallas-niño/);
  expect(() => assertValidSlugs(['tabla-de-tallas-2026'], ['publicidad'])).not.toThrow();
});
it('related: same category first, then shared tags, newest first, excludes current', () => {
  const a = (id: string, category: string, tags: string[], d: string) => ({ id, category, tags, publishDate: new Date(d) });
  const cur = a('c', 'guias', ['talla'], '2026-12-01');
  const all = [cur, a('x', 'marcas', ['talla'], '2026-12-05'), a('y', 'guias', [], '2026-11-01'), a('z', 'guias', [], '2026-12-02'), a('w', 'running', [], '2026-12-09')];
  expect(relatedArticles(cur, all).map(r => r.id)).toEqual(['z', 'y', 'x']);
});
it('sortByDateDesc does not mutate', () => {
  const xs = [{ publishDate: new Date('2026-01-01') }, { publishDate: new Date('2026-02-01') }];
  expect(sortByDateDesc(xs)[0].publishDate.getMonth()).toBe(1);
  expect(xs[0].publishDate.getMonth()).toBe(0);
});
```

```ts
// schema.test.ts
import { articleFields } from './schema';
const base = { title: 'Cómo medirte el pie en casa', description: 'x'.repeat(150), category: 'guias', publishDate: '2026-12-01' };
it('applies defaults', () => {
  const r = articleFields.parse(base);
  expect(r.tags).toEqual([]); expect(r.faq).toEqual([]); expect(r.draft).toBe(false);
});
it('defaults sponsored linkRel to sponsored', () => {
  expect(articleFields.parse({ ...base, sponsored: { sponsor: 'Marca' } }).sponsored?.linkRel).toBe('sponsored');
});
it('enforces description length 140–160 and known categories', () => {
  expect(() => articleFields.parse({ ...base, description: 'corta' })).toThrow();
  expect(() => articleFields.parse({ ...base, category: 'moda' })).toThrow();
});
it('requires coverAlt when cover is set', () => {
  expect(() => articleFields.parse({ ...base, cover: '/img/a.svg' })).toThrow();
});
```

- [ ] **Step 2:** `npx vitest run src/lib/content`. Esperado: FAIL.
- [ ] **Step 3: Implementar `schema.ts`, `links.ts` y `publish.ts`.**
  - **Slug válido:** `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`.
  - **`relForLink`:**
    - Es interno si es relativo, si es `#…` o `mailto:`/`tel:`, o si el host es `siteHost` o `www.` + `siteHost`.
    - En los externos, el `rel` es igual a `linkRel`, salvo `'follow'` o ausente, que devuelven `undefined`.
    - Un `href` mal formado se trata como relativo.
  - **`relatedArticles`:** puntuación = 2 si coincide la categoría + 1 por cada etiqueta compartida. Se descartan los de puntuación 0, y se ordena por puntuación descendente y después por fecha descendente.
- [ ] **Step 4:** `npx vitest run src/lib/content`. Esperado: PASS.
  - El `id` (y por tanto la URL) lo genera el loader `glob`: usa el `slug` del frontmatter si existe y, si no, la ruta del archivo normalizada. Comprobar en la compilación, con un archivo temporal `Prueba-Ñ.mdx`, qué `id` sale, y que `assertValidSlugs` se aplica sobre ese `id` final. Anotar el resultado en el commit.
- [ ] **Step 5: `content.config.ts`.**
  - `articulos`: `glob({ base: './src/content/articulos', pattern: '**/[^_]*.mdx' })` con el esquema `articleFields.extend({ author: reference('autores') })`.
  - `autores`: `glob({ base: './src/content/autores', pattern: '*.json' })` con `authorFields`.
- [ ] **Step 6: Autores.**
  - `dolores-martinez.json`: rol "Editora de ZapatosModa", `pseudonym: true` hasta que el dueño confirme lo contrario. La bio, sin titulaciones ni años de experiencia inventados, dice que escribe sobre cómo elegir calzado, tallas, materiales y tendencias, y que redacta con ayuda de IA y revisa cada texto. Avatar `/avatars/dolores-martinez.svg`: un retrato ilustrado abstracto de estrellas o una inicial "D" en constelación, nunca una cara realista.
  - `redaccion.json`: nombre "Redacción ZapatosModa", para los patrocinados que redacta el anunciante.
- [ ] **Step 7: Dos borradores de ejemplo** (`draft: true`), que sirven para verificar plantillas:
  - `ejemplo-guia.mdx`: categoría `guias`, autora `dolores-martinez`, 2 FAQ, un enlace interno y uno externo.
  - `ejemplo-patrocinado.mdx`: categoría `marcas`, autor `redaccion`, `sponsored: { sponsor: 'Marca de ejemplo' }`, un enlace externo en markdown `[x](https://marca.example/)` y otro escrito en HTML `<a href="https://marca.example/b">y</a>`.
- [ ] **Step 8:** `npx astro sync && npx astro check`. Esperado: 0 errores.
- [ ] **Step 9:** Commit → "feat(content): article/author collections with sponsored, slug and publish rules"

---

### Task 5: Páginas de artículo, categoría y autor

**Files:**
- Create: `src/components/content/makeContentLink.tsx`, `src/components/ArticleCard.astro`, `SponsoredNotice.astro`, `Breadcrumbs.astro`, `Faq.astro`, `src/layouts/ArticleLayout.astro`, `src/layouts/CategoryPage.astro`, `src/pages/[slug].astro`, `src/pages/{guias,tendencias,salud-del-pie,marcas,running}.astro`, `src/pages/autor/[slug].astro`, `src/lib/content/queries.ts`

**Interfaces:**
- Consumes: todo lo de la Task 4; `buildMeta`, `articleLd`, `breadcrumbLd`, `faqLd`, `personLd` (Task 2); `BaseLayout` (Task 3)
- Produces:
  - `getPublishedArticles(): Promise<CollectionEntry<'articulos'>[]>` en `queries.ts`. Ordena por fecha descendente y aplica `isPublished` con `now = new Date()` e `includeDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_INCLUDE_DRAFTS === 'true'`. Además llama a `assertValidSlugs(todos los ids, RESERVED_SLUGS)`.
  - `makeContentLink(siteHost: string, linkRel?: LinkRel)`: devuelve un componente Preact `(props) => <a {...props} rel={…} />`, que se usa como `components={{ a: … }}` en `<Content>`. Se renderiza en el servidor, sin directiva `client:`.
  - `<ArticleCard article={CollectionEntry<'articulos'>} />`. Muestra eyebrow (la categoría, o "Patrocinado" en rosa `#FF9AD5`), título en Anybody, y en mono "N MIN" (a 200 palabras por minuto) más el tipo.
  - `<CategoryPage id={CategoryId} />`

- [ ] **Step 1: `[slug].astro`.**
  - `getStaticPaths` desde `getPublishedArticles()`.
  - Renderiza `ArticleLayout`, que contiene:
    - las migas (Inicio › Categoría › Título);
    - el eyebrow de la categoría;
    - el `h1`;
    - la línea de autor con enlace a `/autor/<id>/`, la fecha en `es-ES` ("1 de diciembre de 2026") y la de actualización si existe;
    - `SponsoredNotice` si es patrocinado ("Contenido patrocinado por {sponsor}." más `disclosure`, si existe);
    - el cuerpo dentro de `<div class="prose" data-pagefind-body data-link-policy={sponsored?.linkRel ?? 'none'}>` con `<Content components={{ a: makeContentLink(SITE.host, sponsored?.linkRel) }} />`;
    - `Faq`, si hay entradas;
    - "Sigue leyendo" con los 3 artículos de `relatedArticles`.
  - JSON-LD: `articleLd`, `breadcrumbLd` y `faqLd` (si no es `null`).
  - Meta `type: 'article'`, con imagen `/og/<id>.png`.
- [ ] **Step 2: Categorías.** Cada `src/pages/<id>.astro` es una línea: `<CategoryPage id="<id>" />`.
  - `CategoryPage` pinta el `h1` con la etiqueta, la descripción y la rejilla de `ArticleCard`.
  - Si no hay artículos: "Estamos preparando las primeras guías de esta sección." y un enlace a la portada.
  - JSON-LD: `breadcrumbLd`.
- [ ] **Step 3: `autor/[slug].astro`.** Muestra el avatar, el nombre, el rol, la bio, los enlaces y la lista de sus artículos publicados. JSON-LD: `personLd`, con la URL `/autor/<id>/`.
- [ ] **Step 4: Verificar con borradores incluidos.** `PUBLIC_INCLUDE_DRAFTS=true npx astro build`, y después:
  - `grep -o 'rel="sponsored"' dist/ejemplo-patrocinado/index.html | wc -l`. Esperado: **1**. El enlace escrito en HTML aún no lleva `rel`: lo detectará la Tarea 9 (Review Focus 1). Anotar el número real.
  - `grep -c '"@type":"Article"' dist/ejemplo-guia/index.html`. Esperado: `1`.
  - `grep -c 'FAQPage' dist/ejemplo-guia/index.html`. Esperado: `1`.
- [ ] **Step 5: Verificar sin borradores.** `npx astro build`. Esperado: no existe `dist/ejemplo-guia/`, existe `dist/guias/index.html`, y este contiene "Estamos preparando las primeras guías" (Review Focus 4).
- [ ] **Step 6: Comprobar el enlace escrito en HTML.** Decidir con evidencia si el enlace HTML del patrocinado pasa por `makeContentLink`: inspeccionar el HTML del paso 4.
  - Si **no** pasa, añadir `src/lib/content/rehype-link-rel.ts`: un plugin rehype que aplica `relForLink` a todo elemento `a` usando `file.data.astro.frontmatter.sponsored?.linkRel`, registrado en `mdx({ rehypePlugins: [[rehypeLinkRel, { siteHost: SITE.host }]] })`.
  - Repetir el paso 4. Esperado: **2** apariciones de `rel="sponsored"`.
  - Si el plugin hace que `makeContentLink` sobre, eliminar `makeContentLink` y quedarse con una sola vía.
- [ ] **Step 7: Verificación visual** del artículo de ejemplo a 1440 px y a 390 px: ancho de línea de unos 68 caracteres, texto Geist de 18 px y contraste suficiente.
- [ ] **Step 8:** Commit → "feat(content): article, category and author pages with sponsored link policy"

---

### Task 6: Portada base con constelaciones

**Files:**
- Create: `src/components/Constellations.astro`, `src/lib/home/constellations.ts`
- Modify: `src/pages/index.astro`
- Test: `src/lib/home/constellations.test.ts`

**Interfaces:**
- Consumes: `BaseLayout`, `ArticleCard`, `getPublishedArticles`, `CATEGORIES`
- Produces:
  - `type Shoe = { name: string; meta: string; pts: [number, number][]; extra: [number, number][][] }`
  - `SHOES: readonly Shoe[]`, con zapatilla, tacón y bota. Las coordenadas se copian literalmente del `<script>` de `docs/design/mockups/universo-v2.html`.
  - `polylinePath(pts: [number, number][], close: boolean): string` devuelve `"M x,y L x,y … [Z]"`.

- [ ] **Step 1: Prueba que falla.**

```ts
import { SHOES, polylinePath } from './constellations';
it('has the three mockup shoes', () => { expect(SHOES.map(s => s.name)).toEqual(['Zapatilla', 'Tacón', 'Bota']); });
it('builds closed and open paths', () => {
  expect(polylinePath([[1, 2], [3, 4]], true)).toBe('M1,2 L3,4 Z');
  expect(polylinePath([[1, 2], [3, 4]], false)).toBe('M1,2 L3,4');
});
```

- [ ] **Step 2:** `npx vitest run src/lib/home`. Esperado: FAIL.
- [ ] **Step 3: Implementar `constellations.ts`.**
  - Las coordenadas `pts` y `extra` y los textos `meta` ("deportiva · 14 estrellas", "salón · 16 estrellas", "chelsea · 14 estrellas") se copian de la maqueta.
- [ ] **Step 4:** `npx vitest run src/lib/home`. Esperado: PASS.
- [ ] **Step 5: `Constellations.astro`.**
  - Genera el SVG **en el servidor** (sin JS) a partir de `SHOES`, con las mismas clases, keyframes y tiempos que la maqueta (ciclo de 12 s, `--g` = 0, 4 y 8 s), la estrella fugaz y las nebulosas.
  - El polvo de estrellas son 70 puntos generados en la compilación con una semilla fija (PRNG simple, por ejemplo mulberry32(42)), para que el HTML sea determinista.
  - Un único `<script>` vanilla pausa las animaciones (`animation-play-state: paused` mediante una clase) cuando el SVG sale de la pantalla (IntersectionObserver).
  - Con `prefers-reduced-motion` se ve solo la zapatilla, dibujada y estática.
- [ ] **Step 6: `index.astro`.**
  - **Hero**, copiado de la maqueta:
    - eyebrow "El universo del calzado";
    - `h1` "Cada pie tiene <span class="holo">su zapato.</span> Vamos a encontrarlo.", con la clase que anima `breathe`;
    - entradilla "Talla, pisada, ocasión y color. Te guiamos paso a paso y te contamos la moda del calzado sin tecnicismos.";
    - botones "Explorar guías" (`/guias/`) y "Buscar" (`/buscar/`). La Fase 2 los cambia por los de pasos y colores.
  - **"Lo último":** 6 `ArticleCard`. Sin artículos, el mismo mensaje vacío que en las categorías.
  - **Categorías:** fila de 5 enlaces.
  - **Meta:** título "ZapatosModa — El universo del calzado" y `SITE.description`.
- [ ] **Step 7: Verificación.**
  - `npm run build`.
  - Captura a 1440 px y a 390 px, con las animaciones congeladas en t = 2,6 s, 6,6 s y 10,6 s (la técnica de `document.getAnimations()` con `currentTime`, usada al validar las maquetas). Se tienen que ver la zapatilla, el tacón y la bota respectivamente.
  - Con `--force-prefers-reduced-motion` se ve la zapatilla estática.
  - `grep -c '<h1' dist/index.html`. Esperado: `1`.
- [ ] **Step 8:** Commit → "feat(home): hero with SSR constellations, latest articles and categories"

---

### Task 7: Páginas de confianza y legales

**Files:**
- Create: `src/pages/sobre-nosotros.mdx`, `politica-editorial.mdx`, `publicidad.mdx`, `contacto.mdx`, `aviso-legal.mdx`, `privacidad.mdx`, `cookies.mdx` y `public/avatars/dolores-martinez.svg`

**Interfaces:**
- Consumes: `PageLayout` (Task 3), con frontmatter `layout: ../layouts/PageLayout.astro`, `title` y `description` (140–160 caracteres)

Marcador de dato pendiente, exacto: `[[PENDIENTE: <qué falta>]]`. La Fase 3 lo busca en `dist/` y bloquea el lanzamiento si aparece.

- [ ] **Step 1: Sobre nosotros.** Qué es ZapatosModa, para quién es y qué ofrece (guías, herramientas y tendencias); quién escribe (enlace a la ficha de Dolores Martínez); cómo se financia (artículos patrocinados, siempre señalados).
- [ ] **Step 2: Política editorial.**
  - Cómo se elige y se escribe un tema.
  - **Los textos se redactan con ayuda de IA y una persona los revisa y firma.**
  - Fuentes y actualización.
  - Patrocinados: siempre etiquetados, con enlaces `rel="sponsored"` y firmados por "Redacción ZapatosModa".
  - Salud del pie: contenido orientativo que no sustituye a un profesional.
  - Correcciones: cómo pedirlas.
- [ ] **Step 3: Publicidad.**
  - Kit de medios en texto: temáticas, formatos (artículo patrocinado o mención) y política de enlaces.
  - "Pide tarifas" escribiendo a `publicidad@zapatosmoda.org`.
  - Un párrafo que dice que la web está también en marketplaces de contenido patrocinado.
  - Sin precios.
- [ ] **Step 4: Contacto.** El email y para qué usarlo (correcciones, propuestas o publicidad).
- [ ] **Step 5: Aviso legal.** Estructura LSSI-CE completa (titular, NIF, domicilio, email, objeto, propiedad intelectual, responsabilidad, ley aplicable). Los datos del titular quedan como `[[PENDIENTE: nombre o razón social del titular]]`, `[[PENDIENTE: NIF]]` y `[[PENDIENTE: domicilio]]`. El email es `publicidad@zapatosmoda.org`.
- [ ] **Step 6: Privacidad.** RGPD:
  - Responsable: remite al aviso legal.
  - Datos que se tratan: solo los de quien escribe por email.
  - Finalidad, base legal (consentimiento o interés legítimo), conservación y derechos (ARCO-POL, más la reclamación ante la AEPD).
  - Analítica sin cookies (Cloudflare Web Analytics) y fuentes alojadas en la propia web.
- [ ] **Step 7: Cookies.** La web no instala cookies propias ni de terceros con fines de análisis o publicidad, y por eso no muestra banner. Si eso cambia, se actualizará esta página y se pedirá consentimiento.
- [ ] **Step 8: Verificación.** `npm run build`. Los 7 directorios existen en `dist/`, y `grep -l "PENDIENTE" dist -r` lista **solo** `dist/aviso-legal/index.html`.
- [ ] **Step 9:** Commit → "feat(pages): trust and legal pages"

---

### Task 8: Descubrimiento: sitemap, robots, RSS, imágenes OG, búsqueda y cabeceras

**Files:**
- Create: `src/lib/og/render.ts`, `src/pages/og/[...slug].png.ts`, `src/pages/rss.xml.ts`, `src/pages/buscar.astro`, `public/robots.txt`, `public/_headers`
- Test: `src/lib/og/render.test.ts`

**Interfaces:**
- Consumes: `getPublishedArticles` (Task 5), `SITE`, `CATEGORIES`
- Produces:
  - `renderOgImage(input: { title: string; eyebrow: string }): Promise<Uint8Array>`: un PNG de 1200×630.
  - Rutas: `/og/default.png` y `/og/<id>.png` por artículo.

- [ ] **Step 1: Prueba que falla.**

```ts
import { renderOgImage } from './render';
const PNG = [0x89, 0x50, 0x4e, 0x47];
it('renders a PNG', async () => {
  const png = await renderOgImage({ title: 'Cómo medirte el pie en casa', eyebrow: 'Guías' });
  expect([...png.slice(0, 4)]).toEqual(PNG);
});
it('handles a 90-char title without throwing', async () => {
  const title = 'Pisada pronadora, supinadora o neutra: cómo saber la tuya y qué zapatilla necesitas hoy ya';
  expect(title.length).toBe(90);
  await expect(renderOgImage({ title, eyebrow: 'Running' })).resolves.toBeInstanceOf(Uint8Array);
}, 20000);
```

- [ ] **Step 2:** `npx vitest run src/lib/og`. Esperado: FAIL.
- [ ] **Step 3: Implementar `render.ts`** con satori y `@resvg/resvg-js`.
  - Fuentes leídas con `fs` desde `node_modules/@fontsource/anybody/files/anybody-latin-800-normal.woff` y `node_modules/@fontsource/geist/files/geist-latin-400-normal.woff`. Satori no admite woff2 ni fuentes variables.
  - Diseño: fondo `night` con un degradado iris suave, la estrella dorada, el eyebrow en mono dorado, el título en Anybody 800 y "zapatosmoda.org" en `mute`.
  - Tamaño del título: 64 px si tiene 50 caracteres o menos, 54 px hasta 70 y 46 px por encima, con `lineClamp` a 3 líneas.
- [ ] **Step 4:** `npx vitest run src/lib/og`. Esperado: PASS.
- [ ] **Step 5: `og/[...slug].png.ts`.** `getStaticPaths` devuelve `default` más los ids de los artículos publicados. La respuesta es un `Response` con `Content-Type: image/png`.
- [ ] **Step 6: `rss.xml.ts`.** Usa `@astrojs/rss` con los artículos publicados, `link` `/<id>/` (con barra final), `pubDate`, `description` y `customData` `<language>es-es</language>`. Los patrocinados llevan el título tal cual y, en `categories`, "Patrocinado".
- [ ] **Step 7: `robots.txt`.**
  ```
  User-agent: *
  Allow: /
  Sitemap: https://zapatosmoda.org/sitemap-index.xml
  ```
- [ ] **Step 8: `_headers`.**
  ```
  # PRE-LANZAMIENTO: la Fase 3 quita la línea X-Robots-Tag y pone "workers_dev": false
  /*
    X-Robots-Tag: noindex
    X-Content-Type-Options: nosniff
    Referrer-Policy: strict-origin-when-cross-origin
    Permissions-Policy: camera=(), microphone=(), geolocation=()
    X-Frame-Options: DENY
  /_astro/*
    Cache-Control: public, max-age=31536000, immutable
  /pagefind/*
    Cache-Control: public, max-age=3600
  ```
  No se filtra por host: la documentación de Cloudflare no confirma que el `_headers` de Workers admita reglas por dominio, y en esta fase no hay dominio propio. Por eso el `noindex` es global hasta el lanzamiento.
- [ ] **Step 9: `buscar.astro`.** Con `noindex`. Carga `/pagefind/pagefind-ui.css` y `/pagefind/pagefind-ui.js` (`is:inline`) y monta `new PagefindUI({ element: '#buscar', showSubResults: true, translations: { placeholder: 'Busca un zapato, una marca o una duda…' } })`. Los colores del tema van con las variables CSS de Pagefind (`--pagefind-ui-*`), usando la paleta.
- [ ] **Step 10: Verificar.**
  - `PUBLIC_INCLUDE_DRAFTS=true npm run build`.
  - Existen `dist/og/default.png`, `dist/og/ejemplo-guia.png`, `dist/rss.xml`, `dist/sitemap-index.xml`, `dist/robots.txt` y `dist/_headers`.
  - `dist/sitemap-0.xml` no contiene `/buscar/`.
  - `dist/pagefind/pagefind.js` existe.
  - Revisar a ojo `dist/og/ejemplo-guia.png`.
- [ ] **Step 11:** Commit → "feat(seo): OG images, RSS, robots, headers and Pagefind search"

---

### Task 9: Control de calidad del `dist`

**Files:**
- Create: `src/lib/quality/check-dist.ts`, `scripts/check-dist.mjs`
- Modify: `package.json` (script `build`)
- Test: `src/lib/quality/check-dist.test.ts`

**Interfaces:**
- Produces: `checkDist(pages: Map<string, string>, files: Set<string>, siteHost: string): string[]`.
  - `pages` mapea la ruta pública (`/guias/`) a su HTML, y `files` contiene todas las rutas públicas de los ficheros.
  - Devuelve la lista de problemas (vacía si todo está bien):
    1. **Enlace interno roto:** un `href` interno (sin `#`, sin la query, y que no empiece por `/pagefind/` ni sea `mailto:` o `tel:`) que no está en `pages` ni en `files`.
    2. **Enlace interno sin barra final**, cuando apunta a una página.
    3. **Patrocinado sin marcar:** dentro de un elemento con `data-link-policy="sponsored"` o `"nofollow"`, un `<a>` externo cuyo `rel` no contiene esa política.
    4. **Página sin `<link rel="canonical">`**, salvo `/404.html`.
    5. **Página con más de un `<h1>` o sin ninguno.**

- [ ] **Step 1: Prueba que falla.**

```ts
import { checkDist } from './check-dist';
const H = 'zapatosmoda.org';
const page = (body: string) => `<html><head><link rel="canonical" href="https://zapatosmoda.org/x/"></head><body><h1>t</h1>${body}</body></html>`;
it('passes a clean site', () => {
  const pages = new Map([['/', page('<a href="/guias/">g</a>')], ['/guias/', page('')]]);
  expect(checkDist(pages, new Set(['/og/default.png']), H)).toEqual([]);
});
it('flags broken links and missing trailing slash', () => {
  const pages = new Map([['/', page('<a href="/nada/">a</a><a href="/guias">b</a>')], ['/guias/', page('')]]);
  const out = checkDist(pages, new Set(), H).join('\n');
  expect(out).toMatch(/\/nada\//); expect(out).toMatch(/\/guias\b.*barra/i);
});
it('flags unmarked external links in sponsored bodies, including raw HTML anchors', () => {
  const body = '<div data-link-policy="sponsored"><a href="https://marca.es/" rel="sponsored">ok</a><a href="https://marca.es/b">mal</a><a href="/guias/">interno</a></div>';
  const pages = new Map([['/p/', page(body)], ['/guias/', page('')]]);
  const out = checkDist(pages, new Set(), H);
  expect(out).toHaveLength(1); expect(out[0]).toMatch(/marca\.es\/b/);
});
it('flags pages without canonical or with two h1', () => {
  const pages = new Map([['/a/', '<html><body><h1>a</h1><h1>b</h1></body></html>']]);
  expect(checkDist(pages, new Set(), H).length).toBe(2);
});
```

- [ ] **Step 2:** `npx vitest run src/lib/quality`. Esperado: FAIL.
- [ ] **Step 3: Implementar `checkDist`.** Es un análisis con expresiones regulares sobre etiquetas `<a …>` y `<link …>`, sin dependencias. Para la regla 3, delimitar el bloque desde el `<div … data-link-policy="…">` hasta su `</div>` correspondiente, contando la anidación de los `div`. Cada mensaje empieza por la ruta de la página afectada.
- [ ] **Step 4:** `npx vitest run src/lib/quality`. Esperado: PASS.
- [ ] **Step 5: `scripts/check-dist.mjs`.**
  - Recorre `dist/` y construye `pages`: cada `x/index.html` corresponde a `/x/`, y `404.html` a `/404.html`.
  - Importa `checkDist` compilado con `npx tsx` o con la carga de TS de Node 24: elegir una vía y dejarla escrita.
  - Imprime los problemas y sale con código 1 si hay alguno.
  - En `package.json`: `"build": "astro build && pagefind --site dist && node scripts/check-dist.mjs"`.
- [ ] **Step 6: Verificar.**
  - `PUBLIC_INCLUDE_DRAFTS=true npm run build`. Esperado: termina bien, porque tras la Tarea 5 el enlace HTML ya lleva `rel`. Si falla por la regla 3, volver a la Tarea 5, paso 6.
  - `npm run build`, sin borradores. Esperado: termina bien.
  - `npm run check`. Esperado: 0 errores.
- [ ] **Step 7:** Commit → "feat(quality): post-build dist checker (links, sponsored rel, canonical, h1)"

---

### Task 10: Despliegue en Cloudflare Workers con compilación desde GitHub

**Files:**
- Create: `wrangler.jsonc`
- Modify: `README.md` (cómo publicar un artículo: crear el `.mdx` en `src/content/articulos/`, comprobar con `npm run dev` y hacer push a `main`)

**Interfaces:**
- Consumes: `npm run build` (Task 9)

- [ ] **Step 1: `wrangler.jsonc`.**
  ```jsonc
  {
    "$schema": "./node_modules/wrangler/config-schema.json",
    "name": "zapatosmoda",
    "compatibility_date": "2026-12-10",
    "workers_dev": true,
    "preview_urls": true,
    "assets": { "directory": "./dist", "html_handling": "force-trailing-slash", "not_found_handling": "404-page" }
  }
  ```
- [ ] **Step 2: Prueba local.** `npm run build && npx wrangler dev`, y después `curl -sI localhost:8787/guias` (esperado: 30x a `/guias/`) y `curl -s -o /dev/null -w "%{http_code}" localhost:8787/no-existe/` (esperado: `404`).
- [ ] **Step 3: Subir a GitHub.** `git push -u origin main`. El repo es público: revisar antes con `git log -p` que no hay secretos.
- [ ] **Step 4: Conectar Workers Builds.**
  - **Primer intento, por API** (MCP de Cloudflare): `PUT /accounts/{account_id}/builds/repos/connections` con el repo `jorgellb/ZapatosModa` (id `1491391581`, owner id `25139828`). Después, `POST /accounts/{account_id}/builds/triggers` con la rama `main`, el comando de compilación `npm run build`, el de despliegue `npx wrangler deploy` y la variable `NODE_VERSION=24`.
  - **Si la API lo rechaza** (la app de GitHub de Cloudflare no tiene acceso al repo), **acción del dueño**: en el panel, Workers & Pages → Crear → Importar un repositorio → `jorgellb/ZapatosModa`, con los mismos comandos. Puede que haya que dar acceso al repo a la app "Cloudflare Workers and Pages" en GitHub.
- [ ] **Step 5: Verificar la compilación remota.** La última compilación (`GET …/builds/workers/zapatosmoda/builds`) está en `success`.
- [ ] **Step 6: Verificar en producción `workers.dev`:**
  - `curl -sI https://zapatosmoda.<subdominio>.workers.dev/` devuelve 200 y la cabecera `x-robots-tag: noindex`.
  - `/no-existe/` devuelve 404.
  - `/guias` redirige a `/guias/`.
  - `/og/default.png` devuelve 200 `image/png`.
  - `/rss.xml` y `/sitemap-index.xml` devuelven 200.
- [ ] **Step 7:** Captura de la portada desplegada (1440 px y 390 px) para enseñársela al dueño. Commit → "chore(deploy): Cloudflare Workers static assets config and publishing guide"

---

## Hecho cuando

- `npm run check` y `npm run build` terminan sin errores, en local y en Workers Builds.
- La URL `workers.dev` sirve la portada con constelaciones, las 5 categorías (vacías), las 7 páginas de confianza y legales, la búsqueda, el RSS, el sitemap y las imágenes OG, con `noindex`.
- Publicar un artículo consiste en añadir un `.mdx` y hacer push. Los patrocinados salen etiquetados y con `rel` correcto en todos sus enlaces externos, y la compilación falla si no.
