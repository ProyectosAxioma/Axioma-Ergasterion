# 🛠️ Axioma Ergasterion — Plantilla de Portafolio & Blog para Astro

**Axioma Ergasterion** es una plantilla moderna, rápida y personalizable de **Portafolio Profesional / Estudio Creativo** con contacto directo vía **WhatsApp**, **Blog integrado** y panel de administración **Keystatic CMS**, construida con **Astro**, **Tailwind CSS v4** y **DaisyUI v5**.

Desarrollada por **[Proyectos Axioma](https://github.com/Proyectos-axioma/Axioma-Ergasterion)** bajo licencia **MIT**.

---

## ⚡ Inicio Rápido

1. Haz clic en **Use this template** en GitHub para crear tu propio repositorio y clónalo en tu equipo.
2. Instala las dependencias e inicia el entorno de desarrollo:
   ```bash
   npm install
   npm run dev
   ```
3. Personaliza los datos generales en [`src/consts.ts`](./src/consts.ts) y edita tu contenido visualmente desde `http://127.0.0.1:4321/keystatic`.

---

## ✨ Características Principales

- 💼 **Portafolio de Proyectos Dinámico:** Búsqueda en tiempo real, filtrado por categorías y herramientas/tecnologías (stack), metadatos de cliente y fecha, enlaces a demo en vivo y repositorio de código fuente, galería interactiva con lightbox (hasta 5 imágenes secundarias), casos de estudio en MDX y proyectos relacionados.
- 💬 **Contacto Directo por WhatsApp y Redes Sociales:** Formulario de contacto integrado en la página de inicio con mensajes prellenados para WhatsApp, múltiples teléfonos configurables y barra de redes sociales gestionables desde Keystatic.
- 📝 **Blog Completo con SEO y RSS:** Soporte para artículos destacados en portada, borradores (`draft`), tiempo de lectura, categorías, etiquetas, imágenes OpenGraph optimizadas, JSON-LD, `robots.txt`, Sitemap y canal RSS (`/rss.xml`).
- 🖥️ **Panel Administrable (Keystatic CMS):** Edición visual en `/keystatic` de proyectos, artículos del blog y configuraciones institucionales (*Contacto y Redes Sociales*, *Sobre Mí / Estudio* y *Términos y Condiciones*) en formato `.mdx`.
- 🌗 **Modo Claro / Oscuro sin Parpadeos:** Sistema de temas con DaisyUI v5 (`winter` y `dark` por defecto) con persistencia en `localStorage` y detección del tema del sistema.

---

## 🚀 Comandos del Proyecto

> **Requisitos previos:** Node.js v22.23.4+ (se incluye `.nvmrc` con la versión recomendada).

Ejecuta los siguientes comandos desde la raíz del proyecto:

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo en `http://127.0.0.1:4321` (con Keystatic activo en `/keystatic`) |
| `npm run build` | Compila el sitio para producción en `./dist/` |
| `npm run preview` | Previsualiza localmente la versión compilada |
| `npm run check` | Verifica tipos y diagnósticos de Astro (`astro check`) |

---

## 🎨 Guía de Personalización

### 1. Datos Generales del Sitio (`src/consts.ts`)
El primer paso para adaptar la plantilla es editar [`src/consts.ts`](./src/consts.ts):

```ts
export const SITE_TITLE = 'Axioma Ergasterion';
export const SITE_DESCRIPTION = 'Portafolio profesional, casos de estudio y blog.';
export const SITE_KEYWORDS = 'portafolio, proyectos, casos de estudio, diseño, desarrollo';
export const SITE_PROPIETARIO = 'Proyectos Axioma'; // Autor por defecto en el blog
export const GITHUB_REPO = 'Proyectos-axioma/Axioma-Ergasterion'; // usuario/repositorio para Keystatic
export const SITE_URL = 'https://example.com'; // Dominio final de producción
export const TEMA_CLARO = 'winter';
export const TEMA_OSCURO = 'dark';
```

### 2. Secciones Editables desde Keystatic (o MDX)
Las secciones institucionales y el contenido principal se administran desde `http://127.0.0.1:4321/keystatic` (en desarrollo) o editando directamente sus archivos `.mdx`:
- **Contacto y Redes Sociales:** [`src/content/configuracion/contacto.mdx`](./src/content/configuracion/contacto.mdx) *(ubicación/modalidad, teléfonos/WhatsApp, correo y enlaces a redes sociales).*
- **Sobre Mí / Estudio:** [`src/content/configuracion/sobre-nosotros.mdx`](./src/content/configuracion/sobre-nosotros.mdx) *(historia, foto de perfil/estudio y pilares de servicio).*
- **Términos y Condiciones:** [`src/content/configuracion/terminos.mdx`](./src/content/configuracion/terminos.mdx) *(políticas de contratación, anticipos, rondas de revisión y propiedad intelectual).*
- **Proyectos y Blog:** [`src/content/proyectos/`](./src/content/proyectos/) y [`src/content/blog/`](./src/content/blog/).

### 3. Hero (Portada) e Identidad Visual
- **Portada (Hero):** Personaliza el mensaje principal, la etiqueta de disponibilidad y los botones de llamada a la acción en [`src/components/Hero.astro`](./src/components/Hero.astro).
- **Favicon e imagen social (OpenGraph):** Reemplaza [`public/favicon.svg`](./public/favicon.svg), [`public/favicon.ico`](./public/favicon.ico) y la imagen de respaldo para redes sociales [`src/assets/blog-placeholder-1.jpg`](./src/assets/blog-placeholder-1.jpg) *(recomendado `1200×630 px`)* por los de tu marca, y actualiza el campo `name` en [`package.json`](./package.json).

### 4. Checklist Antes de Publicar
- [ ] Actualizar `SITE_TITLE`, `SITE_DESCRIPTION`, `SITE_KEYWORDS`, `SITE_PROPIETARIO`, `GITHUB_REPO` y `SITE_URL` en [`src/consts.ts`](./src/consts.ts) *(reemplazando `https://example.com`)*.
- [ ] Configurar tu teléfono/WhatsApp, correo, ubicación y enlaces reales en [`src/content/configuracion/contacto.mdx`](./src/content/configuracion/contacto.mdx) *(eliminando los enlaces de ejemplo `sustituyeportuusuarioderedsocial`)*.
- [ ] Adaptar [`src/content/configuracion/sobre-nosotros.mdx`](./src/content/configuracion/sobre-nosotros.mdx), [`src/content/configuracion/terminos.mdx`](./src/content/configuracion/terminos.mdx) y [`src/components/Hero.astro`](./src/components/Hero.astro).
- [ ] Reemplazar los proyectos y artículos de ejemplo en [`src/content/proyectos/`](./src/content/proyectos/) y [`src/content/blog/`](./src/content/blog/).
- [ ] Cambiar [`public/favicon.svg`](./public/favicon.svg), [`public/favicon.ico`](./public/favicon.ico), [`src/assets/blog-placeholder-1.jpg`](./src/assets/blog-placeholder-1.jpg), el campo `name` en [`package.json`](./package.json) y el titular de [`LICENSE`](./LICENSE) si corresponde.
- [ ] Ejecutar `npm run check` y `npm run build` para confirmar que el sitio compila sin errores antes de desplegar.

---

## ⚠️ Puntos de Cuidado Importantes

Antes de modificar la estructura interna de la plantilla, ten en cuenta los siguientes puntos para no romper funcionalidades:

### 1. Cambiar los Temas de DaisyUI (Claro / Oscuro)
Si deseas cambiar los temas `winter` (claro) y `dark` (oscuro) por otros temas de DaisyUI, **debes actualizarlos en 2 lugares al mismo tiempo**:
1. [`src/styles/global.css`](./src/styles/global.css) (en el bloque `@plugin "daisyui"`).
2. [`src/consts.ts`](./src/consts.ts) (constantes `TEMA_CLARO` y `TEMA_OSCURO`, que `BaseHead.astro` y `Header.astro` leen automáticamente).

> **Nota:** Si solo los cambias en `global.css` y olvidas actualizar `src/consts.ts`, el botón de cambio de tema no aplicará los colores correctamente.

### 2. Teléfonos y WhatsApp
Los números se configuran desde Keystatic en **Contacto y Redes Sociales** (`src/content/configuracion/contacto.mdx`):
- Si escribes 10 dígitos locales de México (ej. `5500000000`), [`src/data/contacto.ts`](./src/data/contacto.ts) agrega automáticamente el prefijo internacional `52`. Para otros países, incluye el código de país con `+` (ej. `+34...`, `+53...`).
- Marca un número con **WhatsApp** y **Principal** para que el formulario de contacto envíe los mensajes a ese número.

### 3. Sincronización entre Keystatic y Astro Content Collections
Si agregas, renombras o eliminas algún campo de las colecciones o singletons:
- Debes reflejar el cambio tanto en [`keystatic.config.ts`](./keystatic.config.ts) (panel de administración) como en [`src/content.config.ts`](./src/content.config.ts) (validación con Zod en Astro).
- **Si agregas un campo en Keystatic pero no lo declaras en `src/content.config.ts`**, Astro lo ignorará y devolverá `undefined` al renderizar tus páginas.
- Todos los archivos de contenido utilizan extensión **`.mdx`**. No cambies la extensión de salida a `.md` ni uses `fields.document` (`.mdoc`) en `keystatic.config.ts`, o Keystatic dejará de listar los contenidos existentes.

### 4. Despliegue Estático vs. Despliegue con Keystatic en Producción (Netlify / Vercel)
Por defecto, en [`astro.config.mjs`](./astro.config.mjs), las integraciones `react()` y `keystatic()` solo se cargan en **modo desarrollo (`npm run dev`)**. Esto permite compilar el sitio como 100% estático (`npm run build`) sin emitir bundles cliente innecesarios en cualquier hosting estático.

> **Nota si agregas componentes React en modo estático:** Deja únicamente `react()` fijo dentro de `integrations` y mantén `keystatic()` condicionado a `isDev` (ya que `keystatic()` requiere un adaptador SSR en build).

Si deseas que el panel `/keystatic` esté disponible en producción (por ejemplo, en **Netlify** o **Vercel**) conectado a GitHub:
1. Instala el adaptador correspondiente: `npx astro add netlify` (o `npx astro add vercel`).
2. En [`astro.config.mjs`](./astro.config.mjs), agrega el `adapter` y deja `react()` y `keystatic()` fijos dentro del arreglo `integrations` (quitando la condición `isDev`).
3. Actualiza `GITHUB_REPO` y `SITE_URL` en [`src/consts.ts`](./src/consts.ts).
4. Entra a `/keystatic` en tu dominio desplegado para crear y conectar tu **GitHub App**, y configura en tu hosting las variables de entorno que solicita Keystatic:
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   - `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`

---

## 📄 Licencia y Atribución (MIT)

Este proyecto se distribuye bajo la **Licencia MIT**. Eres libre de usar, copiar, modificar y distribuir esta plantilla para proyectos personales o comerciales.

### 🔗 Sobre el enlace de GitHub en el Footer
En [`src/content/configuracion/contacto.mdx`](./src/content/configuracion/contacto.mdx), el campo `redes.github` apunta por defecto a `https://github.com/Proyectos-axioma/Axioma-Ergasterion`.

Puedes cambiarlo fácilmente desde Keystatic (en **Contacto y Redes Sociales**) por tu propio perfil o repositorio de GitHub, o dejarlo vacío para ocultar el icono del pie de página.

*Sugerencia:* Si deseas mantener el crédito al proyecto original en tu `README.md` o en algún lugar discreto del sitio, se agradece mucho, aunque bajo la licencia MIT es completamente opcional.

---

## 🙌 Créditos, Transparencia y Agradecimientos

- Creado y mantenido por **[Proyectos Axioma](https://github.com/Proyectos-axioma/Axioma-Ergasterion)**.
- Construido inicialmente a partir de la plantilla oficial **[Astro Starter Kit: Blog](https://github.com/withastro/astro/tree/main/examples/blog)** (bajo licencia MIT) y adaptado para incluir portafolio de proyectos y casos de estudio, integración con WhatsApp, Keystatic CMS, Tailwind CSS v4 y DaisyUI v5.
- El diseño original de la plantilla base de Astro estuvo inspirado en **[Bear Blog](https://github.com/HermanMartinus/bearblog/)** de [Herman Martinus](https://herman.bearblog.dev).
- 🤖 **Nota sobre el uso de IA:** Durante el desarrollo de esta plantilla se utilizó Inteligencia Artificial para la creación de algunos componentes y revisión del código.
