import './tools.css';

type Q = { id: string; title: string; hint?: string; options: { id: string; label: string }[] };

type Props = {
  name: string;
  questions: readonly Q[];
  answers: Record<string, string>;
  onAnswer: (questionId: string, optionId: string) => void;
};

/** Preguntas de opción única con radios nativos: se usan con teclado y lector de pantalla sin trucos. */
export default function QuizQuestions({ name, questions, answers, onAnswer }: Props) {
  const done = questions.filter((q) => answers[q.id]).length;
  return (
    <div class="qz">
      <p class="qz-progress" aria-live="polite">
        <span class="qz-bar" style={`--p:${done / questions.length}`} aria-hidden="true" />
        {done} de {questions.length} respondidas
      </p>
      <ol class="qz-list">
        {questions.map((q, qi) => (
          <li key={q.id}>
            <fieldset class={`qz-q${answers[q.id] ? ' answered' : ''}`}>
              <legend>
                <span class="qz-n">{qi + 1}</span>
                {q.title}
              </legend>
              {q.hint && <p class="qz-hint">{q.hint}</p>}
              <div class="qz-opts">
                {q.options.map((o) => (
                  <label key={o.id} class={`qz-opt${answers[q.id] === o.id ? ' on' : ''}`}>
                    <input
                      type="radio"
                      name={`${name}-${q.id}`}
                      value={o.id}
                      checked={answers[q.id] === o.id}
                      onChange={() => onAnswer(q.id, o.id)}
                    />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
    </div>
  );
}
