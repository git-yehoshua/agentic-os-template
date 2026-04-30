---
name: context-engineering
description: Preserve active context quality while archiving stale details into durable local docs.
triggers:
  - context-update
  - checkpoint
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - context_files_updated
layer: template-core
---

# context-engineering

## Overview

Maintain project memory as an engineering asset without bloating active execution context.
Active context should stay limited to root context, route-selected context files,
active skill docs, and the current lifecycle artifact.

## When to Use

- at major checkpoints,
- before handoff,
- after high-change sessions.

## Process

1. Update current state, next steps, and known issues under `docs/context`.
2. Move stale details into `docs/archive`.
3. Keep only task-relevant context active.
4. Preserve decisions, constraints, and unresolved blockers.
5. Do not read archive by default; load archived notes only when the task needs historical rationale.
6. Put raw session residue, logs, and scratch notes in ignored local context paths instead of tracked archive.

## Common Rationalizations

- "Context can stay in chat history; docs can wait."
- "Archiving is unnecessary overhead."

## Red Flags

- Missing checkpoint updates after major changes.
- Repeatedly reloading stale details as active context.
- Decision rationale lost across sessions.
- Archive files treated as default pre-read material.
- Raw chat/session dumps committed as durable context.

## Verification

- [ ] Current state document is updated.
- [ ] Next steps are concrete and prioritized.
- [ ] Known issues list is current.
- [ ] Stale detail moved to archive when appropriate.
- [ ] Archive was not loaded unless historical rationale was needed.
