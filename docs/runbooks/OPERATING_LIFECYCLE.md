# OPERATING_LIFECYCLE.md

## Lifecycle

`DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW -> SHIP`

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
- Build/test/review/ship must pass decision gates.
- Ship requires persona outputs from code reviewer, security auditor, and test engineer.
- Ship writes `docs/features/SHIP_DECISION.md` with merged go/no-go + rollback block output.

## Anti-Rationalization Rule

If a gate fails, do not bypass it with assumptions.
Document the blocker with exact decision IDs.