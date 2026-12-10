import type { LinkRel } from './schema.ts';

export type HrefKind =
  | { kind: 'internal'; path: string }
  | { kind: 'external' }
  | { kind: 'other' }
  | { kind: 'invalid' };

/**
 * Clasifica un `href` igual que un navegador en una página de https://<siteHost><pageRoute>
 * (WHATWG URL: quita espacios, acepta `https:\\x` y `http:x`, resuelve rutas relativas).
 */
export function classifyHref(href: string, siteHost: string, pageRoute = '/'): HrefKind {
  let url: URL;
  try {
    url = new URL(href, `https://${siteHost}${pageRoute}`);
  } catch {
    return { kind: 'invalid' };
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return { kind: 'other' };
  const host = url.host.toLowerCase();
  if (host !== siteHost && host !== `www.${siteHost}`) return { kind: 'external' };
  try {
    return { kind: 'internal', path: decodeURI(url.pathname) };
  } catch {
    return { kind: 'invalid' };
  }
}

/** `rel` que debe llevar un enlace del cuerpo de un artículo; `undefined` si no lleva ninguno. */
export function relForLink(href: string, siteHost: string, linkRel?: LinkRel): string | undefined {
  if (!linkRel || linkRel === 'follow') return undefined;
  const { kind } = classifyHref(href, siteHost);
  return kind === 'external' || kind === 'invalid' ? linkRel : undefined;
}
