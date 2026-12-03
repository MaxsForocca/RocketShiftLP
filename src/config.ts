/**
 * Configuración central de la landing de RocketShift.
 * Todo enlace o dato que cambie entre versiones del juego vive aquí.
 * Si un enlace está vacío (''), la landing muestra el botón como "Próximamente".
 */
import type { ImageMetadata } from 'astro';

// Capturas del juego (src/assets/screenshots). Astro las optimiza a WebP al compilar.
import capNivel1 from './assets/screenshots/nivel1-estacion.jpg';
import capNivel2 from './assets/screenshots/nivel2-desierto.jpg';
import capNivel3 from './assets/screenshots/nivel3-bosque.jpg';
import capCompuerta from './assets/screenshots/nivel2-compuerta.jpg';

// Modelos del juego renderizados con fondo transparente (src/assets/renders)
import renderDron from './assets/renders/dron.png';
import renderMeteorito from './assets/renders/meteorito-naranja-2.png';
import renderLanzamisiles from './assets/renders/lanzamisiles.png';

export const LEVELS = 3;

export const site = {
  name: 'RocketShift',
  tagline: 'Pilota tu nave por una estación orbital, un desierto rojo y un bosque de cristal hasta aterrizar en la base.',
  description:
    `RocketShift es un juego de naves en 2.5D hecho en Unity: ${LEVELS} niveles, drones, torretas láser, misiles y una nave que cambia de tamaño. Descárgalo gratis y ayúdanos respondiendo la encuesta de experiencia GUESS-18.`,
  /** URL pública final (Vercel). Se usa para metadatos y redes sociales. */
  url: 'https://rocket-shift-lp.vercel.app',
  lang: 'es',
};

export const game = {
  /** Debe coincidir con PlayerSettings > Version del proyecto de Unity. */
  version: '0.1.0',
  levels: LEVELS,
  engine: 'Unity 6',
};

export const download = {
  /** Enlace directo a la build (.zip). Vacío = "Próximamente". */
  url: 'https://zv3qd8agdn.ufs.sh/f/SoWQh9NVkP2t3TMLhmVSb5ChPjiFJH81kOlYTpezL4g7rRMI',
  /** Dónde está alojado el archivo (solo texto informativo). Vacío = no se muestra. */
  host: 'UploadThing',
  platform: 'Windows 10/11 (64 bits)',
  /** Tamaño aproximado del .zip, p. ej. '350 MB'. Vacío = no se muestra. */
  size: '67 MB',
  /** Carpeta que aparece al extraer el .zip. */
  folder: 'Rocket Shift v0.1.0',
  /** Debe coincidir con el .exe de la build (productName de Unity). */
  executable: 'Rocket Shift.exe',
};

/**
 * RocketShift XR: app Android con realidad aumentada (proyecto RocketShiftXR, opción secundaria de descarga).
 * Desbloquea el Sector Infinito al escanear el menú principal del juego de PC.
 */
export const xr = {
  name: 'RocketShift XR',
  /** Enlace al APK. Vacío = "Próximamente". */
  url: 'https://drive.google.com/file/d/1AvAEIPHtOUeXqPM_ucL99O4wTUqFL9Np/view?usp=sharing',
  /** Dónde está alojado el APK (solo texto informativo). Vacío = no se muestra. */
  host: 'Google Drive',
  /** Debe coincidir con PlayerSettings > Version del proyecto RocketShiftXR. */
  version: '1.0.0',
  /** Minimum API Level 29 = Android 10. */
  platform: 'Android 10 o superior',
  /** Tamaño aproximado del APK, p. ej. '100 MB'. Vacío = no se muestra. */
  size: '',
};

export const survey = {
  /** Enlace público del Google Form (termina en /viewform). Vacío = "Próximamente". */
  formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScfZS11tTmCOwMaVlFmYB6xbk5ZB8PG-8cHDUS4oFH27mhLlg/viewform',
  /** Debe coincidir con incluirConectividadSocial del Apps Script (RocketShift es de un jugador). */
  includeSocial: false,
  /** Duración aproximada según el paper de GUESS-18. */
  minutes: '3–5',
};

/** Enlace para incrustar el formulario: misma URL con ?embedded=true. */
export const surveyEmbedUrl = survey.formUrl
  ? `${survey.formUrl.split('?')[0]}?embedded=true`
  : '';

/**
 * Niveles del juego (sección "Niveles"). Debe coincidir con las escenas Nivel1..Nivel3.
 * `threat` es un modelo del juego que se superpone a la captura.
 */
export const levels: {
  number: number;
  name: string;
  text: string;
  tags: string[];
  image: ImageMetadata;
  alt: string;
  threat: { image: ImageMetadata; alt: string };
}[] = [
  {
    number: 1,
    name: 'Estación orbital',
    text: 'Despega desde el hangar y cruza la estación mientras un enjambre de drones patrulla los pasillos.',
    tags: ['Drones en enjambre', 'Impulso'],
    image: capNivel1,
    alt: 'La nave del jugador dentro de una estación espacial, con un platillo y drones esféricos delante',
    threat: { image: renderDron, alt: '' },
  },
  {
    number: 2,
    name: 'Desierto rojo',
    text: 'Sobrevuela una base en un planeta rojo. Encoge la nave para pasar por compuertas y túneles estrechos.',
    tags: ['Cambio de escala', 'Túneles'],
    image: capNivel2,
    alt: 'La nave sobre un desierto rojo junto a una antena parabólica, una torre de control y la plataforma de salida',
    threat: { image: renderMeteorito, alt: '' },
  },
  {
    number: 3,
    name: 'Bosque de cristal',
    text: 'Atraviesa un bosque helado vigilado por torretas láser que te siguen y un lanzamisiles con misiles guiados.',
    tags: ['Torretas láser', 'Misiles'],
    image: capNivel3,
    alt: 'Una torreta disparando un láser rojo a la nave en un bosque de cristales azules',
    threat: { image: renderLanzamisiles, alt: '' },
  },
];

/** Captura que ilustra la mecánica de escala (sección "Mecánicas"). */
export const scaleShot = {
  image: capCompuerta,
  alt: 'La nave en tamaño pequeño entrando por la abertura estrecha de una compuerta en el desierto rojo',
};

export const team = {
  name: 'Two Cats',
  /** Integrantes (opcional). Si la lista está vacía, solo se muestra el nombre del equipo. */
  members: [] as string[],
  context: 'Proyecto académico de desarrollo de videojuegos',
};
