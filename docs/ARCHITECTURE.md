# ARCHITECTURE.md

## Architecture Shape

- Monorepo host with reusable template core and project namespace.
- App shells (`apps/web`, `apps/ws-server`) remain startup-safe without business behavior.
- Reusable packages under `packages/*` for types, db baseline, prompts, ui, skills, workflows.

## Boundary Rules

- Skills contain reusable capability logic by concern.
- Workflows orchestrate skills and do not duplicate skill internals.
- Transport/app routes remain thin and call workflows/skills.
- Lifecycle orchestration (`spec -> plan -> build -> test -> review -> ship`) is command-driven.
- Personas are advisory fan-out only; personas do not orchestrate other personas.

## Storage Constraint

Do not persist large base64 blobs in hot session documents.
Use file indirection and storage references gated by `TODO_DECISION_005`.

## Contract Status

No app-level HTTP/WebSocket/provider contracts are finalized in this phase.
Unresolved contracts stay tied to explicit IDs in `docs/DECISION_REGISTRY.md`.

## Layering

- `template-core`: `skills/*`, lifecycle scripts, validators, command specs, policy registries.
- `domain-layer`: OCR-chat domain interfaces and workflow topology.
- `project-layer`: product-specific behavior and UX details.
