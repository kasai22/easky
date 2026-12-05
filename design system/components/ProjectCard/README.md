# ProjectCard

A portfolio entry on /work, Home and “Related work” (FR-004). Shows cover, project type · year, title, one-line summary, the mandatory `AttributionBadge`, and — only when live and permitted — “Visit live site”.

**Provide:** `title`, `summary` (one line), `type`, `year`, `href` (case study), `relationship` (+ `relationshipLabel` for the exact role), `image` + `imageAlt` (16:10, real work only), optional `liveUrl`.

**Use**
- Cover is always 16:10 with fixed dimensions (no layout shift); real screenshots or interface crops — no stock imagery. Alt text describes what the screen shows.
- The card link covers the whole card; “Visit live site” sits above it as its own focusable link.
- The description is always visible — never revealed on hover.
- First row: client-facing websites and independent builds; product/enterprise work follows under “Complex products and platforms”.

**Figma:** Component `Project card` — Auto Layout vertical, clip content, radius `radius-lg`; Cover frame 16:10 (fill image); Body Auto Layout vertical padding `space-5` gap `space-3`; Footer Auto Layout horizontal space-between wrap with `Attribution badge` instance + optional `Text link / External`. Boolean `Live link`.
