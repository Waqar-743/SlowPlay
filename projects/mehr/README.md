# MEHR — Runway hero template

A single full-screen Pakistani fashion hero with a synchronized product sidebar. There is no header, navigation, footer, or content beneath the hero. The template opens directly at `/projects/mehr/` from Framefolio's Templates gallery and Templates chapter.

The six model cutouts and twelve matching products were generated for the original Lahore-inspired MEHR brand concept. They are embedded in `site/index.html`; Google Fonts are the only remote resources. The generated-image prompts are recorded in `IMAGE-PROMPTS.md`.

Drag right, scroll, use the previous/next buttons, or focus the runway and use arrow keys to move through the endless six-look line. One shared position drives the runway depth, rolling look number, and product track. On phones the product rail becomes horizontal. Saved pieces and quick-add feedback are local demo interactions; ordering and payments are not connected.

Run `npm run build --workspace @framefolio/mehr` from the repository root, or use `npm run build` to include it with the gallery. The build deliberately skips Framefolio's injected return link to keep the preview limited to the hero and sidebar.
