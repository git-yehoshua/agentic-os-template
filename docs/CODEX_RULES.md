# CODEX_RULES.md

## Purpose

Enforce a reusable engineering operating model for this repo.

## Non-Negotiable Rule

Never make assumptions.
If information is missing, stop and mark the dependency with the correct decision ID.

## Mandatory Preflight

1. Read `/ROOT_CONTEXT.md`.
2. Identify task category and required skills from registry.
3. Confirm lifecycle phase and required artifacts.
4. Check decision gates for the phase.
5. Proceed only if gates pass or task is explicitly allowed before gate resolution.

## Missing-Information Protocol

- Do not guess APIs.
- Do not guess credentials.
- Do not guess provider choices.
- Do not guess schema fields.
- Do not guess workflow behavior.
- Do not guess UI behavior beyond documented requirements.

## Lifecycle Discipline

- `spec` and `plan` may run with unresolved decisions.
- `build`, `test`, `review`, and `ship` must respect phase-gate rules.
- `ship` requires merged persona reports and rollback checklist.

## Change Control

When a decision is approved:

1. update `/ROOT_CONTEXT.md` `Known Decisions`,
2. update `docs/DECISION_REGISTRY.md`,
3. update `config/agent-os/phase-gates.json` if gate behavior changes,
4. update affected docs/scripts/contracts.
