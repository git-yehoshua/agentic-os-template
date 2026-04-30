# GITHUB_RELEASE_SHIPPING

## Purpose

Ship this template as an internal GitHub release from `main` after CI passes.

## Release Source

- Releases are created only from `main`.
- Local `main` must match `origin/main`.
- The release tag is `v<package.json version>`.
- The release body is `docs/features/SHIP_DECISION.md`.

## Step Zero

Before release:

1. Bump `package.json` version.
2. Update `docs/features/SHIP_DECISION.md` with the release decision body.
3. Commit the version and release-artifact changes.
4. Push to `main`.
5. Wait for CI job `ci-passed` to complete successfully.

## Commands

- Dry run: `npm run ship:github:dry-run`
- Create release: `npm run ship:github`
- Configure main protection: `npm run github:protect-main`

## Required GitHub Gate

`ci-passed` is the stable branch-protection check.
If more CI jobs are added later, add them to `ci-passed` dependencies instead of changing branch protection.

## Failure Semantics

- Existing tag or release blocks shipping.
- Dirty working tree blocks shipping.
- Local `main` behind or ahead of `origin/main` blocks shipping.
- Running CI blocks shipping with: `CI is still running - wait and retry.`
- Failed CI blocks shipping.
- Placeholder or unresolved `TODO` release notes block shipping.
