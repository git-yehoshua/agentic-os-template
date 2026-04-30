#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const separator = "---AGENT_CONTEXT_MARKDOWN---";

function resolvePath(inputPath) {
  return path.isAbsolute(inputPath) ? inputPath : path.join(root, inputPath);
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(resolvePath(relativePath), "utf8"));
}

function exists(relativePath) {
  return fs.existsSync(resolvePath(relativePath));
}

function parseArgs(argv) {
  const out = {
    format: "both",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--task") {
      out.task = argv[i + 1];
      i += 1;
    } else if (arg === "--phase") {
      out.phase = argv[i + 1];
      i += 1;
    } else if (arg === "--format") {
      out.format = argv[i + 1];
      i += 1;
    } else if (arg === "--help" || arg === "-h") {
      out.help = true;
    }
  }

  return out;
}

function normalizeTask(input) {
  const original = String(input ?? "");
  const stripped = original
    .trim()
    .replace(/^["'`](.*)["'`]$/u, "$1")
    .trim();

  return {
    original,
    normalized: stripped.toLowerCase().replace(/\s+/g, " "),
  };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeTerm(term) {
  return String(term).trim().toLowerCase().replace(/\s+/g, " ");
}

function termMatches(normalizedTask, term) {
  const normalizedTerm = normalizeTerm(term);
  if (!normalizedTerm) {
    return false;
  }

  if (/[^a-z0-9]/.test(normalizedTerm)) {
    return normalizedTask.includes(normalizedTerm);
  }

  const suffix = normalizedTerm.length > 2 ? "s?" : "";
  const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegex(normalizedTerm)}${suffix}($|[^a-z0-9])`);
  return pattern.test(normalizedTask);
}

function keywordEntry(value) {
  if (typeof value === "string") {
    return { term: value, weight: 1 };
  }

  return {
    term: value.term,
    weight: Number(value.weight ?? 1),
  };
}

function uniqueInAllowedOrder(values, allowedOrder) {
  const seen = new Set(values);
  return allowedOrder.filter((value) => seen.has(value));
}

function evaluateShape(shapeName, shapeConfig, normalizedTask) {
  const excluded = (shapeConfig.exclude_keywords ?? [])
    .map(keywordEntry)
    .filter((entry) => termMatches(normalizedTask, entry.term));

  if (excluded.length > 0) {
    return {
      shape: shapeName,
      score: Number.NEGATIVE_INFINITY,
      artifact_score: 0,
      matched_rules: excluded.map((entry) => ({
        type: "exclude_keyword",
        term: entry.term,
        weight: entry.weight,
      })),
      artifact_ops: [],
    };
  }

  const matchedKeywords = (shapeConfig.include_keywords ?? [])
    .map(keywordEntry)
    .filter((entry) => termMatches(normalizedTask, entry.term));

  const matchedArtifacts = (shapeConfig.output_artifacts ?? []).filter((entry) =>
    termMatches(normalizedTask, entry.term),
  );

  return {
    shape: shapeName,
    score: matchedKeywords.reduce((sum, entry) => sum + entry.weight, 0),
    artifact_score: matchedArtifacts.length,
    matched_rules: [
      ...matchedKeywords.map((entry) => ({
        type: "include_keyword",
        term: entry.term,
        weight: entry.weight,
      })),
      ...matchedArtifacts.map((entry) => ({
        type: "output_artifact",
        term: entry.term,
        ops: entry.ops ?? [],
      })),
    ],
    artifact_ops: matchedArtifacts.flatMap((entry) => entry.ops ?? []),
  };
}

function classifyTask(config, normalizedTask) {
  const candidates = Object.entries(config.shapes ?? {})
    .map(([shapeName, shapeConfig]) => evaluateShape(shapeName, shapeConfig, normalizedTask))
    .filter((candidate) => candidate.score > 0);

  if (candidates.length === 0) {
    return {
      error: {
        code: "ROUTE_UNCLASSIFIED",
        message: config.failure_codes.ROUTE_UNCLASSIFIED,
      },
      candidates: [],
    };
  }

  const topScore = Math.max(...candidates.map((candidate) => candidate.score));
  const topCandidates = candidates.filter((candidate) => candidate.score === topScore);

  if (topCandidates.length === 1) {
    return { selected: topCandidates[0], candidates };
  }

  const topArtifactScore = Math.max(...topCandidates.map((candidate) => candidate.artifact_score));
  const artifactWinners = topCandidates.filter(
    (candidate) => candidate.artifact_score === topArtifactScore,
  );

  if (topArtifactScore > 0 && artifactWinners.length === 1) {
    return { selected: artifactWinners[0], candidates };
  }

  return {
    error: {
      code: "ROUTE_AMBIGUOUS",
      message: config.failure_codes.ROUTE_AMBIGUOUS,
    },
    candidates: topCandidates,
  };
}

function isPlaceholderOnly(relativePath, text) {
  const stripped = text.trim();
  if (!stripped) {
    return true;
  }

  const meaningfulLines = stripped
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"));

  if (meaningfulLines.length === 0) {
    return true;
  }

  const nonTodoLines = meaningfulLines.filter((line) => !/^[-*\d.)\s]*TODO\b/i.test(line));
  if (nonTodoLines.length === 0) {
    return true;
  }

  return (
    /^(placeholder|tbd)$/i.test(stripped) ||
    stripped.includes("Generated by `npm run lifecycle:ship` after hard gate pass.") ||
    (relativePath.endsWith("README.md") && meaningfulLines.length === 1)
  );
}

function validateResolvedRoute(shapeConfig, skillNames, config, errors) {
  for (const skill of shapeConfig.skills ?? []) {
    if (!skillNames.has(skill)) {
      errors.push({
        code: "ROUTE_SKILL_MISSING",
        message: `${config.failure_codes.ROUTE_SKILL_MISSING}: ${skill}`,
      });
    }
  }

  for (const relativePath of shapeConfig.context_files ?? []) {
    if (!exists(relativePath)) {
      errors.push({
        code: "ROUTE_CONTEXT_MISSING",
        message: `${config.failure_codes.ROUTE_CONTEXT_MISSING}: ${relativePath}`,
      });
      continue;
    }

    const text = fs.readFileSync(resolvePath(relativePath), "utf8");
    if (isPlaceholderOnly(relativePath, text)) {
      errors.push({
        code: "ROUTE_CONTEXT_MISSING",
        message: `${config.failure_codes.ROUTE_CONTEXT_MISSING}: ${relativePath} is placeholder-only`,
      });
    }
  }
}

function countWords(markdown) {
  return markdown.split(/\s+/).filter(Boolean).length;
}

function renderMarkdown(result) {
  const skills = result.skills.length > 0 ? result.skills.join(", ") : "None";
  const contextFiles =
    result.context_files.length > 0 ? result.context_files.join(", ") : "No context files loaded";
  const allowed = result.permitted_ops.length > 0 ? result.permitted_ops.join(", ") : "None";
  const blocked = result.blocked_ops.length > 0 ? result.blocked_ops.join(", ") : "None";

  return [
    "## Task Context",
    "",
    `**Objective:** ${result.task.original.trim()}`,
    `**Shape:** ${result.task_shape ?? "unresolved"}`,
    `**Phase:** ${result.lifecycle_phase ?? "invalid"}`,
    "",
    "## Active Skills",
    skills,
    "",
    "## Context Files",
    contextFiles,
    "",
    "## Allowed",
    allowed,
    "",
    "## Blocked",
    blocked,
  ].join("\n");
}

function buildBaseResult(task, phase, format) {
  return {
    task,
    task_shape: null,
    lifecycle_phase: phase ?? null,
    matched_rules: [],
    requested_ops: [],
    permitted_ops: [],
    blocked_ops: [],
    skills: [],
    context_files: [],
    may_execute: false,
    errors: [],
    markdown: "",
    format,
  };
}

function printResult(result, format) {
  if (format === "json") {
    console.info(JSON.stringify(result, null, 2));
    return;
  }

  if (format === "markdown") {
    console.info(result.markdown);
    return;
  }

  console.info(JSON.stringify(result, null, 2));
  console.info(separator);
  console.info(result.markdown);
}

function usage() {
  return [
    "usage: node scripts/route-task.mjs --task \"<task>\" --phase <phase> [--format json|markdown|both]",
    "",
    "phases: define, plan, build, verify, ship-maintain",
  ].join("\n");
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.info(usage());
    return;
  }

  const configPath = process.env.AGENT_OS_TASK_ROUTING_PATH ?? "config/agent-os/task-routing.json";
  const config = readJson(configPath);
  const skillRegistry = readJson("config/agent-os/skill-registry.json");
  const skillNames = new Set(skillRegistry.skills.map((skill) => skill.name));
  const task = normalizeTask(args.task);
  const requestedFormat = args.format ?? "both";
  const outputFormat = config.allowed_formats?.includes(requestedFormat) ? requestedFormat : "json";
  const result = buildBaseResult(task, args.phase, outputFormat);

  if (!config.allowed_formats?.includes(requestedFormat)) {
    result.errors.push({
      code: "ROUTE_FORMAT_INVALID",
      message: `${config.failure_codes.ROUTE_FORMAT_INVALID}: ${requestedFormat}`,
    });
  }

  if (!task.normalized) {
    result.errors.push({
      code: "ROUTE_TASK_MISSING",
      message: config.failure_codes.ROUTE_TASK_MISSING,
    });
  }

  const phaseConfig = config.phases?.[args.phase];
  if (!args.phase || !phaseConfig) {
    result.errors.push({
      code: "ROUTE_PHASE_INVALID",
      message: `${config.failure_codes.ROUTE_PHASE_INVALID}${args.phase ? `: ${args.phase}` : ""}`,
    });
  }

  if (result.errors.length === 0) {
    const classification = classifyTask(config, task.normalized);
    if (classification.error) {
      result.errors.push(classification.error);
      result.matched_rules = classification.candidates.map((candidate) => ({
        shape: candidate.shape,
        score: candidate.score,
        artifact_score: candidate.artifact_score,
        rules: candidate.matched_rules,
      }));
    } else {
      const selected = classification.selected;
      const shapeConfig = config.shapes[selected.shape];
      const requestedOps = uniqueInAllowedOrder(
        [...(shapeConfig.default_ops ?? []), ...selected.artifact_ops],
        config.allowed_operations,
      );
      const permittedOps = requestedOps.filter((operation) =>
        phaseConfig.permitted_ops.includes(operation),
      );
      const blockedOps = requestedOps.filter(
        (operation) => !phaseConfig.permitted_ops.includes(operation),
      );

      result.task_shape = selected.shape;
      result.matched_rules = selected.matched_rules;
      result.requested_ops = requestedOps;
      result.permitted_ops = permittedOps;
      result.blocked_ops = blockedOps;
      result.skills = shapeConfig.skills ?? [];
      result.context_files = shapeConfig.context_files ?? [];

      validateResolvedRoute(shapeConfig, skillNames, config, result.errors);

      if (blockedOps.length > 0) {
        result.errors.push({
          code: "ROUTE_OPERATION_BLOCKED",
          message: `${config.failure_codes.ROUTE_OPERATION_BLOCKED}: ${blockedOps.join(", ")}`,
        });
      }
    }
  }

  result.may_execute = result.errors.length === 0;
  result.markdown = renderMarkdown(result);

  if (countWords(result.markdown) > config.markdown_word_budget) {
    result.errors.push({
      code: "ROUTE_CONTEXT_BUDGET_EXCEEDED",
      message: `${config.failure_codes.ROUTE_CONTEXT_BUDGET_EXCEEDED}: ${countWords(
        result.markdown,
      )}/${config.markdown_word_budget} words`,
    });
    result.may_execute = false;
  }

  printResult(result, outputFormat);

  if (result.errors.length > 0) {
    process.exit(1);
  }
}

main();
