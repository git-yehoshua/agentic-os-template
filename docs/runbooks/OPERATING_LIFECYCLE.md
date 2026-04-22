# OPERATING_LIFECYCLE.md

## Lifecycle

`DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW -> SHIP`

## Command Mapping

| Lifecycle Phase | Command                 | Required Artifacts                                |
| --------------- | ----------------------- | ------------------------------------------------- |
| DEFINE          | `pnpm lifecycle:spec`   | `docs/features/SPEC.md`                           |
| PLAN            | `pnpm lifecycle:plan`   | `docs/features/PLAN.md`, `docs/features/TASKS.md` |
| BUILD           | `pnpm lifecycle:build`  | SPEC + PLAN + TASKS                               |
| VERIFY          | `pnpm lifecycle:test`   | `docs/features/VERIFY_REPORT.md`                  |
| REVIEW          | `pnpm lifecycle:review` | `docs/features/REVIEW_REPORT.md`                  |
| SHIP            | `pnpm lifecycle:ship`   | review report + rollback plan                     |

## Required Outputs

- Every phase writes or updates its artifact(s).
- Build/test/review/ship must pass decision gates.
- Ship requires persona outputs from code reviewer, security auditor, and test engineer.
- Ship writes `docs/features/SHIP_DECISION.md` with merged go/no-go + rollback block output.

## Anti-Rationalization Rule

If a gate fails, do not bypass it with assumptions.
Document the blocker with exact decision IDs.
