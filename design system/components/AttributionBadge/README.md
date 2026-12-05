# AttributionBadge

The mandatory relationship label on every project (FR-006): was this an independent build, client work, or work done inside an employer/team?

**Provide:** `relationship` (`independent` | `client` | `employer`); `label` to state the exact role (“Product Owner / UX Designer at ONDL”, “UX Researcher / Designer at Sweya Infotech”).

**Use**
- Required on `ProjectCard` and case-study headers; the content schema should reject a project without it.
- Icon + words carry the meaning — never colour alone. A visually hidden “Relationship:” prefix gives screen readers context.
- Employer/team work is never presented as an eaSKy Technology Studio engagement.

**Figma:** Variant of `Tag` — `Relationship=Independent|Client|Employer`, Text prop `Role label`.
