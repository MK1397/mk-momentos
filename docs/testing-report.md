# Testing report

**Validation date:** 2026-12-18  
**Project:** MK Momentos, Vite production build and browser preview

## Automated checks

| Check | Result | Details |
| --- | --- | --- |
| `npm ci` | Passed | Clean dependency install completed earlier in this task. |
| `npm run typecheck` | Passed | TypeScript project build completed without diagnostics. |
| `npm run lint` | Passed | ESLint completed for `src/`. |
| `npm test` | Passed | 5 tests across 2 files: 4 scientific calculation tests and 1 component test. |
| `npm run build` | Passed | Vite generated the static production output in `dist/`. |
| `npm audit --omit=dev` | Passed | 0 vulnerabilities reported in runtime dependencies. |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/opt/google/chrome/chrome npm run test:e2e` | Passed | 8 of 8 browser tests passed against the production preview server. |

Playwright starts the configured Vite preview server (`npm run preview -- --host 0.0.0.0 --port 4173 --strictPort`) through its `webServer` setting. The suite covers page identity, global search navigation, invalid DNA input, a Germany landmark lightbox and attribution, theme changes, WCAG scans in both themes, and a 375px mobile overflow check.

## Browser checks

The site was also opened in Chrome through the workspace browser at 1280×800 and 375×812. The homepage rendered at both sizes; global search navigated to DNA Explorer; entering `ATGC` reported `4 bp` and `50.0% GC`; the site atlas route loaded. A representative browser walkthrough is included as the separate `MK Momentos QA walkthrough` artifact.

## Scientific calculation check

For the test sequence `ATGC`, there are 4 bases and 2 G/C bases, so the expected GC percentage is 50.0%. The interface produced those values. Automated unit coverage also checks additional DNA/protein calculation cases in `src/science.test.ts`.

## Security review scope

`npm audit --omit=dev` reported zero runtime dependency vulnerabilities. The application is static-first, has no custom authentication or server-side write endpoints, and performs sequence calculations locally in the browser. This dependency audit is not a penetration test or a substitute for reviewing third-party embeds and deployment configuration.

## Scope and caveats

- The browser suite validates the current single-page archive and selected flows; it is not an exhaustive manual check of every external service or every interactive state.
- Spotify playback depends on Spotify and the visitor's browser permissions; the direct profile/playlist links remain available.
- The v0 sandbox test run used its installed Chrome binary via `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. A local checkout may need `npx playwright install chromium` before running the E2E suite.
- Screenshots and raw browser logs are workspace QA evidence, not source assets; the downloadable project archive contains the reproducible tests and reports.
