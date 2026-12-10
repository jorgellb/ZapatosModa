import { it, expect } from 'vitest';
import { isPublished, assertValidSlugs, relatedArticles, sortByDateDesc } from './publish';

const now = new Date('2026-12-10T12:00:00Z');
it('hides drafts and future posts unless drafts are included', () => {
  expect(isPublished({ draft: false, publishDate: new Date('2026-12-01') }, now, false)).toBe(true);
  expect(isPublished({ draft: true, publishDate: new Date('2026-12-01') }, now, false)).toBe(false);
  expect(isPublished({ draft: false, publishDate: new Date('2026-12-11') }, now, false)).toBe(false);
  expect(isPublished({ draft: true, publishDate: new Date('2026-12-11') }, now, true)).toBe(true);
});
it('rejects reserved, uppercase, accented and ñ slugs, listing all of them', () => {
  expect(() => assertValidSlugs(['buena-guia', 'publicidad', 'Tallas-Nino', 'tallas-niño'], ['publicidad'])).toThrow(
    /publicidad[\s\S]*Tallas-Nino[\s\S]*tallas-niño/,
  );
  expect(() => assertValidSlugs(['tabla-de-tallas-2026'], ['publicidad'])).not.toThrow();
});
it('related: same category first, then shared tags, newest first, excludes current', () => {
  const a = (id: string, category: string, tags: string[], d: string) => ({ id, category, tags, publishDate: new Date(d) });
  const cur = a('c', 'guias', ['talla'], '2026-12-01');
  const all = [
    cur,
    a('x', 'marcas', ['talla'], '2026-12-05'),
    a('y', 'guias', [], '2026-11-01'),
    a('z', 'guias', [], '2026-12-02'),
    a('w', 'running', [], '2026-12-09'),
  ];
  expect(relatedArticles(cur, all).map((r) => r.id)).toEqual(['z', 'y', 'x']);
});
it('sortByDateDesc does not mutate', () => {
  const xs = [{ publishDate: new Date('2026-01-01') }, { publishDate: new Date('2026-02-01') }];
  expect(sortByDateDesc(xs)[0].publishDate.getMonth()).toBe(1);
  expect(xs[0].publishDate.getMonth()).toBe(0);
});
