const DATE_FMT = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Fecha en español ("1 de diciembre de 2026"). Las fechas del frontmatter son medianoche UTC. */
export const formatDate = (d: Date): string => DATE_FMT.format(d);
