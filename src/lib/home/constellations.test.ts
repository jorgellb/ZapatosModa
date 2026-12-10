import { it, expect } from 'vitest';
import { SHOES, polylinePath, starDust } from './constellations';

it('has the three mockup shoes', () => {
  expect(SHOES.map((s) => s.name)).toEqual(['Zapatilla', 'Tacón', 'Bota']);
  expect(SHOES.map((s) => s.pts.length)).toEqual([14, 16, 14]);
});
it('builds closed and open paths', () => {
  expect(polylinePath([[1, 2], [3, 4]], true)).toBe('M1,2 L3,4 Z');
  expect(polylinePath([[1, 2], [3, 4]], false)).toBe('M1,2 L3,4');
});
it('star dust is deterministic and stays inside the sky', () => {
  const a = starDust(70, 42);
  expect(a).toEqual(starDust(70, 42));
  expect(a).toHaveLength(70);
  for (const s of a) {
    expect(s.cx).toBeGreaterThanOrEqual(0);
    expect(s.cx).toBeLessThanOrEqual(600);
    expect(s.cy).toBeGreaterThanOrEqual(40);
    expect(s.cy).toBeLessThanOrEqual(440);
  }
});
