# Framefolio

The original Framefolio site is the primary website at `/`. Its collection contains seven working projects alongside eight clearly labeled design samples. AKI appears in the Templates section and opens its own experience; it does not replace the homepage.

| Experience | Source | URL |
| --- | --- | --- |
| Framefolio primary website | `apps/framefolio` | `/` |
| Framefolio sample previews | `apps/framefolio/site/project.html` | `/project.html?project=forma` and other sample slugs |
| MEHR runway hero | `projects/mehr` | `/projects/mehr/` |
| RAAH hero template | `projects/raah` | `/projects/raah/` |
| AKI template | `projects/aki` | `/projects/aki/` |
| Grotto | `projects/grotto` | `/projects/grotto/` |
| Skardu | `projects/skardu` | `/projects/skardu/` |
| SlowPlay Arcade | `projects/arcade` | `/projects/arcade/` |
| Kharpocho Explorer | `projects/kharpocho` | `/projects/kharpocho/` |

## Run and verify

Use Node 22.12 or newer, and install once at the repository root.

```sh
npm ci
npm run build
npm run preview
```

Open `http://127.0.0.1:4173/`. The root build first compiles Framefolio, copies its output to `dist/`, and then adds the seven project builds under `dist/projects/`. The project builds never write the primary `dist/index.html`.

```sh
npm run lint
npm run typecheck --workspace @framefolio/home
npm test
npx playwright install chromium
npm run test:e2e
```

Browser tests check the native Framefolio collection, Templates/AKI navigation, responsive layouts, real project assets, original sample details and theme preferences, plus the retained AKI, Grotto and arcade regressions. Skardu's inherited AKI test file remains for provenance; integration checks exercise Skardu's actual controls. Evidence is ignored under `test-results/` and `playwright-report/`.

## Hosting

Vercel uses repository-root `vercel.json`: `npm ci`, `npm run build`, static output `dist`. `SITE_BASE` defaults to `/` and must be unset for Vercel. Root HTML is Framefolio; each working project has its own document and return link. The old nested Framefolio gallery URL redirects to the primary website. Arcade hash routes remain supported.

GitHub Pages uses the same primary site with `SITE_BASE=/SlowPlay/`. The workflow verifies both URL layouts; only `main` publishes Pages.

To test Pages locally in PowerShell:

```powershell
$env:SITE_BASE='/SlowPlay/'
npm run build
npm run test:e2e -- --project=framefolio
npm run preview
```

Open `http://127.0.0.1:4173/SlowPlay/`. Clear `SITE_BASE` before building for Vercel.

## Preserved source

`projects/manifest.json` records the original Framefolio homepage SHA and exact project snapshot SHAs, including how all eight original branches relate to these sources. Existing branch refs remain intact. The arcade snapshot includes both Island Drift branches and the later Rock Paper Scissors game. Kharpocho comes from its explorer subtree. The scenery-focus change was already merged into the retained AKI source.

Framefolio's authored static files are under `apps/framefolio/site/`; its React footer and Tailwind styles rebuild from source. Historical README/package manifests remain alongside the workspace files. The original Sites hosting identity is not reused. The previous derivative gallery is removed from the deployed source so it cannot override Framefolio.

Project READMEs, research, artwork provenance and license notices remain beside their code. Kharpocho's download archive is the original snapshot; current integrated source is in this repository. Grotto's reference-derived artwork retains its attribution and licensing caveats.
