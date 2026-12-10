import { it, expect } from 'vitest';
import { formatDate } from './format';

it('formats dates in Spanish without timezone drift', () => {
  expect(formatDate(new Date('2026-12-01'))).toBe('1 de diciembre de 2026');
});
