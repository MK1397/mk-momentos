# Deployment

## Vercel static deployment

1. Put the project in a GitHub repository and import that repository into Vercel.
2. Select the **Vite** framework preset (or confirm Vercel detected Vite).
3. Use `npm ci` for installation, `npm run build` for the build, and `dist` as the output directory.
4. Deploy a Preview first, then promote to Production after reviewing both themes and the narrow-screen layout.

`vercel.json` applies baseline response headers to deployed responses. No database, API keys or runtime secrets are required for the public site. Google Fonts and the Spotify embed are external services; if blocked, the font stack falls back and the direct Spotify link remains available.

## CMS editing

The `v0-cms` dashboard is an editor service, not part of the static public deployment. In v0 it is provided in a separate preview tab. For a locally downloaded project, run the documented CMS dashboard command from the repository root while the Vite server is running. Dashboard edits are Markdown file changes under `.v0-cms/` and should be reviewed before publishing.

## Static deployment limitations

Vercel's static build serves the published Markdown entries included at build time. Rebuild and redeploy after publishing content changes. No server-side database or user-submitted form endpoint is included; the contact actions use the supplied email addresses directly.
