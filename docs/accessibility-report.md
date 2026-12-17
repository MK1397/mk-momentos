# Accessibility report

**Validation date:** 2026-12-18

## Automated results

Axe-core (via `@axe-core/playwright`) scanned the rendered homepage/archive DOM against WCAG 2.0 and 2.1 Level A and AA tags in both light and dark themes. Both scans passed with **0 reported violations**. The checks run in `tests/site.spec.ts` and are included in the Playwright suite (8/8 tests passed).

The scan found contrast failures in the racing panel during development. Its small text now uses a lighter telemetry/crimson palette against the dark slate surfaces, and the dark and light scans both pass.

## Additional checks

- The mobile browser test sets a 375×812 viewport and confirms the document has no horizontal overflow.
- Search, the theme switch, the Germany map selector, the photo lightbox and its close control use native buttons/links with accessible names.
- The landmark lightbox exposes a labelled modal dialog and the photo has descriptive alternative text.
- Reduced-motion preferences are respected for the theme transition and vinyl animation.

## Scope and follow-up

Automated axe checks are not a substitute for assistive-technology testing. No dedicated screen-reader, voice-control, or full keyboard-only audit was performed. The current scans cover the rendered site DOM in the two color themes; third-party Spotify iframe controls are outside the app's control. Re-run the checks after content or component changes.
