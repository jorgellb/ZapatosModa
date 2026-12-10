import { it, expect } from 'vitest';
import { buildMeta } from './meta';

it('adds trailing slash to canonical paths but not to files', () => {
  expect(buildMeta({ title: 'Guías', description: 'd', path: '/guias' }).canonical).toBe('https://zapatosmoda.org/guias/');
  expect(buildMeta({ title: 'RSS', description: 'd', path: '/rss.xml' }).canonical).toBe('https://zapatosmoda.org/rss.xml');
});
it('appends the brand once', () => {
  expect(buildMeta({ title: 'Tabla de tallas', description: 'd', path: '/x/' }).title).toBe('Tabla de tallas · ZapatosModa');
  expect(buildMeta({ title: 'ZapatosModa — El universo del calzado', description: 'd', path: '/' }).title).toBe(
    'ZapatosModa — El universo del calzado',
  );
});
it('resolves images absolute and falls back to the default OG', () => {
  expect(buildMeta({ title: 't', description: 'd', path: '/' }).ogImage).toBe('https://zapatosmoda.org/og/default.png');
  expect(buildMeta({ title: 't', description: 'd', path: '/', image: '/og/a.png' }).ogImage).toBe('https://zapatosmoda.org/og/a.png');
});
it('sets robots', () => {
  expect(buildMeta({ title: 't', description: 'd', path: '/' }).robots).toBe('index,follow,max-image-preview:large');
  expect(buildMeta({ title: 't', description: 'd', path: '/buscar/', noindex: true }).robots).toBe('noindex,follow');
});
