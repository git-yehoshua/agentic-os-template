# /build

## Purpose

Run BUILD phase with incremental implementation discipline.

## Required Skills

- using-agent-skills
- incremental-implementation
- context-engineering

## Required Artifacts

- docs/features/SPEC.md
- docs/features/PLAN.md
- docs/features/TASKS.md

## Execution

1. Enforce hard decision gates for build phase.
2. Execute scoped incremental changes only.
3. Update context artifacts with changed files and risks.

## Gate Behavior

- Phase gate mode: hard.
- Block when required build decisions are unresolved.
