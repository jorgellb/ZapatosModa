import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const WIDTH = 1200;
const HEIGHT = 630;

// Satori no admite fuentes variables con ejes: usamos los WOFF estáticos de fontsource.
const fontPath = (pkg: string, file: string) => join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file);
let fontsPromise: ReturnType<typeof loadFonts> | undefined;
async function loadFonts() {
  const [display, body] = await Promise.all([
    readFile(fontPath('anybody', 'anybody-latin-800-normal.woff')),
    readFile(fontPath('geist', 'geist-latin-400-normal.woff')),
  ]);
  return [
    { name: 'Anybody', data: display, weight: 800 as const, style: 'normal' as const },
    { name: 'Geist', data: body, weight: 400 as const, style: 'normal' as const },
  ];
}

const titleSize = (title: string): number => (title.length <= 50 ? 64 : title.length <= 70 ? 54 : 46);

const STAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 20 20"><path d="M0,-9 C1,-2 2,-1 9,0 C2,1 1,2 0,9 C-1,2 -2,1 -9,0 C-2,-1 -1,-2 0,-9Z" fill="#F2C46D"/></svg>',
  );

type El = { type: string; props: Record<string, unknown> & { style?: Record<string, unknown>; children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): El => ({
  type,
  props: { style, children, ...extra },
});

type OgInput = { title: string; eyebrow: string };

/** SVG de la imagen OG (1200×630). Separado del PNG para poder comprobar el maquetado. */
export async function renderOgSvg(input: OgInput): Promise<string> {
  fontsPromise ??= loadFonts();
  const fonts = await fontsPromise;

  const tree = h(
    'div',
    {
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      backgroundColor: '#160C29',
      backgroundImage:
        'radial-gradient(circle at 82% 18%, rgba(182,156,255,0.38), transparent 45%), radial-gradient(circle at 95% 85%, rgba(255,154,213,0.22), transparent 40%), radial-gradient(circle at 60% 0%, rgba(126,224,255,0.18), transparent 40%)',
      color: '#F4EEFF',
      fontFamily: 'Geist',
    },
    [
      h('div', { display: 'flex', alignItems: 'center', gap: 16 }, [
        h('img', { width: 34, height: 34 }, undefined, { src: STAR, width: 34, height: 34 }),
        h('div', { fontSize: 22, letterSpacing: 5, textTransform: 'uppercase', color: '#F2C46D' }, input.eyebrow),
      ]),
      h(
        'div',
        {
          display: 'block',
          fontFamily: 'Anybody',
          fontSize: titleSize(input.title),
          lineHeight: 1.05,
          letterSpacing: -1,
          maxWidth: 980,
          lineClamp: 3,
        },
        input.title,
      ),
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 24, color: '#B7A9D6' }, [
        h('div', { display: 'flex' }, 'zapatosmoda.org'),
        h('div', {
          display: 'flex',
          width: 220,
          height: 6,
          borderRadius: 3,
          backgroundImage: 'linear-gradient(90deg, #7EE0FF, #B69CFF, #FF9AD5, #FFD27A)',
        }),
      ]),
    ],
  );

  return satori(tree as Parameters<typeof satori>[0], { width: WIDTH, height: HEIGHT, fonts });
}

/** Imagen OG de 1200×630 en PNG con la identidad de la web. */
export async function renderOgImage(input: OgInput): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await renderOgSvg(input);
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();
  return new Uint8Array(png);
}
