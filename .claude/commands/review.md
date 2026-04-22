# /review

## Purpose

Run REVIEW phase with findings-first quality assessment.

## Required Skills

- using-agent-skills
- code-review-and-quality
- context-engineering

## Required Artifacts

- docs/features/REVIEW_REPORT.md

## Execution

1. Enforce hard review gates.
2. Produce severity-ordered findings and testing gaps.
3. Capture unresolved blockers and release impact.

## Gate Behavior

- Phase gate mode: hard.
- Block when required review decisions are unresolved.
