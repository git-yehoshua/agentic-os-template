# SKILLS.md

## Skill Runtime Standard

Skills are repo-owned markdown contracts located in `skills/<skill-name>/SKILL.md`.
Each skill requires frontmatter metadata plus mandatory sections:

- `Overview`
- `When to Use`
- `Process`
- `Common Rationalizations`
- `Red Flags`
- `Verification`

## Phase-1 Core Skills

- `using-agent-skills`
- `spec-driven-development`
- `planning-and-task-breakdown`
- `ticket-writer`
- `incremental-implementation`
- `test-driven-development`
- `code-review-and-quality`
- `shipping-and-launch`
- `context-engineering`
- `source-driven-development`

## Enforcement Rules

- Each task must map to one or more registered skills before execution.
- Skills own capability guidance; lifecycle commands orchestrate execution order.
- Skills must include explicit verification checklists.
- Missing contract details must reference decision IDs.
- Deterministic task routes may activate registered skills before lifecycle execution.
- Missing skills are hard failures; skill creation remains deferred until repeated real gaps justify it.

## Contract Status

Skill metadata schema is enforced by validator scripts.
Field-level product contracts remain unresolved and decision-gated.
