# Gonzalo Gamenara — Portfolio

Portfolio personal de un analista funcional y desarrollador full stack. Estilo neo-brutalista, en español e inglés, con modo claro y oscuro.

**[Ver en vivo](https://portafolio-blond-six.vercel.app)**

![Portfolio](public/og-image.png)

**Stack:** React 19 · Vite · Tailwind CSS v4 · React Router 7 · Playwright (para generar el CV en PDF).

**Lo que tiene:**
- Intro animada con keyframes y View Transitions entre páginas.
- Caso de estudio de trabajo profesional, con esquemas propios.
- CV generado desde los mismos datos del sitio: página `/cv` y PDFs en ES/EN, en versión general, analista y full stack.
- Accesibilidad WCAG AA verificada con axe, en modo claro y oscuro.
- SEO: Open Graph, JSON-LD, sitemap.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run lint     # ESLint
npm run build    # build de producción en dist/
npm run assets   # regenera los CV en PDF (general, Analista y FullStack; ES/EN), og-image y apple-touch-icon (requiere build previo + Playwright)
```

## Dónde editar el contenido

Todo el contenido vive en `src/data/` y el sitio, el CV online (`/cv`) y los PDFs salen de ahí:

| Archivo | Qué contiene |
| --- | --- |
| `src/data/profile.js` | Datos personales, resumen, experiencia, educación, certificaciones, skills |
| `src/data/projects.js` | Proyectos (destacados, filtros, links, capturas) y proyectos de archivo |
| `src/data/ui.js` | Textos de la interfaz en español e inglés |

Después de cambiar datos que aparecen en el CV, corré `npm run build && npm run assets` para regenerar los PDFs.

Capturas de proyectos: `public/projects/*.webp` (960px de ancho). Videos: `public/videos/*.mp4` (H.264, sin audio).

## Formulario de contacto

Envía los mensajes a [Formspree](https://formspree.io). El endpoint está en `src/pages/Contact.jsx`
y se puede reemplazar con la variable `VITE_CONTACT_ENDPOINT`. Si el envío falla, muestra el email como alternativa.

## Deploy

Vercel. `vercel.json` incluye el rewrite para SPA (las rutas como `/projects` funcionan al recargar),
cache largo para `/assets` y headers de seguridad básicos. Si cambiás de dominio, actualizá `SITE_URL`
en `src/data/profile.js`, `index.html`, `public/robots.txt`, `public/sitemap.xml` y corré `npm run assets`.
