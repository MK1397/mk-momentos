# MK Momentos

**Where molecules meet midnights.**

A single-page personal archive for Manya Kalra, built with React, TypeScript and Vite. It brings together the professional, scientific and personal sections in one responsive application, with an editable Markdown collection for poetry and journal entries.

## What is included

- Portfolio sections for introduction, about, research interests, projects, skills, résumé request and contact.
- Scientific tools for DNA composition and estimated peptide mass, a conceptual biology network, synthetic data charts, and a notebook with an honest empty state.
- Personal archive sections for motorsport, dream vehicles, music, books, poetry titles, botanical notes, astronomy facts, travel aspirations, quotes, journal and currently reading.
- Global section search, a safe navigation-only command prompt, theme switching, interactive book notes, a destination map with Commons-attributed photos and lightboxes, and a Spotify playlist embed.
- Light/dark themes, reduced-motion-aware theme transition, keyboard focus styling, local map data and responsive layouts.

## Requirements

- Node.js 24 or newer
- npm 11 or newer

## Local development

```bash
npm ci
npm run dev
```

The Vite dev server prints its local URL. Production build and preview:

```bash
npm run build
npm run preview
```

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
```

Playwright E2E checks use Chromium. On a local machine where its browser binary is not installed, install it once with `npx playwright install chromium`, then run `npm run test:e2e`. The v0 validation command and actual results are recorded in `docs/testing-report.md`.

## Content editing

- Structured profile and destination data: `src/content.ts`.
- Poetry and journal: Markdown files under `.v0-cms/`.
- CMS schema and editor: `v0-cms.config.ts` and the `v0-cms` dashboard. See `docs/content-editing.md`.
- Image credits and license links: `docs/image-attributions.md`.

Only publish owner-authored poem text after it is supplied. The supplied project brief contained the four poem titles but not their complete text, so the entries intentionally remain empty rather than being fabricated.

## Deployment

The app is a static Vite build suitable for Vercel. `vercel.json` sets baseline response headers. Follow `docs/deployment.md` to import the project and configure the Vite framework preset and output directory.

## Project docs

- [Architecture](docs/architecture.md)
- [Content editing](docs/content-editing.md)
- [Image attributions](docs/image-attributions.md)
- [Testing report](docs/testing-report.md)
- [Accessibility report](docs/accessibility-report.md)
- [Performance report](docs/performance-report.md)
- [Known limitations](docs/known-limitations.md)
- [Deployment](docs/deployment.md)

Built with logic. Inspired by wonder. Powered by curiosity.
