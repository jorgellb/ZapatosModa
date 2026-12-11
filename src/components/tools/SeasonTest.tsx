import { useState } from 'preact/hooks';
import { SEASONS } from '../../lib/tools/color';
import { SEASON_QUESTIONS, scoreSeason } from '../../lib/tools/season-test';
import QuizQuestions from './QuizQuestions';
import './tools.css';

export default function SeasonTest() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const result = scoreSeason(answers);
  const season = result ? SEASONS[result.season] : null;

  return (
    <div class="quiz">
      <QuizQuestions name="estacion" questions={SEASON_QUESTIONS} answers={answers} onAnswer={(q, o) => setAnswers({ ...answers, [q]: o })} />
      <div class="qz-result" aria-live="polite">
        {season && result ? (
          <div class="qz-card">
            <p class="eyebrow">Tu estación</p>
            <h3 class="qz-title">
              {season.name} <span>· {season.traits}</span>
            </h3>
            <ul class="qz-swatches" aria-label="Colores de calzado que te favorecen">
              {season.swatches.map((s) => (
                <li key={s.name}>
                  <span class="qz-swatch" style={`background:${s.hex}`} />
                  {s.name}
                </li>
              ))}
            </ul>
            <p>
              <strong>Evita:</strong> {season.avoid}
            </p>
            <p>
              <strong>Tu zapatero básico:</strong> {season.basics}
            </p>
            <p class="qz-small">
              Es una orientación: la luz, el maquillaje o un tinte cambian la percepción. Si dudas entre dos estaciones, prueba los colores de ambas junto a la cara.
            </p>
            <div class="qz-actions">
              <a class="btn" href="/colorimetria-personal-calzado/">
                Leer la guía de tu estación
              </a>
              <button type="button" class="btn ghost" onClick={() => setAnswers({})}>
                Repetir el test
              </button>
            </div>
          </div>
        ) : (
          <p class="qz-pending">Responde las 5 preguntas y verás tu estación con su paleta de calzado.</p>
        )}
      </div>
    </div>
  );
}
