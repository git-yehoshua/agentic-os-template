# SETUP.md

## Step 0 (Mandatory)

Read `/ROOT_CONTEXT.md` before any command, file change, or implementation work.

## Setup Complete Definition (Phase 1)

Setup is complete when:

- lifecycle and skill governance artifacts exist,
- validator + CI enforcement pass,
- app/package shells remain runnable,
- unresolved product contracts remain unresolved with explicit decision IDs,
- no business logic has been added.

## Bootstrap Sequence

1. Confirm `ROOT_CONTEXT.md` and `docs/DECISION_REGISTRY.md` are synchronized.
2. Ensure required docs topology and project namespace exist under `docs/projects/ocr-bot`.
3. Validate skill registry and lifecycle command registry.
4. Run `pnpm validate:agent-os`.
5. Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm format:check`.

## Command Entry Points

- `pnpm dev`
- `pnpm lifecycle:spec`
- `pnpm lifecycle:plan`
- `pnpm lifecycle:build`
- `pnpm lifecycle:test`
- `pnpm lifecycle:review`
- `pnpm lifecycle:ship`

## Environment Rule

Do not invent environment values.
Only map values after corresponding decision IDs are resolved.
