# Architecture

## Runtime

- **Vite + React + TypeScript** provides a static-first client application.
- **React Router** handles the archive root and individual `/poetry/:slug` routes.
- **Tailwind CSS v4** is processed by the Vite plugin; the custom visual system is in `src/styles.css`.
- **Framer Motion** animates route transitions. The theme switch uses the View Transitions API when available and respects reduced motion.
- **Lucide React** supplies interface icons; **Recharts** renders the scientific visualizations.
- **react-simple-maps + world-atlas** render the local, interactive destination map without a runtime map API.

## Source tree

- `src/main.tsx` — React entry, router and global stylesheet.
- `src/App.tsx` — page composition, navigation, interactive personal sections, search and command prompt.
- `src/ScienceToolkit.tsx` — sequence tools and data charts, split into an async chunk.
- `src/science.ts` — pure DNA and protein calculations.
- `src/content.ts` — editable structured profile, interests, travel and image attribution metadata; poetry and journal are imported from the virtual CMS collection.
- `src/styles.css` — design tokens, component styles and responsive layouts.
- `v0-cms.config.ts` — Poetry and Momentos Journal collections.
- `vite.config.ts` — Vite setup plus a server-side CMS plugin that reads and renders Markdown into the generated virtual module. CMS file changes trigger a page refresh; the browser bundle does not parse filesystem content.
- `.v0-cms/` — Markdown entries.
- `tests/` — Playwright browser scenarios.
- `src/*.test.tsx` — Vitest and React Testing Library component/unit tests.

## Data flow and privacy

The profile and other stable portfolio data are checked-in TypeScript configuration, not per-user records. Sequence calculations run in the visitor's browser; the sequences are not sent to a server. The map boundaries are bundled locally. Spotify playback is embedded from Spotify and therefore contacts Spotify when the embed loads.

## Deployment model

`npm run build` creates `dist/`. Vercel serves that static output and applies the response headers in `vercel.json`. No database or secrets are needed for the static site. The optional CMS dashboard is a separate editing service and is not the public site.
