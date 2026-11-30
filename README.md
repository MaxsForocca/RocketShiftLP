# RocketShift — Landing

Página pública de RocketShift: presentación del juego, descarga de la build y encuesta de experiencia GUESS-18.

**Stack:** Astro 7 (sitio estático) · Tailwind CSS 4 · TypeScript · Vercel

## Desarrollo

Requiere Node.js 22.23 o superior (ver `engines` en `package.json`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/ localmente
npx astro check   # revisa tipos
```

## Qué editar en cada versión

Todo está en [`src/config.ts`](src/config.ts):

| Campo | Para qué |
|---|---|
| `game.version` | Versión que se muestra en la página. Debe coincidir con Unity (Player Settings → Version) |
| `download.url` | Enlace al .zip en itch.io o GitHub Releases. Vacío = botón "Próximamente" |
| `download.size` | Tamaño del .zip, por ejemplo `350 MB` |
| `survey.formUrl` | Enlace público del Google Form (termina en `/viewform`). Vacío = botón "Próximamente" |
| `screenshots` | Capturas en `public/screenshots/`. Si la lista está vacía, la galería no aparece |
| `team.members` | Nombres que aparecen en el pie de página |

Para crear el Google Form automáticamente, sigue las instrucciones de [`tools/google-forms/README.md`](tools/google-forms/README.md).

## Estructura

```
src/
├── config.ts        ← datos y enlaces editables
├── layouts/Base.astro   (metadatos SEO, fondo de estrellas, Vercel Analytics)
├── components/      (Header, Hero, Features, Gallery, Controls, Download, Survey, Footer, Ship)
├── pages/index.astro
└── styles/global.css    (paleta de colores y utilidades: btn-*, card, section, eyebrow, kbd)
public/              (favicon y capturas)
tools/google-forms/  (Apps Script de la encuesta; no forma parte del sitio)
```

## Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. En Vercel: **Add New → Project**, importa el repositorio. Vercel detecta Astro solo (build `npm run build`, salida `dist`).
3. Si el repositorio contiene más que esta carpeta, configura **Root Directory = `landing`**.
4. Activa **Analytics** en el panel del proyecto para medir las visitas.
5. Cada push a `main` publica la página, y cada PR genera una vista previa.

Si el dominio final no es `rocketshift.vercel.app`, actualiza `site.url` en `src/config.ts`.
