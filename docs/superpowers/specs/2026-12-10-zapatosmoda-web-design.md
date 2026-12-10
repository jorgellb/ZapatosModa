# ZapatosModa.org — Documento de diseño

- **Fecha:** 2026-12-10
- **Estado:** borrador, pendiente de aprobación del dueño
- **Maquetas de referencia:** `docs/design/mockups/universo-v2.html` (dirección visual elegida) y `docs/design/mockups/tipografia.html` (opción B elegida)

---

## 1. Intención y porqué

**Qué es.** Una web en español (España) que sea la referencia para **elegir bien el calzado y entender el mundo del zapato**: talla, pisada, uso, color, horma, materiales y moda. Debe sentirse **muy tecnológica y "mágica"**: herramientas interactivas y SVG animados, no solo artículos.

**Por qué existe (negocio).** El dueño quiere **ganar dinero vendiendo artículos patrocinados** a marcas, tiendas y agencias o marketplaces de enlaces (Prensalink, Unancor, Publisuites…). El precio de cada artículo depende de tres cifras que el comprador mira antes de pagar:

1. **Tráfico orgánico** (Google y buscadores con IA).
2. **Autoridad del dominio** (DR/DA), que sube con enlaces entrantes naturales.
3. **Encaje temático** con el anunciante.

De ahí salen las cuatro tareas de la web:

- **Atraer tráfico SEO** con contenido útil y bien estructurado.
- **Atraer enlaces de forma natural** con herramientas que otros sitios enlacen sin pedirlo (conversor de tallas, rueda de colorimetría, test de pisada).
- **Parecer un medio serio**, no una granja de enlaces: autores reales, política editorial, diseño cuidado y categorías claras.
- **Vender y publicar patrocinados rápido**, con presencia en marketplaces (Publisuites…), una página de publicidad con email de contacto y la publicación en horas.

**Cómo se mide el éxito.** Crece el tráfico orgánico, aparecen dominios que enlazan y llegan consultas de anunciantes. En lo técnico: Core Web Vitals en verde, todas las páginas indexables indexadas y ningún error de rastreo.

## 2. Objetivos, no objetivos y anti-objetivos

**Objetivos (v1, lanzamiento)**
- Portada "Universo del calzado", fiel a la maqueta aprobada.
- Tres herramientas interactivas: **conversor de tallas**, **colorimetría** (rueda y estaciones) y **test de pisada**. Más la página pilar **"5 pasos para elegir calzado"**, que las encadena.
- Sistema de artículos en MDX dentro del repo, con categorías, autores y la marca de "patrocinado".
- Páginas de confianza y de negocio: Sobre nosotros, Autor, Política editorial, Publicidad y Contacto.
- Páginas legales: Aviso legal, Privacidad y Cookies.
- SEO técnico completo (sección 6.6).
- Despliegue automático desde GitHub a Cloudflare en `zapatosmoda.org`.
- Unos 10 artículos iniciales de calidad (sección 6.11).

**No objetivos (v1)**
- Tienda, carrito o venta directa.
- Cuentas de usuario, comentarios o foro.
- Panel visual o CMS. Se publica con archivos en Git, decisión del dueño.
- Otros idiomas o países, y por tanto hreflang.
- Newsletter y afiliación. Pueden llegar después.

**Anti-objetivos (fallaría aunque "funcione")**
- Que parezca una granja de enlaces: muchos patrocinados, poco contenido propio y diseño genérico.
- Que las animaciones hundan el rendimiento o la accesibilidad. La magia no puede costar Core Web Vitals.
- Enlaces pagados sin marcar por defecto. Google puede penalizar el dominio entero, que es justo lo que se vende.
- Un banner de cookies innecesario por usar analítica con cookies.
- Contenido de relleno escrito en serie. Cada artículo tiene que aportar algo que no esté ya en las diez primeras posiciones de Google.

## 3. Restricciones

- **Hosting en Cloudflare, plan gratuito.** El dominio `zapatosmoda.org` ya está en la cuenta del dueño (zona activa). La cuenta tiene otros 4 proyectos en Pages conectados a GitHub.
- **DNS actual roto.** Los registros A/AAAA del dominio apuntan a IPs del propio Cloudflare y la web da error 1000 ("DNS points to prohibited IP"). Se sustituyen al conectar el dominio.
- **El dominio tuvo antes una web de moda y calzado** (respuesta del dueño). Hay que recuperar sus URLs antiguas (sección 6.9b).
- **Repositorio:** `github.com/jorgellb/ZapatosModa`, vacío.
- **Publicación:** archivos en Git. Los artículos los redacta Claude, o el dueño con ayuda de Claude, y se publican al hacer push a `main`.
- **Coste:** cero en infraestructura.
- **Mercado:** español de España, tallas europeas con conversión a US, UK y cm.
- **Normativa española:** RGPD y LSSI-CE. Vender publicidad es actividad económica, así que el aviso legal debe identificar al titular.
- **Contenido de salud del pie:** es sensible (cercano a YMYL). Lleva avisos de "orientativo, no sustituye a un podólogo" y no hace afirmaciones médicas.

## 4. Enfoques considerados

### Framework
| Opción | A favor | En contra | Decisión |
|---|---|---|---|
| **Astro** (versión estable actual, 7.x) | HTML estático sin JS por defecto, que da las mejores Core Web Vitals. Islas de JS solo en las herramientas. Colecciones de contenido para MDX y datos. Soporte oficial en Cloudflare. | — | **Elegido** |
| Next.js | Ecosistema grande | Mucho más JS y despliegue más complejo en Cloudflare (OpenNext). No aporta nada a una web de contenido. | Descartado |
| Hugo | Compilación muy rápida | Pobre para herramientas interactivas y animaciones con estado | Descartado |

### Forma de publicar (decidida por el dueño)
- **A. Archivos MDX en Git:** elegida. Coste y mantenimiento cero.
- B. Panel visual en `/admin`: descartada por el dueño.
- C. CMS con base de datos: descartada.

### Dirección visual (decidida por el dueño)
- "Ficha técnica", "Laboratorio de pisada" y "Horma": rechazadas por poco novedosas.
- **"Universo del calzado"** (constelaciones, colorimetría y huellas): **elegida**, con el comentario "esa línea me gusta más".

### Tipografía (decidida por el dueño)
- Pasarela (Bodoni Moda): descartada. En fondo oscuro los trazos finos desaparecen.
- **Holograma (Anybody + Geist + Geist Mono): elegida.**
- Susurro (Newsreader + Geist): descartada.

### Despliegue (decisión de Claude; el dueño puede cambiarla)
- **Cloudflare Workers con Static Assets, con Workers Builds conectado a GitHub: elegido.** Es lo que Cloudflare recomienda hoy para proyectos nuevos. Ofrece lo mismo gratis (CDN, dominios, despliegues de vista previa por rama) y, si algún día hace falta, permite añadir un endpoint (por ejemplo, un formulario) en el mismo proyecto.
- Cloudflare Pages: es lo que el dueño pidió al principio y lo que usa en sus otros proyectos. Para un sitio estático es igual de válido. Si el dueño lo prefiere, se usa Pages.

## 5. Decisiones del dueño (resumen)
1. Negocio: artículos patrocinados.
2. Publicación: archivos en Git (A).
3. Estilo: "Universo del calzado", según la maqueta `universo-v2.html`.
4. Tipografía: Anybody para titulares (variable, que "respira", con brillo holográfico en palabras clave), Geist para el texto y Geist Mono para las etiquetas.

## 6. Diseño

### 6.1 Identidad visual
Viene de las maquetas aprobadas, que son la referencia visual definitiva.

**Paleta**
| Token | Hex | Uso |
|---|---|---|
| `night` | `#160C29` | fondo base |
| `velvet` | `#1F1238` | fondo de secciones |
| `plum` | `#2B1846` | fondo de secciones y amanecer |
| `star` | `#F4EEFF` | texto principal |
| `mute` | `#B7A9D6` | texto secundario |
| `gold` | `#F2C46D` | hilo, estrellas, acentos, etiquetas |
| `iris` | `#7EE0FF → #B69CFF → #FF9AD5 → #FFD27A` | brillos, glow y texto holográfico (con moderación) |

**Tipografía**
- **Anybody** (variable: anchura y peso) para titulares. En el titular principal "respira" despacio (anchura de 100 a 118) y la palabra clave lleva un degradado iris animado.
- **Geist** para el texto y la interfaz.
- **Geist Mono** para etiquetas, metadatos y "eyebrows".
- Las fuentes se **alojan en la propia web**, no en Google Fonts: mejor rendimiento y sin problemas de RGPD por la IP del visitante. Subconjunto latino y precarga de la fuente de titulares.

**Elemento firma.** Constelaciones de zapatos (zapatilla, tacón y bota) que un hilo dorado dibuja estrella a estrella, con un brillo irisado, en ciclo.

**Otros motivos.** Polvo de estrellas, nebulosas suaves, estrella fugaz, huellas que caminan por un sendero y un destello al cambiar de color.

**Reglas de animación**
- Solo SVG, CSS y algo de JS vanilla o Preact. Nada de librerías pesadas de animación.
- Respetar `prefers-reduced-motion`. En ese modo, la portada muestra una constelación estática.
- Las animaciones nunca son el LCP. El titular del hero es HTML que se pinta sin esperar a ningún JS.
- Pausar las animaciones fuera de pantalla (IntersectionObserver) para ahorrar batería y CPU en móvil.

**Lectura de artículos.** Tema oscuro también en los artículos en v1, con contraste AA o mejor, ancho de línea de unos 68 caracteres y Geist a 18 px. (Decisión de Claude. Un modo claro puede añadirse después.)

### 6.2 Mapa del sitio y URLs
| URL | Página |
|---|---|
| `/` | Portada |
| `/herramientas/` | Índice de herramientas |
| `/herramientas/conversor-tallas/` | Conversor de tallas |
| `/herramientas/colorimetria/` | Rueda de color, estaciones y test de colorimetría personal |
| `/herramientas/test-pisada/` | Test de pisada |
| `/pasos/` | Pilar: "5 pasos para elegir el mejor calzado" |
| `/guias/`, `/tendencias/`, `/salud-del-pie/`, `/marcas/`, `/running/` | Listados por categoría |
| `/<slug>/` | Artículo (URL plana: no cambia si el artículo se mueve de categoría) |
| `/autor/<slug>/` | Ficha de autor |
| `/sobre-nosotros/`, `/politica-editorial/`, `/publicidad/`, `/contacto/` | Confianza y negocio |
| `/aviso-legal/`, `/privacidad/`, `/cookies/` | Legal |
| `/buscar/` | Búsqueda |
| `/rss.xml`, `/sitemap-index.xml`, `/robots.txt` | Técnicos |

Notas:
- La compilación falla si el slug de un artículo choca con una ruta reservada.
- Dominio canónico: `https://zapatosmoda.org` (sin www). `www` redirige con un 301.
- La barra final es obligatoria y consistente en todas las URLs.

### 6.3 Modelo de contenido

**Artículo** (MDX), con frontmatter validado por esquema:
- `title`, `description` (meta, 140–160 caracteres), `slug`, `category` (una), `tags[]`
- `author` (referencia a un autor), `publishDate`, `updatedDate?`
- `cover?` (ilustración SVG o imagen), `coverAlt`
- `faq[]?` (pregunta y respuesta, genera FAQPage)
- `sponsored?`:
  - `sponsor` (nombre del anunciante)
  - `linkRel`: `"sponsored"` **(por defecto)** | `"nofollow"` | `"follow"`
  - `disclosure?` (texto del aviso; hay uno por defecto)
- `draft?` (no se publica)

**Comportamiento de "patrocinado"**
- Etiqueta visible "Patrocinado" en la tarjeta y aviso al principio del artículo ("Contenido patrocinado por X").
- Todos los enlaces externos del cuerpo reciben automáticamente el `rel` indicado en `linkRel`. Con `"follow"` no se añade `rel` a esos enlaces: el dueño asume el riesgo, y queda registrado en el frontmatter.
- Los patrocinados aparecen en listados, sitemap y RSS como cualquier artículo, siempre con su etiqueta.

**Autor:** `name`, `slug`, `bio`, `photo`, `role` y especialidad, `links[]` (redes o web).
- **Firma de los artículos: Dolores Martínez** (respuesta del dueño), con página `/autor/dolores-martinez/`.
- **Regla de honestidad (decisión de Claude).** Si Dolores Martínez es una persona real que acepta firmar, se usan su foto y su bio reales. Si es un seudónimo, el avatar es ilustrado (no una cara generada que parezca real) y la bio no inventa titulaciones, años de experiencia ni cargos.
- **Uso de IA (decisión de Claude):** la Política editorial explica que los artículos se redactan con ayuda de IA y los revisa y firma la persona autora.
- **Patrocinados escritos por el anunciante:** se publican con la firma "Redacción ZapatosModa" (un autor genérico del sitio) y el aviso "Patrocinado por X", sin atribuirlos a Dolores Martínez. (Decisión de Claude.)

**Datos**
- `sizes/`: tabla genérica EU↔US↔UK↔cm por género (hombre, mujer, niño). Más tablas por marca **solo cuando estén verificadas** contra la guía oficial de la marca, guardando la URL fuente y la fecha. No se inventan datos por marca. **Decisión de Claude para v1:**
  - Se lanza con la tabla genérica y un puñado de marcas grandes cuya guía oficial sea pública (unas 5–8, por ejemplo marcas deportivas y urbanas populares en España).
  - Las notas de horma ("viene estrecha") solo aparecen si la propia marca lo dice en su guía, citando la fuente. No se inventan valoraciones de horma.
  - El texto de la interfaz no promete "tu talla en cada marca", sino "en las marcas que tenemos verificadas", con la lista visible.
- `colors/`: los 12 tonos de la rueda (nombre en español y matiz), los neutros y las paletas de las 4 estaciones con sus recomendaciones de calzado.
- `steps/`: los 5 pasos (título, texto y destino).

### 6.4 Herramientas

Cada herramienta es una isla interactiva (Preact) dentro de una página estática con mucho texto útil indexable: cómo funciona, tablas, preguntas frecuentes. Así la página posiciona aunque el JS no cargue. La lógica va en módulos TypeScript puros y probados, separados de la interfaz.

1. **Conversor de tallas**
   - Entradas: longitud del pie en cm o una talla en cualquier sistema, más el género.
   - Salida: tallas EU, US, UK y cm y, si hay datos verificados, la talla recomendada por marca con una nota de horma ("viene estrecha").
   - Incluye la guía "cómo medirte el pie en casa" con una ilustración SVG.
   - Es la herramienta con más potencial de enlaces y de búsquedas ("tabla de tallas", "talla 42 en US"…).

2. **Colorimetría**
   - Rueda de 12 colores de prenda que propone 3 colores de zapato (complementario, análogo y neutro), cada uno con su explicación. La zapatilla cambia de color con un destello. Es la de la maqueta.
   - Las 4 estaciones de la colorimetría personal, con su paleta y el calzado recomendado para cada una.
   - **Test de estación**, de 4 o 5 preguntas (subtono de piel, venas, pelo, ojos), que da la estación y su paleta de calzado.

3. **Test de pisada**
   - Cuestionario corto: desgaste de la suela, test de la huella mojada, molestias y uso.
   - Resultado: pisada neutra, pronadora o supinadora (orientativo), con el tipo de zapato y de plantilla y enlaces a guías.
   - Aviso visible: orientativo, no sustituye a un estudio biomecánico ni a un podólogo.
   - En v1 no hay revisión por un profesional sanitario (decisión de Claude). Por eso no se afirma "revisado por podólogo". Si más adelante colabora uno, se añade el campo `reviewedBy` y su ficha.

4. **Página pilar `/pasos/`.** El recorrido de huellas con los 5 pasos (medir, pisada, uso, colores y horma/material). Cada paso lleva a su herramienta o guía. Es el centro del enlazado interno.

### 6.5 Portada
Por orden, según la maqueta:
1. Navegación: logo "zapatos*moda*" con estrella, Guías, Herramientas, Colorimetría, Tendencias, Marcas y Buscar.
2. Hero con las constelaciones.
3. Colorimetría (la rueda funcional).
4. Los 5 pasos con el sendero de huellas.
5. Últimos artículos y destacados por categoría.
6. Pie de página con categorías, páginas de confianza, legales y el enlace a "Publicidad".

### 6.6 SEO técnico
- HTML estático en cada página, con `title` y `meta description` únicos, `canonical`, Open Graph y Twitter Card. Imagen OG generada en la compilación para cada artículo y herramienta, con el estilo de la marca.
- **JSON-LD:**
  - `Organization` + `WebSite` en todo el sitio
  - `Article` o `BlogPosting` (con `author` → `Person`, fechas e imagen) en los artículos
  - `BreadcrumbList` en todas las páginas internas
  - `FAQPage` cuando haya `faq`
  - `Person` en las fichas de autor
  - `WebApplication` en las herramientas
- `sitemap-index.xml` (sin borradores) y `robots.txt` que permite todo, incluidos los rastreadores de IA: la visibilidad en ChatGPT o Perplexity también trae tráfico. (Decisión de Claude.) Comprobar que la opción de Cloudflare que bloquea bots de IA no esté activada en la zona.
- RSS.
- Migas de pan, artículos relacionados, enlaces desde los artículos a las herramientas y la página pilar.
- Un 404 de verdad, con estado 404.
- `lang="es"` y ningún hreflang.
- Rendimiento: Lighthouse móvil ≥ 95 en todas las categorías, LCP < 2,5 s, CLS < 0,1, INP < 200 ms. Imágenes en AVIF/WebP con dimensiones explícitas.
- Búsqueda interna con **Pagefind** (índice estático en la compilación, sin servidor).
- Analítica con **Cloudflare Web Analytics**: sin cookies, así que no hace falta banner.
- **Google Search Console** (verificación por DNS, sin cookies) desde el primer día, y también Bing Webmaster Tools. Sirven para ver la indexación y para demostrar el tráfico orgánico a los compradores de patrocinados.
- Si algún marketplace de enlaces exige más adelante acceso a Google Analytics, se añadirá GA4 con un banner de consentimiento y se actualizarán Privacidad y Cookies. No se hace en v1. (Decisión de Claude.)

### 6.7 Negocio: página "Publicidad"
- Kit de medios: de qué trata la web, audiencia, temáticas y formatos (artículo patrocinado, mención en artículo, herramienta patrocinada en el futuro).
- Política de enlaces explicada con claridad: por defecto `rel="sponsored"`.
- **Sin tarifas publicadas en v1:** "Pide tarifas". (Decisión de Claude; el dueño puede pedir precios fijos.)
- **Canal principal de venta: marketplaces** como Publisuites, donde el dueño da de alta la web (respuesta del dueño). Los anunciantes llegan sobre todo por ahí, así que la web solo necesita una vía de contacto directa sencilla.
- **Contacto en v1 (decisión de Claude):** sin formulario. Se publica `publicidad@zapatosmoda.org`, que Cloudflare Email Routing reenvía gratis al email del dueño, y el dueño contesta desde su email personal. Por defecto el destino es el email de la cuenta de Cloudflare del dueño, que este puede cambiar.
- **Formulario con Turnstile y `POST /api/contacto`: pospuesto.** Si se añade, enviar a una dirección de destino verificada de la propia cuenta es gratis en cualquier plan (comprobado en la documentación de Cloudflare, 2026-12-10).
- Los artículos que llegan desde marketplaces suelen venir redactados por el anunciante y pidiendo enlaces "dofollow". Se publican con `sponsored`, y el dueño decide `linkRel` en cada caso.
- Si Publisuites u otro marketplace pide conectar Google Analytics para verificar el tráfico, se aplica lo previsto en 6.6 (GA4 con banner de consentimiento).

### 6.8 Legal y privacidad
- **Aviso legal** con los datos del titular que exige la LSSI-CE.
  - **Dato pendiente del dueño:** si el titular es una persona física o una empresa, con nombre o razón social, NIF y domicilio. Mientras falte, la página lleva marcadores visibles y la web **no se lanza** con ellos.
- **Privacidad:** RGPD (datos de quien escribe por email, analítica sin cookies, derechos).
- **Cookies:** la web no usa cookies de seguimiento (analítica sin cookies, fuentes propias). Se explica, y no hay banner. Si en el futuro se añade publicidad display o analítica con cookies, habrá que añadir un banner.

### 6.9 Infraestructura
- Proyecto Astro en la raíz del repo y Node LTS.
- Cloudflare: un Worker `zapatosmoda` que sirve `dist/` como static assets. En v1 es 100 % estático, sin endpoints.
  - Dominios personalizados `zapatosmoda.org` y `www.zapatosmoda.org` (este redirige al apex). Se eliminan los registros A/AAAA actuales.
  - Workers Builds conectado a GitHub: push a `main` publica en producción, y cada rama tiene su URL de vista previa (sin indexar).
- Email Routing en la zona: registros MX y SPF de Cloudflare, y la regla `publicidad@` → email del dueño (verificado).
- Si en el futuro hay secretos (por ejemplo, Turnstile), irán en variables de Cloudflare, nunca en el repo.

### 6.9b Dominio con historia: recuperar lo que ya vale
El dueño confirma que `zapatosmoda.org` **tuvo antes una web de moda y calzado**. Puede que haya enlaces externos apuntando a URLs antiguas, que hoy dan error. Recuperarlos suma autoridad, que es justo lo que se vende.
1. **Inventario de URLs antiguas:**
   - el archivo de Internet (Wayback Machine, API CDX), consultando con el nombre del dominio, cosa que el dueño acepta al aprobar este documento;
   - Google Search Console, en cuanto se verifique el dominio (informe de enlaces y páginas con error 404);
   - Bing Webmaster Tools.
2. **Revisar el historial:** comprobar en las capturas del archivo que la web antigua no tuvo contenido spam (casinos, farmacia, idiomas raros) ni penalizaciones (acciones manuales en Search Console). Si las hubo, avisar al dueño antes de lanzar.
3. **Mapa de redirecciones 301:**
   - URL antigua con equivalente nuevo → 301 a la nueva;
   - URL antigua con enlaces externos pero sin equivalente → crear contenido equivalente o 301 a la categoría más cercana;
   - resto → 404 o 410.
   - Las redirecciones van en Cloudflare (fichero de redirecciones del proyecto o Bulk Redirects); el constructor elige.
4. Si el contenido antiguo era del dueño y tiene copia, se pueden **rescatar y actualizar** los mejores artículos manteniendo sus URLs. Opcional, según lo que aparezca.

### 6.10 Calidad y pruebas
- Pruebas unitarias (Vitest) de toda la lógica de las herramientas:
  - conversión de tallas
  - reglas de color
  - puntuación de los tests de pisada y de estación
  - reescritura de `rel` en enlaces patrocinados
  - validación de slugs reservados
- `astro check` sin errores; la compilación falla si un frontmatter no cumple el esquema.
- Comprobación de enlaces rotos en la compilación.
- Accesibilidad: las herramientas se pueden usar con teclado, con foco visible, `aria` correcto, contraste AA y movimiento reducido.
- Antes de publicar: Lighthouse móvil en portada, artículo y herramienta, y validación de los datos estructurados.

### 6.11 Contenido inicial (propuesta, unos 10 artículos)
Los redacta Claude y los revisa el dueño. Han de ser originales, con estructura clara y preguntas frecuentes, y enlazar a las herramientas.

1. Cómo medirte el pie en casa y acertar con la talla al comprar online
2. Tabla de tallas de calzado: EU, US, UK y cm (hombre, mujer y niño)
3. Pisada pronadora, supinadora o neutra: cómo saber la tuya y qué zapato necesitas
4. Qué color de zapatos combina con cada color de ropa
5. Colorimetría personal: qué calzado favorece a cada estación
6. Tipos de horma: cómo saber si un zapato te viene estrecho, normal o ancho. Las marcas solo se citan cuando su propia guía lo indica.
7. Piel, ante, sintético o tejido técnico: cómo elegir el material
8. Cosido Goodyear, Blake o pegado: qué significa y por qué importa
9. Pie plano: qué buscar en el zapato y en la plantilla
10. Tendencias de calzado otoño-invierno 2026-2027 (requiere investigarlas de verdad)

Más la página pilar `/pasos/`, el texto de las tres herramientas, Sobre nosotros, Política editorial y Publicidad.

## 7. Lo que queda a criterio del constructor
- La estructura de componentes, carpetas y nombres.
- El ajuste fino de las animaciones, el diseño móvil de cada sección y el diseño de las imágenes OG.
- El texto de la interfaz (botones, estados vacíos y errores), con el tono definido.
- Las ilustraciones SVG de portada de los artículos, en el estilo de las constelaciones.
- El orden de construcción, siempre que la portada, las tres herramientas y el SEO técnico estén en el lanzamiento.

## 8. Preguntas de la revisión y respuestas

| Pregunta | Respuesta | Dónde se aplica |
|---|---|---|
| ¿Quién firma? | **Dolores Martínez** (dueño) + reglas de honestidad (Claude) | 6.3 |
| ¿Uso de IA declarado? | Sí (decisión de Claude) | 6.3 |
| ¿El dominio tuvo web? | **Sí, una web de moda y calzado** (dueño) | 3, 6.9b |
| ¿Cómo llegan los anunciantes? | **Por marketplaces como Publisuites** (dueño). Email por reenvío gratuito y sin formulario en v1 (Claude) | 6.7 |
| ¿Tallas por marca en el lanzamiento? | Solo marcas con guía oficial y sin opiniones de horma inventadas (Claude) | 6.3 |
| ¿Revisión sanitaria? | No en v1; avisos de "orientativo" (Claude) | 6.4 |

**Pendiente del dueño (no bloquea el plan, sí el lanzamiento):** los datos del titular para el aviso legal, y si Dolores Martínez es una persona real o un seudónimo, que decide foto y bio.
