# Artyom Tarasov — Portfolio

Personal portfolio site, rebuilt from a legacy jQuery/Bootstrap template into a
modern **React + TypeScript + Vite** single-page app.

## Stack

- **React 18** + **TypeScript**
- **Vite 5** — dev server & production build
- **CSS custom properties + CSS Modules** — no CSS framework, light/dark theme
- Local **Raleway** webfont, inline SVG icons — zero external requests
- No jQuery, no runtime UI dependencies

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build → dist/
npm run preview  # serve the production build locally
npm run typecheck
```

## Editing content

All content lives in typed data files — edit these, the UI regenerates itself:

| File                     | What it holds                              |
| ------------------------ | ------------------------------------------ |
| `src/data/profile.ts`    | Name, role, tagline, skills, contact links |
| `src/data/projects.ts`   | Portfolio projects (newest first)          |
| `src/data/education.ts`  | Education & training, SoloLearn certs      |

Images live in `public/images/` and are referenced by relative path in the data
files (e.g. `images/examples/justdo.png`).

## Project structure

```
public/            static assets served as-is (images, favicon)
src/
  assets/fonts/    bundled Raleway webfonts
  components/      React components (+ co-located CSS Modules)
  data/            all editable content
  hooks/           useTheme, useReveal
  lib/             asset() base-URL helper
  styles/          design tokens, base styles, @font-face
  App.tsx, main.tsx
```

## Deploying to GitHub Pages

`vite.config.ts` uses `base: "./"`, so the build works both at the domain root
(`lorddarthart.github.io`) and under a project subpath.

1. `npm run build`
2. Publish the `dist/` folder (e.g. via the `gh-pages` branch or a GitHub
   Actions workflow).
