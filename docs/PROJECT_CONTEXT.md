# PROJECT_CONTEXT.md

## Intent

This repository is a reusable template host for agentic development workflows.

## Outcome Goal

Provide a decision-gated lifecycle and skill system that can be reused across many project types without preselecting architecture or stack.

## Current Scope

- in scope: governance docs, skills, lifecycle commands, validators, orchestration policy, CI checks for template integrity.
- in scope: incubating workflow registries that preserve candidate ideas without making them authoritative.
- out of scope: concrete product implementation, app scaffolding, domain-specific runtime contracts.

## Layer Assignment

- `template-core`: active and maintained in this repo.
- `domain-layer`: created only after selecting a concrete domain.
- `project-layer`: created only after requirements are approved.
