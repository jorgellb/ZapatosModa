import { it, expect } from 'vitest';
import { rehypeLinkRel } from './rehype-link-rel';

const H = 'zapatosmoda.org';
const mdLink = (href: string, rel?: string[]) => ({
  type: 'element',
  tagName: 'a',
  properties: { href, ...(rel ? { rel } : {}) },
  children: [{ type: 'text', value: 'x' }],
});
const jsxLink = (href: string, rel?: string) => ({
  type: 'mdxJsxTextElement',
  name: 'a',
  attributes: [
    { type: 'mdxJsxAttribute', name: 'href', value: href },
    ...(rel ? [{ type: 'mdxJsxAttribute', name: 'rel', value: rel }] : []),
  ],
  children: [{ type: 'text', value: 'y' }],
});
const tree = (...links: object[]) => ({
  type: 'root',
  children: [{ type: 'element', tagName: 'p', properties: {}, children: links }],
});
const file = (frontmatter: Record<string, unknown>) => ({ data: { astro: { frontmatter } } });
const run = (t: any, fm: Record<string, unknown>) => {
  rehypeLinkRel({ siteHost: H })(t, file(fm));
  return t.children[0].children;
};
const jsxRel = (n: any) => n.attributes.find((a: any) => a.name === 'rel')?.value;

it('marks markdown and raw HTML external links in sponsored articles', () => {
  const [md, jsx, internal] = run(tree(mdLink('https://marca.es/'), jsxLink('https://marca.es/b'), mdLink('/guias/')), {
    sponsored: { sponsor: 'Marca' },
  });
  expect(md.properties.rel).toEqual(['sponsored']);
  expect(jsxRel(jsx)).toBe('sponsored');
  expect(internal.properties.rel).toBeUndefined();
});
it('respects linkRel nofollow and follow', () => {
  const [a] = run(tree(jsxLink('https://marca.es/')), { sponsored: { sponsor: 'M', linkRel: 'nofollow' } });
  expect(jsxRel(a)).toBe('nofollow');
  const [b] = run(tree(mdLink('https://marca.es/')), { sponsored: { sponsor: 'M', linkRel: 'follow' } });
  expect(b.properties.rel).toBeUndefined();
});
it('leaves non-sponsored articles untouched', () => {
  const [a] = run(tree(mdLink('https://marca.es/')), {});
  expect(a.properties.rel).toBeUndefined();
});
it('keeps an existing rel and adds the policy once', () => {
  const [md, jsx, again] = run(tree(mdLink('https://marca.es/', ['noopener']), jsxLink('https://marca.es/b', 'noopener'), jsxLink('https://marca.es/c', 'sponsored')), {
    sponsored: { sponsor: 'M' },
  });
  expect(md.properties.rel).toEqual(['noopener', 'sponsored']);
  expect(jsxRel(jsx)).toBe('noopener sponsored');
  expect(jsxRel(again)).toBe('sponsored');
});
