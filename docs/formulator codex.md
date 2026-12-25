# Formulator Codex — Joe Visual Storyteller

## Purpose

This repository contains Joseph Henry Dunn II’s portfolio and Codex project gallery, focused on staff engineering, operations, infrastructure, security, and applied AI. The app uses React 19, TypeScript, Vite, and plain CSS, and is published with GitHub Pages.

## Project map

| Path | Responsibility |
| --- | --- |
| `projects/index.html` | Second static entry. Its root data attribute selects `ProjectGallery.tsx` with project links and approved captures from `src/data/projects.ts`. |
| `src/App.tsx` | Composes the skip link, navigation, hero, selected work, about, capabilities, contact, and footer. |
| `src/components/` | Page sections and interactive UI. `Experience.tsx` renders selected work. `About.tsx` includes career history. `Skills.tsx` renders capabilities. |
| `src/data/content.ts` | Shared portfolio copy, metrics, case studies, capabilities, career history, and navigation. Some section copy and contact links remain in components. |
| `src/design-system/tokens.css` | Runtime color, gradient, typography, spacing, radius, shadow, and transition tokens. The theme color in `index.html` and `public/favicon.svg` mirror the palette. |
| `src/index.css` | Global styles, component styles, responsive rules, and motion preferences. |
| `src/main.tsx` | App entry; imports tokens and styles, then mounts React. |
| `docs/DESIGN_SYSTEM.md` | Neon Tides design principles and component guidance. `src/design-system/tokens.css` remains the source of truth for runtime values. |
| `vite.config.ts` | GitHub Pages base path: `/joevisualstoryteller/`. |
| `config/` | TypeScript settings for the app and Vite. The root `tsconfig.json` references both. Build metadata goes in `node_modules/.tmp/`. |
| `docs/assets/` | Repository assets, including the README cover. |

## Commands

Use Node `22.23.2` from `.nvmrc`; `package.json` also permits Node 24 or newer.

```bash
npm install
npm run dev
npm run lint
npm run build
npm run audit
npm run check
npm run preview
```

`npm run check` runs lint, build, and the high-severity dependency audit. Run it with registry access before a release. There is no test script in `package.json`.

## Content and navigation

Update shared copy and data in `src/data/content.ts`; check the relevant components for copy or links stored directly in JSX. Keep claims and metrics accurate and supported. Keep navigation IDs unique and aligned with their section IDs and links:

```text
home | work | about | capabilities | contact
```

## Design and accessibility

- Follow the Neon Tides principles in `docs/DESIGN_SYSTEM.md`: angled plum frames, restrained accents, useful evidence, and clear hierarchy. Use the runtime tokens in `src/design-system/tokens.css` for current values.
- Use the Arial display, body, and data tokens. Keep titles bold, body copy regular, and component styles in `src/index.css`.
- Preserve semantic landmarks, the skip link, visible keyboard focus, meaningful labels, and the mobile menu’s expanded state, Escape dismissal, and focus return.
- The hero system map displays fixed career metrics from `src/components/Hero.tsx`. It animates with browser observers and respects reduced motion, visibility, and viewport intersection. Preserve its accessible description and cleanup when changing it.
- Verify desktop and mobile layouts, navigation anchors, keyboard behavior, and reduced-motion behavior for relevant changes.

## GitHub Pages release

The site URL is https://joevisualstoryteller.github.io/joevisualstoryteller/. Pushing to `main` deploys it: `.github/workflows/ci.yml` audits, lints, and builds, then publishes `dist/` to GitHub Pages only if those pass. Push to `main` only when a release is intended; use a branch otherwise. Do not hand-edit `dist/`. After pushing, confirm the Actions run succeeded and verify the live site.

## Change boundaries

- Preserve the Vite base path unless the hosting URL changes.
- Keep `src/main.tsx` and its dynamic React DOM import intact unless the task calls for changing the entry point.
- Do not edit generated build output.
