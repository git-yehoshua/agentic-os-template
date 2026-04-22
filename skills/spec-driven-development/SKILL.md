---
name: spec-driven-development
description: Produce explicit specification artifacts before planning or implementation.
triggers:
  - spec
  - define
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - artifact_linked
layer: template-core
---

# spec-driven-development

## Overview

Define what is being built, why it matters, and what constraints apply before planning/building.

## When to Use

- initiating new feature or refactor scope,
- changing architecture boundaries,
- clarifying acceptance criteria.

## Process

1. Populate `docs/features/SPEC.md` with problem, users, constraints.
2. Reference explicit decision IDs for unresolved contracts.
3. State boundaries: template-core/domain-layer/project-layer.
4. Confirm scope does not include unapproved business logic.

## Common Rationalizations

- "Specification can wait; coding is faster."
- "Requirements are obvious enough without a spec artifact."

## Red Flags

- Build tasks defined without a written spec.
- Spec omits unresolved decisions tied to the scope.

## Verification

- [ ] `docs/features/SPEC.md` exists and is updated.
- [ ] Scope and constraints are explicit.
- [ ] Unresolved dependencies are tagged with decision IDs.
- [ ] Layer tags are documented.
