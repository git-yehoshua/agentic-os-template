#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const separator = "---AGENT_CONTEXT_MARKDOWN---";
const fixtures = JSON.parse(
  fs.readFileSync(path.join(root, "scripts/fixtures/task-routing/route-cases.json"), "utf8"),
);

function runNode(args, env = {}) {
  return spawnSync(process.execPath, args, {
    cwd: root,
    encoding: "utf8",
    env: {
      ...process.env,
      ...env,
    },
  });
}

function parseBothOutput(stdout) {
  const [jsonText, markdown = ""] = stdout.split(separator);
  return {
    json: JSON.parse(jsonText.trim()),
    markdown: markdown.trim(),
  };
}

function assert(condition, message) {
  if (!condition) {
    console.error(`[agent-os:router-test] ${message}`);
    process.exit(1);
  }
}

function errorCodes(result) {
  return result.errors.map((error) => error.code);
}

function runRoute(task, phase, env = {}) {
  return runNode([
    "scripts/route-task.mjs",
    "--task",
    task,
    "--phase",
    phase,
    "--format",
    "both",
  ], env);
}

for (const testCase of fixtures.valid) {
  const result = runRoute(testCase.task, testCase.phase);
  assert(result.status === 0, `${testCase.name} expected success, got ${result.stderr || result.stdout}`);
  assert(result.stdout.includes(separator), `${testCase.name} expected both-output separator`);

  const parsed = parseBothOutput(result.stdout);
  assert(parsed.json.task_shape === testCase.expect_shape, `${testCase.name} routed to ${parsed.json.task_shape}`);
  assert(parsed.json.may_execute === true, `${testCase.name} should be executable`);
  assert(parsed.markdown.startsWith("## Task Context"), `${testCase.name} missing markdown context`);
  assert(parsed.json.markdown === parsed.markdown, `${testCase.name} JSON markdown must match emitted markdown`);
}

for (const testCase of fixtures.invalid) {
  const result = runRoute(testCase.task, testCase.phase);
  assert(result.status !== 0, `${testCase.name} expected failure`);

  const parsed = parseBothOutput(result.stdout);
  assert(
    errorCodes(parsed.json).includes(testCase.expect_error_code),
    `${testCase.name} expected ${testCase.expect_error_code}, got ${errorCodes(parsed.json).join(", ")}`,
  );
  assert(parsed.json.may_execute === false, `${testCase.name} must not be executable`);
}

function writeTempRoutingConfig(mutator) {
  const source = JSON.parse(fs.readFileSync(path.join(root, "config/agent-os/task-routing.json"), "utf8"));
  mutator(source);
  const tempPath = path.join(
    os.tmpdir(),
    `agent-os-task-routing-${process.pid}-${Math.random().toString(16).slice(2)}.json`,
  );
  fs.writeFileSync(tempPath, `${JSON.stringify(source, null, 2)}\n`, "utf8");
  return tempPath;
}

function runValidatorWithRoutingFixture(configPath) {
  return runNode(["scripts/validate-agent-os.mjs"], {
    AGENT_OS_TASK_ROUTING_PATH: configPath,
  });
}

const missingSkillConfig = writeTempRoutingConfig((config) => {
  config.shapes.code.skills = ["missing-skill"];
});
const missingSkillResult = runValidatorWithRoutingFixture(missingSkillConfig);
assert(missingSkillResult.status !== 0, "missing skill fixture should fail validation");
assert(
  `${missingSkillResult.stdout}\n${missingSkillResult.stderr}`.includes(
    "task route 'code' references missing skill 'missing-skill'",
  ),
  "missing skill fixture failed for the wrong reason",
);

const missingContextConfig = writeTempRoutingConfig((config) => {
  config.shapes.code.context_files = ["docs/context/DOES_NOT_EXIST.md"];
});
const missingContextResult = runValidatorWithRoutingFixture(missingContextConfig);
assert(missingContextResult.status !== 0, "missing context fixture should fail validation");
assert(
  `${missingContextResult.stdout}\n${missingContextResult.stderr}`.includes(
    "task route 'code' references missing context file 'docs/context/DOES_NOT_EXIST.md'",
  ),
  "missing context fixture failed for the wrong reason",
);

const placeholderContextConfig = writeTempRoutingConfig((config) => {
  config.shapes.code.context_files = ["docs/features/ROLLBACK_PLAN.md"];
});
const placeholderContextResult = runValidatorWithRoutingFixture(placeholderContextConfig);
assert(placeholderContextResult.status !== 0, "placeholder context fixture should fail validation");
assert(
  `${placeholderContextResult.stdout}\n${placeholderContextResult.stderr}`.includes(
    "task route 'code' references placeholder context file 'docs/features/ROLLBACK_PLAN.md'",
  ),
  "placeholder context fixture failed for the wrong reason",
);

const budgetConfig = writeTempRoutingConfig((config) => {
  config.markdown_word_budget = 5;
});
const budgetResult = runRoute("Add retry logic to the worker module", "build", {
  AGENT_OS_TASK_ROUTING_PATH: budgetConfig,
});
assert(budgetResult.status !== 0, "budget fixture should fail routing");
const budgetParsed = parseBothOutput(budgetResult.stdout);
assert(
  errorCodes(budgetParsed.json).includes("ROUTE_CONTEXT_BUDGET_EXCEEDED"),
  "budget fixture should fail with ROUTE_CONTEXT_BUDGET_EXCEEDED",
);

console.info("[agent-os:router-test] task routing validation passed.");
