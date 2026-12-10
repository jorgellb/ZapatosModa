import { it, expect } from 'vitest';
import { articleLd, breadcrumbLd, faqLd, organizationLd } from './jsonld';

it('article has author Person, ISO dates and publisher', () => {
  const ld = articleLd({
    url: 'https://zapatosmoda.org/a/',
    title: 'T',
    description: 'D',
    publishDate: new Date('2026-12-01'),
    authorName: 'Dolores Martínez',
    authorUrl: 'https://zapatosmoda.org/autor/dolores-martinez/',
    image: 'https://zapatosmoda.org/og/a.png',
  }) as any;
  expect(ld['@type']).toBe('Article');
  expect(ld.author).toEqual({ '@type': 'Person', name: 'Dolores Martínez', url: 'https://zapatosmoda.org/autor/dolores-martinez/' });
  expect(ld.datePublished).toBe('2026-12-01T00:00:00.000Z');
  expect(ld.dateModified).toBe(ld.datePublished);
  expect(ld.publisher['@type']).toBe('Organization');
  expect(ld.inLanguage).toBe('es-ES');
});
it('breadcrumb positions start at 1', () => {
  const ld = breadcrumbLd([
    { name: 'Inicio', url: 'https://zapatosmoda.org/' },
    { name: 'Guías', url: 'https://zapatosmoda.org/guias/' },
  ]) as any;
  expect(ld.itemListElement.map((i: any) => i.position)).toEqual([1, 2]);
});
it('faq is null when empty', () => {
  expect(faqLd([])).toBeNull();
});
it('organization names the site', () => {
  expect((organizationLd() as any).name).toBe('ZapatosModa');
});
