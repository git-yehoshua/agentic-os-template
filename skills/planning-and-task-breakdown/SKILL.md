---
name: planning-and-task-breakdown
description: Translate spec into sequenced tasks with dependencies, skills, and decision gates.
triggers:
  - plan
  - task-breakdown
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - task_matrix_present
layer: template-core
---

# planning-and-task-breakdown

## Overview

Convert spec scope into concrete, ordered, and verifiable tasks.

## When to Use

- after spec approval,
- before build work,
- when scope changes require replanning.

## Process

1. Update `docs/features/PLAN.md` with implementation sequence.
2. Update `docs/features/TASKS.md` task matrix.
3. Map each task to required skills.
4. Map each task to layer (`template-core`, `domain-layer`, `project-layer`).
5. Attach decision dependencies per task.

## Common Rationalizations

- "Task breakdown is overhead for small changes."
- "We can discover dependencies while coding."

## Red Flags

- Tasks missing skill mapping.
- Tasks missing decision dependencies.
- Parallel tasks writing the same files without coordination.

## Verification

- [ ] `PLAN.md` and `TASKS.md` are current.
- [ ] Every task has required skills.
- [ ] Every task has layer tag.
- [ ] Every task has decision dependency mapping.
