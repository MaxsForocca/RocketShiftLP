# Encuesta GUESS-18 en Google Forms

`CrearEncuestaGUESS18.gs` crea automáticamente el formulario de la encuesta y una hoja de cálculo que calcula los puntajes.

## Cómo usarlo (5 minutos)

1. Entra a <https://script.google.com> con la cuenta de Google que será dueña de la encuesta y haz clic en **Nuevo proyecto**.
2. Borra el contenido de `Código.gs` y pega todo el contenido de `CrearEncuestaGUESS18.gs`.
3. (Opcional) Ajusta el bloque `CONFIG` al inicio del archivo.
4. Elige la función **`crearEncuesta`** en la barra superior y haz clic en **Ejecutar**.
5. Autoriza los permisos. Google mostrará "Google no verificó esta app" porque el script es tuyo: haz clic en **Configuración avanzada → Ir a (proyecto)**.
6. Abre **Registro de ejecución**. Ahí aparecen tres enlaces: editar el formulario, el enlace público y la hoja de respuestas.
7. Copia el **enlace público** (termina en `/viewform`) en `landing/src/config.ts` → `survey.formUrl`.

Si después necesitas los enlaces otra vez, ejecuta `mostrarEnlaces`.

> Ejecuta `crearEncuesta` **solo una vez**. Cada ejecución crea un formulario y una hoja nuevos.

## Qué crea

**Formulario** (4 secciones):

| Sección | Contenido |
|---|---|
| 1. Consentimiento | Si la persona no acepta, el formulario se envía sin más preguntas |
| 2. Sobre ti | Edad, género, frecuencia de juego, tiempo jugado, nivel alcanzado y versión del juego |
| 3. GUESS-18 | 18 afirmaciones con escala del 1 (totalmente en desacuerdo) al 7 (totalmente de acuerdo) |
| 4. Para terminar | Satisfacción general (1–7), qué te gustó, qué mejorarías y errores encontrados |

**Hoja de cálculo**:

| Pestaña | Contenido |
|---|---|
| Resumen | Promedio, desviación estándar, mínimo y máximo de cada dimensión y del total, más el número de participantes |
| Puntajes | Puntaje de cada participante por dimensión y total |
| Respuestas | Respuestas crudas que llena Google Forms |

## Puntuación (Keebler et al., 2020)

- **Dimensión** = promedio de sus 2 ítems (de 1 a 7).
- **Total** = suma de las 9 dimensiones (de 9 a 63).
- El ítem *"Me siento aburrido/a mientras juego"* (Disfrute) se puntúa al revés: `8 − respuesta`. La hoja ya lo hace.

| Dimensión | Ítems |
|---|---|
| Usabilidad / Jugabilidad | Controles sencillos · Interfaz fácil de navegar |
| Narrativa | La historia me atrapa · Disfruto la fantasía o historia |
| Inmersión | Me desconecto del mundo exterior · No me interesa revisar el mundo real |
| Disfrute | El juego es divertido · Me aburro (**inverso**) |
| Libertad creativa | Me permite ser imaginativo/a · Me siento creativo/a |
| Estética del audio | Disfruto los efectos de sonido · El audio mejora mi experiencia |
| Gratificación personal | Concentrado/a en mi desempeño · Quiero hacerlo lo mejor posible |
| Conectividad social | Favorece la interacción social · Me gusta jugarlo con otros |
| Estética visual | Disfruto los gráficos · Es visualmente atractivo |

## Decisiones a tomar

- **Conectividad social:** RocketShift es de un solo jugador, así que estos 2 ítems tendrán puntajes bajos. Los autores de GUESS permiten omitir dimensiones que no aplican. Con `incluirConectividadSocial: false` quedan 16 ítems y el total va de 8 a 56. Si vas a comparar con otros estudios que usaron las 18 preguntas, déjalo en `true`.
- **Narrativa:** si el juego no tiene historia, estos ítems también saldrán bajos. Conviene mantenerlos: es una mejora que la encuesta puede justificar.
- **Traducción:** los ítems están traducidos por nosotros. La versión validada es la original en inglés. Si quieres mostrarla junto a cada pregunta, usa `mostrarTextoOriginal: true`.

## Cuidado al editar el formulario después

Las fórmulas de la pestaña **Puntajes** dependen del orden de las columnas en **Respuestas**. Si agregas, quitas o reordenas preguntas en el formulario, los puntajes dejarán de ser correctos. Para cambiar preguntas, modifica el script y crea un formulario nuevo.
