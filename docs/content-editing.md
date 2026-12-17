# Content editing

## Structured portfolio data

Edit `src/content.ts` for stable facts supplied by the owner: name, contact links, motorsport, songs, albums, books, quote themes, destinations, map coordinates, photo captions and photo credits. Keep travel destinations framed as future plans. Do not add unverified résumé claims, personal experiences or research results.

## Poetry and journal

The site uses `v0-cms` with Markdown files and Zod schemas:

- Poetry: `.v0-cms/poetry/<slug>.md`
- Journal: `.v0-cms/journal/<slug>.md`
- Collection fields: `v0-cms.config.ts`

Each entry uses YAML frontmatter. A typical new journal entry:

```md
---
title: A small note
date: '2026-12-18'
status: draft
tags: [journal]
---

Write the owner-approved text here.
```

Set `status: published` only when the owner intends the entry to appear publicly. Drafts are filtered out by the Vite CMS plugin.

Start the editor dashboard in a workspace with:

```bash
npx v0-cms start --no-open --port 3030
```

The dashboard edits Markdown source files. The Vite CMS plugin watches those files and refreshes the site. In v0, the CMS dashboard is provided as a separate preview service.

## Missing author-provided material

The supplied brief named four poems but did not include their complete text. Their Markdown files are intentionally blank; do not invent or paraphrase the owner's poems. Add the original text and preserve its stanza breaks before considering the entry complete. The résumé and research sections likewise avoid unsupported achievements.
