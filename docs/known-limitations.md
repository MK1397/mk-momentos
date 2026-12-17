# Known limitations

- The brief supplied four poem titles but no poem bodies. The Markdown entries remain empty and are not replaced with invented author text; add the originals before presenting the detail pages as complete.
- No résumé file, employment history, publication list, lab results or project evidence was supplied. The résumé section invites a direct request; research and project cards are clearly labelled as interests or tools built for this archive, not external achievements.
- The travel map has one locally stored, licensed landmark photo per destination. More images can be added with license review and attribution; the current lightbox shows the available image rather than inventing a larger gallery.
- The night-sky illustration is conceptual and not a to-scale chart. Constellation notes are general astronomy facts, not personal observation logs.
- Spotify playback is an embedded third-party playlist and may require the visitor to sign in or allow Spotify in their browser. No Spotify API credentials or personal listening data are used.
- Playwright end-to-end tests require a Chromium binary. In the v0 sandbox they passed using the installed Chrome executable; the exact command and coverage are recorded in `docs/testing-report.md`. Local checkouts may need `npx playwright install chromium` first.
- The CMS editor is a separate editing dashboard. Static production content is rebuilt from published Markdown files; this is not a live database-backed CMS.
