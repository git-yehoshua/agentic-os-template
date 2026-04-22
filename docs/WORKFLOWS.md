# WORKFLOWS.md

## Workflow Topology (Product)

Product workflow packages remain:

- `router`
- `summarization`
- `extraction`
- `ticket-creation`
- `deploy`

These are orchestration stubs in this phase.

## Lifecycle Workflow (Engineering OS)

Execution lifecycle is:

- `DEFINE` (`spec`)
- `PLAN` (`plan`)
- `BUILD` (`build`)
- `VERIFY` (`test`)
- `REVIEW` (`review`)
- `SHIP` (`ship`)

Lifecycle behavior is defined in `docs/runbooks/OPERATING_LIFECYCLE.md` and machine rules in `config/agent-os/*.json`.

## Orchestration Rules

- User/command orchestrates work.
- Personas provide parallel review outputs; they do not self-orchestrate.
- Workflow trigger and payload details remain unresolved under `TODO_DECISION_003` and `TODO_DECISION_006`.
