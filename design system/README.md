**eaSKy Technology Studio** is a founder-led web design and development practice (wordmark **eaSKy**, tagline **TECHNOLOGY STUDIO**). The interface should read as a premium, engineering-minded studio: editorial type, confident whitespace, restrained colour, and diagrams that explain rather than decorate. Every visual must explain a service, a process, a system or a result.

## Content fundamentals

- **Voice:** a capable business partner — direct, calm, specific. Explain technical terms through the client benefit: “A CMS lets your team update pages without changing code.”
- **Person:** “we” for the studio only where the delivery model supports it; “you” for the client. Use “founder-led” to set accountability expectations; never imply a large team.
- **Casing:** sentence case for headings and body; Title Case only for the fixed CTAs **Start a Project**, **Explore Selected Work**, **Submit Enquiry**. Eyebrows are uppercase mono (`eyebrow`).
- **Banned:** “world-class”, “revolutionary”, “best-in-class”, “guaranteed growth”, filler about passion/innovation, emoji, exclamation marks.
- **Evidence:** never publish invented client logos, testimonials, metrics, awards, team size or years in business. Every project carries its relationship label (`AttributionBadge`).
- **Concrete nouns:** website, service page, booking flow, contact form, responsive layout, CMS, integration, launch.
- **Taglines:** primary “From business idea to a website that works.” · promise “Clear thinking. Thoughtful design. Websites built to work.”

## Colour

Two themes: **Light** (default page) and **Dark section** — apply `data-theme="dark"` to a section for the navy hero bands, CTA band and diagram panels. The footer stays Light so the logo sits on a light field. Tokens flip; components need no dark variants.

- Page on `surface`; cards, fields and diagram nodes on `surface-raised` with a 1px `line` border.
- Text in `ink`; secondary text in `ink-muted` (on `surface`, `surface-raised` and `surface-tint`).
- Brand palette: Primary Navy `#071A33` (`ink`, dark `surface`) is the foundation; Brand Blue `#155EEF` (`signal`) and Secondary Blue `#315DB5` (`signal-hover`) are for interaction; Slate Grey `#687587` is the logo tagline colour; Light Background `#F7F9FC`.
- `signal` is the one accent: primary button fill, the emphasised diagram node, focus ring, current-state indicators. Keep it under ~10% of any screen.
- Links and small blue text use `signal-text` (Brand Blue, 5.1:1 on the light background).
- Text on any `signal` fill is `on-signal` (white in light, graphite in dark — never hard-code white).
- `surface-tint` for selected/current states and callouts. `line` is decorative only; any control boundary uses `line-strong` (3:1+).
- `success` / `danger` only for form outcomes, always with an icon and words; their `-soft` tokens are alert backgrounds.

## Typography

**Geist** for everything readable; **Geist Mono** for technical labels, numbers, metadata and diagram labels. Both load from Google Fonts (`components/bundle.css` imports them).

- One display weight (600) for headings; body 400; UI labels 500. No italics for emphasis — use weight.
- Hero H1 `display`; page titles `h1`; section titles `h2`; card titles `h3`/`h4`; intro copy `lead`; running copy `body` (max `measure`); helper text `body-sm`.
- Mono styles: `eyebrow` (uppercase, section numbers “02 — Services”, process stages), `meta` (type · year · role), `metric` (verified figures only).
- Mobile sizes are in each style's usage note. Never set content below 14px or diagram labels below 12px. Heading level follows document order, not visual size.

## Layout & spacing

- 8px scale: `space-1`…`space-10`. Section padding `space-10` desktop / `space-9` tablet / `space-8` mobile; card padding `space-5`–`space-6`; grid gutter `space-5`.
- Content max `container-max` (1200px); text blocks max `measure`.
- Grid: 12 columns desktop → 6/4 tablet → 1–2 mobile. Page gutter `space-5` desktop, `space-4` mobile.
- Touch targets at least `tap-target` (44px).

## Shape, borders, elevation

- One radius family: `radius-sm` (tags, checkboxes, diagram nodes), `radius-md` (buttons, inputs, alerts, process steps), `radius-lg` (cards, covers, panels, CTA band). No pills, no sharp corners.
- Borders over shadows. Resting cards: 1px `line`, no shadow. `shadow-hover` only on interactive card hover/focus-within. Never nest cards.
- No gradients, glassmorphism, coloured left-border cards or decorative blobs.

## Infographics

One visual grammar for every diagram (capability map, delivery machine, service boundary, website anatomy, build architecture, case-study timeline, before/after, evidence dashboard):

- Panels `surface-raised` + `line`; nodes `radius-sm` squares with mono numbers; connectors 1px `line-strong`; one emphasised element in `signal` (+ `surface-tint` panel).
- Labels are text, never shape or colour alone. Horizontal on desktop, stacked/vertical on mobile with the same DOM order (see `ProcessFlow`).
- Prefer full-section diagrams inside a Dark section for contrast with the Light page.

## Imagery

Real work only: screenshots, interface crops, diagrams, approved project imagery. Project covers are 16:10 with fixed dimensions. No unrelated stock photography. Alt text states the useful information; decorative images get `alt=""`.

## Motion

- Durations: 120ms (hover, press), 200ms (accordion, card hover, reveal), 320ms (menu panel). Easing `cubic-bezier(.2,.7,.2,1)`. Animate opacity, transform, colour only.
- Entrance reveals only where they express sequence (process stages, 80ms stagger); content is visible with motion off. No scroll-jacking, long pinned sections or carousels as the only route to content. No animated counters.
- `prefers-reduced-motion`: everything instant (handled in `bundle.css`).

## States & accessibility (WCAG 2.2 AA)

- Focus: `focus-ring` on every interactive element — 2px `surface` gap + 2px `signal` ring; never remove outlines without it.
- Every state pairs colour with text or an icon. Errors: `danger` border + icon + fix-it message linked by `aria-describedby`; input preserved.
- Contact-form states map to `Button` (Idle, Submitting = `loading`) and `FormAlert` (Success, Delivery failure, Rate limited, Validation summary).
- Menus and accordions expose `aria-expanded`; external links announce “opens in a new tab”.

## Iconography

No brand icon set exists yet. The bundle's `Icon` draws a small set (arrow-right, arrow-up-right, check, plus, menu, close, alert, info, check-circle, user, briefcase, building, clock) on a 24px grid, 1.5px stroke, round caps — the **Lucide** spec. Use Lucide for anything else, at 16px (`sk-icon-sm`) inline with text and 20px standalone, coloured by `currentColor`. Icons never replace a label.

## Logo

The approved logo is the supplied transparent PNG (`assets/easky-logo-transparent.png`; the website keeps the original at `public/branding/easky-logo-original.png`). It is the single source of truth: never redraw, recolour, stretch or crop it, and never set the name in type as a substitute.

- Navy `ea`/`y`, blue `SK` signature, slate TECHNOLOGY STUDIO tagline, transparent background.
- Place it on Light surfaces only. On a Dark section, put it on a white clear-space field; a reversed logo needs approval first.
- Height 32–40px in the header, 48–56px in the footer; width follows the aspect ratio (`object-fit: contain`).
- App icons use the blue SK signature isolated from the logo, on white.

## Components

React 18 components in `components/bundle.js` as `window.SK`, styles in `components/bundle.css` (class prefix `sk-`). Actions: `Button`, `TextLink` · Labels: `Tag`, `AttributionBadge` · Navigation: `SiteHeader` · Content: `SectionHeader`, `Accordion`, `CtaBand` · Cards: `ServiceCard`, `ProjectCard`, `MetricCard` · Diagrams: `ProcessFlow` · Forms: `Field`, `Checkbox`, `FormAlert`. Each component's README carries its Figma Component Set / Variant / Auto Layout structure.

In Figma, mirror `tokens.json` as Variables: a **Colour** collection with modes `Light` / `Dark`, and number collections for `space-*`, `radius-*` and layout; type styles named after the text-style tokens.
