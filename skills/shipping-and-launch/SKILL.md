---
name: shipping-and-launch
description: Drive go/no-go release decisions with rollback readiness and cross-persona evidence.
triggers:
  - ship
  - launch
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - rollback_present
layer: template-core
---

# shipping-and-launch

## Overview

Coordinate final release decision with explicit risk, review, and rollback artifacts.

## When to Use

- in `ship` phase,
- before production release approvals,
- when integrating multi-team changes.

## Process

1. Confirm ship gate decisions are resolved.
2. Gather persona outputs (`code-reviewer`, `security-auditor`, `test-engineer`).
3. Merge findings into one go/no-go recommendation.
4. Confirm rollback plan completeness.
5. Record release decision in `REVIEW_REPORT.md`, `ROLLBACK_PLAN.md`, and `SHIP_DECISION.md`.
6. For GitHub release shipping, bump `package.json`, push `main`, wait for `ci-passed`, run `ship:github:dry-run`, then run `ship:github`.

## Common Rationalizations

- "We can ship now and figure rollback later."
- "One reviewer is enough for final signoff."

## Red Flags

- Missing one or more persona reports.
- Rollback steps undefined.
- Unresolved ship-gate decisions ignored.
- Releasing without a package version bump or successful `ci-passed` job.

## Verification

- [ ] Ship gate passed.
- [ ] Three persona outputs were collected.
- [ ] Merged go/no-go decision is documented.
- [ ] Rollback plan exists and is actionable.
- [ ] GitHub release readiness dry run passed before release creation.
