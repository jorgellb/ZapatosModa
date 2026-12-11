/** Los 5 pasos para elegir calzado (spec 6.3 `steps/` y 6.4.4): portada y página pilar /pasos/. */
export type Step = { id: string; title: string; text: string; href: string; cta: string };

export const STEPS: readonly Step[] = [
  {
    id: 'medir',
    title: 'Mide tu pie',
    text: 'Por la tarde, de pie y con calcetín. Te damos tu talla en EU, UK y US.',
    href: '/herramientas/conversor-tallas/',
    cta: 'Medir ahora',
  },
  {
    id: 'pisada',
    title: 'Descubre tu pisada',
    text: 'Neutra, pronadora o supinadora, en un test de dos minutos.',
    href: '/herramientas/test-pisada/',
    cta: 'Hacer el test',
  },
  {
    id: 'uso',
    title: 'Define el uso',
    text: 'Ciudad, trabajo, running o una boda: cada ocasión pide otra suela.',
    href: '/pasos/#uso',
    cta: 'Ver ocasiones',
  },
  {
    id: 'colores',
    title: 'Elige tus colores',
    text: 'Combina con tu ropa y con tu colorimetría personal.',
    href: '/herramientas/colorimetria/',
    cta: 'Abrir la rueda',
  },
  {
    id: 'horma',
    title: 'Acierta con horma y material',
    text: 'Ancho, drop, piel o tejido técnico: lo que nadie te explica en la tienda.',
    href: '/tipos-de-horma/',
    cta: 'Leer la guía',
  },
];
