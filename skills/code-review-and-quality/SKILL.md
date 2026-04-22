---
name: code-review-and-quality
description: Perform structured quality review focused on risk, regressions, and maintainability.
triggers:
  - review
  - code-review
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - findings_structure_present
layer: template-core
---

# code-review-and-quality

## Overview

Perform review with findings-first reporting by severity.

## When to Use

- during `review` phase,
- before release decisions,
- after substantial refactors.

## Process

1. Review diffs for correctness and boundary discipline.
2. Prioritize findings: bug risk, behavior regressions, missing tests.
3. Record findings in `docs/features/REVIEW_REPORT.md`.
4. Include unresolved decisions that prevent closure.

## Common Rationalizations

- "No issues found" without evidence.
- "Style-only review is enough."

## Red Flags

- Review summary without findings structure.
- No reference to test coverage or risk areas.
- Ignoring decision-gate impacts on release readiness.

## Verification

- [ ] Findings are listed by severity.
- [ ] Review report includes risks and testing gaps.
- [ ] Decision blockers are documented with IDs.
- [ ] Approval status is explicit.
