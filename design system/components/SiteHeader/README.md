# SiteHeader

Global header (FR-001): the eaSKy Technology Studio logo, four primary routes, the **Start a Project** CTA; collapses to a menu button + disclosure panel below 768px.

**Provide:** `links` (default Services · Work · Process · About), `current` (label of the active route → `aria-current="page"`), `ctaLabel`, `compact` for the mobile layout.

**Behaviour**
- Height `header-height` (72px) desktop / 64px mobile; `surface` with a `line` bottom border. On scroll it may become sticky with `surface-raised` — no blur, no shadow.
- Mobile: menu button is a 44px target with `aria-expanded`/`aria-controls`; the panel lists links at `h4` size with 52px rows and a full-width LG primary. Close on Esc, on route change and on outside click; return focus to the menu button.
- Logo: the supplied transparent PNG, 40px tall (32px compact), aspect ratio preserved. Override the path with `logoSrc`. The header is always Light so the navy lettering stays legible.

**Figma:** Component Set `Site header` — `Breakpoint=Desktop|Mobile`, `Menu=Closed|Open` (mobile). Desktop: Auto Layout horizontal, space-between, padding H `space-5`; nav = nested Auto Layout gap `space-1` of `Nav link` instances (`State=Rest|Hover|Current|Focus`).
