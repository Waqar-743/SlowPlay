# Reference research — 6 November 2026

The three requested references were reviewed before implementation. Their design patterns informed an original gallery; reference artwork, thumbnails, GIFs, branding, and component source code were not copied.

## React Bits

https://reactbits.dev/
https://reactbits.dev/components/tilted-card
https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md

The official library offers source components in JavaScript or TypeScript with CSS or Tailwind. Tilted Card describes depth, floating layers, and cursor-responsive motion. Framefolio adapts the broader idea of subtle depth into lightweight image scaling, a preview action that appears on hover/focus, and short entry transitions. It does not require React Bits or a WebGL library. Reduced motion disables movement, and touch devices keep the preview action visible.

The repository currently uses MIT plus a Commons Clause restriction. Since this gallery also showcases templates, copying and redistributing restricted component source would require attention to those terms. No React Bits source was incorporated.

## Designeer

https://designeer.xyz/

Reviewed in the in-app browser because normal page extraction failed. Observed a browse sidebar, search, category chips, visual masonry previews, and item details with shareable URLs. Framefolio takes the concise category taxonomy and image-first browsing approach, using a simpler header appropriate for a personal portfolio. The requested new-tab full-view experience replaces the reference’s overlay interaction. Its blue accents and colorful artwork are not reused.

## 21st.dev

https://21st.dev/
https://21st.dev/@ddoemonn/components/filter-grid
https://21st.dev/@ln-dev7/components/gallery-02
https://21st.dev/terms

Filter Grid demonstrates category controls with counts and animated results. Gallery Grid with Captions is relevant to a responsive, two-column presentation. Framefolio implements its own controls, counts, responsive captions, live search status, and empty state. Marketplace media and component source licenses are distinct; no marketplace preview assets were reused.

## Final direction

- Warm ivory, charcoal, and burnt orange with only warm neutral supporting shades.
- Sans-serif navigation with an expressive editorial serif accent.
- Two-column desktop gallery, one-column mobile gallery, large original previews.
- Public browsing with no login. Every project card opens a separate tab.
- Original vector and raster assets, an animated orbital GIF, accessible focus styling, and reduced-motion support.
- Eight explicit sample concepts; character images are identified as AI-generated still renders in their viewers.

No claims about real clients, awards, testimonials, or measured business outcomes are included.

## Landing page, collection navigation, and appearance update

The user supplied a full React Bits landing-page screenshot and asked for its clarity, GitHub/explore actions, light/dark appearance, footer quality, and easier browsing to inform Framefolio. The screenshot was inspected and the official website and current source were reviewed. The following are references, not dependencies copied into Framefolio:

- Hero: https://github.com/DavidHDev/react-bits/blob/main/src/components/landingnew/Hero/Hero.jsx
- Catalog: https://reactbits.dev/get-started/index and https://github.com/DavidHDev/react-bits/blob/main/src/components/common/ComponentList.jsx
- Appearance: https://github.com/DavidHDev/react-bits/blob/main/src/components/setup/color-mode.jsx
- Footer: https://github.com/DavidHDev/react-bits/blob/main/src/components/landingnew/Footer/Footer.jsx and https://github.com/DavidHDev/react-bits/blob/main/src/components/landingnew/Footer/FooterWaves.jsx

React Bits separates a clear product introduction from a searchable catalog. Its footer combines a closing CTA, link directory, and oversized geometric wordmark. Its theme is stored and expressed through a data-theme attribute. Framefolio adapts these ideas to a personal portfolio without copying the component-library positioning, green/blue/purple artwork, source, or footer effect.

Framefolio’s resulting design includes a direct description of all four disciplines, actual-project preview collage, Explore and verified GitHub-profile actions, desktop and mobile collection directories, search/sort/layout controls, a custom orbital footer composition, and persistent system/light/dark appearance. GitHub is the connected user’s public profile, not a claim that this Site has a public GitHub source repository.

Browser preview permission was declined for both the published origin and local preview during this update. Validation therefore used offline document/event simulation, CSS parsing, asset existence, source review, and contrast calculations. A rendered layout review is not claimed. See VERIFICATION.md.
