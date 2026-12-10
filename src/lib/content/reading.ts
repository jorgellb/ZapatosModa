const WORDS_PER_MINUTE = 200;

/** Minutos de lectura de un cuerpo MDX: quita etiquetas y URLs de enlaces antes de contar palabras. */
export function readingMinutes(body: string): number {
  const text = body
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ' ')
    .replace(/[#*_>`[\]-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
