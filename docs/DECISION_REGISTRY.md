# DECISION_REGISTRY.md

Tracks unresolved and resolved decision IDs used by lifecycle gates.

## Status Semantics

- `unresolved`: no approved decision recorded.
- `resolved`: approved and synchronized with `/ROOT_CONTEXT.md`.

## Governance Notes

- Incubating workflow patterns are non-authoritative until promoted by resolved decision IDs.
- Template-core governance maintenance is validated through `npm run check:template-core` without resolving downstream product decisions.

## Decision Index

| Decision ID       | Status     | Area          | Blocks Build | Blocks Verify | Blocks Review | Blocks Ship | Description |
| ----------------- | ---------- | ------------- | ------------ | ------------- | ------------- | ----------- | ----------- |
| TODO_DECISION_001 | unresolved | Product Scope | yes          | no            | no            | yes         | Product/domain target selection |
| TODO_DECISION_002 | unresolved | Runtime Stack | yes          | no            | no            | yes         | Runtime/language/toolchain strategy |
| TODO_DECISION_003 | unresolved | Interfaces    | yes          | yes           | yes           | yes         | External interface/API contracts |
| TODO_DECISION_004 | unresolved | Data Model    | yes          | yes           | yes           | yes         | Data schema and indexing strategy |
| TODO_DECISION_005 | unresolved | Storage       | yes          | yes           | yes           | yes         | File/object storage strategy |
| TODO_DECISION_006 | unresolved | Workflows     | yes          | yes           | yes           | yes         | Trigger/routing/fallback behavior |
| TODO_DECISION_007 | unresolved | UX            | yes          | no            | yes           | yes         | UX behavior requirements |
| TODO_DECISION_008 | unresolved | Integrations  | yes          | yes           | yes           | yes         | Third-party integration boundaries |
| TODO_DECISION_009 | unresolved | Deployment    | yes          | yes           | yes           | yes         | Infrastructure/deployment target |
| TODO_DECISION_010 | unresolved | Access Model  | yes          | yes           | yes           | yes         | AuthN/AuthZ and tenancy model |
| TODO_DECISION_011 | unresolved | Observability | no           | yes           | yes           | yes         | Telemetry, alerting, SLOs |
| TODO_DECISION_012 | unresolved | Security      | yes          | yes           | yes           | yes         | Compliance and security controls |

## Update Protocol

1. Record approved decision in `/ROOT_CONTEXT.md`.
2. Mark decision `resolved` in this registry.
3. Keep gate mappings aligned in `config/agent-os/phase-gates.json`.
4. Re-run `npm run validate:agent-os`.
