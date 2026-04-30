# SETUP.md

## Step 0 (Mandatory)

Read `/ROOT_CONTEXT.md` before any command, file change, or implementation work.

Normal users provide intent in natural language. Agents use the repo commands as
internal operating tools, CI runs validation automatically, and maintainers may
run commands directly for template maintenance or release operations.

## Setup Complete Definition

Setup is complete when:

- lifecycle and skill governance artifacts exist,
- validator + CI enforcement pass,
- unresolved requirements remain explicitly decision-gated,
- no project-specific architecture or business implementation has been added.

## Bootstrap Sequence

1. Confirm `ROOT_CONTEXT.md` and `docs/DECISION_REGISTRY.md` are synchronized.
2. Validate skill and lifecycle registries.
3. Run `npm run validate:agent-os`.
4. Run advisory lifecycle checks: `npm run lifecycle:spec`, `npm run lifecycle:plan`.

## Command Entry Points

These commands are not required manual steps for routine feature requests. They
are entry points for agents, CI, and maintainers.

- `npm run validate:agent-os`
- `npm run check:template-core`
- `npm run route:task -- --task "<task>" --phase <phase>`
- `npm run lifecycle:spec`
- `npm run lifecycle:plan`
- `npm run lifecycle:build`
- `npm run lifecycle:test`
- `npm run lifecycle:review`
- `npm run lifecycle:ship`
- `npm run ship:github:dry-run`
- `npm run ship:github`
- `npm run github:protect-main`
