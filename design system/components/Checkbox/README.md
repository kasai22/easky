# Checkbox

Single checkbox with a full-sentence label — used for privacy consent (FR-011, required) and optional opt-ins.

**Provide:** `name`, `children` (label, may contain a privacy-policy link), `required`, `error`.

**Use:** 20px box inside a 24px column, `radius-sm`, `line-strong` border; checked = `signal` fill with `on-signal` tick. The label is the click target. Consent is never pre-ticked on the live form.

**Figma:** Component Set `Checkbox` — `State=Unchecked|Checked|Focus|Error`; Auto Layout horizontal gap `space-3`, top-aligned.
