import { it, expect } from 'vitest';
import { articleFields } from './schema';

const base = { title: 'Cómo medirte el pie en casa', description: 'x'.repeat(150), category: 'guias', publishDate: '2026-12-01' };
it('applies defaults', () => {
  const r = articleFields.parse(base);
  expect(r.tags).toEqual([]);
  expect(r.faq).toEqual([]);
  expect(r.draft).toBe(false);
});
it('defaults sponsored linkRel to sponsored', () => {
  expect(articleFields.parse({ ...base, sponsored: { sponsor: 'Marca' } }).sponsored?.linkRel).toBe('sponsored');
});
it('enforces description length 140–160 and known categories', () => {
  expect(() => articleFields.parse({ ...base, description: 'corta' })).toThrow();
  expect(() => articleFields.parse({ ...base, category: 'moda' })).toThrow();
});
it('requires coverAlt when cover is set', () => {
  expect(() => articleFields.parse({ ...base, cover: '/img/a.svg' })).toThrow();
});
it('accepts a known illustration name and rejects an unknown one', () => {
  expect(articleFields.parse({ ...base, art: 'horma' }).art).toBe('horma');
  expect(() => articleFields.parse({ ...base, art: 'unicornio' })).toThrow();
});
