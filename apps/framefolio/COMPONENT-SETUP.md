# React footer component setup

Framefolio retains its static HTML/CSS/JavaScript shell and mounts the supplied React component as a locally bundled footer island. The gallery does not need React to operate.

## Project structure

- `components/ui/murmuration-wordmark.tsx`: the supplied flock component, adapted for Framefolio’s palette, responsive footer size, playback controls, and accessibility.
- `components/ui/demo.tsx`: standalone usage example.
- `src/footer.tsx`: React entry point that connects appearance and the external Pause/Play control.
- `src/styles/tailwind.css`: Tailwind v4 utilities, without global Preflight resets that would change the existing site.
- `lib/utils.ts`: the standard `cn` helper for future shadcn components.
- `components.json`: shadcn configuration with TypeScript, `@/components/ui`, and the stylesheet path.
- `tsconfig.json`: React JSX and the `@/*` alias, resolved from the project root.
- `scripts/build.mjs`: bundles React/ReactDOM and the component into `dist/murmuration-footer.js`, then builds `dist/tailwind-utilities.css`.

`components/ui` is the component directory rather than `dist`: reusable TypeScript source belongs outside generated hosting output. The alias and shadcn configuration point to the same directory, so imports and future generated components agree.

## Install and build

From the project directory:

```sh
npm ci
npm run typecheck
npm run build
```

The package lock records the versions used. React, ReactDOM, TypeScript, esbuild, Tailwind, their type declarations, and the utility helper dependencies are configured. The footer fetches no images or external scripts; React is bundled locally. The page’s existing Google Fonts request has local font fallbacks.

For additional shadcn components, the project already has the manual setup configuration. Use the official CLI to add an individual component, for example:

```sh
npx shadcn@latest add button
```

Review any generated styles against Framefolio’s warm theme tokens. This footer itself does not require a shadcn control, context provider, icon package, or stock photography.

## Footer behavior

The flock forms `Framefolio`, flies freely, reforms, and responds to a fine pointer. It begins in the formed state so the word is visible immediately. The footer uses warm ivory/tan/charcoal/orange in light mode and warm charcoal/ivory/orange in dark mode.

The Pause button freezes the current state. Offscreen and hidden-tab states cancel animation frames. Reduced motion renders a static formed flock, and unsupported canvas retains a visible HTML wordmark. Bird counts and canvas pixel density are capped for smaller displays. The component supports its original props and adds `paused`.

Official setup references: [shadcn manual installation](https://ui.shadcn.com/docs/installation/manual), [Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli), and [esbuild JSX](https://esbuild.github.io/api/#jsx).
