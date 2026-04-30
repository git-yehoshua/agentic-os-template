#!/usr/bin/env node
import { spawnSync } from "node:child_process";

const root = process.cwd();

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    cwd: root,
    encoding: "utf8",
    shell: false,
    ...options,
  });
}

function output(result) {
  return {
    stdout: result.stdout?.trim() ?? "",
    stderr: result.stderr?.trim() ?? "",
  };
}

function fail(message, result) {
  const { stdout, stderr } = result ? output(result) : { stdout: "", stderr: "" };
  console.error(`[agent-os:github] ${message}`);
  if (stderr || stdout) {
    console.error(stderr || stdout);
  }
  process.exit(1);
}

const repoResult = run("gh", ["repo", "view", "--json", "nameWithOwner", "--jq", ".nameWithOwner"]);
if (repoResult.status !== 0) {
  fail("could not determine GitHub repository", repoResult);
}

const nameWithOwner = output(repoResult).stdout;
if (!/^[^/]+\/[^/]+$/.test(nameWithOwner)) {
  fail(`invalid GitHub repository name: ${nameWithOwner}`);
}

const protectionPayload = {
  required_status_checks: {
    strict: true,
    contexts: ["ci-passed"],
  },
  enforce_admins: true,
  required_pull_request_reviews: null,
  restrictions: null,
  required_linear_history: false,
  allow_force_pushes: false,
  allow_deletions: false,
  block_creations: false,
  required_conversation_resolution: false,
  lock_branch: false,
  allow_fork_syncing: false,
};

const protectResult = run("gh", ["api", "--method", "PUT", `repos/${nameWithOwner}/branches/main/protection`, "--input", "-"], {
  input: `${JSON.stringify(protectionPayload)}\n`,
});

if (protectResult.status !== 0) {
  fail("failed to configure main branch protection", protectResult);
}

console.info("[agent-os:github] main branch protection configured:");
console.info("  - required status check: ci-passed");
console.info("  - branch must be up to date before merge");
console.info("  - admins are enforced");
console.info("  - force pushes and deletions are blocked");
