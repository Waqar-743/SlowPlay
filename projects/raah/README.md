# RAAH — Spatial Fitting Room hero

A single-screen Pakistani menswear hero template. The model, floating garment arc, category tabs, glass sidebar and compact product controls share one viewport. There are no extra page sections or store pages.

## Preview and build

The main Framefolio site lists RAAH under **Templates**, both in the collection and the dedicated Templates section. Preview it at `/projects/raah/`. The same relative route works on GitHub Pages under `/SlowPlay/projects/raah/`.

From the repository root:

```sh
npm run check --workspace @framefolio/raah
npm run build
npm run preview
```

The build simply copies `site/` to this workspace's generated `dist/`. There are no runtime JavaScript dependencies. `site/index.html` can also be served directly by any static server.

## Customize

- `site/index.html`: hero markup, sidebar and controls.
- `site/style.css`: glass treatment, spatial composition and responsive layout.
- `site/app.js`: carousel navigation, scan transitions and compact controls.
- `site/catalog.js`: menswear data, original garment SVGs and interface icons.
- `site/assets/`: six original model cutouts, showroom image, favicon, GIF and preview thumbnail.

## Artwork and preview scope

RAAH is an original fictional Pakistani brand concept. Its showroom and six photographic model looks were generated for this project. Garment illustrations and icons are original SVG assets. The orbit is an original animated GIF. Fonts are DM Sans and Manrope from Google Fonts, with system fallbacks.

The six model photographs show related styled outfits, rather than exact photographic try-ons for every product or colour. The size and colour controls illustrate the hero interaction. Prices and product specifications are sample content. This template has no checkout, shopping bag, customer accounts or personal-fit prediction.
