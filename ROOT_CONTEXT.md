# ROOT_CONTEXT.md

## Purpose and Priority

This file is the highest-priority source of truth for this repository.
All contributors and all agent sessions must follow this file before any other repo document.
If any file conflicts with this file, this file wins.

## Mandatory Pre-Read Gate

Read this file before touching code, creating files, or running commands.
Do not proceed until the pre-read gate is complete.

Before implementation or repo mutation, visibly surface the current lifecycle
phase, active skills, relevant context read, gate/blocker status, and the ticket
or next lifecycle artifact.

## Prompt-To-Execution Loop

For non-trivial implementation requests, operate in this order:

1. user intent,
2. root context,
3. relevant context and skills,
4. ticket or lifecycle artifact,
5. build,
6. verify,
7. review,
8. ship/readiness decision.

Simple questions, status checks, and read-only explanations may stop after the
relevant context is established.

## Working Rule

- do not guess APIs
- do not guess credentials
- do not guess provider choices
- do not guess schema fields
- do not guess workflow behavior
- do not guess UI behavior beyond documented requirements

## Project Direction and Constraints

- Repository role: architecture-agnostic template for agentic engineering workflows.
- Core objective: reusable lifecycle + skill system, not a pre-selected product stack.
- Default posture: unresolved requirements remain unresolved until explicitly decided.
- Execution order: root context must be established before implementation.

## Template Layering

- `template-core`: reusable lifecycle orchestration, skills, validators, and governance.
- `domain-layer`: optional patterns for a chosen domain after requirements are defined.
- `project-layer`: project-specific behavior once a concrete product is selected.

No `project-layer` behavior is allowed inside `template-core` assets.

## Lifecycle and Phase Gates

Lifecycle phases are `DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW -> SHIP`.

| Phase  | Required Artifacts                                  | Decision Gate Policy |
| ------ | --------------------------------------------------- | -------------------- |
| DEFINE | `docs/features/SPEC.md`                             | No hard decision gate |
| PLAN   | `docs/features/PLAN.md`, `docs/features/TASKS.md`   | No hard decision gate |
| BUILD  | SPEC + PLAN + TASKS                                 | Must pass required decision gates for implementation scope |
| VERIFY | `docs/features/VERIFY_REPORT.md`                    | Must pass required decision gates for verification scope |
| REVIEW | `docs/features/REVIEW_REPORT.md`                    | Must pass required decision gates for review scope |
| SHIP   | review artifacts + `docs/features/ROLLBACK_PLAN.md` | Must pass required decision gates for shipping scope |

Authoritative machine-readable gate rules are maintained in `config/agent-os/phase-gates.json`.

## Known Decisions

- Root context is authoritative and must be read first.
- Missing information stays unresolved until explicitly decided.
- Use explicit decision IDs (for example `TODO_DECISION_001`) for unresolved requirements.
- This template does not pre-select architecture, runtime, or package manager strategy for downstream projects.
- Lifecycle core is command-driven and standards-aligned with repo-owned implementation.
- Agent targets for lifecycle command specs are Codex and Claude.
- Incubating workflow patterns are non-authoritative until promoted by resolved decision IDs.
- Template-core governance maintenance may be validated without resolving downstream product decisions.
- Deterministic task routing must run before execution when task shape or allowed operations are unclear.
- Non-trivial implementation work starts from visible preflight and a ticket or lifecycle artifact before mutation.
- Non-trivial implementation work ends with an explicit ship/readiness decision: ready, blocked, or not applicable.

## Open Decisions / Do Not Assume

- `TODO_DECISION_001`: target product/domain for the next project initialized from this template.
- `TODO_DECISION_002`: runtime/language/toolchain strategy for the selected project.
- `TODO_DECISION_003`: external API/interface contracts.
- `TODO_DECISION_004`: data model and indexing strategy.
- `TODO_DECISION_005`: file/object storage strategy.
- `TODO_DECISION_006`: workflow trigger/routing/fallback semantics.
- `TODO_DECISION_007`: UX behavior expectations.
- `TODO_DECISION_008`: third-party integration strategy and scope.
- `TODO_DECISION_009`: deployment/infrastructure target.
- `TODO_DECISION_010`: authentication/authorization and tenancy boundaries.
- `TODO_DECISION_011`: observability, alerting, and SLO definitions.
- `TODO_DECISION_012`: compliance and security controls.

## Decision-Making and Change-Control Rules

- Do not infer missing requirements.
- Keep unresolved items explicitly unresolved until a human decision is recorded.
- Keep candidate workflow patterns in the incubating workflow registry until promotion is approved.
- Use the task router to choose active skills, context files, and permitted operations before acting.
- Update `Known Decisions` first when decisions are approved.
- Synchronize decision changes to `docs/DECISION_REGISTRY.md` and phase gates.
- If implementation depends on unresolved decisions, stop and mark the dependency.
- Do not replace placeholders with concrete values without explicit approval.
