import { describe, it, expect } from 'vitest';
import { seeded, tiltFor, readProgress, makeStars, spawnBurst, stepParticles } from './math';

describe('tiltFor', () => {
  const rect = { left: 100, top: 50, width: 200, height: 100 };
  it('is flat with the sheen centred when the pointer is in the middle', () => {
    expect(tiltFor(rect, 200, 100)).toEqual({ rx: 0, ry: 0, mx: 50, my: 50 });
  });
  it('leans towards the corner under the pointer, up to the max angle', () => {
    expect(tiltFor(rect, 300, 50, 8)).toEqual({ rx: 8, ry: 8, mx: 100, my: 0 });
    expect(tiltFor(rect, 100, 150, 8)).toEqual({ rx: -8, ry: -8, mx: 0, my: 100 });
  });
  it('clamps a pointer outside the card', () => {
    expect(tiltFor(rect, 900, -400, 6)).toEqual({ rx: 6, ry: 6, mx: 100, my: 0 });
  });
});

describe('readProgress', () => {
  it('goes from 0 at the top of the article to 1 when its end reaches the bottom of the screen', () => {
    expect(readProgress(0, 800, 200, 3000)).toBe(0);
    expect(readProgress(1300, 800, 200, 3000)).toBe(0.5);
    expect(readProgress(5000, 800, 200, 3000)).toBe(1);
  });
  it('is complete when the article fits on one screen', () => {
    expect(readProgress(0, 900, 100, 600)).toBe(1);
  });
});

describe('makeStars', () => {
  it('places every star inside the unit square, the same way for the same seed', () => {
    const a = makeStars(60, seeded(7));
    expect(a).toHaveLength(60);
    for (const s of a) {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(s.x).toBeLessThan(1);
      expect(s.y).toBeGreaterThanOrEqual(0);
      expect(s.y).toBeLessThan(1);
      expect(s.r).toBeGreaterThan(0);
    }
    expect(makeStars(60, seeded(7))).toEqual(a);
  });
});

describe('sparkle particles', () => {
  it('bursts n live particles from the click point', () => {
    const ps = spawnBurst(40, 60, 12, seeded(3));
    expect(ps).toHaveLength(12);
    for (const p of ps) {
      expect([p.x, p.y]).toEqual([40, 60]);
      expect(p.life).toBeGreaterThan(0);
    }
  });
  it('moves particles away and drops them when their life runs out', () => {
    const ps = spawnBurst(0, 0, 8, seeded(5));
    const moved = stepParticles(ps, 0.016);
    expect(moved.some((p) => p.x !== 0 || p.y !== 0)).toBe(true);
    expect(stepParticles(ps, 10)).toHaveLength(0);
  });
});
