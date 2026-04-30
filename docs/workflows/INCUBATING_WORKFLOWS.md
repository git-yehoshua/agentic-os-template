# INCUBATING_WORKFLOWS

## Purpose

This registry preserves emerging workflow ideas without making them authoritative product architecture.
Entries here are design seeds until promoted by resolved decision IDs.

## Status Semantics

- `candidate`: captured idea; not approved for implementation.
- `active-incubation`: being explored during `DEFINE` or `PLAN`; not approved for gated implementation.
- `promoted`: approved architecture backed by resolved decision IDs.
- `deprecated`: retained for history; not active.

## Non-Authority Rule

Incubating workflows may guide discovery and planning.
They must not be implemented as product behavior until promoted.

## Registry

| Workflow | Status | Purpose | Decision Dependencies | Promotion Criteria | Current Evidence |
| -------- | ------ | ------- | --------------------- | ------------------ | ---------------- |
| router | candidate | Explore routing semantics for future agentic workflow execution. | TODO_DECISION_003, TODO_DECISION_006 | Promote only after interface contracts and workflow trigger/routing/fallback semantics are resolved. | Seed captured from early workflow topology notes. |
| summarization | candidate | Explore summarization as a possible workflow capability. | TODO_DECISION_001, TODO_DECISION_003, TODO_DECISION_006 | Promote only after product/domain, interface, and workflow behavior decisions justify the capability. | Seed captured from early workflow topology notes. |
| extraction | candidate | Explore extraction as a possible workflow capability. | TODO_DECISION_001, TODO_DECISION_003, TODO_DECISION_004, TODO_DECISION_006 | Promote only after product/domain, interface, data model, and workflow behavior decisions justify the capability. | Seed captured from early workflow topology notes. |
| ticket-creation | candidate | Explore ticket creation as a possible integration workflow. | TODO_DECISION_001, TODO_DECISION_003, TODO_DECISION_006, TODO_DECISION_008 | Promote only after product/domain, interface, workflow behavior, and integration boundary decisions justify the capability. | Seed captured from early workflow topology notes. |
| deploy | candidate | Explore deployment workflow automation boundaries. | TODO_DECISION_006, TODO_DECISION_009, TODO_DECISION_011, TODO_DECISION_012 | Promote only after workflow, deployment, observability, and security decisions justify the capability. | Seed captured from early workflow topology notes. |

## Promotion Protocol

1. Resolve every decision dependency needed by the workflow.
2. Record promotion rationale in `/ROOT_CONTEXT.md` Known Decisions and `docs/DECISION_REGISTRY.md`.
3. Change status to `promoted` only when the validator can confirm referenced decision IDs are resolved.
4. Update architecture or project-layer docs after promotion, not before.
