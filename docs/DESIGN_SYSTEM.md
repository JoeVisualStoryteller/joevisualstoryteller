# Neon Tides design system

The portfolio adapts the [Neon Tides slide deck](https://chatgpt.com/space/page_1e2ea66ba4588191a255a589d3d32955) and its [cover reference](https://chatgpt.com/space/page_6b1d0f28486c8191aeaefb1d60a44c88). Angled plum borders separate the introduction from a golden skyline. Four animated nodes surround the diamond core. They show fixed career metrics from `src/components/Hero.tsx`. The skyline uses original SVG paths and CSS gradients. It needs no external images or fonts.

## Visual hierarchy

- **Deep plum** grounds the page and provides dark text on filled controls. Use **warm white** for titles and softer warm tones for supporting text.
- **Coral** highlights the role and starts the primary action gradient. **Sunset gold** calls out metrics and section labels. **Turquoise** marks links, keyboard focus, and offset shadows.
- **Arial Bold** sets titles, numbers and actions. **Arial Regular** sets paragraphs. Short uppercase data labels use the same family with extra tracking. Keep paragraphs in sentence case.
- **Contrast** matters most over the cover. Keep the bright diagonal behind the visual. Give map values, captions and labels their own dark backing. Keep text labels alongside colored signals.

## Component rules

- **Navigation** uses a fixed plum bar with one filled action. At 1000px and below, show the menu toggle. Escape closes the menu and restores focus.
- **Hero** leads with the name and role. Keep the angled bands outside the text column. Stack the copy above the map at 860px and below and replace the bands with a soft glow.
- **System map** layers a striped sun, skyline, water and connections behind the diamond. Keep decoration hidden from assistive technology. Update the accessible description if the figures change.
- **Map control** sits beside the title, outside the image role. Use Tab to focus it and Enter or Space to pause or resume. A manual pause lasts until the user resumes or reloads the page, including across tab switches and layout changes.
- **Motion** stops when the map leaves the viewport or the page becomes hidden. Show “Motion off” and disable the control while the layout is compact or reduced motion is enabled. At 1080px and below or with reduced motion, park nodes in the corners. Reduced motion also sets `--ds-transition` to `0s` and disables smooth scrolling. Preserve observer and listener cleanup.
- **Cards** share a plum gradient, coral edge and subtle turquoise shadow. Place Selected work immediately after the hero. Give each case a stable fragment link and separate the problem, decisions, and result. Keep reported outcomes with their case. Use three capability columns above 860px, two from 520px through 860px, and one below 520px.
- **Eyebrows** pair a slanted gradient bar with a short uppercase label. **Tags** use compact outlined rectangles for taxonomy.
- **Buttons** use plum type on coral to gold, with a turquoise offset shadow. On hover the fill turns turquoise. Keep a distinct keyboard outline and the skip link.

## Content rules

- Lead with systems engineering and operations authority.
- Use applied AI as production capability, not as the identity of the site.
- Use metrics only when they prove scope or outcome.
- Define charged phrases such as “lethal ICs” through plain language nearby.

## Token reference

Edit `src/design-system/tokens.css` and this table together. Consume the tokens in `src/index.css`. The browser theme in `index.html` and the standalone favicon mirror the palette outside the page stylesheet.

### Neon Tides

| Token | Value |
| --- | --- |
| `--ds-color-plum` | `#210E29` |
| `--ds-color-white` | `#FFF3E8` |
| `--ds-color-coral` | `#FF7C87` |
| `--ds-color-turquoise` | `#65E2D8` |
| `--ds-color-gold` | `#FFBF71` |

### Surfaces and contrast

| Token | Value |
| --- | --- |
| `--ds-color-ink` | `#15091E` |
| `--ds-color-raised` | `#402039` |
| `--ds-color-muted` | `#F1DBDF` |
| `--ds-color-faint` | `#EBD3DC` |
| `--ds-color-line` | `#FFF3E833` |
| `--ds-color-frame` | `#FF7C8770` |
| `--ds-color-trace` | `#65E2D88C` |
| `--ds-color-tint` | `#65E2D81A` |
| `--ds-color-nav` | `#210E29F5` |
| `--ds-color-skyline` | `#462039` |
| `--ds-color-sea` | `#18404C` |

### Surfaces

| Token | Value |
| --- | --- |
| `--ds-gradient-nav` | `linear-gradient(105deg, var(--ds-color-plum), var(--ds-color-nav))` |
| `--ds-gradient-button` | `linear-gradient(115deg, var(--ds-color-coral), var(--ds-color-gold))` |
| `--ds-gradient-frame` | `linear-gradient(125deg, var(--ds-color-raised), var(--ds-color-plum) 75%)` |
| `--ds-gradient-case-signal` | `linear-gradient(90deg, var(--ds-color-coral), var(--ds-color-gold) 22%, transparent 70%)` |
| `--ds-gradient-section-ink` | `linear-gradient(170deg, var(--ds-color-ink), var(--ds-color-plum))` |
| `--ds-gradient-blueprint-glow` | `radial-gradient(ellipse at 90% 0%, var(--ds-color-sea), transparent 50%)` |
| `--ds-gradient-contact-glow` | `radial-gradient(ellipse at 95% 100%, #853A50, transparent 58%)` |
| `--ds-gradient-grid` | `linear-gradient(var(--ds-color-tint) 1px, transparent 1px), linear-gradient(90deg, var(--ds-color-tint) 1px, transparent 1px)` |
| `--ds-gradient-mask` | `linear-gradient(to right, transparent, var(--ds-color-ink))` |

### Cover and operational map

| Token | Value |
| --- | --- |
| `--ds-gradient-hero` | `linear-gradient(0deg, var(--ds-color-plum) 25%, transparent 42%), linear-gradient(90deg, var(--ds-color-plum) 40%, transparent 56%), linear-gradient(108deg, var(--ds-color-plum) 42%, #422039 52%, var(--ds-color-ink) 52% 53%, var(--ds-color-coral) 53% 53.3%, #9E4558 53.3%, var(--ds-color-gold) 80%, var(--ds-color-ink) 80% 81%, var(--ds-color-sea) 81%)` |
| `--ds-gradient-hero-mobile` | `radial-gradient(ellipse at 100% 54%, #78314A, transparent 48%), var(--ds-color-plum)` |
| `--ds-gradient-window` | `linear-gradient(var(--ds-color-plum) 8%, #853655 29%, var(--ds-color-coral) 48%, var(--ds-color-gold) 60%)` |
| `--ds-gradient-ocean` | `linear-gradient(var(--ds-color-sea), var(--ds-color-ink) 75%)` |
| `--ds-gradient-sun` | `linear-gradient(var(--ds-color-white), var(--ds-color-gold) 42%, var(--ds-color-coral) 75%)` |
| `--ds-gradient-stripes` | `repeating-linear-gradient(transparent 0 10px, var(--ds-color-frame) 10px 13px)` |
| `--ds-gradient-water` | `repeating-linear-gradient(transparent 0 7px, var(--ds-color-tint) 7px 8px), radial-gradient(ellipse at 50% 0%, var(--ds-color-frame), transparent 60%)` |
| `--ds-gradient-core` | `linear-gradient(135deg, var(--ds-color-raised), var(--ds-color-ink))` |
| `--ds-gradient-node` | `linear-gradient(135deg, var(--ds-color-sea), var(--ds-color-ink) 80%)` |

### Type

| Token | Value |
| --- | --- |
| `--ds-font-body` | `Arial, sans-serif` |
| `--ds-font-display` | `var(--ds-font-body)` |
| `--ds-font-data` | `var(--ds-font-body)` |
| `--ds-weight-bold` | `700` |
| `--ds-text-meta` | `0.875rem` |
| `--ds-text-small` | `1rem` |
| `--ds-text-body` | `1rem` |
| `--ds-text-title` | `clamp(2.5rem, 5.7vw, 5rem)` |
| `--ds-text-title-mobile` | `clamp(2.5rem, 10.5vw, 4.5rem)` |

### Space

| Token | Value |
| --- | --- |
| `--ds-space-1` | `0.25rem` |
| `--ds-space-2` | `0.5rem` |
| `--ds-space-3` | `0.75rem` |
| `--ds-space-4` | `1rem` |
| `--ds-space-5` | `1.5rem` |
| `--ds-space-6` | `2rem` |
| `--ds-space-7` | `3rem` |
| `--ds-space-8` | `4rem` |
| `--ds-space-9` | `6rem` |
| `--ds-space-10` | `9rem` |

### Shape

| Token | Value |
| --- | --- |
| `--ds-radius-xs` | `1px` |
| `--ds-radius-sm` | `2px` |
| `--ds-radius-md` | `3px` |
| `--ds-radius-pill` | `999px` |
| `--ds-radius-circle` | `50%` |
| `--ds-shell-width` | `1240px` |

### Depth

| Token | Value |
| --- | --- |
| `--ds-shadow-panel` | `inset 0 3px var(--ds-color-frame), 3px 4px var(--ds-color-tint)` |
| `--ds-shadow-window` | `0 0 0 6px var(--ds-color-plum), 9px 10px var(--ds-color-turquoise)` |
| `--ds-shadow-nav` | `0 4px var(--ds-color-ink)` |
| `--ds-shadow-button` | `3px 3px var(--ds-color-plum), 5px 5px var(--ds-color-turquoise)` |
| `--ds-shadow-hover` | `3px 3px var(--ds-color-plum), 5px 5px var(--ds-color-coral)` |
| `--ds-shadow-core` | `5px 5px var(--ds-color-plum), 8px 8px var(--ds-color-turquoise)` |
| `--ds-shadow-node` | `3px 4px var(--ds-color-ink)` |
| `--ds-shadow-sun` | `0 0 60px var(--ds-color-gold)` |
| `--ds-shadow-status-ring` | `0 0 0 4px var(--ds-color-tint)` |
| `--ds-shadow-focus` | `0 0 0 5px var(--ds-color-ink)` |
| `--ds-text-shadow-brand` | `2px 2px var(--ds-color-frame)` |
| `--ds-text-shadow-headline` | `2px 3px var(--ds-color-plum), 4px 5px #297078` |
| `--ds-text-shadow-summary` | `0 2px 12px var(--ds-color-ink)` |

### Motion

| Token | Value |
| --- | --- |
| `--ds-transition` | `180ms ease` |
