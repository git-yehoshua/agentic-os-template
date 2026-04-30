# OPERATING_LIFECYCLE.md

## Lifecycle

`DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW -> SHIP`

For non-trivial implementation work, tickets bridge user intent to execution.
The agent reads root context, loads relevant context and skills, surfaces
preflight, drafts or updates the ticket/lifecycle artifact, then proceeds
through build, verify, review, and an explicit ship/readiness decision.

## Command Mapping

| Lifecycle Phase | Command                 | Required Artifacts                                |
| --------------- | ----------------------- | ------------------------------------------------- |
| DEFINE          | `npm run lifecycle:spec`   | `docs/features/SPEC.md`                           |
| PLAN            | `npm run lifecycle:plan`   | `docs/features/PLAN.md`, `docs/features/TASKS.md` |
| BUILD           | `npm run lifecycle:build`  | SPEC + PLAN + TASKS                               |
| VERIFY          | `npm run lifecycle:test`   | `docs/features/VERIFY_REPORT.md`                  |
| REVIEW          | `npm run lifecycle:review` | `docs/features/REVIEW_REPORT.md`                  |
| SHIP            | `npm run lifecycle:ship`   | review report + rollback plan                     |

## Required Outputs

- Every phase writes or updates its artifact(s).
- Non-trivial build work starts from a ticket or lifecycle artifact that captures scope, skills, decision dependencies, and verification expectations.
- Non-trivial implementation work ends with a ready/blocked/not-applicable decision after verification evidence is known.
- Build/test/review/ship must pass decision gates.
- Ship requires persona outputs from code reviewer, security auditor, and test engineer.
- Ship writes `docs/features/SHIP_DECISION.md` with merged go/no-go + rollback block output.

## GitHub Release Shipping

GitHub releases are created from `main` only after CI passes.

Step zero for every release:

1. Bump `package.json` version.
2. Commit and push the version and release artifact updates.
3. Wait for the `ci-passed` GitHub Actions job to pass on `main`.
4. Run `npm run ship:github:dry-run`.
5. Run `npm run ship:github`.

Detailed release rules are in `docs/runbooks/GITHUB_RELEASE_SHIPPING.md`.

## Template-Core Maintenance Track

Template-core governance maintenance is validated with template integrity checks, not downstream product gates.
Use `npm run check:template-core` for lifecycle, registry, skill, and incubating-workflow validation.

This track may update docs, validators, skills, command contracts, and governance policy.
It must not implement product behavior or promote incubating workflows without resolved decision IDs.
After validation, the agent must state whether the change is ready for human
review, blocked, or not applicable for shipping. This is a readiness decision,
not proof that a GitHub release was created.

## Incubating Workflow Use

Incubating workflows may inform `DEFINE` and `PLAN`.
They are not implementation authority for `BUILD`, `VERIFY`, `REVIEW`, or `SHIP` until promoted.

## Anti-Rationalization Rule

If a gate fails, do not bypass it with assumptions.
Document the blocker with exact decision IDs.
