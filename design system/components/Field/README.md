# Field

Labelled form control for the enquiry form: text, email, URL (`input`), `textarea` and `select` share one anatomy — label → hint → control → error.

**Provide:** `label` (always visible), `name`, `as`, `type`, `required` (optional fields are marked “(optional)” — required ones are not starred), `hint`, `error`, `options` (select), `autoComplete`.

**States:** rest (`line-strong` 1px) · hover (`ink`) · focus (`signal` border + `focus-ring`) · error (`danger` 2px + icon + message linked via `aria-describedby`, value preserved) · disabled.

**Rules**
- Validate on blur and on submit, not on every keystroke; clear an error as soon as the value becomes valid.
- Error copy says how to fix it (“Enter an email address like name@company.com”), never “Invalid input”.
- Placeholders are examples, never labels. Inputs are 48px tall, 16px text (no iOS zoom).
- Budget is optional and never a gate; include “Not sure yet”.

**Figma:** Component Set `Field` — `Type=Input|Textarea|Select`, `State=Rest|Hover|Focus|Filled|Error|Disabled`; Booleans `Hint`, `Optional`; Auto Layout vertical gap `space-2`; control padding `space-3`/`space-4`, min-height 48, radius `radius-md`.
