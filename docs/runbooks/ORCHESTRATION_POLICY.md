# ORCHESTRATION_POLICY.md

## Core Rule

User/command orchestrates execution.
Personas do not orchestrate personas.

## Allowed Patterns

- Single-command linear lifecycle progression.
- Fan-out parallel review personas during `ship` phase.
- Merge persona findings into one go/no-go result with rollback block.

## Forbidden Patterns

- Persona chains where one persona directs another persona.
- Bypassing lifecycle gates by direct implementation commands.
- Replacing unresolved decisions with inferred defaults.
