# Portafolio — Carlos Alexis Betancourt Matamoros

Sitio estático (HTML + CSS + JavaScript puro), sin frameworks ni dependencias de pago, en inglés y español.

**Publicado en:** <https://carlosbetancourt398-cyber.github.io/>
(repositorio `carlosbetancourt398-cyber/carlosbetancourt398-cyber.github.io`, publicado con GitHub Pages desde la rama `main`).

## Estructura

```
portafolio-web/
├── index.html                 ← página (y meta tags para LinkedIn, escritos a mano)
├── content/
│   ├── site.en.js             ← textos del sitio en inglés
│   ├── site.es.js             ← textos del sitio en español
│   ├── projects.en.js         ← proyectos en inglés
│   └── projects.es.js         ← proyectos en español
├── assets/
│   ├── css/styles.css         ← diseño
│   ├── js/main.js             ← lógica y selector de idioma (normalmente no hace falta tocarlo)
│   ├── img/
│   │   ├── favicon.svg
│   │   ├── og-image.jpg       ← imagen que aparece al compartir el enlace (1200×630)
│   │   └── proyecto-1/        ← capturas del dashboard (grande + miniatura)
│   ├── docs/                  ← PDF del análisis y archivo .pbix
│   └── cv/Carlos-Betancourt-CV.pdf
└── .nojekyll                  ← necesario para GitHub Pages; no lo borres
```

Para verlo en tu computadora, haz doble clic en `index.html`. Funciona sin servidor.

## Idiomas

- El botón **EN / ES** del encabezado cambia el idioma, y el sitio recuerda la elección.
- La primera vez, el sitio elige el idioma según el navegador del visitante (español si lo tiene en español; si no, inglés).
- Para compartir un idioma concreto, agrega `?lang=en` o `?lang=es` al enlace, por ejemplo:
  - `https://carlosbetancourt398-cyber.github.io/?lang=en` → para reclutadores internacionales
  - `https://carlosbetancourt398-cyber.github.io/?lang=es` → para empresas en Nicaragua
- Los textos de cada idioma están en su propio archivo (`.en.js` y `.es.js`). Tienen las mismas claves; solo cambian los textos entre comillas.
- El `<title>` y los meta tags de `index.html` (la vista previa de LinkedIn) están en inglés, porque LinkedIn no ejecuta JavaScript.

## Actualizar el sitio

**Lo más fácil:** pídeselo a Claude. Él edita los archivos y los publica.

**A mano, desde GitHub:** entra al repositorio, abre el archivo, haz clic en el lápiz ✏️, edítalo y luego haz clic en **Commit changes**. Para reemplazar el CV, imágenes o PDFs, usa **Add file → Upload files** dentro de la carpeta correspondiente y sube el archivo con el mismo nombre. El sitio se actualiza solo en uno o dos minutos.

## Agregar un proyecto nuevo (sin tocar el diseño)

1. Crea la carpeta `assets/img/proyecto-2/` y pon dentro tus capturas. Lo ideal son JPG de unos 1800 px de ancho y una miniatura de unos 900 px.
2. Pon el PDF o el `.pbix` en `assets/docs/`.
3. En `content/projects.en.js`, copia el bloque completo del proyecto (desde `{` hasta `}`), pégalo después del primero separado por una coma, y cambia los textos y las rutas.
4. Haz lo mismo en `content/projects.es.js`, con los textos en español.
5. Si dejas un campo vacío (por ejemplo `findings: []`), esa sección simplemente no aparece.

## Vista previa en LinkedIn

Las etiquetas `og:image`, `og:url` y `canonical` de `index.html` ya apuntan a `https://carlosbetancourt398-cyber.github.io/`. Si algún día cambia la dirección del sitio, actualízalas.

Para refrescar la vista previa, pega el enlace en el Post Inspector de LinkedIn: <https://www.linkedin.com/post-inspector/>.

## Insertar el reporte interactivo de Power BI ("Publish to web")

> ⚠️ "Publish to web" hace el reporte **público** para cualquier persona en internet. Úsalo solo con datos ficticios, como los de NovaHogar. Además requiere una cuenta de trabajo o estudiante de Power BI (la cuenta personal de Gmail no sirve) y puede estar desactivado por el administrador de tu universidad.

1. Publica el `.pbix` desde Power BI Desktop: **Inicio → Publicar → Mi área de trabajo**.
2. En <https://app.powerbi.com>, abre el reporte y ve a **Archivo → Insertar informe → Publicar en web (público)**.
3. Copia el enlace que empieza con `https://app.powerbi.com/view?r=...`.
4. Pégalo en `embed: ""`, dentro de `links`, tanto en `projects.en.js` como en `projects.es.js`. El sitio mostrará automáticamente el bloque del reporte interactivo.
