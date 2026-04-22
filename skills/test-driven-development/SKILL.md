---
name: test-driven-development
description: Define expected behavior and verification evidence before declaring completion.
triggers:
  - test
  - verify
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - test_evidence_present
layer: template-core
---

# test-driven-development

## Overview

Ensure completion claims are backed by explicit verification evidence.

## When to Use

- during `test` phase,
- while introducing new contracts,
- while stabilizing lifecycle tooling.

## Process

1. Define what must be true after the change.
2. Run validation commands (`validate:agent-os`, `typecheck`, `lint`, `test`).
3. Capture evidence in `docs/features/VERIFY_REPORT.md`.
4. Flag failures and unresolved blockers with decision IDs.

## Common Rationalizations

- "No tests needed because this is scaffolding."
- "Green local run once is enough evidence forever."

## Red Flags

- Missing verify report updates.
- Passing status reported without command evidence.
- Ignoring failing validators as "non-critical".

## Verification

- [ ] Verification criteria were defined.
- [ ] Required commands were executed.
- [ ] `VERIFY_REPORT.md` is updated with evidence summary.
- [ ] Failures/blockers are explicitly recorded.
