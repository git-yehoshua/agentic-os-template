# /ship

## Purpose

Run SHIP phase with multi-persona release decisioning.

## Required Skills

- using-agent-skills
- shipping-and-launch
- code-review-and-quality
- test-driven-development
- context-engineering

## Required Artifacts

- docs/features/REVIEW_REPORT.md
- docs/features/ROLLBACK_PLAN.md

## Required Personas

- code-reviewer
- security-auditor
- test-engineer

## Execution

1. Enforce hard ship gates.
2. Fan out persona reports in parallel.
3. Merge findings into one go/no-go decision with rollback guard.

## Gate Behavior

- Phase gate mode: hard.
- Block when required ship decisions are unresolved.
