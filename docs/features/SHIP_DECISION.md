# SHIP_DECISION

## Release Scope

- Governance v1 cleanup separating authoritative lifecycle behavior from incubating workflow patterns.
- Deterministic task routing and context-loading preflight (`route:task`) with hard failure semantics.
- GitHub release shipping lane with CI-gated branch protection and atomic release creation.

## Validation Evidence

- `npm run check` passed:
  - `validate-agent-os`
  - negative workflow promotion validation
  - task routing fixture validation
  - advisory `spec` and `plan` lifecycle checks
- Routing gate behavior validated:
  - `npm run route:task -- --task "Review this PR" --phase verify` -> executable validation route.
  - `npm run route:task -- --task "Create GitHub release" --phase build` -> blocked with `ROUTE_OPERATION_BLOCKED`.

## Risks and Mitigations

- Risk: `ci-passed` was newly introduced and must exist on the commit being released.
  - Mitigation: release script checks CI run and `ci-passed` job on the exact `main` SHA.
- Risk: placeholder release notes could ship by accident.
  - Mitigation: release script blocks on placeholder or unresolved release notes.

## Go/No-Go

- Decision: `GO_PENDING_HUMAN_APPROVAL`
- Rollback block: rollback runbook and release safeguards are present; release script prevents incomplete release state.
