---
name: incremental-implementation
description: Implement in bounded, testable increments while preserving architecture boundaries.
triggers:
  - build
  - implement
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - incremental_steps_present
layer: template-core
---

# incremental-implementation

## Overview

Apply changes in small units that can be validated independently.

## When to Use

- during `build` phase,
- when multiple files/modules are involved,
- when risk of regression is non-trivial.

## Process

1. Confirm build gate is satisfied for required decision IDs.
2. Implement one bounded slice at a time.
3. Validate each slice with typecheck/lint/test scope where possible.
4. Keep business logic out of template-core runtime artifacts.
5. Record changed files in context artifacts.

## Common Rationalizations

- "I should do everything in one big patch to save time."
- "Validation can run once at the end."

## Red Flags

- Large mixed patches across unrelated concerns.
- Gate-blocked work proceeding anyway.
- Untracked changes to lifecycle policy files.

## Verification

- [ ] Gate check completed before build work.
- [ ] Changes are split into coherent increments.
- [ ] Increment-level validation was executed.
- [ ] Context artifact reflects changed files and risks.
