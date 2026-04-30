# RELEASE_CONTEXT

Release work uses GitHub releases from `main` after the `ci-passed` job succeeds. Release notes come from `docs/features/SHIP_DECISION.md`.

Release automation must not create tags or releases when the working tree is dirty, CI is missing or failed, or the version already exists.
