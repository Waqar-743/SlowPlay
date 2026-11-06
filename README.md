# Framefolio

A public portfolio gallery built in HTML, CSS, and JavaScript. No account, database, or build step is needed for visitors.

## Updating the collection

Edit `dist/projects.js`. Each record has a unique slug, title, category, description, thumbnail, type, tools, featured flag, and sample/concept flag. Add `destinationUrl: 'https://your-live-project.example'` to send visitors straight to a real website in a new tab. Without it, the card opens the local shareable preview page.

Current categories: Websites, Hero Sections, Templates, and 3D Characters. Update the category list in `dist/app.js` if you add more categories. All starting records are explicitly labeled sample concepts. Remove or replace the sample text in the About section when your own work is ready.

For image projects, set type to `render` and provide your image path. The preview includes image zoom. These are still renders; interactive 3D model rotation is not claimed or simulated. Real model files were not supplied. For additional live concept previews, add a matching definition in `dist/preview.js`, or use a destinationUrl.

Put thumbnails and images in `dist/assets/`. Use optimized WebP/JPEG/PNG for photos and SVG for vector art. Update `dist/collection.json` alongside the collection. Adjust the archive range, navigation count, and intro sample count in `dist/index.html` when the number of projects changes.

## Design and assets

Palette: warm ivory #F3EFE7, charcoal #211F1B, burnt orange #BA4A24, and warm taupe/brown shades. Blue, pink, and light green are excluded from UI, generated artwork, favicons, and social graphics. The palette deliberately excludes all green and cool accents.

Includes original SVG preview compositions, a custom F logo, SVG and multi-size ICO favicons, an Apple touch icon, social covers, a procedural 24-frame orbital GIF with reduced-motion SVG fallback, and two original AI-generated character renders. See `ASSET-PROMPTS.md` for generation prompts and `RESEARCH.md` for the references and design decisions.

Google Fonts supplies DM Sans and DM Serif Display; local Segoe UI/Georgia fallbacks are defined. The site’s application code has no third-party runtime dependencies.

## Local preview

Serve the `dist` directory with any static web server. For example, from that directory use `npx serve .`. Directly opening index.html also supports the gallery, though clipboard copying may require HTTPS or localhost.

## Hosting

The complete deployable website is in `dist/`. Host that folder on a static host. `.openai/hosting.json` contains the existing Sites identity; preserve it when updating this Site.

The original portfolio images and live project links were not supplied, so the published starting collection contains eight clearly marked sample concepts. No personal email address or unverified social profile has been published.
