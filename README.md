# Rubor Makeup

Landing page para una maquilladora profesional: novias, eventos sociales, producciones y clases de automaquillaje.

## Stack

- **Vite + React 19 + TypeScript** (modo estricto)
- **Tailwind CSS v4**: tema propio en `src/styles/globals.css`
- **Zustand**: estado compartido de la reserva (el servicio elegido en una tarjeta se preselecciona en el formulario)
- **Phosphor Icons**
- **Fuentes autoalojadas** con Fontsource: _Fraunces_ (títulos) y _Manrope_ (texto)

No se usa TanStack Query porque el sitio no consume datos de un servidor: el contenido es estático y el formulario arma el mensaje y abre WhatsApp. Si más adelante se suma una API (turnos disponibles, un CMS, envío por email), ese es el lugar para incorporarlo.

## Scripts

```bash
npm install        # instalar dependencias
npm run dev        # entorno de desarrollo
npm run build      # chequeo de tipos + build de producción en dist/
npm run preview    # servir el build localmente
npm run lint       # oxlint
npm run format     # prettier (ordena también las clases de Tailwind)
```

## Estructura

```
src/
├── app/                 Composición de la página (orden de las secciones)
├── assets/images/       Fotos optimizadas en WebP, agrupadas por sección
├── components/
│   ├── layout/          Header (nav desktop + menú mobile), Footer, botón de WhatsApp, skip link
│   └── ui/              Piezas reutilizables: Button, Section, SectionHeading, Reveal, Marquee…
├── config/site.ts       Datos del negocio: nombre, WhatsApp, email, Instagram, horarios
├── content/             Textos y datos editables: servicios, portfolio, proceso, FAQ, contacto
├── features/            Una carpeta por sección, con sus subcomponentes y su lógica
├── hooks/               Hooks genéricos (scroll, intersección, diálogos, swipe)
├── lib/                 Utilidades puras (formato de precios y fechas, URL de WhatsApp)
├── store/               Store de Zustand
├── styles/              Tema de Tailwind y estilos base
└── types/               Tipos del contenido
```

## Editar el contenido

| Qué                               | Dónde                                |
| --------------------------------- | ------------------------------------ |
| Nombre, WhatsApp, email, redes    | `src/config/site.ts`                 |
| Servicios y precios               | `src/content/services.ts`            |
| Fotos del portfolio               | `src/content/gallery.ts`             |
| Bio, números y especialidades     | `src/content/about.ts`               |
| Pasos del proceso                 | `src/content/process.ts`             |
| Preguntas frecuentes              | `src/content/faq.ts`                 |
| Colores y tipografías             | `@theme` en `src/styles/globals.css` |
| SEO, Open Graph y datos de Google | `index.html`                         |

## Antes de publicar

- [ ] Reemplazar el número de WhatsApp, el email y el Instagram de ejemplo (`src/config/site.ts` y el JSON-LD de `index.html`).
- [ ] Cambiar el dominio `rubormakeup.com.ar` en `index.html` (canonical, Open Graph y JSON-LD).
- [ ] Revisar precios, bio y números de "Sobre mí": son de ejemplo.
- [ ] **Reemplazar las fotos.** Las actuales salen de la demo del tema Bridge (Qode Interactive) y sirven como relleno para desarrollar. No tienen licencia para un sitio publicado: hay que usar fotos propias o con licencia.
