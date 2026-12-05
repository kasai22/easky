# FormAlert

Form-level outcome message for the contact-form states in PRD §8.1: success, delivery failure, rate limited and the validation summary.

**Provide:** `tone` (`success` | `error` | `info`), `title` (states the outcome), `children` (next step), `focusable` — then move focus to it after submit.

**Mapping**
| State | Tone | Title pattern |
| --- | --- | --- |
| Success | success | “Thanks — your enquiry is in.” + response time |
| Delivery failure | error | “Your enquiry was not sent.” + retry + alternate email (never falsely confirm) |
| Rate limited | info | Polite wait-and-retry; answers preserved |
| Validation summary | error | “Check N fields” + links to each field |

Every tone pairs icon + title text with its colour; `role="alert"` for errors, `role="status"` otherwise.

**Figma:** Component Set `Form alert` — `Tone=Success|Error|Info`; Auto Layout horizontal gap `space-3`, padding `space-4`/`space-5`, radius `radius-md`, 1px tone stroke on the `-soft` fill.
