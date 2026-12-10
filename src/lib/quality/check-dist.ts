const A_TAG = /<a\b[^>]*>/gi;
const attr = (tag: string, name: string): string | undefined =>
  new RegExp(`\\s${name}=(["'])(.*?)\\1`, 'i').exec(tag)?.[2];

const isExternal = (href: string, siteHost: string): boolean => {
  if (!/^(https?:)?\/\//i.test(href)) return false;
  const host = new URL(href, `https://${siteHost}`).host.toLowerCase();
  return host !== siteHost && host !== `www.${siteHost}`;
};

/** Ruta interna a comprobar, o `null` si el enlace no apunta a una página o fichero de la web. */
function internalPath(href: string, siteHost: string): string | null {
  if (!href || href.startsWith('#') || /^(mailto|tel):/i.test(href)) return null;
  let path: string;
  if (/^(https?:)?\/\//i.test(href)) {
    if (isExternal(href, siteHost)) return null;
    path = new URL(href, `https://${siteHost}`).pathname;
  } else if (href.startsWith('/')) {
    path = href.split('#')[0].split('?')[0];
  } else {
    return null;
  }
  if (path.startsWith('/pagefind/')) return null;
  return decodeURI(path);
}

/** Bloques `<div data-link-policy="sponsored|nofollow">…</div>`, respetando divs anidados. */
function policyBlocks(html: string): { policy: string; content: string }[] {
  const blocks: { policy: string; content: string }[] = [];
  const open = /<div\b[^>]*data-link-policy=(["'])(sponsored|nofollow)\1[^>]*>/gi;
  for (let m = open.exec(html); m; m = open.exec(html)) {
    const start = m.index + m[0].length;
    const divs = /<div\b|<\/div>/gi;
    divs.lastIndex = start;
    let depth = 1;
    let end = html.length;
    for (let d = divs.exec(html); d; d = divs.exec(html)) {
      depth += d[0].toLowerCase() === '</div>' ? -1 : 1;
      if (depth === 0) {
        end = d.index;
        break;
      }
    }
    blocks.push({ policy: m[2], content: html.slice(start, end) });
  }
  return blocks;
}

/**
 * Revisa el HTML generado. `pages` mapea ruta pública → HTML; `files` son las demás rutas públicas.
 * Devuelve un mensaje por problema, empezando por la ruta de la página.
 */
export function checkDist(pages: Map<string, string>, files: Set<string>, siteHost: string): string[] {
  const problems: string[] = [];
  for (const [route, html] of pages) {
    for (const tag of html.match(A_TAG) ?? []) {
      const path = internalPath(attr(tag, 'href') ?? '', siteHost);
      if (path === null || pages.has(path) || files.has(path)) continue;
      if (!path.endsWith('/') && pages.has(`${path}/`)) {
        problems.push(`${route}: "${path}" no termina en barra (usa "${path}/")`);
      } else {
        problems.push(`${route}: enlace interno roto: ${path}`);
      }
    }

    for (const { policy, content } of policyBlocks(html)) {
      for (const tag of content.match(A_TAG) ?? []) {
        const href = attr(tag, 'href') ?? '';
        if (!isExternal(href, siteHost)) continue;
        const rel = (attr(tag, 'rel') ?? '').split(/\s+/);
        if (!rel.includes(policy)) problems.push(`${route}: enlace externo sin rel="${policy}" en contenido patrocinado: ${href}`);
      }
    }

    if (route !== '/404.html' && !/<link\b[^>]*rel=(["'])canonical\1/i.test(html)) {
      problems.push(`${route}: falta <link rel="canonical">`);
    }
    const h1s = html.match(/<h1\b/gi)?.length ?? 0;
    if (h1s !== 1) problems.push(`${route}: tiene ${h1s} <h1> (debe tener exactamente 1)`);
  }
  return problems;
}
