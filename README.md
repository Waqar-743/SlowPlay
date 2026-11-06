# Framefolio

A public portfolio gallery with a static HTML/CSS/JavaScript shell and a locally bundled React footer effect. Visitors do not need an account or database connection.

## Expanded landing page and murmuration footer

The landing page now includes six additional chapters: a featured-project spotlight, an interactive Hero Lab, a character showcase, a template shelf, three original design notes, and six FAQs. The spotlight supports keyboard-operated tabs; the Hero Lab switches between three visual directions and connects each to its full preview. The page index links directly to the chapters.

The supplied Murmuration Wordmark React component is integrated in the footer as `Framefolio`. Its birds form the word, scatter, reform, and respond to the pointer. Both appearance modes use the warm palette. Playback can be paused, and animation stops offscreen or while the browser tab is hidden. Reduced motion produces a static formed flock. A visible word remains if canvas or JavaScript is unavailable.

See `COMPONENT-SETUP.md` for the TypeScript/React/Tailwind/shadcn structure, dependency installation, and build commands. `dist/` contains the complete ready-to-host output; the component source is in `components/ui/`.

## Landing page and navigation update

The introduction explicitly describes websites, hero sections, templates, and 3D characters, with an Explore the collection action and links to the verified GitHub profile at https://github.com/Waqar-743. These are profile links, not an invented source repository or GitHub star counter. Update the profile links in `dist/index.html` and `dist/project.html` if the intended destination changes.

The collection includes a grouped desktop directory with direct project links, a mobile category strip and project directory, search across titles/descriptions/tools, title sorting, grid/list layouts, reset controls, keyboard shortcuts, and shareable filter/search URLs. Each project still opens in a new tab. Preview pages add a grouped project switcher and previous/next links.

Light and dark appearances cover the landing page, navigation, collection controls, footer, and preview shell. The initial theme follows the system preference; header controls and the footer Appearance selector can override it. Preferences persist in browser storage and synchronize across tabs. Theme initialization runs before styles to avoid a flash of the wrong appearance. Artwork retains its authored palette in either appearance.

`dist/landing-v2.css` contains the theme tokens and landing/browser layouts. `dist/footer-v2.css` contains the closing CTA and directory. `dist/sections-v3.css`, `dist/interactive-sections-v3.css`, and `dist/sections-v3.js` add the expanded chapters and controls. `dist/theme.js` handles appearance; `dist/preview-navigation.js` handles preview browsing. The footer’s React runtime is bundled locally.

## Updating the collection

Edit `dist/projects.js`. Each record has a unique slug, title, category, description, thumbnail, type, tools, featured flag, and sample/concept flag. Add `destinationUrl: 'https://your-live-project.example'` to send visitors straight to a real website in a new tab. Without it, the card opens the local shareable preview page.

Current categories: Websites, Hero Sections, Templates, and 3D Characters. Update the category list and URL slugs in `dist/app.js`, plus the quick links in `dist/index.html`, if you add categories. All starting records are explicitly labeled sample concepts. Set `concept: false` for your real work and remove or replace the sample text in the About section when ready.

For image projects, set type to `render` and provide your image path. The preview includes image zoom. These are still renders; interactive 3D model rotation is not claimed or simulated. Real model files were not supplied. For additional live concept previews, add a matching definition in `dist/preview.js`, or use a destinationUrl.

Put thumbnails and images in `dist/assets/`. Use optimized WebP/JPEG/PNG for photos and SVG for vector art. Update `dist/collection.json` alongside the collection. Navigation and showcase counts are generated from the records. Update the About section’s sample count when the number of projects changes.

## Design and assets

Palette: warm ivory, charcoal, burnt orange, and warm taupe/brown shades. Light appearance uses #F3EFE7 paper, #211F1B text, and #AD4524 accent; dark appearance uses #191815 paper, #F0E9DE text, and #D9865B accent. Blue, pink, and light green are excluded from UI, generated artwork, favicons, and social graphics. The palette deliberately excludes all green and cool accents.

Includes original SVG preview compositions, a custom F logo, SVG and multi-size ICO favicons, an Apple touch icon, social covers, a procedural 24-frame orbital GIF with reduced-motion SVG fallback, and two original AI-generated character renders. See `ASSET-PROMPTS.md` for generation prompts and `RESEARCH.md` for the references and design decisions.

Google Fonts supplies DM Sans and DM Serif Display; local Segoe UI/Georgia fallbacks are defined. The static gallery runs independently of the bundled React footer.

## Local preview

Serve the `dist` directory with any static web server. For example, from that directory use `npx serve .`. Directly opening index.html also supports the gallery, though clipboard copying may require HTTPS or localhost.

## Hosting

The complete deployable website is in `dist/`. Host that folder on a static host. `.openai/hosting.json` contains the existing Sites identity; preserve it when updating this Site.

The original portfolio images and live project links were not supplied, so the published starting collection contains eight clearly marked sample concepts. No personal email address or unverified social profile has been published.
