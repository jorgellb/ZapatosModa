import { it, expect } from 'vitest';
import { checkDist } from './check-dist';

const H = 'zapatosmoda.org';
const page = (body: string) =>
  `<html><head><link rel="canonical" href="https://zapatosmoda.org/x/"></head><body><h1>t</h1>${body}</body></html>`;

it('passes a clean site', () => {
  const pages = new Map([['/', page('<a href="/guias/">g</a>')], ['/guias/', page('')]]);
  expect(checkDist(pages, new Set(['/og/default.png']), H)).toEqual([]);
});
it('flags broken links and missing trailing slash', () => {
  const pages = new Map([['/', page('<a href="/nada/">a</a><a href="/guias">b</a>')], ['/guias/', page('')]]);
  const out = checkDist(pages, new Set(), H).join('\n');
  expect(out).toMatch(/\/nada\//);
  expect(out).toMatch(/\/guias\b.*barra/i);
});
it('flags unmarked external links in sponsored bodies, including raw HTML anchors', () => {
  const body =
    '<div data-link-policy="sponsored"><a href="https://marca.es/" rel="sponsored">ok</a><a href="https://marca.es/b">mal</a><a href="/guias/">interno</a></div>';
  const pages = new Map([['/p/', page(body)], ['/guias/', page('')]]);
  const out = checkDist(pages, new Set(), H);
  expect(out).toHaveLength(1);
  expect(out[0]).toMatch(/marca\.es\/b/);
});
it('only checks links inside the policy block, even with nested divs', () => {
  const body =
    '<div data-link-policy="sponsored"><div><a href="https://a.es/" rel="sponsored">x</a></div></div><a href="https://fuera.es/">fuera</a>';
  const pages = new Map([['/p/', page(body)]]);
  expect(checkDist(pages, new Set(), H)).toEqual([]);
});
it('flags pages without canonical or with two h1', () => {
  const pages = new Map([['/a/', '<html><body><h1>a</h1><h1>b</h1></body></html>']]);
  expect(checkDist(pages, new Set(), H).length).toBe(2);
});
it('ignores anchors, mailto, pagefind and query strings', () => {
  const pages = new Map([
    ['/', page('<a href="#x">a</a><a href="mailto:a@b.es">m</a><a href="/pagefind/x.js">p</a><a href="/buscar/?q=pie">q</a>')],
    ['/buscar/', page('')],
  ]);
  expect(checkDist(pages, new Set(), H)).toEqual([]);
});
