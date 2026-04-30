# TASK_ROUTING

## Purpose

Task routing is deterministic preflight infrastructure.
It classifies task shape, applies lifecycle phase gates, resolves skills and
task-specific context files, and emits a compact agent context before work
begins. `/ROOT_CONTEXT.md` remains the mandatory baseline and is not repeated
as route-specific context.

## Command

`npm run route:task -- --task "<task>" --phase <phase> --format both`

Valid phases are:

- `define`
- `plan`
- `build`
- `verify`
- `ship-maintain`

Valid formats are:

- `json`
- `markdown`
- `both`

Default format is `both`.
There is no default phase.

## Shape and Phase

Task shape answers what to load.
Lifecycle phase answers what is allowed.

Shapes are:

- `code`
- `docs`
- `ticket`
- `validation`
- `research`
- `release`

The router composes shape and phase without multiplying them into hybrid categories.

## Output Contract

`--format both` prints strict JSON first, then:

`---AGENT_CONTEXT_MARKDOWN---`

Then the compact Markdown context for the agent.

The JSON contract includes task text, shape, phase, matched rules, requested operations, permitted operations, blocked operations, active skills, context files, execution permission, errors, and Markdown.

## Failure Codes

- `ROUTE_TASK_MISSING`
- `ROUTE_FORMAT_INVALID`
- `ROUTE_PHASE_INVALID`
- `ROUTE_UNCLASSIFIED`
- `ROUTE_AMBIGUOUS`
- `ROUTE_SKILL_MISSING`
- `ROUTE_CONTEXT_MISSING`
- `ROUTE_OPERATION_BLOCKED`
- `ROUTE_CONTEXT_BUDGET_EXCEEDED`
- `ROUTE_CONFIG_INVALID`

Any failure exits nonzero.
Blocked operations are hard stops, not advisory warnings.
