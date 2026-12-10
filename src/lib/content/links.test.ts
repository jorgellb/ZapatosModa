import { it, expect } from 'vitest';
import { relForLink } from './links';

const H = 'zapatosmoda.org';
it.each([
  ['/guias/', 'sponsored', undefined],
  ['https://zapatosmoda.org/x/', 'sponsored', undefined],
  ['https://www.zapatosmoda.org/x/', 'sponsored', undefined],
  ['#faq', 'sponsored', undefined],
  ['mailto:a@b.es', 'sponsored', undefined],
  ['https://marca.es/botas', 'sponsored', 'sponsored'],
  ['https://marca.es/botas', 'nofollow', 'nofollow'],
  ['https://marca.es/botas', 'follow', undefined],
  ['https://marca.es/botas', undefined, undefined],
  ['//cdn.marca.es/x', 'sponsored', 'sponsored'],
])('%s with %s → %s', (href, rel, out) => {
  expect(relForLink(href, H, rel as any)).toBe(out);
});

it.each([
  [' https://marca.example/x'],
  ['https:\\\\marca.example/x'],
  ['http:marca.example/x'],
  ['HTTPS://MARCA.EXAMPLE/x'],
])('classifies %j as external like a browser does', (href) => {
  expect(relForLink(href, H, 'sponsored')).toBe('sponsored');
});
