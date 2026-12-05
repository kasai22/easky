# ProcessFlow

The five-stage delivery machine (Discover → Define → Design → Build → Validate) and the base primitive for every sequence diagram: node, connector, label. Horizontal when its container is ≥760px, vertical below — same DOM, so meaning survives reflow.

**Provide:** `steps` (`{title, text}`; 3–6), optional `current` (highlights a stage with `surface-tint` + `signal` node and `aria-current="step"`), `orientation="vertical"` to force the stacked form, `label`.

**Visual grammar (shared by all infographics):** nodes are `radius-sm` squares with mono numbers; connectors are 1px `line-strong`; panels `surface-raised` + `line`; the one emphasised element uses `signal`. No arrows-as-decoration, no gradients.

**Motion:** optional stage-by-stage reveal (opacity + 8px translate, 200ms, 80ms stagger) only on first scroll into view; the static complete state is the default and the reduced-motion state.

**Figma:** Component `Process step` — `State=Default|Current`; Auto Layout vertical padding `space-5` gap `space-3`. `Process flow` = Auto Layout horizontal gap `space-4` of steps (fill) with absolutely positioned connector lines; Variant `Orientation=Horizontal|Vertical`.
