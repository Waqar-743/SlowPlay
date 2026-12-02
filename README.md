# Framefolio

Framefolio is the primary website at `/`. The illustrated pixel homepage has its own original SVG artwork, interactive Dot playground, and animated GIF. It does not embed or repeat collection projects. The separate template gallery at `/templates.html` contains the eleven authored working projects, complete previews, and gallery controls. All projects remain available at their original standalone URLs. The former `/components.html` address redirects to templates with its filters and anchor preserved.

| Experience | Source | URL |
| --- | --- | --- |
| Framefolio primary website | `apps/framefolio` | `/` |
| Dedicated template gallery | `apps/framefolio/site/templates.html` | `/templates.html` |
| AKI template | `projects/aki` | `/projects/aki/` |
| Grotto | `projects/grotto` | `/projects/grotto/` |
| Skardu | `projects/skardu` | `/projects/skardu/` |
| SlowPlay hero | `projects/arcade` | `/projects/arcade/` |
| Kharpocho Explorer | `projects/kharpocho` | `/projects/kharpocho/` |
| RAAH Spatial Fitting Room | `projects/raah` | `/projects/raah/` |
| MEHR Runway | `projects/mehr` | `/projects/mehr/` |
| Offcut | `projects/offcut` | `/projects/offcut/` |
| Try the Look — Runway | `projects/try-the-look` | `/projects/try-the-look/` |
| TARROW — Work ’26 | `projects/tarrow` | `/projects/tarrow/` |
| Butterly — 3D Cookie Tin | `projects/butterly` | `/projects/butterly/` |

## Run and verify

Use Node 22.12 or newer, and install once at the repository root.

```sh
npm ci
npm run build
npm run preview
```

Open `http://127.0.0.1:4173/`. The root build first compiles Framefolio, copies its output to `dist/`, and then adds the seven project builds under `dist/projects/`. The AKI build never writes the primary `dist/index.html`.

RAAH and MEHR retain their original single-screen designs from repository commit `0a54bb3f676da37afbe5c2d92597a7badb069469`. The gallery also finds MEHR when searching for “Mahr”. SlowPlay publishes only its original pixel-forest hero and atmosphere controls; its catalogue, featured projects, game routes, navigation and footer are absent from the template. The historical game source remains available in the repository. RAAH, MEHR and SlowPlay omit the injected return arrow to keep their authored hero composition intact.

On machines with limited disk space, set `FRAMEFOLIO_BUILD_CACHE` to a dedicated temporary directory on another drive. Project compilation uses that directory while the final website still goes to `dist/`. The default build and hosting behavior stay the same.

```sh
npm run lint
npm run typecheck --workspace @framefolio/home
npm test
npx playwright install chromium
npm run test:e2e
```

Browser tests check strict homepage/gallery separation, original SVG and multi-frame GIF assets, the homepage playground, gallery search/filter/history, complete desktop/mobile preview geometry, actual in-frame controls, global Live/Stills mode, single-scene lifecycle, reduced motion, keyboard access, responsive layouts, theme preferences and direct project navigation. They also cover RAAH/MEHR interactions and SlowPlay's hero-only scope. The retained AKI and Grotto regressions remain available. Historical arcade game browser tests are archived with their source and are not run against the hero-only public page; game logic unit tests remain available. Skardu's inherited AKI test file remains for provenance; integration checks exercise Skardu's actual controls. Evidence is ignored under `test-results/` and `playwright-report/`.

Live previews keep the complete logical desktop canvas (1440 × 900) or mobile canvas (390 × 844) visible with proportional scaling. The preview remains scrollable and interactive. Only one scene runs at a time; leaving the viewport or hiding the tab unloads it. Stop unloads the scene, and Restart begins again. Reduced motion shows an authentic still with an explicit Play control. Enlarge stays on the current page. The embedded projects hide the standalone return arrow, preserving the authored design.

Homepage artwork is original and independent of the template collection. Regenerate its SVG icons, mascot, scene and animated GIF with `python scripts/create-pixel-assets.py`. Bricolage Grotesque, Silkscreen, the ink/lime palette, dotted texture and pressed controls follow the reference design direction; the artwork and homepage copy belong to Framefolio.

Preview stills are captured from the actual local projects. To refresh them after a project changes, build, run the preview server, then run `node scripts/capture-previews.mjs`. The script accepts `PREVIEW_ORIGIN` and `PREVIEW_OUTPUT` for alternate server and output locations, and a comma-separated `PREVIEW_SLUGS` to capture only selected projects.

## Hosting

Vercel uses repository-root `vercel.json`: `npm ci`, `npm run build`, static output `dist`. `SITE_BASE` defaults to `/` and must be unset for Vercel. Root HTML is Framefolio; each working project has its own document. Hero-only templates omit added navigation. The old nested Framefolio gallery URL redirects to the primary website. Legacy arcade hashes open the SlowPlay hero.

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
