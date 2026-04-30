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
It ensures tasks map to registered skills before execution and that agents make
the preflight visible before mutation.

## When to Use

- at session start,
- before `spec/plan/build/test/review/ship`,
- whenever task scope changes.

## Process

1. Read `/ROOT_CONTEXT.md`.
2. Run deterministic task routing when task shape, context, skills, or permitted operations are not already fixed.
3. Identify lifecycle command and task category.
4. Map task to required skills from `config/agent-os/lifecycle-command-registry.json` or `config/agent-os/task-routing.json`.
5. Load and apply the relevant skill docs before mutation; do not merely name them.
6. Surface a concise preflight: phase, active skills, context read, allowed/blocked operations, gate status, and ticket or next artifact.
7. Confirm required artifacts and gate mode.
8. If required decisions are unresolved for a hard gate, stop and report blocker IDs.
9. After verification, surface the ship/readiness decision: ready, blocked, or not applicable.

## Common Rationalizations

- "I can skip skill mapping because this looks simple."
- "I named the skill, so I do not need to read or apply it."
- "The preflight can stay implicit because I know what needs to happen."
- "Validation passed, so I do not need to state a ship/readiness decision."
- "I can infer missing contracts for now and fix later."
- "I can bypass the gate because implementation is only a scaffold."

## Red Flags

- Starting code changes before checking gates.
- Starting repo mutation before surfacing phase, skills, context, and blockers.
- Ending non-trivial implementation work without a ready/blocked/not-applicable decision.
- Running build/review/ship with unresolved required decisions.
- Missing links between tasks and skill registry entries.
- Ignoring router errors or blocked operations.

## Verification

- [ ] Root context was read before action.
- [ ] Task-to-skill mapping is explicit.
- [ ] Relevant skill docs were loaded and applied.
- [ ] Visible preflight was surfaced before mutation.
- [ ] Router output was followed when routing was needed.
- [ ] Required artifacts exist for current command.
- [ ] Gate result (pass/block) is recorded with decision IDs.
- [ ] Final close-out includes a ship/readiness decision when work was non-trivial.
