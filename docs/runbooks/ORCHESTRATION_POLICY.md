# ORCHESTRATION_POLICY.md

## Core Rule

User/command orchestrates execution.
Personas do not orchestrate personas.

## Allowed Patterns

- Single-command linear lifecycle progression.
- Fan-out parallel review personas during `ship` phase.
- Merge persona findings into one go/no-go result with rollback block.
- Exploration of incubating workflow patterns during `spec` and `plan`.
- Template-core maintenance through governance validation without downstream product assumptions.

## Forbidden Patterns

- Persona chains where one persona directs another persona.
- Bypassing lifecycle gates by direct implementation commands.
- Replacing unresolved decisions with inferred defaults.
- Treating incubating workflow patterns as binding product architecture before promotion.
