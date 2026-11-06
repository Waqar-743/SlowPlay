# Deployment audit — 7 November 2026

Framefolio is the primary website. The original Framefolio source from branch `framefolio` is located in `apps/framefolio`; it builds to the root of the deployed static output. Five working projects are nested under `/projects/`. AKI is a Templates entry, never the root homepage.

## Baseline

Before this change, main `a4d659c57a63a5c200f28aec3e2ce5cc0a5e6d9a` still served AKI. GitHub Pages deployment 7435200921 succeeded at https://waqar-743.github.io/SlowPlay/. The Vercel production URL https://slow-play-xi.vercel.app/ returned AKI HTML and a `/SlowPlay/assets/` script URL that returned 404.

GitHub Vercel statuses and the Vercel bot confirm that the connected project is `slow-play`, points to this repository, and uses repository root (`rootDirectory: null`). The old production content came from main's old app, rather than the new Framefolio source.

## Build and routing

- `scripts/build.mjs` explicitly copies the primary Framefolio build to root `dist/` before adding project subdirectories.
- Vercel uses `/`; Pages uses `/SlowPlay/`.
- Native Framefolio cards for working projects open actual project routes. AKI is also present in the Templates section.
- Original sample concepts keep their own `project.html?project=...` previews and disclosures.
- Original branches and project sources are preserved.

## Verification record

PR #4 contains the implementation and CI results. The previous integrated collection passed all 26 unit checks and 57 browser checks. The promotion of original Framefolio to the primary homepage has its own updated integration checks and deployment records in that PR.

The user explicitly requested publishing Framefolio on main. After merging, verify the production Vercel deployment for the new main SHA, root Framefolio HTML, delivered script/CSS assets, nested project paths and AKI under Templates, plus the Pages workflow deployment. Vercel dashboard and browser access were previously unavailable; distinguish HTTP delivery checks from full interactive browser checks in the final report.
