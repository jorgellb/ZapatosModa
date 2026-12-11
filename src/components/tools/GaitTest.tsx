import { useState } from 'preact/hooks';
import { GAIT_QUESTIONS, GAIT_RESULTS, USE_TIPS, scoreGait } from '../../lib/tools/gait';
import QuizQuestions from './QuizQuestions';
import './tools.css';

export default function GaitTest() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const result = scoreGait(answers);
  const advice = result ? GAIT_RESULTS[result.type] : null;

  return (
    <div class="quiz">
      <QuizQuestions name="pisada" questions={GAIT_QUESTIONS} answers={answers} onAnswer={(q, o) => setAnswers({ ...answers, [q]: o })} />
      <div class="qz-result" aria-live="polite">
        {advice && result ? (
          <div class="qz-card">
            <p class="eyebrow">Resultado orientativo</p>
            <h3 class="qz-title">
              {advice.title}
              {result.confidence === 'baja' && <span> · con pocas pistas</span>}
            </h3>
            <p>{advice.summary}</p>
            {result.confidence === 'baja' && (
              <p class="qz-small">
                Tus respuestas no apuntan con claridad a un tipo. Mira el desgaste de unas zapatillas usadas y haz la prueba de la huella mojada, y repite el test.
              </p>
            )}
            <p>
              <strong>Qué zapato buscar:</strong> {advice.shoe}
            </p>
            <p>
              <strong>Plantilla:</strong> {advice.insole}
            </p>
            {USE_TIPS[result.use] && (
              <p>
                <strong>Para tu uso:</strong> {USE_TIPS[result.use]}
              </p>
            )}
            {result.pain && (
              <p class="qz-warn">
                Has marcado molestias. Antes de cambiar de calzado o de plantilla, consulta a un podólogo: el dolor persistente merece una valoración profesional.
              </p>
            )}
            <p class="qz-small">Es orientativo: no sustituye a un estudio biomecánico ni a un podólogo.</p>
            <div class="qz-actions">
              <a class="btn" href="/tipos-de-pisada/">
                Entender mi pisada
              </a>
              <button type="button" class="btn ghost" onClick={() => setAnswers({})}>
                Repetir el test
              </button>
            </div>
          </div>
        ) : (
          <p class="qz-pending">Responde las 5 preguntas y verás tu tipo de pisada orientativo y qué calzado buscar.</p>
        )}
      </div>
    </div>
  );
}
