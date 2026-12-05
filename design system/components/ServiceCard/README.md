# ServiceCard

One of the two service pillars (Web Design, Web Development) on Home and Services. The whole card is one link target; the title is the accessible link name.

**Provide:** `index` (“01”), `title`, `summary` (one sentence, client benefit), `deliverables` (3–5 concrete nouns), `href` (service route; carry `?service=` into Contact per FR-002), optional `tag`, `linkLabel`.

**Use**
- Always in pairs, equal height, 2-up on desktop, stacked below 640px.
- Deliverables are what the client receives, not methods. No prices.
- Hover/focus-within: `line-strong` border + `shadow-hover`; never lift or scale.

**Figma:** Component `Service card` — Auto Layout vertical, padding `space-6`, gap `space-5`, fill container; slots: Head (index + Tag), Title, Summary, Deliverables list (Auto Layout vertical gap `space-2`, `line` top border), Footer link pinned with spacer. Radius `radius-lg`, stroke `line` 1px inside.
