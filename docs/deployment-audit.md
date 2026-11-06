# Deployment audit — 7 November 2026

## Existing production

- Main head at inspection: `a4d659c57a63a5c200f28aec3e2ce5cc0a5e6d9a`.
- GitHub Pages is configured with workflow publishing, main source, HTTPS enforced, public URL https://waqar-743.github.io/SlowPlay/.
- Latest main workflow 41034970015 succeeded; deployment ID 7435200921 references the same main commit. The published AKI page rendered its actual controls in a browser.
- GitHub reports a successful Vercel check on that main commit, updated 6 November 2026 at 19:25:34 UTC. Check target: https://vercel.com/waqars-projects-f3b5ee41/slow-play/33aZdhviH5fteugPPKB5DMz7cjZy.
- Repository homepage: https://slow-play-xi.vercel.app/. The HTML title loads, but the browser showed an empty app. The source hard-codes `/SlowPlay/`; this collection supplies independent bases for each deployment target.

## Changes in this PR

- Root `vercel.json` explicitly configures a static monorepo build from the repository root into `dist`.
- Pages builds with `/SlowPlay/`; Vercel builds with `/`.
- All six project documents receive an accessible link back to the gallery. Dynamic Kharpocho textures and model/download/reference links respect project bases. The separate `framefolio` branch appeared in a final branch refresh and is preserved with its original eight labeled sample concepts.
- Existing branches and production main are not rewritten. Review and merge the PR to update production.

## Limits

The authenticated Vercel project settings were not accessible during this run. Therefore the current production branch, root-directory override, ignored-build setting, environment overrides and automatic preview policy were not independently verified. A successful GitHub Vercel check confirms deployment activity for the existing repository commit, but does not establish that this PR has reached production.

Before merge, verify the PR's Vercel preview, and ensure root directory is the repository root, production branch is main, output is dist, and SITE_BASE is unset. After merge, check both deployed homepages and every project URL, plus arcade hash routing. Record actual preview/CI outcomes in the PR; do not treat local checks as proof of production deployment.
