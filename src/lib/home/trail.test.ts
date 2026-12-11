import { expect, it } from 'vitest';
import { TRAIL_D, footTrail } from './trail';

const trail = footTrail();

it('keeps the mockup path', () => {
  expect(TRAIL_D).toBe('M20,120 C120,40 220,40 330,110 S540,180 660,100 S880,30 990,100 S1050,130 1072,112');
});
it('puts five stations near the mockup x targets', () => {
  expect(trail.stations).toHaveLength(5);
  [110, 330, 550, 770, 990].forEach((x, i) => expect(Math.abs(trail.stations[i].x - x)).toBeLessThan(3));
});
it('walks footprints along the path, alternating feet, never on a station', () => {
  expect(trail.prints.length).toBeGreaterThan(30);
  expect(trail.prints[0].flip).not.toBe(trail.prints[1].flip);
  for (const p of trail.prints) {
    for (const s of trail.stations) expect(Math.hypot(p.x - s.x, p.y - s.y)).toBeGreaterThan(20);
    expect(p.x).toBeGreaterThan(0);
    expect(p.x).toBeLessThan(1100);
  }
});
it('is deterministic', () => {
  expect(footTrail()).toEqual(trail);
});
