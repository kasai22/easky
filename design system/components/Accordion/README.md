# Accordion

FAQ disclosure list (FR-012). Each question is a heading containing a button with `aria-expanded` + `aria-controls`; panels are `role="region"` labelled by their button.

**Provide:** `items` (`{question, answer}`), `defaultOpen` index, `headingLevel` to fit the page outline.

**Use**
- 4–6 high-intent questions on Home; full list on Services/Contact. Answers must exist in the server-rendered HTML.
- Multiple panels may be open; never auto-close others.
- Plus rotates to × (45°, 200ms); reduced motion: instant.
- Keyboard: Tab between triggers, Enter/Space toggles.

**Figma:** Component `Accordion item` — `State=Collapsed|Expanded|Hover|Focus`; Auto Layout vertical; trigger row min-height 64, padding `space-4`/`space-2`, space-between; `line` bottom border.
