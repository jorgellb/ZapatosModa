import { useState } from 'preact/hooks';
import { INPUT_SYSTEMS, SIZE_GROUPS, formatSize, sizesFrom, type SizeGroup, type SizeSystem } from '../../lib/tools/sizes';
import './tools.css';

const SYSTEM_LABEL: Record<SizeSystem, string> = {
  cm: 'Largo del pie (cm)',
  eu: 'Talla EU (española)',
  uk: 'Talla UK',
  us: 'Talla US',
};

const EXAMPLE: Record<SizeSystem, string> = { cm: '25,5', eu: '40', uk: '6,5', us: '8' };

export default function SizeConverter() {
  const [group, setGroup] = useState<SizeGroup>('mujer');
  const [system, setSystem] = useState<SizeSystem>('eu');
  const [raw, setRaw] = useState('38');

  const value = Number(raw.trim().replace(',', '.'));
  const empty = raw.trim() === '';
  const result = empty ? null : sizesFrom(system, value, group);

  const changeGroup = (g: SizeGroup) => {
    setGroup(g);
    if (!INPUT_SYSTEMS[g].includes(system)) setSystem('eu');
  };

  return (
    <div class="sc">
      <fieldset class="sc-groups">
        <legend>¿Para quién es el calzado?</legend>
        {SIZE_GROUPS.map((g) => (
          <label key={g.id} class={`sc-seg${g.id === group ? ' on' : ''}`}>
            <input type="radio" name="sc-group" value={g.id} checked={g.id === group} onChange={() => changeGroup(g.id)} />
            {g.label}
          </label>
        ))}
      </fieldset>

      <div class="sc-inputs">
        <label class="sc-field">
          <span>Tengo</span>
          <select value={system} onChange={(e) => setSystem((e.currentTarget as HTMLSelectElement).value as SizeSystem)}>
            {INPUT_SYSTEMS[group].map((s) => (
              <option key={s} value={s}>
                {SYSTEM_LABEL[s]}
              </option>
            ))}
          </select>
        </label>
        <label class="sc-field">
          <span>Valor</span>
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={raw}
            placeholder={`Por ejemplo, ${EXAMPLE[system]}`}
            aria-describedby="sc-msg"
            aria-invalid={!empty && !result}
            onInput={(e) => setRaw((e.currentTarget as HTMLInputElement).value)}
          />
        </label>
      </div>

      <div class="sc-out" aria-live="polite">
        {result ? (
          <>
            <dl class="sc-grid">
              <div>
                <dt>EU</dt>
                <dd>{formatSize(result.eu)}</dd>
              </div>
              <div>
                <dt>UK</dt>
                <dd>{result.uk}</dd>
              </div>
              <div>
                <dt>US</dt>
                <dd>{result.us}</dd>
              </div>
              <div>
                <dt>Pie</dt>
                <dd>
                  {formatSize(result.footCm)}
                  <small> cm</small>
                </dd>
              </div>
            </dl>
            <p id="sc-msg" class="sc-note">
              {result.eu % 1 !== 0
                ? 'Te sale media talla. Si la marca no tiene medias tallas, elige la mayor y ajusta con el cordón o una plantilla fina.'
                : 'Conversión orientativa: cada marca puede variar media talla. Mira siempre su guía de tallas.'}
            </p>
          </>
        ) : (
          <p id="sc-msg" class="sc-note sc-error">
            {empty
              ? `Escribe ${system === 'cm' ? 'el largo de tu pie en centímetros' : 'tu talla'}, por ejemplo ${EXAMPLE[system]}.`
              : `${raw} no parece ${system === 'cm' ? 'un largo de pie real' : `una talla ${system.toUpperCase()} real`} para ${group === 'infantil' ? 'niños' : group}. Revisa el número o cambia el sistema.`}
          </p>
        )}
      </div>
    </div>
  );
}
