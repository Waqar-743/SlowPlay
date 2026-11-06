# Framefolio

A home for six existing SlowPlay experiences. Each keeps its own source, artwork, styles and runtime under `projects/`, and opens from a searchable, filterable gallery.

| Project | Source folder | Published path |
| --- | --- | --- |
| Framefolio gallery | `apps/framefolio` | `/` |
| Original Framefolio Studio gallery and eight sample concepts | `projects/framefolio-original` | `/projects/framefolio-original/` |
| AKI autumn landscape | `projects/aki` | `/projects/aki/` |
| Grotto focus and soundscapes | `projects/grotto` | `/projects/grotto/` |
| Skardu mountain landscape | `projects/skardu` | `/projects/skardu/` |
| SlowPlay Arcade, Island Drift and Rock Paper Scissors | `projects/arcade` | `/projects/arcade/` |
| Kharpocho 3D explorer | `projects/kharpocho` | `/projects/kharpocho/` |

## Run and verify

Use Node 22.12 or newer. Install once at the repository root:

```sh
npm ci
npm run build
npm run preview
```

Open `http://127.0.0.1:4173/`. `npm run dev` builds the complete collection and serves it. For rapid editing of one experience, use `npm run dev --workspace @framefolio/home` (or `@framefolio/aki`, `@framefolio/grotto`, etc.); the root preview is needed for cross-project navigation.

```sh
npm run lint
npm test
npx playwright install chromium
npm run test:e2e
```

The central browser runner tests the gallery, all project routes and assets, AKI and Grotto interactions, and the arcade regression suites. Skardu's inherited AKI test file is retained for provenance but does not describe its new artwork; the integration suite verifies Skardu's real controls instead. Browser evidence is ignored under `test-results/` and `playwright-report/`.

## Hosting and routing

Vercel uses `vercel.json`: repository root, `npm ci`, `npm run build`, static output `dist`. `SITE_BASE` defaults to `/` and must remain unset on Vercel. Each project builds as a separate static document. Trailing-slash paths and existing arcade hash routes work without an SPA catch-all rewrite. Unknown paths should return 404.

GitHub Pages uses the workflow in `.github/workflows/deploy.yml`, with `SITE_BASE=/SlowPlay/`. Pull requests verify both the Vercel root build and Pages-prefixed routes. Only a successful main-branch workflow publishes Pages; a PR does not replace production.

To check the Pages build locally in PowerShell:

```powershell
$env:SITE_BASE='/SlowPlay/'
npm run build
npm run test:e2e -- --project=framefolio
npm run preview
```

Open `http://127.0.0.1:4173/SlowPlay/`. Clear `SITE_BASE` before building for Vercel. A Vercel preview can be checked with `QA_ORIGIN=https://the-preview-host` and the `framefolio` browser project, provided deployment protection permits access.

## Preserved projects and branches

`projects/manifest.json` records exact snapshot SHAs and how all eight original branches relate to the six projects. Existing branch refs are unchanged. The arcade comes from its latest complete main-branch snapshot immediately before it was removed for AKI; it already includes both Island Drift branches. The scenery-focus branch was already merged into main. Kharpocho is imported from its nested explorer subtree, without duplicating that branch's AKI copy. The separate `framefolio` branch appeared in a final refresh and is retained as Framefolio Studio, including its original sample concepts. Its authored static pages are under `site/`; its React footer and Tailwind styles rebuild from source. The historical package manifest and lock remain alongside the workspace package for provenance.

Project READMEs, artwork provenance, research and license notices remain alongside their code. The root workspace lock replaces individual package locks. Three.js versions remain separate where required. Build paths, package names and Kharpocho's formerly root-relative asset URLs were adapted for the collection. Generated build outputs are ignored.

Kharpocho downloads retain the original project archive for provenance; current integrated source is in this repository. Grotto's reference-derived artwork retains its original attribution and licensing caveats. Do not remove these notices when redistributing assets.

See `docs/deployment-audit.md` for verified production state and remaining deployment limits.
