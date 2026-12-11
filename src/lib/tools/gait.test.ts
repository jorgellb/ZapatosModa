import { expect, it } from 'vitest';
import { GAIT_QUESTIONS, GAIT_RESULTS, scoreGait } from './gait';

it('asks about sole wear, wet footprint, heel, discomfort and use', () => {
  expect(GAIT_QUESTIONS.map((q) => q.id)).toEqual(['desgaste', 'huella', 'talon', 'molestias', 'uso']);
});

it('inner-edge wear, flat print and inward heel give overpronation', () => {
  const r = scoreGait({ desgaste: 'interior', huella: 'plana', talon: 'dentro', molestias: 'ninguna', uso: 'running' });
  expect(r?.type).toBe('pronadora');
  expect(r?.confidence).toBe('alta');
});
it('outer-edge wear and high-arch print give supination', () => {
  const r = scoreGait({ desgaste: 'exterior', huella: 'cava', talon: 'fuera', molestias: 'exterior', uso: 'diario' });
  expect(r?.type).toBe('supinadora');
});
it('even wear and a medium print give neutral', () => {
  expect(scoreGait({ desgaste: 'centro', huella: 'media', talon: 'recto', molestias: 'ninguna', uso: 'running' })?.type).toBe('neutra');
});
it('no clues at all falls back to neutral with low confidence', () => {
  const r = scoreGait({ desgaste: 'nose', huella: 'nose', talon: 'nose', molestias: 'ninguna', uso: 'diario' });
  expect(r?.type).toBe('neutra');
  expect(r?.confidence).toBe('baja');
});
it('a tie favours neutral, the conservative recommendation', () => {
  expect(scoreGait({ desgaste: 'interior', huella: 'media', talon: 'nose', molestias: 'ninguna', uso: 'diario' })?.type).toBe('neutra');
});
it('flags pain so the result can recommend a podiatrist', () => {
  expect(scoreGait({ desgaste: 'centro', huella: 'media', talon: 'recto', molestias: 'interior', uso: 'diario' })?.pain).toBe(true);
  expect(scoreGait({ desgaste: 'centro', huella: 'media', talon: 'recto', molestias: 'ninguna', uso: 'diario' })?.pain).toBe(false);
});
it('returns null until every question is answered', () => {
  expect(scoreGait({ desgaste: 'centro' })).toBeNull();
});
it('has a result text for each type', () => {
  expect(Object.keys(GAIT_RESULTS).sort()).toEqual(['neutra', 'pronadora', 'supinadora']);
});
