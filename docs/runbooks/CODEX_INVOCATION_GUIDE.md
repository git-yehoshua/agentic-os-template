# CODEX_INVOCATION_GUIDE.md

## Purpose

Codex-compatible usage for lifecycle core.

## Usage

- Define scope: `npm run lifecycle:spec`
- Break down work: `npm run lifecycle:plan`
- Implement only when gated: `npm run lifecycle:build`
- Verify: `npm run lifecycle:test`
- Review: `npm run lifecycle:review`
- Prepare release decision: `npm run lifecycle:ship`

## Enforcement

Each command validates required artifacts and decision gates.
If blocked, stop and resolve decisions; do not guess.