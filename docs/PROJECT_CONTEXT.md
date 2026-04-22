# PROJECT_CONTEXT.md

## Product Intent

Build a production OCR chatbot with chat as the primary user interface.

## Current Outcome Target

Phase 1 target is lifecycle-core readiness:

- enforceable context/governance,
- formal skill runtime scaffolding,
- lifecycle command specs and runbooks,
- validation + CI enforcement,
- runnable app shells without business logic.

## Scope

### In Scope (This Phase)

- context and governance docs,
- skill definitions and registry,
- lifecycle command specs (`spec`, `plan`, `build`, `test`, `review`, `ship`),
- orchestration policy and review personas,
- validators and CI gates,
- monorepo shells remain runnable.

### Out of Scope (This Phase)

- OCR provider implementation,
- app-level API contracts,
- finalized schema and integration payloads,
- project business behavior in skills/workflows/apps.

## Explicitly Unresolved

- `TODO_DECISION_001` through `TODO_DECISION_012` remain unresolved unless explicitly marked resolved in `docs/DECISION_REGISTRY.md`.

## Layer Assignment

- `template-core`: lifecycle runtime, validators, skill standards, command specs.
- `domain-layer`: OCR chatbot architectural patterns.
- `project-layer`: OCR-BOT feature behavior (deferred).
