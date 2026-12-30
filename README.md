# A Route for Margarita 🌼

Una invitación interactiva, editorial y mobile-first hecha para Margarita. El recorrido tiene siete capítulos de la bienvenida a la pregunta final, con una margarita que florece, un mapa de dos paradas, un boleto para la cita y una canción dedicada.

Está construida con **React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + Motion + Lucide React**, sin backend, sin base de datos, sin analítica y sin peticiones a servicios externos: todo se sirve como sitio estático.

---

## Índice

1. [Inicio rápido](#inicio-rápido)
2. [Scripts disponibles](#scripts-disponibles)
3. [Estructura del proyecto](#estructura-del-proyecto)
4. [Guía de personalización](#guía-de-personalización)
   - [Textos, nombres y secciones](#1-textos-nombres-y-secciones)
   - [Foto de Salvador](#2-foto-de-salvador)
   - [Fotos de los destinos](#3-fotos-de-los-destinos)
   - [Música](#4-música)
   - [WhatsApp](#5-whatsapp)
   - [Paradas, lugares y tiempos](#6-paradas-lugares-y-tiempos)
   - [Boleto, pregunta final y respuestas](#7-boleto-pregunta-final-y-respuestas)
   - [Funciones opcionales y animaciones](#8-funciones-opcionales-y-animaciones)
5. [Despliegue](#despliegue)
6. [Compilación de producción](#compilación-de-producción)
7. [Accesibilidad y rendimiento](#accesibilidad-y-rendimiento)
8. [Notas y decisiones de diseño](#notas-y-decisiones-de-diseño)

---

## Inicio rápido

Requisitos: **Node.js 20.19+ o 22.12+** (recomendado 22 LTS) y npm.

```bash
npm install
npm run dev
```

Vite mostrará la URL local (normalmente `http://localhost:5173`). Abre esa dirección en el navegador; para probar en un teléfono de la misma red usa `npm run dev -- --host`.

---

## Scripts disponibles

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente. |
| `npm run build` | Comprueba tipos (`tsc -b`) y genera el sitio de producción en `dist/`. |
| `npm run preview` | Sirve `dist/` localmente para revisar la compilación final. |
| `npm run typecheck` | Solo comprobación de TypeScript (no genera la carpeta `dist/`). |
| `npm run lint` | ESLint 10 sobre todo el proyecto (TypeScript, React Hooks y Fast Refresh). |

Antes de publicar cualquier cambio conviene ejecutar `npm run lint && npm run build`.

---

## Estructura del proyecto

```text
.
├─ public/
│  ├─ audio/margarita-theme.mp3             # canción dedicada (se puede reemplazar)
│  ├─ favicon.svg
│  ├─ .nojekyll                            # evita el procesado Jekyll en GitHub Pages
│  └─ images/
│     ├─ profile/                          # retrato de Salvador en la polaroid
│     └─ destinations/
│        ├─ lunch/                          # foto de Simmer Garden e ilustración
│        └─ drinks/                         # foto de 1961 Los Naranjos e ilustración
├─ src/
│  ├─ App.tsx                              # composición de capítulos, bloqueo de scroll, música
│  ├─ main.tsx                             # fuentes autoalojadas, CSS y montaje de React
│  ├─ components/
│  │  ├─ animations/                       # AnimatedText, Reveal, ScrollIndicator, SectionTransition
│  │  ├─ botanical/                        # DaisyFlower, FloatingPetals, BotanicalSprig
│  │  ├─ common/                           # SectionLabel, HighlightedText, ScrollProgress, SmartImage
│  │  ├─ illustrations/                    # arte SVG de apoyo (mapa, retrato, paradas)
│  │  ├─ invitation/                       # AdventureTicket, FinalInvitation, InvitationAccepted,
│  │  │                                    # InvitationDeclined, MusicCue, MusicPlayer, Barcode, TravelStamp
│  │  └─ route/                            # RouteMap, RoutePath, RouteStop, DestinationGallery
│  ├─ config/invitation.config.ts          # ⭐ TODA la configuración editable vive aquí
│  ├─ hooks/                               # useAudioPlayer, useMediaQuery, useRoutePoints, useLockBodyScroll
│  ├─ sections/
│  │  ├─ Welcome/                          # 00 · Bienvenida
│  │  ├─ Introduction/                     # 01 · Hola, Margarita.
│  │  ├─ AboutMe/                          # 02 · Antes de continuar, déjame presentarme.
│  │  ├─ WhyMargarita/                     # 03 · Hay algo de ti que me llama la atención.
│  │  ├─ AdventureRoute/                   # 04 · Tengo una pequeña aventura en mente.
│  │  ├─ AdventureTicket/                  # 05 · Tu boleto para salir conmigo.
│  │  └─ FinalInvitation/                  # 06 · La pregunta (Sí / No)
│  ├─ styles/index.css                     # Tailwind v4, tokens de color, tipografías y animaciones CSS
│  ├─ types/invitation.ts                  # tipos del contrato de configuración
│  └─ utils/                               # assetUrl, cn, routeGeometry, whatsapp
├─ .github/workflows/deploy.yml            # despliegue automático a GitHub Pages
├─ eslint.config.js
├─ index.html
├─ vercel.json
└─ vite.config.ts
```

> `main.html` (archivo vacío que ya existía en la carpeta) se dejó intacto a propósito. La entrada de Vite es `index.html`.

---

## Guía de personalización

Casi todo se edita en **`src/config/invitation.config.ts`**. Las rutas de imágenes y audio son relativas a `public/` (por ejemplo `images/profile/salvador.jpg` corresponde a `public/images/profile/salvador.jpg`). El helper `assetUrl` las resuelve respetando la base de Vite, así que funcionan igual en local, en Vercel o en una subruta de GitHub Pages.

### 1. Textos, nombres y secciones

- Los nombres se configuran al principio del archivo con `recipientName` y `creatorName`. `recipientFullName` se muestra únicamente en la pregunta final.
- `meta.title`, `meta.description`, `meta.brand`, `meta.edition`: título de la pestaña, descripción para buscadores, marca de la cabecera y número de edición.
- Cada capítulo tiene su propio bloque: `welcome`, `intro`, `about`, `why`, `adventure`, `ticket`, `final`, `accepted`, `declined` y `footer`.
- En los títulos, el carácter `\n` marca un salto de línea editorial y el campo `emphasis` indica qué parte se resalta (cursiva, subrayado tipo marcador, color amarillo…). Por ejemplo:

  ```ts
  title: `Hola,\n${recipientName}.`,
  emphasis: `${recipientName}.`,
  ```

- En `about.interests` puedes cambiar los cuatro intereses. Cada uno lleva `icon` (`code`, `conversation`, `music` o `beer`), `title` y `note`.
- `final.question` usa el mismo mecanismo de `emphasis` para resaltar el nombre completo.

### 2. Foto de Salvador

1. Coloca tu fotografía en `public/images/profile/` (por ejemplo `salvador.jpg`, idealmente vertical 4:5, alrededor de 1000 × 1250 px, formato JPG/WebP/AVIF).
2. En `profile.photo` escribe:

   ```ts
   photo: {
     src: 'images/profile/salvador.jpg',
     alt: 'Salvador sonriendo con lentes',
   },
   ```

3. La sección 02 muestra la foto dentro de un marco tipo polaroid. Si el archivo falta o falla, `SmartImage` dibuja automáticamente el retrato ilustrado de respaldo.
4. La nota manuscrita «la foto también se puede actualizar» se edita en `about.photoNote`.

### 3. Fotos de los destinos

Cada parada usa la primera foto de `adventure.stops[i].photos`. Los archivos de las dos fotos están en `public/images/destinations/`.

- Puedes reemplazar las fotos desde `src` y `alt`. `adventure.photoBadgeLabel` se puede usar para marcar fotos provisionales.
- Si una imagen no carga, `DestinationGallery` muestra una ilustración SVG de respaldo y la tarjeta sigue viéndose intencional.
- `photos` es un arreglo para facilitar añadir más imágenes en el futuro; la galería actual usa la primera.

La foto de Simmer Garden proviene del [sitio de Simmer Down](https://simmerdownsv.com/locations/simmer-garden). La de 1961 Los Naranjos es una foto de cortesía publicada en [elsalvador.com](https://www.elsalvador.com/dinero-y-negocios/voces-de-emprendimiento/cerveza-artesanal-emprendimiento/1240478/2025/).

### 4. Música

- Para cambiar la canción, reemplaza `public/audio/margarita-theme.mp3` o apunta `audio.src` a otro archivo dentro de `public/audio/`.
- Ajusta `audio.title`, `audio.initialVolume` (0 a 1) y el texto `welcome.musicNote` que apunta al botón de play.
- La canción empieza al pulsar play en la bienvenida. Al entrar a la invitación, el reproductor flotante conserva la posición y ofrece controles de pausa, silencio y volumen. Al terminar, se puede volver a reproducir con play.
- Si falta el archivo o el navegador detecta un error al cargarlo, se ocultan los controles.
- Para desactivar la música sin borrar el archivo: `features.music: false` o `audio.src: ""`.

### 5. WhatsApp

En `whatsapp`:

```ts
whatsapp: {
  // Solo dígitos, con código de país. México: 52 + 1 + 10 dígitos → "5215512345678".
  phoneNumber: '5215512345678',
  message:
    'Hola, Salvador. Ya leí la invitación y me gustaría que coordináramos nuestra salida 🌼',
}
```

- El botón **«Coordinemos nuestra salida»** aparece tras responder «Sí, me gustaría 🌼» y abre un chat con el número configurado. La persona puede editar y enviar el mensaje preparado.
- `phoneNumber` lleva el código de país seguido del número, todo en dígitos. El código de El Salvador es `503`. Si el campo se deja vacío, WhatsApp pide elegir el contacto.
- El mensaje precargado y las URLs se construyen en `src/utils/whatsapp.ts`; no hay backend ni API keys.

### 6. Paradas, lugares y tiempos

Cada elemento de `adventure.stops` tiene:

- `number`, `kicker`, `time`, `activity`, `title`, `description`, `illustration` (`lunch` o `drinks`).
- `establishment` guarda `name`, `location`, `mapsUrl` y los campos de etiqueta provisional.
- `moreInfo`: `label`, `content` (el desplegable «Descubrir más» / «Ver menos»). Opcional.
- `mapCaption`: nota manuscrita que acompaña la ruta en escritorio.

El recorrido empieza en Simmer Garden La Majada y termina en 1961 Los Naranjos Bar. Los horarios son tentativos y el botón de cada tarjeta abre la ubicación correspondiente en Google Maps.

El mensaje de cierre de la sección 04 (`adventure.closingMessage` y `closingNote`) también es editable.

### 7. Boleto, pregunta final y respuestas

- `ticket`: marca, título del documento, subtítulo, campos (`Invitada`, `Acompañante`, `Fecha`, `Destinos`, `Código de vestimenta`, `Expectativas`), número (`MARGARITA-001`), textos del talón, sello y letra pequeña. El código de barras es decorativo (no codifica nada real).
- `final`: etiqueta, introducción, pregunta, texto secundario, `yesLabel`, `noLabel`, nota manuscrita y firma.
- `accepted`: textos de la confirmación tras «Sí» (título, cuerpo, pie del boleto, CTA de WhatsApp, pista y firma). El boleto se muestra de nuevo en modo compacto.
- `declined`: textos del cierre tras «No». No hay botón de reintento ni redirección: solo una flor sencilla, agradecimiento y firma. La decisión se guarda únicamente en memoria (al recargar se vuelve al inicio).

### 8. Funciones opcionales y animaciones

```ts
features: {
  music: true,          // reproductor flotante
  floatingPetals: true, // pétalos ambientales tras iniciar
  parallax: true,       // movimiento suave de la margarita grande en el capítulo 03
  scrollProgress: true, // hilo de progreso superior
  optionalStopInfo: true, // desplegables «Descubrir más»
},

animations: {
  daisyBloomDuration: 1.25, // duración del florecimiento de la margarita (s)
  daisyStagger: 0.055,      // retraso entre pétalos (s)
  revealDuration: 0.7,
  revealDistance: 24,
  routeSpring: { stiffness: 90, damping: 26, mass: 0.4 },
  petals: {
    ambientMobile: 5,
    ambientDesktop: 10,
    celebration: 30, // pétalos del festejo tras «Sí»
  },
},
```

Todas las animaciones respetan `prefers-reduced-motion`: con movimiento reducido se desactivan pétalos, flotaciones y dibujado progresivo, y los contenidos aparecen visibles de inmediato.

---

## Despliegue

El proyecto genera un sitio estático en `dist/` y usa `base: './'` en `vite.config.ts`, por lo que los recursos son relativos y funciona en la raíz de un dominio o en una subruta (como `usuario.github.io/mi-repo/`).

### Vercel (recomendado por simplicidad)

1. Sube el proyecto a un repositorio de GitHub/GitLab/Bitbucket.
2. En [vercel.com](https://vercel.com) importa el repositorio. Vercel detecta Vite; si pregunta, usa:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
3. Publica. El archivo `vercel.json` incluido fija esos mismos valores.

### GitHub Pages

1. Sube el proyecto a un repositorio de GitHub con la rama principal llamada `main` (o edita `on.push.branches` en `.github/workflows/deploy.yml`).
2. En el repositorio entra a **Settings → Pages** y elige **Source: GitHub Actions**.
3. Cada push a `main` ejecutará lint + build y publicará `dist/`. También puedes lanzarlo a mano desde **Actions → Deploy to GitHub Pages → Run workflow**.
4. La URL quedará como `https://<usuario>.github.io/<repositorio>/`.

### Cualquier otro alojamiento estático

Ejecuta `npm run build` y sube el contenido de `dist/` a Netlify, Cloudflare Pages, un bucket S3, un hosting compartido, etc. No necesita redirecciones ni configuración de servidor.

---

## Compilación de producción

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm run preview   # comprueba dist/ en local antes de publicar
```

- `npm run build` ejecuta `tsc -b` y `vite build`. El resultado queda en `dist/` (HTML, CSS, JS con hash, fuentes WOFF2 autoalojadas, imágenes y audio de `public/`).
- Las fuentes **Playfair Display**, **DM Sans** y **Caveat** se sirven desde el propio paquete (`@fontsource-variable/*`), sin Google Fonts ni peticiones externas.
- `dist/` y `node_modules/` están ignorados en git.

---

## Accesibilidad y rendimiento

- HTML semántico (`header`, `main`, `section`, `article`, `figure`, `blockquote`, `dl`, `footer`), un solo `h1` y jerarquía de encabezados coherente.
- Enlace «Saltar a la invitación» como primer elemento enfocable; al activarlo se inicia la experiencia y se baja al capítulo 01.
- Foco visible en botones, enlaces y controles; tras responder Sí o No, el foco se mueve al encabezado de la nueva vista y la sección se desplaza a la vista.
- Botones y controles con área táctil mínima de 44 × 44 px (las respuestas miden 56 px de alto).
- Textos animados con versión accesible para lectores de pantalla (`sr-only`) y versión visual oculta a lectores (`aria-hidden`).
- `prefers-reduced-motion` respetado en CSS y en Motion (`MotionConfig reducedMotion="user"` + `useReducedMotion`).
- Imágenes con `alt` descriptivo, carga diferida (`loading="lazy"`), decodificación asíncrona y arte de respaldo si una foto falla.
- Sin desbordamiento horizontal entre 320 px y pantallas ultra anchas; unidades `dvh`/`svh`, `env(safe-area-inset-*)` para iPhone con notch y layouts específicos para teléfono en horizontal.
- La bienvenida solo bloquea el scroll cuando cabe completa en pantalla; en pantallas bajas o landscape el visitante puede desplazarse desde el primer momento.
- Colores con contraste cuidado sobre fondos claros y oscuros; foco y selección usan tonos de la paleta.
- Cero peticiones a dominios de terceros, cero cookies, cero rastreadores.

---

## Notas y decisiones de diseño

- **Identidad «Botanical Adventure»**: crema `#FAF6ED`, blanco cálido, amarillo margarita `#EBC54F`, verde salvia `#839B78`, verde bosque `#35483A`, beige `#E8DDC8` y texto secundario `#697565`, con textura de papel, margaritas SVG, pétalos suaves y notas manuscritas.
- **Ruta**. El riel vertical con nodos numerados da paso a un mapa ilustrado a partir de 1200 px. Las tarjetas colocan la foto junto al texto según su propio ancho. La línea del mapa se dibuja al desplazarse y sigue la posición de las tarjetas.
- **Boleto**: papel con textura, muescas de perforación que dejan ver el fondo de la sección, sello circular con texto en curva, código de barras decorativo y un talón lateral en escritorio que pasa a la parte inferior en móvil.
- **Retrato de Salvador**. La presentación usa `public/images/profile/salvador-retrato.jpg` dentro del marco polaroid.
- **Navegadores**: Chrome, Edge, Safari y Firefox actuales (iOS 16+, Android moderno). Se usa `dvh`/`svh`, `overflow: clip` y `color-mix`/opacidades modernas de Tailwind v4.
- **Privacidad**. La respuesta Sí/No se conserva en la página hasta que se recarga. Los enlaces de Google Maps y WhatsApp se abren al pulsarlos.

Hecho con calma (y algunos nervios) para Margarita.
