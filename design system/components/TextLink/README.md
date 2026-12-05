# TextLink

Text-weight navigation: inline links in copy, standalone “Read case study” links, and external “Visit live site” links. Colour is `signal-text` (never `signal`, which is 4.4:1 on `surface`).

**Provide:** `href`, `children`; `standalone` for a link that stands alone (arrow, underline on hover); `external` for off-site links.

**Use**
- Inline links are always underlined — colour alone never marks a link.
- `external` adds the ↗ glyph, `target="_blank"`, `rel="noopener noreferrer"` and a visually hidden “(opens in a new tab)” (FR-014).
- “Visit live site” only where the site is live and the client has given permission.

**Figma:** Component Set `Text link` — `Type=Inline|Standalone|External`, `State=Rest|Hover|Focus`. Auto Layout horizontal, gap `space-1`, hug.
