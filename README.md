# Luzecita — *Tinta & Fresa* (`etzi` v5.0)

Aplicación web multipágina modular construida con **React 19 + Vite 6 + TypeScript + React Router (`HashRouter`) + Tailwind CSS v4 + Framer Motion + GSAP + Lenis**.

---

## Arquitectura Modular (`src/`)

```text
src/
├── app/
│   ├── App.tsx              # RouterProvider
│   ├── Layout.tsx           # Shell compartido (TopBar, SkyBackdrop, ClickSpark, ErrorBoundary, transiciones)
│   ├── router.tsx           # Rutas lazy-loaded (code splitting automático por página + alias heredados)
│   └── routes.ts            # Única fuente de verdad de rutas, títulos, descripciones y profundidad
├── config/
│   └── site.ts              # Configuración global (nombres, URLs, metadatos, colores, iconos)
├── hooks/
│   ├── useLenis.ts          # Smooth scroll sincronizado con gsap.ticker
│   ├── usePageMeta.ts       # Metadatos dinámicos por ruta (<title>, description, OG, Twitter)
│   └── useTheme.ts          # Persistencia del tema dual (Noche & Tinta ↔ Fresa Pastel) + theme-color
├── pages/                   # Cada página es su propio módulo independiente y lazy chunk
│   ├── WelcomePage.tsx      # /          — Portada interactiva con My Melody
│   ├── MenuPage.tsx         # /universo  — Hub de navegación
│   ├── RefugioPage.tsx      # /refugio   — Refugio emocional, afirmaciones y widgets
│   ├── PoetPage.tsx         # /poeta     — Cartita rayada interactiva + antología poética
│   ├── MusicPage.tsx        # /musica    — Spotify + bandas + 117 tarjetitas 5×5 PDF
│   ├── GalleryPage.tsx      # /galeria   — Muro VSCO (517 Google Photos + 59 VSCO + 33 Museo + 65 Sanrio)
│   ├── ReasonsPage.tsx      # /razones   — 1,000 razones reales con filtros y búsqueda
│   └── NotFoundPage.tsx     # *          — Página 404 amigable
├── components/
│   ├── ui/                  # Primitivas reutilizables (BackLink, PageLoader, ErrorBoundary)
│   ├── refugio/             # BreathingPacer, SanrioComfortWidget
│   ├── poet/                # LetterScanner, RuledLetterSheet
│   ├── gallery/             # GalleryLightbox
│   ├── BlurText.tsx         # Revelado suave palabra por palabra
│   ├── ClickSpark.tsx       # Chispas canvas on-demand (0% CPU en reposo)
│   ├── MyMelodyGuide.tsx    # Guía flotante interactiva
│   ├── SkyBackdrop.tsx      # Atmósfera dual
│   ├── TiltedCard.tsx       # Tilt 3D con useSpring (60fps sin re-renders de React)
│   └── TopAtmosphereBar.tsx # Barra superior sticky
└── data/                    # Datos puros separados de la interfaz
    ├── characters.ts
    ├── photos.ts
    ├── poems.ts
    ├── quotes.ts
    ├── reasons.ts
    ├── refugio.ts
    ├── sharedAlbum.ts
    ├── universe.ts
    └── vscoPhotos.ts
```

---

## Iconos de My Melody & Metadatos (`public/`)
- `favicon-32x32.png`, `apple-touch-icon.png` (`180×180`), `icon-192.png`, `icon-512.png` generados desde `My Melody` (`2-My Melody and Kuromi.jpg`).
- `og-cover.png` (`1200×630`) para vista previa al compartir en WhatsApp, Discord, Instagram o X.
- `manifest.webmanifest` listo para instalar como app web (PWA).
- `usePageMeta` actualiza dinámicamente `document.title`, `description`, `og:*` y `twitter:*` en cada ruta.

---

## Cómo agregar o actualizar contenido sin romper nada
- **Nueva página:** crea `src/pages/MiPagina.tsx`, regístrala en `src/app/routes.ts` y agrégala como `lazy()` en `src/app/router.tsx`.
- **Nuevas fotos del álbum:** `npm run sync:photos` (y automático cada 6h en `.github/workflows/deploy.yml`).
- **Textos, poemas o razones:** edita únicamente `src/data/*.ts`.

## Comandos
```bash
npm run dev          # Desarrollo local
npm run sync:photos  # Sincroniza fotos nuevas del álbum compartido Etzi
npm run build        # Verificación TypeScript + chunks optimizados en dist/
npm run preview      # Previsualiza dist/
```
