import { describe, expect, it } from 'vitest';
import { formatSize, sizeTable, sizesFrom } from './sizes';

describe('sizesFrom', () => {
  it('converts the common men 42 to UK 8, US 9 and a 26.5 cm foot', () => {
    expect(sizesFrom('eu', 42, 'hombre')).toEqual({ eu: 42, uk: '8', us: '9', footCm: 26.5 });
  });
  it('converts the common women 38 to UK 5 and US 7', () => {
    expect(sizesFrom('eu', 38, 'mujer')).toEqual({ eu: 38, uk: '5', us: '7', footCm: 23.8 });
  });
  it('labels kids sizes with C and switches to adult UK and youth US after 13.5', () => {
    expect(sizesFrom('eu', 28, 'infantil')).toEqual({ eu: 28, uk: '10', us: '10,5C', footCm: 17.2 });
    expect(sizesFrom('eu', 33, 'infantil')).toEqual({ eu: 33, uk: '1 (adulto)', us: '1,5Y', footCm: 20.5 });
  });
  it('goes from foot length to sizes by snapping EU to the nearest half size', () => {
    expect(sizesFrom('cm', 26.5, 'hombre')?.eu).toBe(42);
    expect(sizesFrom('cm', 26.8, 'hombre')?.eu).toBe(42.5);
  });
  it('round-trips UK and US input back to the same EU size', () => {
    expect(sizesFrom('us', 9, 'hombre')?.eu).toBe(42);
    expect(sizesFrom('uk', 9.5, 'hombre')?.eu).toBe(44);
    expect(sizesFrom('uk', 5, 'mujer')?.eu).toBe(38);
    expect(sizesFrom('us', 7, 'mujer')?.eu).toBe(38);
  });
  it('rejects values outside a real foot range and UK/US input for kids', () => {
    expect(sizesFrom('cm', 50, 'hombre')).toBeNull();
    expect(sizesFrom('eu', 5, 'mujer')).toBeNull();
    expect(sizesFrom('cm', Number.NaN, 'mujer')).toBeNull();
    expect(sizesFrom('uk', 8, 'infantil')).toBeNull();
  });
});

describe('sizeTable', () => {
  it('lists whole EU sizes for each group', () => {
    expect(sizeTable('hombre').map((r) => r.eu)).toEqual([38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48]);
    expect(sizeTable('mujer')[0]).toEqual({ eu: 35, uk: '2,5', us: '4,5', footCm: 21.8 });
    expect(sizeTable('infantil')[0].eu).toBe(17);
    expect(sizeTable('infantil').at(-1)?.eu).toBe(35);
  });
  it('rows agree with the converter', () => {
    for (const row of sizeTable('hombre')) expect(sizesFrom('eu', row.eu, 'hombre')).toEqual(row);
  });
});

it('formats numbers with a Spanish decimal comma', () => {
  expect(formatSize(8.5)).toBe('8,5');
  expect(formatSize(9)).toBe('9');
});
