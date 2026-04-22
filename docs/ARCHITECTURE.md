# ARCHITECTURE.md

## Architecture Shape

This repo is a control-plane template, not an application codebase.

## Core Subsystems

- governance and decision registry,
- lifecycle command specs,
- skill runtime definitions,
- validator and gate enforcement,
- orchestration policy and review personas.

## Boundary Rules

- template-core stays architecture-agnostic and product-agnostic.
- domain and project implementation artifacts are added only after decision gates are satisfied.
- no stack-specific assumptions in template-core docs/scripts.