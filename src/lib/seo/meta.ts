import { SITE } from '../../config/site';

export type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
};

export type Meta = {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogType: 'website' | 'article';
  robots: string;
};

type SiteRef = { name: string; url: string; ogDefault: string };

const isFilePath = (path: string): boolean => {
  const lastSegment = path.split('/').pop() ?? '';
  return lastSegment.includes('.');
};

export const withTrailingSlash = (path: string): string =>
  isFilePath(path) || path.endsWith('/') ? path : `${path}/`;

export const absoluteUrl = (path: string, site: SiteRef = SITE): string => new URL(path, site.url).toString();

export function buildMeta(input: MetaInput, site: SiteRef = SITE): Meta {
  const title = input.title.includes(site.name) ? input.title : `${input.title} · ${site.name}`;
  return {
    title,
    description: input.description,
    canonical: absoluteUrl(withTrailingSlash(input.path), site),
    ogImage: absoluteUrl(input.image ?? site.ogDefault, site),
    ogType: input.type ?? 'website',
    robots: input.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large',
  };
}
