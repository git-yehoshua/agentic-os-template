---
name: using-agent-skills
description: Enforce skill-first execution and prevent assumption-driven work.
triggers:
  - session-start
  - lifecycle-start
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - preflight_steps_present
layer: template-core
---

# using-agent-skills

## Overview

Meta-skill that must be applied at session/lifecycle start.
It ensures tasks map to registered skills before execution.

## When to Use

- at session start,
- before `spec/plan/build/test/review/ship`,
- whenever task scope changes.

## Process

1. Read `/ROOT_CONTEXT.md`.
2. Identify lifecycle command and task category.
3. Map task to required skills from `config/agent-os/lifecycle-command-registry.json`.
4. Confirm required artifacts and gate mode.
5. If required decisions are unresolved for a hard gate, stop and report blocker IDs.

## Common Rationalizations

- "I can skip skill mapping because this looks simple."
- "I can infer missing contracts for now and fix later."
- "I can bypass the gate because implementation is only a scaffold."

## Red Flags

- Starting code changes before checking gates.
- Running build/review/ship with unresolved required decisions.
- Missing links between tasks and skill registry entries.

## Verification

- [ ] Root context was read before action.
- [ ] Task-to-skill mapping is explicit.
- [ ] Required artifacts exist for current command.
- [ ] Gate result (pass/block) is recorded with decision IDs.
