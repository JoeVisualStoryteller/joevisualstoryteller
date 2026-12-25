# Contributing

This portfolio uses React, TypeScript, Vite, and plain CSS. Keep changes focused, preserve existing work, and support professional claims and metrics with evidence.

## Project structure

Paths start at the repository root. See the [project map](formulator%20codex.md), [external repositories](repositories.md), and [security policy](SECURITY.md).

- `tsconfig.json` references the app and build configurations in `config/`. TypeScript stores build metadata in `node_modules/.tmp/`.

- Vite builds `index.html` and `projects/index.html`. Check both under `/joevisualstoryteller/`, including a reload of `projects/#test-story` and the link back to `#work`.
- Add only privacy-reviewed captures with verified provenance to `src/data/projects.ts`. Import the image and supply its dimensions, descriptive alt text, and a factual caption. Keep private source details out of public assets.
- `src/App.tsx` composes both pages; `src/components/` contains its sections and interactive UI.
- `src/data/content.ts` holds shared content, metrics, case studies, capabilities, career history, and navigation. Some copy and links live in components.
- `src/design-system/tokens.css` defines runtime design tokens; `src/index.css` contains styles, responsive rules, and motion preferences. See the [design guide](DESIGN_SYSTEM.md) for design principles.
- Navigation and page content share fluid gutters. Check spacing across 700–701px and 1080–1081px. Keep the gallery’s back link below the fixed navigation at every width.
- The hero draws its skyline in `src/components/Hero.tsx` and its sunset in CSS. The older image in `src/assets/` is unused. `public/` contains files served as static assets. `docs/assets/` contains repository assets such as the README cover.
- `src/main.tsx` imports styles and mounts React. Preserve its dynamic React DOM import unless the change requires otherwise.
- `vite.config.ts` configures the GitHub Pages base path. Preserve it unless the hosting path changes.

## Neon Tides design tokens

`src/design-system/tokens.css` is the single source of truth for colors, gradients, shadows, type, spacing, radii, and motion. Use `var(--ds-…)` references in styles and components. Update the [token reference](DESIGN_SYSTEM.md#token-reference) whenever tokens change.

The browser theme and standalone favicon load independently of the stylesheet. When changing deep plum, update the theme color in `index.html` and the background in `public/favicon.svg`. When changing warm white, update the favicon text.

## Development

Use Node `22.23.2` from `.nvmrc`; Node 24 or newer is also supported.

```bash
npm install
npm run dev
npm run lint
npm run build
npm run audit
npm run check
npm run preview
```

`npm run check` runs lint, build, and the high-severity dependency audit. Run it with registry access before a release. An offline audit can miss new advisories. The project has no test script.

## Changes and verification

- Reuse existing components, tokens, and styles where practical. Update shared content in `src/data/content.ts` and check components for locally defined copy or links.
- Keep navigation links and unique section IDs aligned: `home`, `about`, `work`, `capabilities`, and `contact`.
- Preserve semantic landmarks, meaningful labels, the skip link, visible focus, keyboard access, reduced-motion support, and the mobile menu's Escape and focus behavior.
- For UI changes, inspect desktop and mobile layouts, anchors, keyboard navigation, and reduced motion as relevant. For hero animation changes, also check resizing, visibility, motion preference changes, and cleanup.
- Update documentation when behavior or project operation changes. Do not edit generated build output.

## Deployment

The [CI and deploy workflow](../.github/workflows/ci.yml) runs on pull requests and pushes to `main`. It audits dependencies, lints the code, and builds the site.

- Use a separate branch until the change is ready to publish.
- A push to `main` publishes `dist/` to GitHub Pages after all checks pass. Leave the retired `gh-pages` branch untouched.
- Confirm both jobs succeeded in [GitHub Actions](https://github.com/JoeVisualStoryteller/joevisualstoryteller/actions/workflows/ci.yml). Verify the change on the [published portfolio](https://joevisualstoryteller.github.io/joevisualstoryteller/).
- Do not hand-edit generated output or rewrite history.
