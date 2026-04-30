# CODEX_INVOCATION_GUIDE.md

## Purpose

Codex-compatible usage for lifecycle core.

Humans should be able to give intent in natural language. Codex uses these
commands internally as operating tools, CI uses them as validation gates, and
maintainers may run them directly for template maintenance or release work.

## Usage

- Template-core maintenance: `npm run check:template-core`
- Route a task before execution: `npm run route:task -- --task "<task>" --phase <phase>`
- Define scope: `npm run lifecycle:spec`
- Break down work: `npm run lifecycle:plan`
- Implement only when gated: `npm run lifecycle:build`
- Verify: `npm run lifecycle:test`
- Review: `npm run lifecycle:review`
- Prepare release decision: `npm run lifecycle:ship`
- Check GitHub release readiness: `npm run ship:github:dry-run`
- Create GitHub release: `npm run ship:github`
- Configure required main protection: `npm run github:protect-main`

## Enforcement

Each command validates required artifacts and decision gates.
If blocked, stop and resolve decisions; do not guess.

Task routing emits machine JSON and compact Markdown.
If it reports errors or blocked operations, stop before execution.

Incubating workflow patterns may be referenced during definition and planning.
Do not implement them as product behavior until their decision dependencies are resolved and their registry status is promoted.

GitHub releases require `main` to match `origin/main`, `ci-passed` to pass, and `docs/features/SHIP_DECISION.md` to contain non-placeholder release notes.

After non-trivial implementation, Codex must close with a ship/readiness
decision. For template-core maintenance this is usually `READY_FOR_HUMAN_REVIEW`
after validation passes, not an external release.
