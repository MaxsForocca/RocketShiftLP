/**
 * Configuración central de la landing de RocketShift.
 * Todo enlace o dato que cambie entre versiones del juego vive aquí.
 * Si un enlace está vacío (''), la landing muestra el botón como "Próximamente".
 */

export const site = {
  name: 'RocketShift',
  tagline: 'Pilota tu nave entre meteoritos y agujeros negros hasta llegar a la base.',
  description:
    'RocketShift es un juego de naves en 2.5D hecho en Unity: 9 niveles, vuelo con inercia y un entorno espacial vivo. Descárgalo gratis y ayúdanos respondiendo la encuesta de experiencia GUESS-18.',
  /** URL pública final (Vercel). Se usa para metadatos y redes sociales. */
  url: 'https://rocketshift.vercel.app',
  lang: 'es',
};

export const game = {
  /** Debe coincidir con PlayerSettings > Version del proyecto de Unity. */
  version: '0.1.0',
  levels: 9,
  engine: 'Unity 6',
};

export const download = {
  /** Enlace a la build (.zip). itch.io o GitHub Releases. Vacío = "Próximamente". */
  url: '',
  /** 'itch.io' | 'GitHub Releases' (solo texto informativo). */
  host: 'itch.io',
  platform: 'Windows 10/11 (64 bits)',
  /** Tamaño aproximado del .zip, p. ej. '350 MB'. Vacío = no se muestra. */
  size: '',
  executable: 'RocketShift.exe',
};

export const survey = {
  /** Enlace público del Google Form (termina en /viewform). Vacío = "Próximamente". */
  formUrl: '',
  /** Duración aproximada según el paper de GUESS-18. */
  minutes: '3–5',
};

/** Enlace para incrustar el formulario: misma URL con ?embedded=true. */
export const surveyEmbedUrl = survey.formUrl
  ? `${survey.formUrl.split('?')[0]}?embedded=true`
  : '';

/** Capturas en /public/screenshots. Si la lista está vacía, la galería no se muestra. */
export const screenshots: { src: string; alt: string }[] = [
  // { src: '/screenshots/nivel1.webp', alt: 'La nave atravesando un campo de meteoritos en el nivel 1' },
];

export const team = {
  /** Nombres que aparecen en el pie de página. */
  members: [] as string[],
  context: 'Proyecto académico de desarrollo de videojuegos',
};
