#!/usr/bin/env sh
set -eu

echo "[agent-os] session-start enforcement active"
echo "[agent-os] required meta-skill: using-agent-skills"
echo "[agent-os] lifecycle commands: spec, plan, build, test, review, ship"
echo "[agent-os] task router: npm run route:task -- --task \"<task>\" --phase <phase>"
