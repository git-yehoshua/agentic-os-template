# ROOT_CONTEXT.md

## Purpose and Priority

This file is the highest-priority source of truth for this repository.
All contributors and all agent sessions must follow this file before any other repo document.
If any file conflicts with this file, this file wins.

## Mandatory Pre-Read Gate

Read this file before touching code, creating files, or running commands.
Do not proceed until the pre-read gate is complete.

## Working Rule

- do not guess APIs
- do not guess credentials
- do not guess provider choices
- do not guess schema fields
- do not guess workflow behavior
- do not guess UI behavior beyond documented requirements

## Project Direction and Constraints

- Product: production OCR chatbot platform.
- Repo architecture: monorepo.
- UX priority: chat-first.
- OCR: pluggable provider model.
- Skills: separated by concern.
- Workflows: orchestrate skills; do not centralize all logic in one file.
- Workflow UX: workflow outputs are contextual enhancements, not the primary interface.
- Storage: avoid embedding large base64 blobs directly in hot session documents.
- Integrations: GitHub and Firebase are intended as real integrations.
- Integration setup details: unresolved until explicitly decided.
- Execution order: root context must be established before implementation.

## Template Layering

- `template-core`: reusable engineering OS, lifecycle orchestration, guardrails, validation, shared scaffolding.
- `domain-layer`: reusable OCR chatbot patterns that may apply across OCR/chat products.
- `project-layer`: OCR-BOT specific behavior, UX, and domain details.

No `project-layer` behavior is allowed inside `template-core` lifecycle skills, validators, or orchestration policies.

## Lifecycle and Phase Gates

Lifecycle phases are `DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW -> SHIP`.

| Phase  | Required Artifacts                                  | Decision Gate Policy                                                                         |
| ------ | --------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| DEFINE | `docs/features/SPEC.md`                             | No hard decision gate                                                                        |
| PLAN   | `docs/features/PLAN.md`, `docs/features/TASKS.md`   | No hard decision gate                                                                        |
| BUILD  | SPEC + PLAN + TASKS                                 | Must pass required decision gates (for example `TODO_DECISION_001`) for implementation scope |
| VERIFY | `docs/features/VERIFY_REPORT.md`                    | Must pass required decision gates (for example `TODO_DECISION_003`) for verification scope   |
| REVIEW | `docs/features/REVIEW_REPORT.md`                    | Must pass required decision gates (for example `TODO_DECISION_004`) for review scope         |
| SHIP   | review artifacts + `docs/features/ROLLBACK_PLAN.md` | Must pass required decision gates (for example `TODO_DECISION_012`) for shipping scope       |

Authoritative machine-readable gate rules are maintained in `config/agent-os/phase-gates.json`.

## Known Decisions

- Root context is authoritative and must be read first.
- Missing information stays unresolved until explicitly decided.
- Use explicit decision identifiers (for example `TODO_DECISION_001`) for unresolved requirements.
- Setup phase includes infrastructure/contracts/quality enforcement, not business behavior.
- Legacy docs strategy is migrate-and-replace; `/docs` is active documentation topology.
- Adoption mode for skills runtime is standards-aligned and repo-owned.
- Lifecycle core scope is first; full skill parity is deferred.
- Agent targets for lifecycle command specs are Codex and Claude.

## Open Decisions / Do Not Assume

- `TODO_DECISION_001`: final OCR provider(s) and provider-selection policy.
- `TODO_DECISION_002`: final LLM provider/model policy for chat and document reasoning.
- `TODO_DECISION_003`: exact API contracts and payload schemas.
- `TODO_DECISION_004`: final database schema fields and indexing strategy.
- `TODO_DECISION_005`: production file storage backend for `fileRef`.
- `TODO_DECISION_006`: workflow trigger rules, routing thresholds, and fallback behavior.
- `TODO_DECISION_007`: exact UI behavior for workflow cards and chat interactions.
- `TODO_DECISION_008`: GitHub integration setup (permissions, org/repo scope, mapping).
- `TODO_DECISION_009`: Firebase integration setup (topology, deploy targets, credential model).
- `TODO_DECISION_010`: authentication/authorization model and tenant boundaries.
- `TODO_DECISION_011`: observability, alerting, and SLO definitions.
- `TODO_DECISION_012`: compliance/security requirements (PII, retention, encryption, audit).

## Decision-Making and Change-Control Rules

- Do not infer missing requirements.
- Keep unresolved items explicitly unresolved until a human decision is recorded.
- Update `Known Decisions` first when decisions are approved.
- Synchronize decision changes to `docs/DECISION_REGISTRY.md` and phase gates.
- If implementation depends on unresolved decisions, stop and mark the dependency.
- Do not replace placeholders with concrete values without explicit approval.
