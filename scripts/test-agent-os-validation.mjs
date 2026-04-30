#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();

function runValidatorWithFixture(fixturePath) {
  return spawnSync(process.execPath, ["scripts/validate-agent-os.mjs"], {
    cwd: root,
    encoding: "utf8",
    env: {
      ...process.env,
      AGENT_OS_WORKFLOW_REGISTRY_PATH: fixturePath,
    },
  });
}

const invalidPromotedFixture = path.join("scripts", "fixtures", "invalid-promoted-workflows.md");
const invalidPromotedResult = runValidatorWithFixture(invalidPromotedFixture);

if (invalidPromotedResult.status === 0) {
  console.error("[agent-os:test] expected invalid promoted workflow fixture to fail validation");
  process.exit(1);
}

const combinedOutput = `${invalidPromotedResult.stdout}\n${invalidPromotedResult.stderr}`;
if (!combinedOutput.includes("promoted workflow 'router' references unresolved decision IDs")) {
  console.error("[agent-os:test] invalid promoted workflow fixture failed for the wrong reason");
  console.error(combinedOutput);
  process.exit(1);
}

console.info("[agent-os:test] negative workflow promotion validation passed.");
