#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const commandName = process.argv[2];

function readJson(relativePath) {
  const fullPath = path.join(root, relativePath);
  const raw = fs.readFileSync(fullPath, "utf8");
  return JSON.parse(raw);
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function parseDecisionRegistry() {
  const registryPath = path.join(root, "docs/DECISION_REGISTRY.md");
  const text = fs.readFileSync(registryPath, "utf8");
  const statuses = new Map();

  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\|\s*(TODO_DECISION_\d{3})\s*\|\s*(unresolved|resolved)\s*\|/);
    if (match) {
      statuses.set(match[1], match[2]);
    }
  }

  return statuses;
}

function parseUsingAgentSkillsProcess() {
  const skillPath = path.join(root, "skills/using-agent-skills/SKILL.md");
  if (!fs.existsSync(skillPath)) {
    return [];
  }

  const text = fs.readFileSync(skillPath, "utf8");
  const processMatch = text.match(/## Process\n([\s\S]*?)(\n## |$)/);
  if (!processMatch) {
    return [];
  }

  return processMatch[1]
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^\d+\./.test(line));
}

function printSessionStartInjection() {
  const hooksPath = path.join(root, "hooks/hooks.json");
  if (!fs.existsSync(hooksPath)) {
    return;
  }

  const hooks = JSON.parse(fs.readFileSync(hooksPath, "utf8"));
  const sessionStart = hooks.session_start;
  if (!sessionStart?.enabled) {
    return;
  }

  console.info("[agent-os] session-start injection active");
  console.info(`[agent-os] meta-skill: ${sessionStart.inject_skill}`);

  const processLines = parseUsingAgentSkillsProcess();
  if (processLines.length > 0) {
    console.info("[agent-os] using-agent-skills process:");
    for (const line of processLines) {
      console.info(`  ${line}`);
    }
  }
}

function fail(messages) {
  for (const message of messages) {
    console.error(`[agent-os] ${message}`);
  }
  process.exit(1);
}

function runShipPersonaFanOut(commandSpec) {
  const personas = commandSpec.required_personas ?? [];
  const reports = personas.map((persona) => {
    const personaPath = path.join(root, `agents/${persona}.md`);
    const content = fs.readFileSync(personaPath, "utf8");
    const summaryLine =
      content
        .split(/\r?\n/)
        .map((line) => line.trim())
        .find((line) => line.length > 0 && !line.startsWith("#")) ?? "No summary provided.";

    return {
      persona,
      status: "report-generated",
      summary: summaryLine,
    };
  });

  const rollbackPlanExists = exists("docs/features/ROLLBACK_PLAN.md");
  const mergedDecision = rollbackPlanExists ? "GO_PENDING_HUMAN_APPROVAL" : "NO_GO";
  const rollbackBlock = rollbackPlanExists
    ? "Rollback artifact present."
    : "Rollback artifact missing. Shipping is blocked.";

  const decisionDoc = [
    "# SHIP_DECISION",
    "",
    "## Persona Reports",
    ...reports.map(
      (report) => `- ${report.persona}: ${report.status} - ${report.summary.replace(/^-+\s*/, "")}`,
    ),
    "",
    "## Merged Go/No-Go",
    `- decision: ${mergedDecision}`,
    `- rollback_block: ${rollbackBlock}`,
    "",
  ].join("\n");

  const outputPath = path.join(root, "docs/features/SHIP_DECISION.md");
  fs.writeFileSync(outputPath, decisionDoc, "utf8");

  console.info("[agent-os] ship persona fan-out complete (parallel role model).");
  console.info(`[agent-os] merged go/no-go: ${mergedDecision}`);
  console.info(`[agent-os] rollback block: ${rollbackBlock}`);
  console.info("[agent-os] ship decision artifact: docs/features/SHIP_DECISION.md");
}

if (!commandName) {
  fail([
    "missing lifecycle command argument",
    "usage: node scripts/lifecycle/run-phase.mjs <spec|plan|build|test|review|ship>",
  ]);
}

const lifecycleRegistry = readJson("config/agent-os/lifecycle-command-registry.json");
const phaseGates = readJson("config/agent-os/phase-gates.json");
const decisionStatuses = parseDecisionRegistry();

const commandSpec = lifecycleRegistry.commands.find((entry) => entry.name === commandName);
if (!commandSpec) {
  const available = lifecycleRegistry.commands.map((entry) => entry.name).join(", ");
  fail([`unknown lifecycle command '${commandName}'`, `available commands: ${available}`]);
}

printSessionStartInjection();
console.info(`[agent-os] command: ${commandSpec.name} (${commandSpec.phase})`);

const missingArtifacts = commandSpec.required_artifacts.filter((artifact) => !exists(artifact));
if (missingArtifacts.length > 0) {
  fail(["missing required artifacts:", ...missingArtifacts.map((artifact) => `  - ${artifact}`)]);
}

if (Array.isArray(commandSpec.required_personas)) {
  const missingPersonas = commandSpec.required_personas.filter(
    (persona) => !exists(`agents/${persona}.md`),
  );
  if (missingPersonas.length > 0) {
    fail([
      "missing required persona definitions:",
      ...missingPersonas.map((persona) => `  - agents/${persona}.md`),
    ]);
  }
}

const phaseGate = phaseGates.phases[commandSpec.gate_phase];
if (!phaseGate) {
  fail([`phase gate config missing for '${commandSpec.gate_phase}'`]);
}

const unresolvedGateIds = [];
for (const decisionId of phaseGate.required_resolved_decisions) {
  if (!decisionStatuses.has(decisionId)) {
    fail([`phase gate references unknown decision id: ${decisionId}`]);
  }

  if (decisionStatuses.get(decisionId) !== "resolved") {
    unresolvedGateIds.push(decisionId);
  }
}

if (phaseGate.mode === "hard" && unresolvedGateIds.length > 0) {
  fail([
    `phase '${commandSpec.gate_phase}' blocked by unresolved decision gates:`,
    ...unresolvedGateIds.map((id) => `  - ${id}`),
  ]);
}

if (phaseGate.mode === "advisory" && unresolvedGateIds.length > 0) {
  console.warn(`[agent-os] advisory gate unresolved IDs: ${unresolvedGateIds.join(", ")}`);
}

console.info(`[agent-os] phase '${commandSpec.gate_phase}' gate check passed (${phaseGate.mode}).`);

if (commandSpec.name === "ship") {
  runShipPersonaFanOut(commandSpec);
}

console.info("[agent-os] lifecycle command validation succeeded.");
