# Button

The single action control: **primary** (`signal` fill, `on-signal` text) for the one action a view exists for, **secondary** (outlined in `line-strong`) for the alternative. No third style — tertiary actions are a `TextLink`.

**Provide:** `children` (verb-first label), `variant`, `size`, `href` to render a link, `loading` while a request is in flight, `icon` for a trailing glyph.

**Use**
- One primary per viewport region. Site-wide primary label: **Start a Project**; secondary: **Explore Selected Work**.
- `size="lg"` (52px) in heroes and the CTA band; `md` (44px, = `tap-target`) everywhere else.
- `loading` sets `aria-busy`, swaps the label (“Sending enquiry…”) and blocks repeat clicks — required for the contact form's Submitting state (FR-009).
- Disabled uses `aria-disabled`, keeping the button focusable so its reason can be announced; prefer leaving submit enabled and validating on submit.

**States:** rest · hover (`signal-hover` / `surface-tint`) · active (1px press) · focus (`focus-ring`) · disabled (`line` fill, `ink-muted` text) · loading (spinner + `aria-busy`).

**Figma:** Component Set `Button` — Variants `Variant=Primary|Secondary`, `Size=MD|LG`, `State=Rest|Hover|Pressed|Focus|Disabled|Loading`; Boolean prop `Trailing icon`, Instance-swap `Icon`. Auto Layout horizontal, gap `space-2`, padding H `space-5` (MD) / `space-6` (LG), min-height 44 / 52, hug width.

**Don't:** two primaries side by side; “Submit”/“Click here”; icon-only buttons without a label.
