# CODEX_INVOCATION_GUIDE.md

## Purpose

Codex-compatible usage for lifecycle core.

## Usage

- Define scope: `pnpm lifecycle:spec`
- Break down work: `pnpm lifecycle:plan`
- Implement only when gated: `pnpm lifecycle:build`
- Verify: `pnpm lifecycle:test`
- Review: `pnpm lifecycle:review`
- Prepare release decision: `pnpm lifecycle:ship`

## Enforcement

Each command validates required artifacts and decision gates.
If blocked, stop and resolve decisions; do not guess.
