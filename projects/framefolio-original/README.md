# Framefolio Studio — preserved original gallery

This project preserves the original `framefolio` branch at commit
`a52748010cffeac6131e28fb914cc851cbfe06d5` from
[Waqar-743/SlowPlay](https://github.com/Waqar-743/SlowPlay/tree/a52748010cffeac6131e28fb914cc851cbfe06d5).
The branch remains unchanged. Its original authored `dist/` files now live in
`site/`, with the original component sources, assets, documentation, and configuration.
`README.original.md`, `package.original.json`, and `package-lock.original.json`
retain the original documentation and dependency manifests.

This gallery contains **eight sample concepts**. Forma, Orbit, Folio, Fieldnotes,
Archive, and Mono offer working browser concept previews. Morrow and Pebble are
AI-generated still character renders with image zoom; they are not interactive 3D models.
The preserved sample disclosures remain visible throughout the site.

The root Framefolio gallery links to this project at `projects/framefolio-original/`.
All runtime assets and preview routes are relative, so it works both at the Vercel
root and under the GitHub Pages `/SlowPlay/` prefix. Search, categories, sorting,
grid/list layouts, theme preferences, spotlight tabs, the Hero Lab, preview
navigation, and the animated wordmark remain available.

## Build and verify

From the repository root after `npm ci`:

```sh
npm run build --workspace @framefolio/framefolio-original
npm run typecheck --workspace @framefolio/framefolio-original
```

The build copies `site/` into a fresh generated `dist/`, rebuilds the original React
footer and Tailwind utilities using workspace dependencies, and leaves `site/`
unchanged. Only generated output loses the legacy Site's canonical/social/sitemap
hostname metadata. The generated preview page also receives a **Back to Framefolio**
link; `SITE_BASE` chooses its destination (`/` by default, `/SlowPlay/` for Pages).
The root build adds the same return link to the gallery's index page.

The original `.openai/hosting.json` identity and original `.gitignore` were
deliberately excluded. This project does not alter or reuse the original hosted
Site's identity. The original upstream `scripts/build.mjs` is recoverable from the
source commit; the local adaptation resolves the Tailwind CLI through Node so
hoisted monorepo installs work.

The site needs no backend, database, account, or remote API. It loads Google Fonts
with local system-font fallbacks. Appearance and layout preferences use browser
storage, and the preview's Copy link button uses the clipboard when available.
