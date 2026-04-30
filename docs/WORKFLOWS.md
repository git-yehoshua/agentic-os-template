# WORKFLOWS.md

## Lifecycle Workflow (Engineering OS)

Execution lifecycle is:

- `DEFINE` (`spec`)
- `PLAN` (`plan`)
- `BUILD` (`build`)
- `VERIFY` (`test`)
- `REVIEW` (`review`)
- `SHIP` (`ship`)

Lifecycle behavior is defined in `docs/runbooks/OPERATING_LIFECYCLE.md` and machine rules in `config/agent-os/*.json`.

This lifecycle is authoritative for template-core governance.

## Incubating Workflow Patterns

Candidate workflow patterns are allowed as design seeds, but they are not product architecture until promoted by resolved decision IDs.

The durable registry is `docs/workflows/INCUBATING_WORKFLOWS.md`.

Agents may explore incubating workflows during `DEFINE` and `PLAN`.
Agents must not implement incubating workflows as product behavior during `BUILD`, `VERIFY`, `REVIEW`, or `SHIP` unless the relevant decision gates are resolved.

## Orchestration Rules

- User/command orchestrates work.
- Personas provide parallel review outputs; they do not self-orchestrate.
- Workflow trigger and payload details remain unresolved under `TODO_DECISION_003` and `TODO_DECISION_006`.
