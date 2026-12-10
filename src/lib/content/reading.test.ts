import { it, expect } from 'vitest';
import { readingMinutes } from './reading';

it('counts 200 words per minute, rounding up, minimum 1', () => {
  expect(readingMinutes('')).toBe(1);
  expect(readingMinutes('palabra '.repeat(200))).toBe(1);
  expect(readingMinutes('palabra '.repeat(201))).toBe(2);
});
it('ignores frontmatter-free markup like JSX tags and link urls', () => {
  const text = '<a href="https://marca.example/b">botas chelsea</a> [guías](/guias/)';
  expect(readingMinutes(text)).toBe(1);
});
