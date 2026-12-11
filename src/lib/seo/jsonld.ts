import { SITE } from '../../config/site';

type SiteRef = { name: string; url: string; description: string };

const CONTEXT = 'https://schema.org';

const publisher = (site: SiteRef) => ({
  '@type': 'Organization',
  name: site.name,
  url: `${site.url}/`,
  logo: { '@type': 'ImageObject', url: `${site.url}/favicon.svg` },
});

export function organizationLd(site: SiteRef = SITE): object {
  return { '@context': CONTEXT, ...publisher(site), description: site.description };
}

export function websiteLd(site: SiteRef = SITE): object {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    name: site.name,
    url: `${site.url}/`,
    inLanguage: 'es-ES',
    description: site.description,
  };
}

export type ArticleLdInput = {
  url: string;
  title: string;
  description: string;
  publishDate: Date;
  updatedDate?: Date;
  authorName: string;
  authorUrl: string;
  image: string;
};

export function articleLd(a: ArticleLdInput, site: SiteRef = SITE): object {
  const datePublished = a.publishDate.toISOString();
  return {
    '@context': CONTEXT,
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    url: a.url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': a.url },
    image: [a.image],
    datePublished,
    dateModified: a.updatedDate?.toISOString() ?? datePublished,
    inLanguage: 'es-ES',
    author: { '@type': 'Person', name: a.authorName, url: a.authorUrl },
    publisher: publisher(site),
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]): object {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: item.url })),
  };
}

export function faqLd(faq: { q: string; a: string }[]): object | null {
  if (faq.length === 0) return null;
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function personLd(p: { name: string; url: string; description: string; image?: string; sameAs: string[] }): object {
  return {
    '@context': CONTEXT,
    '@type': 'Person',
    name: p.name,
    url: p.url,
    description: p.description,
    ...(p.image ? { image: p.image } : {}),
    ...(p.sameAs.length ? { sameAs: p.sameAs } : {}),
  };
}

export function webApplicationLd(app: { name: string; url: string; description: string }, site: SiteRef = SITE): object {
  return {
    '@context': CONTEXT,
    '@type': 'WebApplication',
    name: app.name,
    url: app.url,
    description: app.description,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    inLanguage: 'es-ES',
    publisher: publisher(site),
  };
}
