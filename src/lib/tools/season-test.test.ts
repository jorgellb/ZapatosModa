import { expect, it } from 'vitest';
import { SEASON_QUESTIONS, scoreSeason } from './season-test';

const pick = (choices: Record<string, string>) => choices;

it('asks five questions, each with at least two options', () => {
  expect(SEASON_QUESTIONS).toHaveLength(5);
  for (const q of SEASON_QUESTIONS) expect(q.options.length).toBeGreaterThanOrEqual(2);
});

it('warm and light answers give spring', () => {
  expect(scoreSeason(pick({ venas: 'verdes', joyas: 'oro', blanco: 'marfil', contraste: 'bajo', pelo: 'rubio-dorado' }))?.season).toBe('primavera');
});
it('cool and soft answers give summer', () => {
  expect(scoreSeason(pick({ venas: 'azules', joyas: 'plata', blanco: 'optico', contraste: 'bajo', pelo: 'rubio-ceniza' }))?.season).toBe('verano');
});
it('warm and deep answers give autumn', () => {
  expect(scoreSeason(pick({ venas: 'verdes', joyas: 'oro', blanco: 'marfil', contraste: 'alto', pelo: 'castano-calido' }))?.season).toBe('otono');
});
it('cool and intense answers give winter', () => {
  expect(scoreSeason(pick({ venas: 'azules', joyas: 'plata', blanco: 'optico', contraste: 'alto', pelo: 'oscuro' }))?.season).toBe('invierno');
});
it('breaks a temperature tie with the ivory or optic white answer', () => {
  // venas cálidas, joyas frías → empate; marfil decide "cálido".
  expect(scoreSeason(pick({ venas: 'verdes', joyas: 'plata', blanco: 'marfil', contraste: 'medio', pelo: 'oscuro' }))?.season).toBe('otono');
});
it('returns null until every question is answered', () => {
  expect(scoreSeason(pick({ venas: 'verdes' }))).toBeNull();
});
