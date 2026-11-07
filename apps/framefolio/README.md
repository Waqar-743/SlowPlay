# Framefolio — main portfolio website

The primary website uses the original Framefolio design from the `framefolio`
branch at commit `a52748010cffeac6131e28fb914cc851cbfe06d5` of
[Waqar-743/SlowPlay](https://github.com/Waqar-743/SlowPlay/tree/a52748010cffeac6131e28fb914cc851cbfe06d5).
The original branch remains unchanged. Its authored `dist/` files live in `site/`,
alongside the React wordmark source, assets, original documentation, and configuration.
`README.original.md`, `package.original.json`, and `package-lock.original.json`
retain the original upstream documentation and dependency manifests.

## Collection

The homepage contains **14 entries**: six working interactive projects and the
original eight clearly labeled sample concepts. MEHR and AKI are Templates entries with
featured articles in the homepage's Templates chapter; Framefolio remains the main site.

| Working project | Category | Direct route |
| --- | --- | --- |
| MEHR — Runway | Templates | `projects/mehr/` |
| AKI | Templates | `projects/aki/` |
| Grotto | Hero Sections | `projects/grotto/` |
| Skardu | Hero Sections | `projects/skardu/` |
| SlowPlay Arcade | Websites | `projects/arcade/` |
| Kharpocho Explorer | 3D Experiences | `projects/kharpocho/` |

`site/projects.js` drives the collection, directory, search, category filters,
counts, and preview navigation. `site/collection.json` mirrors the same records.
Working entries use `concept: false` and direct `destinationUrl` routes. Opening
`project.html?project=aki` or another working-project slug redirects to that
project rather than displaying a sample design. Relative assets and destinations
work at both `/` and the GitHub Pages `/SlowPlay/` prefix.

Forma, Orbit, Folio, Fieldnotes, Archive, and Mono retain their browser concept
previews. Morrow and Pebble remain AI-generated still character renders with
image zoom; they are not interactive models. Search, sorting, grid/list layouts,
appearance preferences, spotlight tabs, the Hero Lab, template and character
chapters, design notes, FAQs, and the animated wordmark retain the original design.

## Build and verify

From the repository root after `npm ci`:

```sh
npm run build --workspace @framefolio/home
npm run typecheck --workspace @framefolio/home
```

The workspace build copies `site/` into a fresh app-local `dist/`, then rebuilds
the original React footer and Tailwind utilities through workspace dependencies.
The root build copies that homepage into the deployment output and adds all six
project builds. Authored `site/` files retain the original Site's canonical/social
metadata for provenance; generated output removes those legacy hostname entries
from the HTML, robots file, and sitemap. Preview pages use their native links back
to the primary Framefolio homepage.

The original `.openai/hosting.json` identity and original `.gitignore` are excluded.
This workspace does not reuse or alter the original hosted Site identity. The
upstream build helper remains recoverable from the source commit; the adapted
helper resolves Tailwind through Node so hoisted dependencies work.

The website needs no backend, database, account, or remote API. It loads Google
Fonts with system fallbacks. Appearance and layout preferences use browser
storage; Copy link uses the clipboard when available.
