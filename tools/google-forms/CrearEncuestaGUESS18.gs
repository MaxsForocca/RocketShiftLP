/**
 * RocketShift — Generador de la encuesta GUESS-18 en Google Forms.
 *
 * Crea:
 *   1. Un Google Form con consentimiento, datos del participante, los 18 ítems de GUESS-18
 *      (escala Likert 1–7) y preguntas abiertas.
 *   2. Una hoja de cálculo vinculada con tres pestañas:
 *        - "Respuestas": respuestas crudas (la llena Google Forms).
 *        - "Puntajes":   puntaje por dimensión y total de cada participante (con el ítem inverso ya corregido).
 *        - "Resumen":    promedio, desviación estándar, mínimo y máximo por dimensión.
 *
 * Uso: ver README.md en esta misma carpeta.
 *
 * Fuente de los ítems y las reglas de puntuación:
 *   Keebler, J. R., Shelstad, W. J., Smith, D. C., Chaparro, B. S. y Phan, M. H. (2020).
 *   Validation of the GUESS-18: A Short Version of the Game User Experience Satisfaction Scale (GUESS).
 *   Journal of Usability Studies, 16(1), 49–62.
 *
 * - Cada dimensión = promedio de sus 2 ítems.
 * - Total = suma de las dimensiones (9 a 63 con las 9 dimensiones; 8 a 56 sin Conectividad social).
 * - "Me siento aburrido/a mientras juego" se puntúa al revés: (8 − respuesta).
 *
 * IMPORTANTE: la traducción al español es nuestra; la versión validada del instrumento está en inglés.
 */

// ───────────────────────────── Configuración ─────────────────────────────

const CONFIG = {
  titulo: 'RocketShift — Encuesta de experiencia de juego (GUESS-18)',
  versionJuego: '0.1.0',
  /** Niveles del juego (pregunta "¿Hasta qué nivel llegaste?"). */
  niveles: 3,
  /**
   * RocketShift es de un solo jugador. Los autores de GUESS permiten omitir dimensiones que no
   * aplican al juego. Ponlo en false para quitar los 2 ítems de Conectividad social.
   */
  incluirConectividadSocial: false,
  /** Muestra el enunciado original en inglés debajo de cada ítem. */
  mostrarTextoOriginal: false,
  /** Mezcla el orden de las preguntas (el paper lo permite). Afecta a todas las secciones del formulario. */
  aleatorizarPreguntas: false,
};

const ESCALA = {
  min: 1,
  max: 7,
  etiquetaMin: 'Totalmente en desacuerdo',
  etiquetaMax: 'Totalmente de acuerdo',
};

const DIMENSIONES = [
  {
    nombre: 'Usabilidad / Jugabilidad',
    items: [
      { es: 'Los controles del juego me parecen sencillos.', en: 'I find the controls of the game to be straightforward.' },
      { es: 'La interfaz del juego me parece fácil de navegar.', en: "I find the game's interface to be easy to navigate." },
    ],
  },
  {
    nombre: 'Narrativa',
    items: [
      { es: 'La historia del juego me atrapa desde el principio.', en: "I am captivated by the game's story from the beginning." },
      { es: 'Disfruto la fantasía o la historia que ofrece el juego.', en: 'I enjoy the fantasy or story provided by the game.' },
    ],
  },
  {
    nombre: 'Inmersión',
    items: [
      { es: 'Me siento desconectado/a del mundo exterior mientras juego.', en: 'I feel detached from the outside world while playing the game.' },
      { es: 'Mientras juego, no me interesa revisar lo que pasa en el mundo real.', en: 'I do not care to check events that are happening in the real world during the game.' },
    ],
  },
  {
    nombre: 'Disfrute',
    items: [
      { es: 'Creo que el juego es divertido.', en: 'I think the game is fun.' },
      { es: 'Me siento aburrido/a mientras juego.', en: 'I feel bored while playing the game.', inverso: true },
    ],
  },
  {
    nombre: 'Libertad creativa',
    items: [
      { es: 'Siento que el juego me permite ser imaginativo/a.', en: 'I feel the game allows me to be imaginative.' },
      { es: 'Me siento creativo/a mientras juego.', en: 'I feel creative while playing the game.' },
    ],
  },
  {
    nombre: 'Estética del audio',
    items: [
      { es: 'Disfruto los efectos de sonido del juego.', en: 'I enjoy the sound effects in the game.' },
      { es: 'Siento que el audio del juego (efectos de sonido, música) mejora mi experiencia de juego.', en: "I feel the game's audio (e.g., sound effects, music) enhances my gaming experience." },
    ],
  },
  {
    nombre: 'Gratificación personal',
    items: [
      { es: 'Estoy muy concentrado/a en mi propio desempeño mientras juego.', en: 'I am very focused on my own performance while playing the game.' },
      { es: 'Quiero hacerlo lo mejor posible durante el juego.', en: 'I want to do as well as possible during the game.' },
    ],
  },
  {
    nombre: 'Conectividad social',
    social: true,
    items: [
      { es: 'Considero que el juego favorece la interacción social (por ejemplo, chat) entre jugadores.', en: 'I find the game supports social interaction (e.g., chat) between players.' },
      { es: 'Me gusta jugar este juego con otros jugadores.', en: 'I like to play this game with other players.' },
    ],
  },
  {
    nombre: 'Estética visual',
    items: [
      { es: 'Disfruto los gráficos del juego.', en: "I enjoy the game's graphics." },
      { es: 'Creo que el juego es visualmente atractivo.', en: 'I think the game is visually appealing.' },
    ],
  },
];

// ───────────────────────────── Punto de entrada ─────────────────────────────

/** Ejecuta esta función. Crea el formulario y la hoja de cálculo, y muestra los enlaces en el registro. */
function crearEncuesta() {
  const dimensiones = DIMENSIONES.filter((d) => CONFIG.incluirConectividadSocial || !d.social);

  const form = FormApp.create(CONFIG.titulo);
  form
    .setDescription(
      'Gracias por jugar RocketShift. Esta encuesta mide tu experiencia con el juego y toma de 3 a 5 minutos.\n' +
        'Es anónima: no pedimos tu nombre ni tu correo. Tus respuestas se usarán solo con fines académicos.',
    )
    .setProgressBar(true)
    .setCollectEmail(false)
    .setAllowResponseEdits(false)
    .setShowLinkToRespondAgain(false)
    .setShuffleQuestions(CONFIG.aleatorizarPreguntas)
    .setConfirmationMessage('¡Gracias por tu tiempo! Tus respuestas nos ayudan a mejorar RocketShift.');
  intentar(() => form.setRequireLogin(false)); // solo existe en cuentas de Google Workspace

  // 1. Consentimiento
  const consentimiento = form.addMultipleChoiceItem();
  consentimiento
    .setTitle('¿Aceptas participar en esta encuesta?')
    .setHelpText('Tu participación es voluntaria y anónima. Puedes dejar de responder en cualquier momento.')
    .setChoices([
      consentimiento.createChoice('Sí, acepto participar', FormApp.PageNavigationType.CONTINUE),
      consentimiento.createChoice('No acepto', FormApp.PageNavigationType.SUBMIT),
    ])
    .setRequired(true);

  // 2. Datos del participante
  form.addPageBreakItem().setTitle('Sobre ti');

  form
    .addTextItem()
    .setTitle('Edad')
    .setValidation(FormApp.createTextValidation().requireNumberBetween(10, 99).setHelpText('Escribe tu edad en números.').build())
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle('Género')
    .setChoiceValues(['Mujer', 'Hombre', 'No binario', 'Prefiero no decirlo'])
    .showOtherOption(true)
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle('¿Con qué frecuencia juegas videojuegos?')
    .setChoiceValues(['Todos los días', 'Varias veces por semana', 'Algunas veces al mes', 'Casi nunca'])
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle('¿Cuánto tiempo jugaste RocketShift?')
    .setChoiceValues(['Menos de 15 minutos', 'De 15 a 30 minutos', 'De 30 a 60 minutos', 'Más de 1 hora'])
    .setRequired(true);

  const niveles = Array.from({ length: CONFIG.niveles }, (_, i) => `Nivel ${i + 1}`).concat(`Completé los ${CONFIG.niveles} niveles`);
  form.addListItem().setTitle('¿Hasta qué nivel llegaste?').setChoiceValues(niveles).setRequired(true);

  form
    .addTextItem()
    .setTitle('Versión del juego')
    .setHelpText(`Aparece en la página de descarga. La versión actual es ${CONFIG.versionJuego}. Si no la sabes, déjalo en blanco.`);

  // 3. GUESS-18
  form
    .addPageBreakItem()
    .setTitle('Tu experiencia con RocketShift')
    .setHelpText(
      `Indica qué tan de acuerdo estás con cada afirmación, de ${ESCALA.min} (${ESCALA.etiquetaMin.toLowerCase()}) ` +
        `a ${ESCALA.max} (${ESCALA.etiquetaMax.toLowerCase()}). No hay respuestas correctas o incorrectas.`,
    );

  dimensiones.forEach((d) =>
    d.items.forEach((item) => {
      const pregunta = form
        .addScaleItem()
        .setTitle(item.es)
        .setBounds(ESCALA.min, ESCALA.max)
        .setLabels(ESCALA.etiquetaMin, ESCALA.etiquetaMax)
        .setRequired(true);
      if (CONFIG.mostrarTextoOriginal) pregunta.setHelpText(item.en);
    }),
  );

  // 4. Valoración general y comentarios
  form.addPageBreakItem().setTitle('Para terminar');

  form
    .addScaleItem()
    .setTitle('En general, ¿qué tan satisfecho/a estás con RocketShift?')
    .setBounds(ESCALA.min, ESCALA.max)
    .setLabels('Nada satisfecho/a', 'Muy satisfecho/a')
    .setRequired(true);

  form.addParagraphTextItem().setTitle('¿Qué fue lo que más te gustó del juego?');
  form.addParagraphTextItem().setTitle('¿Qué mejorarías o qué te resultó difícil?');
  form.addParagraphTextItem().setTitle('¿Encontraste algún error (bug)? Cuéntanos qué pasó y en qué nivel.');

  intentar(() => form.setPublished(true)); // formularios creados por script pueden quedar sin publicar
  form.setAcceptingResponses(true);

  // 5. Hoja de cálculo con puntajes
  const hoja = crearHojaDePuntajes(form, dimensiones);

  PropertiesService.getScriptProperties().setProperties({ formId: form.getId(), hojaId: hoja.getId() });
  mostrarEnlaces();
}

/** Vuelve a mostrar los enlaces del último formulario creado. */
function mostrarEnlaces() {
  const props = PropertiesService.getScriptProperties();
  const formId = props.getProperty('formId');
  if (!formId) throw new Error('Todavía no se ha creado ningún formulario. Ejecuta crearEncuesta primero.');
  const form = FormApp.openById(formId);
  const publicado = form.getPublishedUrl();
  const hoja = SpreadsheetApp.openById(props.getProperty('hojaId'));

  Logger.log('──────── RocketShift · GUESS-18 ────────');
  Logger.log('Editar formulario:   %s', form.getEditUrl());
  Logger.log('Enlace público:      %s', publicado);
  Logger.log('  → Pega este enlace en landing/src/config.ts (survey.formUrl)');
  Logger.log('Hoja de respuestas:  %s', hoja.getUrl());
}

// ───────────────────────────── Hoja de cálculo ─────────────────────────────

function crearHojaDePuntajes(form, dimensiones) {
  const ss = SpreadsheetApp.create(`${CONFIG.titulo} (respuestas)`);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();

  // La pestaña de respuestas la crea Google Forms; su nombre depende del idioma de la cuenta.
  let respuestas = null;
  for (let intento = 0; intento < 10 && !respuestas; intento++) {
    respuestas = SpreadsheetApp.openById(ss.getId()).getSheets().find((s) => s.getFormUrl()) || null;
    if (!respuestas) Utilities.sleep(1000);
  }
  if (!respuestas) throw new Error('No se encontró la pestaña de respuestas del formulario.');
  respuestas.setName('Respuestas');
  ss.getSheets().filter((s) => s.getSheetId() !== respuestas.getSheetId()).forEach((s) => ss.deleteSheet(s));

  // Columna de cada pregunta: A = marca temporal, luego las preguntas en el orden del formulario.
  const sinRespuesta = [FormApp.ItemType.PAGE_BREAK, FormApp.ItemType.SECTION_HEADER, FormApp.ItemType.IMAGE, FormApp.ItemType.VIDEO];
  const columnaDe = {};
  form
    .getItems()
    .filter((it) => sinRespuesta.indexOf(it.getType()) === -1)
    .forEach((it, i) => (columnaDe[it.getTitle()] = letraColumna(i + 2)));

  const ref = (titulo) => {
    const col = columnaDe[titulo];
    if (!col) throw new Error(`No se encontró la columna de: ${titulo}`);
    return `Respuestas!${col}2:${col}`;
  };
  const valor = (item) => (item.inverso ? `(${ESCALA.max + 1}-${ref(item.es)})` : ref(item.es));

  // Pestaña "Puntajes"
  const puntajes = ss.insertSheet('Puntajes');
  const encabezados = ['Marca temporal'].concat(dimensiones.map((d) => d.nombre), ['Total GUESS-18']);
  puntajes.getRange(1, 1, 1, encabezados.length).setValues([encabezados]).setFontWeight('bold');

  const formulas = ['=ARRAYFORMULA(IF(Respuestas!A2:A="",,Respuestas!A2:A))'];
  dimensiones.forEach((d) => {
    const suma = d.items.map(valor).join('+');
    formulas.push(`=ARRAYFORMULA(IF(Respuestas!A2:A="",,(${suma})/${d.items.length}))`);
  });
  const sumaDimensiones = dimensiones.map((_, i) => `${letraColumna(i + 2)}2:${letraColumna(i + 2)}`).join('+');
  formulas.push(`=ARRAYFORMULA(IF(A2:A="",,${sumaDimensiones}))`);
  puntajes.getRange(2, 1, 1, formulas.length).setFormulas([formulas]);
  puntajes.getRange('B2:' + letraColumna(formulas.length)).setNumberFormat('0.00');
  puntajes.setFrozenRows(1);
  puntajes.autoResizeColumns(1, encabezados.length);

  // Pestaña "Resumen"
  const resumen = ss.insertSheet('Resumen');
  const filas = [['Dimensión', 'Promedio', 'Desv. estándar', 'Mínimo', 'Máximo', 'Rango posible']];
  encabezados.slice(1).forEach((nombre, i) => {
    const col = letraColumna(i + 2);
    const rango = `Puntajes!${col}2:${col}`;
    const esTotal = i === dimensiones.length;
    filas.push([
      nombre,
      `=IFERROR(AVERAGE(${rango}),"—")`,
      `=IFERROR(STDEV(${rango}),"—")`,
      `=IFERROR(MIN(${rango}),"—")`,
      `=IFERROR(MAX(${rango}),"—")`,
      esTotal ? `${dimensiones.length * ESCALA.min} – ${dimensiones.length * ESCALA.max}` : `${ESCALA.min} – ${ESCALA.max}`,
    ]);
  });
  filas.push(['Participantes', '=COUNTA(Puntajes!A2:A)', '', '', '', '']);
  resumen.getRange(1, 1, filas.length, filas[0].length).setValues(filas);
  resumen.getRange(1, 1, 1, filas[0].length).setFontWeight('bold');
  resumen.getRange(2, 2, filas.length - 2, 4).setNumberFormat('0.00');
  resumen.getRange(filas.length - 1, 1, 1, filas[0].length).setFontWeight('bold'); // fila del total
  resumen.autoResizeColumns(1, filas[0].length);

  ss.setActiveSheet(resumen);
  ss.moveActiveSheet(1);
  return ss;
}

// ───────────────────────────── Utilidades ─────────────────────────────

function letraColumna(n) {
  let s = '';
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function intentar(fn) {
  try {
    fn();
  } catch (e) {
    Logger.log('Aviso (no crítico): %s', e.message);
  }
}
