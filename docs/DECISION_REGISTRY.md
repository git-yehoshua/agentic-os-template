# DECISION_REGISTRY.md

Tracks unresolved and resolved decision IDs used by lifecycle gates.

## Status Semantics

- `unresolved`: no approved decision recorded.
- `resolved`: approved and synchronized with `/ROOT_CONTEXT.md`.

## Decision Index

| Decision ID       | Status     | Area          | Blocks Build | Blocks Verify | Blocks Review | Blocks Ship | Description                          |
| ----------------- | ---------- | ------------- | ------------ | ------------- | ------------- | ----------- | ------------------------------------ |
| TODO_DECISION_001 | unresolved | OCR           | yes          | no            | no            | yes         | OCR provider policy                  |
| TODO_DECISION_002 | unresolved | LLM           | yes          | no            | no            | yes         | LLM provider/model policy            |
| TODO_DECISION_003 | unresolved | API           | yes          | yes           | yes           | yes         | API and payload contracts            |
| TODO_DECISION_004 | unresolved | DB            | yes          | yes           | yes           | yes         | Schema fields and indexing           |
| TODO_DECISION_005 | unresolved | Storage       | yes          | yes           | yes           | yes         | Production file storage backend      |
| TODO_DECISION_006 | unresolved | Workflows     | yes          | yes           | yes           | yes         | Trigger/routing/fallback behavior    |
| TODO_DECISION_007 | unresolved | UI            | yes          | no            | yes           | yes         | Chat/workflow UI behavior            |
| TODO_DECISION_008 | unresolved | GitHub        | yes          | yes           | yes           | yes         | GitHub integration setup             |
| TODO_DECISION_009 | unresolved | Firebase      | yes          | yes           | yes           | yes         | Firebase integration setup           |
| TODO_DECISION_010 | unresolved | Auth          | yes          | yes           | yes           | yes         | Authentication/authorization model   |
| TODO_DECISION_011 | unresolved | Observability | no           | yes           | yes           | yes         | Observability/alerting/SLOs          |
| TODO_DECISION_012 | unresolved | Security      | yes          | yes           | yes           | yes         | Compliance and security requirements |

## Update Protocol

1. Record approved decision in `/ROOT_CONTEXT.md`.
2. Mark decision `resolved` in this registry.
3. Keep gate mappings aligned in `config/agent-os/phase-gates.json`.
4. Re-run `pnpm validate:agent-os`.
