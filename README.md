# zapatosmoda.org

Web de ZapatosModa: guías, herramientas y tendencias para elegir bien el calzado. Astro 7, estática, servida por Cloudflare Workers (Static Assets).

## Publicar un artículo

1. Crea `src/content/articulos/<slug>.mdx`. El nombre del archivo es la URL: solo minúsculas, números y guiones (sin acentos ni ñ). Por ejemplo, `tabla-de-tallas.mdx` → `zapatosmoda.org/tabla-de-tallas/`.
2. Rellena el frontmatter:

   ```yaml
   ---
   title: Tabla de tallas de calzado EU, US, UK y cm   # 10–90 caracteres
   description: "…"                                    # 140–160 caracteres; entre comillas si lleva ':'
   category: guias            # guias | tendencias | salud-del-pie | marcas | running
   tags: [talla]
   author: dolores-martinez   # o redaccion (patrocinados)
   publishDate: 2026-12-15    # no se publica antes de esta fecha
   # updatedDate: 2027-01-10
   # faq:
   #   - q: ¿…?
   #     a: …
   # sponsored:               # solo en artículos patrocinados
   #   sponsor: Nombre de la marca
   #   linkRel: sponsored     # por defecto; también nofollow
   #   disclosure: Texto extra opcional del aviso.
   # draft: true              # borrador: no se publica
   ---
   ```

3. Revísalo en local con `npm run dev` (los borradores se ven en desarrollo).
4. `npm run check` y `npm run build`. La compilación falla si un slug es inválido o reservado, si falta un campo, si hay un enlace interno roto o si un enlace externo de un patrocinado no lleva su `rel`.
5. Haz push a `main`: Cloudflare compila y publica la web.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Pruebas (Vitest) |
| `npm run check` | Tipos (`astro check`) y pruebas |
| `node scripts/check-articles.mjs` | Revisa en segundos el frontmatter de los artículos (largo del título y la descripción, categoría, autor) sin compilar |
| `npm run build` | Compila en `dist/`, indexa la búsqueda (Pagefind) y revisa el resultado |
| `npm run preview` | Sirve `dist/` con Wrangler, como en Cloudflare |

`PUBLIC_INCLUDE_DRAFTS=true npm run build` incluye los borradores (solo para revisar).

## Estado

Fase 1 (cimientos) en `workers.dev`, con `noindex` hasta el lanzamiento. Diseño y plan en `docs/superpowers/`.
