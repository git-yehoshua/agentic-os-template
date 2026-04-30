# CODEX_RULES.md

## Purpose

Enforce a reusable engineering operating model for this repo.

## Non-Negotiable Rule

Never make assumptions.
If information is missing, stop and mark the dependency with the correct decision ID.

## Mandatory Preflight

1. Read `/ROOT_CONTEXT.md`.
2. Identify task category and required skills from registry.
3. Run `npm run route:task -- --task "<task>" --phase <phase>` when task shape, context, or allowed operations are not already fixed by a lifecycle command.
4. Confirm lifecycle phase and required artifacts.
5. Check decision gates for the phase.
6. Surface phase, active skills, relevant context, gate/blocker status, and ticket or next artifact before mutation.
7. Proceed only if gates pass or task is explicitly allowed before gate resolution.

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
- Template-core governance maintenance uses `npm run check:template-core`.
- Incubating workflow patterns may guide discovery, but they are not implementation authority until promoted.
- GitHub releases require a package version bump, a clean `main`, passing `ci-passed`, and non-placeholder `SHIP_DECISION.md` notes.
- Task routing failures and blocked operations are hard stops before execution.
- After non-trivial implementation and verification, close with an explicit ship/readiness decision.

## Change Control

When a decision is approved:

1. update `/ROOT_CONTEXT.md` `Known Decisions`,
2. update `docs/DECISION_REGISTRY.md`,
3. update `config/agent-os/phase-gates.json` if gate behavior changes,
4. update affected docs/scripts/contracts.
