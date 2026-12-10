import type { LinkRel } from './schema';

const isInternal = (href: string, siteHost: string): boolean => {
  if (href.startsWith('#') || /^(mailto|tel):/i.test(href)) return true;
  if (!/^(https?:)?\/\//i.test(href)) return true;
  try {
    const host = new URL(href, `https://${siteHost}`).host.toLowerCase();
    return host === siteHost || host === `www.${siteHost}`;
  } catch {
    return true;
  }
};

/** `rel` que debe llevar un enlace del cuerpo de un artículo; `undefined` si no lleva ninguno. */
export function relForLink(href: string, siteHost: string, linkRel?: LinkRel): string | undefined {
  if (!linkRel || linkRel === 'follow') return undefined;
  return isInternal(href, siteHost) ? undefined : linkRel;
}
