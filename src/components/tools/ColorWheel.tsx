import { useState } from 'preact/hooks';
import { WHEEL, hslToHex, shoePicks } from '../../lib/tools/color';
import './tools.css';

const CX = 190;
const CY = 190;
const R_OUT = 172;
const R_IN = 96;
const GAP_DEG = 1.2;

const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (r: number, deg: number) => `${(CX + r * Math.cos(rad(deg))).toFixed(2)},${(CY + r * Math.sin(rad(deg))).toFixed(2)}`;

function wedgePath(i: number): string {
  const a0 = i * 30 - 90 - 15 + GAP_DEG;
  const a1 = i * 30 - 90 + 15 - GAP_DEG;
  return `M${pt(R_OUT, a0)} A${R_OUT},${R_OUT} 0 0 1 ${pt(R_OUT, a1)} L${pt(R_IN, a1)} A${R_IN},${R_IN} 0 0 0 ${pt(R_IN, a0)} Z`;
}

const offset = (i: number) => {
  const am = rad(i * 30 - 90);
  return `--tx:${(Math.cos(am) * 9).toFixed(1)}px;--ty:${(Math.sin(am) * 9).toFixed(1)}px`;
};

type Props = { initial?: number; uid?: string };

export default function ColorWheel({ initial = 4, uid = 'cw' }: Props) {
  const [garment, setGarment] = useState(initial);
  const [pick, setPick] = useState(0);
  const [pop, setPop] = useState(0);
  const picks = shoePicks(garment);
  const shoe = picks[pick];

  const chooseGarment = (i: number) => {
    setGarment((i + 12) % 12);
    setPick(0);
    setPop((n) => n + 1);
  };
  const choosePick = (i: number) => {
    setPick(i);
    setPop((n) => n + 1);
  };
  const onWedgeKey = (e: KeyboardEvent, i: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      chooseGarment(i);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = (i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : 11)) % 12;
      chooseGarment(next);
      const svg = (e.currentTarget as SVGElement).ownerSVGElement;
      (svg?.querySelector(`[data-wedge="${next}"]`) as SVGElement | null)?.focus();
    }
  };

  return (
    <div class="cw">
      <svg class="cw-wheel" viewBox="0 0 380 380" role="group" aria-label="Rueda de color: elige el color de tu prenda">
        <defs>
          <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#7EE0FF" />
            <stop offset=".5" stop-color="#FF9AD5" />
            <stop offset="1" stop-color="#FFD27A" />
          </linearGradient>
        </defs>
        <circle class="cw-ring" cx={CX} cy={CY} r="184" stroke={`url(#${uid}-ring)`} />
        {WHEEL.map((h, i) => (
          <path
            key={h.name}
            data-wedge={i}
            class={`cw-wedge${i === garment ? ' on' : ''}`}
            d={wedgePath(i)}
            fill={h.hex}
            style={offset(i)}
            tabIndex={i === garment ? 0 : -1}
            role="button"
            aria-pressed={i === garment}
            aria-label={`Prenda ${h.name}`}
            onClick={() => chooseGarment(i)}
            onKeyDown={(e) => onWedgeKey(e as unknown as KeyboardEvent, i)}
          />
        ))}
        <circle class="cw-hub" cx={CX} cy={CY} r="86" fill={hslToHex(WHEEL[garment].hue, 55, 62)} />
        <text class="cw-hub-label" x={CX} y="176" text-anchor="middle">
          Tu prenda
        </text>
        <text class="cw-hub-name" x={CX} y="210" text-anchor="middle">
          {WHEEL[garment].name}
        </text>
      </svg>

      <div class="cw-result">
        <div class={`cw-shoe${pop ? ' pop' : ''}`} key={pop} style={`--shoe:${shoe.hex}`}>
          <svg viewBox="60 140 420 200" aria-hidden="true">
            <g class="cw-burst">
              <circle cx="270" cy="250" r="90" />
              <circle cx="270" cy="250" r="120" />
            </g>
            <path
              class="cw-shoe-up"
              d="M80,318 C76,300 84,284 112,262 C140,252 160,246 176,242 C196,236 212,226 226,218 C252,204 276,188 296,178 C312,170 320,160 330,160 C340,162 346,176 352,182 C370,176 392,166 410,166 C432,170 448,184 452,200 C460,222 462,242 462,262 C462,284 458,302 452,318 Z"
              stroke="#160C29"
              stroke-width="2"
            />
            <path d="M84,300 C200,296 340,292 458,292 L452,318 C380,326 300,328 160,326 C118,325 92,322 80,318 Z" fill="#F4EEFF" stroke="#160C29" stroke-width="2" />
            <g stroke="#F4EEFF" stroke-width="3" stroke-linecap="round" opacity=".9">
              <line x1="232" y1="236" x2="252" y2="210" />
              <line x1="262" y1="222" x2="282" y2="196" />
              <line x1="292" y1="206" x2="312" y2="182" />
            </g>
            <path d="M120,276 C180,262 250,262 300,250" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round" />
          </svg>
          <p class="cw-shoe-cap">
            <span>{shoe.name}</span>
            <span>Zapatilla urbana</span>
          </p>
        </div>

        <div>
          <p class="cw-live" aria-live="polite">
            Con {WHEEL[garment].name}: {picks.map((p) => p.name.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' o $1')}.
          </p>
          <ul class="cw-picks">
            {picks.map((p, i) => (
              <li key={p.kind}>
                <button type="button" class={`cw-pick${i === pick ? ' on' : ''}`} aria-pressed={i === pick} onClick={() => choosePick(i)}>
                  <span class="cw-chip" style={`background:${p.hex}`} />
                  <span class="cw-pick-text">
                    <small>{p.label}</small>
                    <strong>{p.name}</strong>
                    <span>{p.why}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
