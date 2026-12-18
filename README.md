# Portafolio — Carlos Betancourt Matamoros

Sitio estático (HTML + CSS + JavaScript puro), sin frameworks ni dependencias de pago.

## Estructura

```
portafolio-web/
├── index.html                 ← página (y meta tags para LinkedIn)
├── content/
│   ├── site.js                ← TODOS los textos del sitio (para traducir, edita aquí)
│   └── projects.js            ← lista de proyectos (para agregar uno nuevo, edita aquí)
├── assets/
│   ├── css/styles.css         ← diseño
│   ├── js/main.js             ← lógica (normalmente no hace falta tocarlo)
│   ├── img/
│   │   ├── favicon.svg
│   │   ├── og-image.jpg       ← imagen que aparece al compartir el enlace (1200×630)
│   │   └── proyecto-1/        ← capturas del dashboard (grande + miniatura)
│   ├── docs/
│   │   ├── novahogar-bi-report.pdf
│   │   └── novahogar-dashboard.pbix
│   └── cv/
│       └── (aquí va Carlos-Betancourt-CV.pdf)
└── .nojekyll                  ← necesario para GitHub Pages; no lo borres
```

Para verlo en tu computadora, haz doble clic en `index.html`. Funciona sin servidor.

---

## 1. Antes de publicar

1. Copia tu CV a `assets/cv/` con el nombre exacto **`Carlos-Betancourt-CV.pdf`**.
2. Revisa los textos en `content/site.js` y `content/projects.js`.

## 2. Publicar GRATIS en GitHub Pages (sin usar la terminal)

1. Crea una cuenta en <https://github.com> si no tienes una. Elige bien tu **nombre de usuario**, porque formará parte de tu enlace.
2. Arriba a la derecha, haz clic en **+ → New repository**.
   - **Repository name:** `portfolio` (o, si quieres que el enlace sea solo `https://TU-USUARIO.github.io/`, ponle exactamente `TU-USUARIO.github.io`).
   - Marca **Public**.
   - Haz clic en **Create repository**.
3. En la página del repositorio nuevo, haz clic en el enlace **"uploading an existing file"**.
4. Abre la carpeta `portafolio-web` en el Explorador de Windows, **selecciona todo su contenido** (no la carpeta, sino lo que hay dentro: `index.html`, `assets`, `content`, `.nojekyll`, `README.md`) y arrástralo a la página de GitHub.
   - El archivo `.nojekyll` está oculto por empezar con punto. Si no lo ves, en el Explorador activa **Vista → Mostrar → Elementos ocultos**.
   - Se suben el PDF y el `.pbix` junto con todo lo demás. Pesan alrededor de 1.5 MB cada uno, muy por debajo del límite de GitHub (25 MB por archivo al subir desde la web).
5. Abajo, haz clic en **Commit changes**.
6. Ve a **Settings → Pages** (menú de la izquierda).
   - En **Source** elige **Deploy from a branch**.
   - En **Branch** elige **main** y la carpeta **/ (root)**, y luego **Save**.
7. Espera de 1 a 3 minutos y recarga. Arriba aparecerá: *"Your site is live at https://TU-USUARIO.github.io/portfolio/"*. Ese es tu enlace.

**Para actualizar algo después:** entra al repositorio, abre el archivo, haz clic en el lápiz ✏️ para editarlo, y luego en **Commit changes**. Para reemplazar imágenes o PDFs, usa **Add file → Upload files** y sube el archivo con el mismo nombre. El sitio se actualiza solo en un par de minutos.

### Alternativa: Netlify (todavía más rápido)

1. Entra a <https://app.netlify.com/drop>.
2. Arrastra la carpeta `portafolio-web` completa.
3. Te da un enlace al instante. Crea una cuenta gratuita para que no caduque, y en **Site configuration → Change site name** elige un nombre como `carlos-betancourt`.

## 3. Hacer que el enlace se vea bien en LinkedIn (¡importante!)

1. Abre `index.html` (en GitHub, con el lápiz ✏️).
2. Busca las dos veces que aparece `https://YOUR-SITE-URL/` y reemplázalas por tu enlace real, por ejemplo `https://tu-usuario.github.io/portfolio/`. Debe quedar así:
   ```html
   <meta property="og:image" content="https://tu-usuario.github.io/portfolio/assets/img/og-image.jpg">
   <meta property="og:url" content="https://tu-usuario.github.io/portfolio/">
   ```
3. Guarda los cambios y espera 2 minutos.
4. Pega tu enlace en el **Post Inspector** de LinkedIn (<https://www.linkedin.com/post-inspector/>) para comprobar la vista previa y refrescar la caché.

## 4. Agregar un proyecto nuevo (sin tocar el diseño)

1. Crea la carpeta `assets/img/proyecto-2/` y pon dentro tus capturas. Lo ideal es usar JPG de unos 1800 px de ancho y, además, una miniatura de unos 900 px.
2. Pon el PDF o el `.pbix` en `assets/docs/`.
3. En `content/projects.js`, copia el bloque completo del proyecto (desde `{` hasta `}`), pégalo después del primero separado por una coma, y cambia los textos y las rutas.
4. Si dejas un campo vacío (por ejemplo `findings: []`), esa sección simplemente no aparece.

El primer proyecto de la lista es el que se muestra primero.

## 5. Insertar el reporte interactivo de Power BI ("Publish to web")

> ⚠️ "Publish to web" hace el reporte **público** para cualquier persona en internet. Úsalo solo con datos ficticios, como los de NovaHogar. Además requiere una cuenta de trabajo o estudiante de Power BI (la cuenta personal de Gmail no sirve) y puede estar desactivado por el administrador de tu universidad.

1. Abre el `.pbix` en Power BI Desktop y haz clic en **Publicar** (Inicio → Publicar → Mi área de trabajo).
2. En <https://app.powerbi.com>, abre el reporte y ve a **Archivo → Insertar informe → Publicar en web (público)**.
3. Copia el **enlace** que empieza con `https://app.powerbi.com/view?r=...`.
4. Pégalo en `content/projects.js`, dentro de `links`:
   ```js
   embed: "https://app.powerbi.com/view?r=TU-CODIGO"
   ```
   El sitio mostrará automáticamente un bloque "Interactive report". En `index.html` también hay un bloque comentado, por si prefieres colocarlo a mano.

## 6. Traducir el sitio

Todos los textos visibles están en `content/site.js` y `content/projects.js`. Para tener una versión en español:

1. Duplica los archivos como `site.es.js` y `projects.es.js` y traduce solo los textos entre comillas.
2. Cambia `lang: "en"` por `lang: "es"`.
3. Crea una copia de `index.html` (por ejemplo `es/index.html`, ajustando las rutas) que cargue los archivos `.es.js`.
4. Traduce también a mano el `<title>` y los meta tags de esa copia.
