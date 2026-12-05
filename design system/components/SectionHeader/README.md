# SectionHeader

The editorial opener for every page section: mono **eyebrow** (`eyebrow` style, uppercase), **title** (`h2`), optional **lead** (`lead`, `ink-muted`, ≤60ch).

**Provide:** `title`; `eyebrow` (“02 — Services”: section number + name); `lead`; `level` to keep heading order correct (visual size never replaces structure); `align="center"` only for the CTA-adjacent and FAQ sections.

**Spacing:** `space-4` between parts; `space-7` (mobile) / `space-8` (desktop) from header to section content.

**Figma:** Component `Section header` — Auto Layout vertical, gap `space-4`, max-width 760; Boolean props `Eyebrow`, `Lead`, `Action`; `Align=Start|Center`.
