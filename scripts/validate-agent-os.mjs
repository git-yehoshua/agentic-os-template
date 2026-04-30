#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];
const warnings = [];

function resolvePath(inputPath) {
  return path.isAbsolute(inputPath) ? inputPath : path.join(root, inputPath);
}

function readText(relativePath) {
  return fs.readFileSync(resolvePath(relativePath), "utf8");
}

function readJson(relativePath) {
  return JSON.parse(readText(relativePath));
}

function exists(relativePath) {
  return fs.existsSync(resolvePath(relativePath));
}

function walkFiles(relativeDir, allowedExtensions) {
  const out = [];
  const startDir = path.join(root, relativeDir);
  if (!fs.existsSync(startDir)) {
    return out;
  }

  const stack = [startDir];
  while (stack.length > 0) {
    const current = stack.pop();
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(absolute);
      } else if (allowedExtensions.some((ext) => absolute.endsWith(ext))) {
        out.push(path.relative(root, absolute).replace(/\\/g, "/"));
      }
    }
  }

  return out;
}

function parseDecisionRegistry() {
  const text = readText("docs/DECISION_REGISTRY.md");
  const map = new Map();

  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\|\s*(TODO_DECISION_\d{3})\s*\|\s*(unresolved|resolved)\s*\|/);
    if (match) {
      map.set(match[1], match[2]);
    }
  }

  return map;
}

function extractDecisionIds(text) {
  return [...text.matchAll(/\bTODO_DECISION_\d{3}\b/g)].map((match) => match[0]);
}

function parseFrontmatter(markdown) {
  if (!markdown.startsWith("---\n")) {
    return { data: null, body: markdown };
  }

  const end = markdown.indexOf("\n---\n", 4);
  if (end === -1) {
    return { data: null, body: markdown };
  }

  const raw = markdown.slice(4, end);
  const body = markdown.slice(end + 5);
  const data = {};
  let currentListKey = null;

  for (const line of raw.split(/\r?\n/)) {
    const keyMatch = line.match(/^([a-z_]+):\s*(.*)$/);
    if (keyMatch) {
      const [, key, value] = keyMatch;
      if (value.length === 0) {
        data[key] = [];
        currentListKey = key;
      } else {
        data[key] = value;
        currentListKey = null;
      }
      continue;
    }

    const listMatch = line.match(/^\s*-\s*(.+)$/);
    if (listMatch && currentListKey) {
      data[currentListKey].push(listMatch[1]);
    }
  }

  return { data, body };
}

function normalizeTableHeader(value) {
  return value
    .replace(/`/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function splitMarkdownTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isMarkdownTableSeparator(cells) {
  return cells.every((cell) => /^:?-{3,}:?$/.test(cell.replace(/\s/g, "")));
}

function parseMarkdownTable(relativePath, requiredHeaders) {
  const text = readText(relativePath);
  const rows = [];
  let headers = null;

  for (const [index, line] of text.split(/\r?\n/).entries()) {
    if (!line.trim().startsWith("|")) {
      continue;
    }

    const cells = splitMarkdownTableRow(line);
    if (isMarkdownTableSeparator(cells)) {
      continue;
    }

    if (!headers) {
      headers = cells.map(normalizeTableHeader);
      continue;
    }

    if (cells.length !== headers.length) {
      errors.push(
        `markdown table row has ${cells.length} cells but expected ${headers.length}: ${relativePath}:${index + 1}`,
      );
      continue;
    }

    rows.push({
      __line: index + 1,
      ...Object.fromEntries(headers.map((header, cellIndex) => [header, cells[cellIndex]])),
    });
  }

  if (!headers) {
    errors.push(`missing markdown table in ${relativePath}`);
    return [];
  }

  for (const header of requiredHeaders) {
    if (!headers.includes(header)) {
      errors.push(`missing required table header '${header}' in ${relativePath}`);
    }
  }

  return rows;
}

function validateSkillRegistry(skillRegistry) {
  if (
    !Array.isArray(skillRegistry.required_sections) ||
    skillRegistry.required_sections.length === 0
  ) {
    errors.push("config/agent-os/skill-registry.json must define non-empty required_sections");
  }

  if (!Array.isArray(skillRegistry.skills) || skillRegistry.skills.length === 0) {
    errors.push("config/agent-os/skill-registry.json must define skills[]");
    return;
  }

  const names = new Set();
  for (const skill of skillRegistry.skills) {
    const requiredKeys = [
      "name",
      "description",
      "triggers",
      "required_sections",
      "verification_requirements",
      "layer",
    ];
    for (const key of requiredKeys) {
      if (!(key in skill)) {
        errors.push(`skill registry entry missing key '${key}': ${JSON.stringify(skill)}`);
      }
    }

    if (names.has(skill.name)) {
      errors.push(`duplicate skill name in registry: ${skill.name}`);
    }
    names.add(skill.name);

    const skillPath = `skills/${skill.name}/SKILL.md`;
    if (!exists(skillPath)) {
      errors.push(`missing skill file: ${skillPath}`);
      continue;
    }

    const markdown = readText(skillPath);
    const { data: frontmatter, body } = parseFrontmatter(markdown);
    if (!frontmatter) {
      errors.push(`missing or invalid frontmatter: ${skillPath}`);
      continue;
    }

    if (frontmatter.name !== skill.name) {
      errors.push(`frontmatter name mismatch in ${skillPath}: expected '${skill.name}'`);
    }

    const frontmatterRequiredKeys = [
      "name",
      "description",
      "triggers",
      "required_sections",
      "verification_requirements",
      "layer",
    ];
    for (const key of frontmatterRequiredKeys) {
      if (!(key in frontmatter)) {
        errors.push(`frontmatter missing '${key}' in ${skillPath}`);
      }
    }

    for (const section of skillRegistry.required_sections) {
      const header = `## ${section}`;
      if (!body.includes(header)) {
        errors.push(`skill section missing '${header}' in ${skillPath}`);
      }
    }

    const verificationMatch = body.match(/## Verification\n([\s\S]*?)(\n## |$)/);
    if (!verificationMatch) {
      errors.push(`missing Verification section body in ${skillPath}`);
    } else if (!/^- \[ \]/m.test(verificationMatch[1])) {
      errors.push(`Verification section missing checklist items in ${skillPath}`);
    }
  }
}

function validateLifecycleRegistry(skillRegistry, lifecycleRegistry, decisionMap, phaseGates) {
  if (!Array.isArray(lifecycleRegistry.commands) || lifecycleRegistry.commands.length === 0) {
    errors.push("config/agent-os/lifecycle-command-registry.json must define commands[]");
    return;
  }

  const skillNames = new Set(skillRegistry.skills.map((skill) => skill.name));
  const commandNames = new Set();

  for (const command of lifecycleRegistry.commands) {
    commandNames.add(command.name);
    const requiredKeys = ["name", "phase", "required_skills", "required_artifacts", "gate_phase"];
    for (const key of requiredKeys) {
      if (!(key in command)) {
        errors.push(`lifecycle command '${command.name}' missing key '${key}'`);
      }
    }

    if (!phaseGates.phases[command.gate_phase]) {
      errors.push(
        `lifecycle command '${command.name}' references unknown gate phase '${command.gate_phase}'`,
      );
    }

    if (Array.isArray(command.required_skills)) {
      for (const skillName of command.required_skills) {
        if (!skillNames.has(skillName)) {
          errors.push(
            `lifecycle command '${command.name}' references unknown skill '${skillName}'`,
          );
        }
      }
    }

    const commandDocPath = `.claude/commands/${command.name}.md`;
    if (!exists(commandDocPath)) {
      errors.push(`missing lifecycle command doc: ${commandDocPath}`);
      continue;
    }

    const commandDoc = readText(commandDocPath);
    for (const skillName of command.required_skills ?? []) {
      if (!commandDoc.includes(skillName)) {
        errors.push(
          `command doc ${commandDocPath} missing required skill reference '${skillName}'`,
        );
      }
    }

    for (const artifact of command.required_artifacts ?? []) {
      if (!commandDoc.includes(artifact)) {
        errors.push(
          `command doc ${commandDocPath} missing required artifact reference '${artifact}'`,
        );
      }
      if (!exists(artifact)) {
        errors.push(`required artifact does not exist: ${artifact} (from command ${command.name})`);
      }
    }

    for (const persona of command.required_personas ?? []) {
      const personaPath = `agents/${persona}.md`;
      if (!exists(personaPath)) {
        errors.push(`missing required persona file: ${personaPath}`);
      }
    }
  }

  const commandDocFiles = walkFiles(".claude/commands", [".md"]);
  for (const file of commandDocFiles) {
    const name = path.basename(file, ".md");
    if (!commandNames.has(name)) {
      errors.push(`command doc drift: '${file}' is not registered`);
    }
  }

  for (const [phaseName, phase] of Object.entries(phaseGates.phases ?? {})) {
    if (!["advisory", "hard"].includes(phase.mode)) {
      errors.push(`phase gate '${phaseName}' has invalid mode '${phase.mode}'`);
    }

    for (const id of phase.required_resolved_decisions ?? []) {
      if (!/^TODO_DECISION_\d{3}$/.test(id)) {
        errors.push(`phase gate '${phaseName}' uses invalid decision id format '${id}'`);
      }
      if (!decisionMap.has(id)) {
        errors.push(`phase gate '${phaseName}' references unknown decision id '${id}'`);
      }
    }

    if (phase.mode === "hard" && (phase.required_resolved_decisions?.length ?? 0) === 0) {
      warnings.push(`hard gate '${phaseName}' has no required_resolved_decisions`);
    }
  }
}

function validateIncubatingWorkflowRegistry(decisionMap) {
  const registryPath =
    process.env.AGENT_OS_WORKFLOW_REGISTRY_PATH ?? "docs/workflows/INCUBATING_WORKFLOWS.md";

  if (!exists(registryPath)) {
    errors.push(`missing incubating workflow registry: ${registryPath}`);
    return;
  }

  const requiredHeaders = [
    "workflow",
    "status",
    "purpose",
    "decision_dependencies",
    "promotion_criteria",
    "current_evidence",
  ];
  const rows = parseMarkdownTable(registryPath, requiredHeaders);
  const validStatuses = new Set(["candidate", "active-incubation", "promoted", "deprecated"]);

  if (rows.length === 0) {
    errors.push(`incubating workflow registry must define at least one workflow: ${registryPath}`);
  }

  for (const row of rows) {
    const workflow = row.workflow?.replace(/`/g, "").trim();
    const status = row.status?.replace(/`/g, "").trim();

    if (!workflow || !/^[a-z0-9][a-z0-9-]*$/.test(workflow)) {
      errors.push(
        `incubating workflow has invalid workflow id '${row.workflow}' at ${registryPath}:${row.__line}`,
      );
    }

    if (!validStatuses.has(status)) {
      errors.push(
        `incubating workflow '${workflow}' has invalid status '${row.status}' at ${registryPath}:${row.__line}`,
      );
    }

    for (const field of requiredHeaders.filter((header) => header !== "workflow")) {
      if (!row[field]?.trim()) {
        errors.push(
          `incubating workflow '${workflow}' missing '${field}' at ${registryPath}:${row.__line}`,
        );
      }
    }

    const rowText = requiredHeaders.map((header) => row[header] ?? "").join(" ");
    const malformedDecision = rowText.match(/\bTODO_DECISION(?!_\d{3}\b)/);
    if (malformedDecision) {
      errors.push(
        `incubating workflow '${workflow}' uses malformed decision id '${malformedDecision[0]}' at ${registryPath}:${row.__line}`,
      );
    }

    const decisionIds = [...new Set(extractDecisionIds(rowText))];
    for (const id of decisionIds) {
      if (!decisionMap.has(id)) {
        errors.push(
          `incubating workflow '${workflow}' references unknown decision id '${id}' at ${registryPath}:${row.__line}`,
        );
      }
    }

    if (status === "promoted") {
      if (decisionIds.length === 0) {
        errors.push(
          `promoted workflow '${workflow}' must reference resolved decision IDs at ${registryPath}:${row.__line}`,
        );
        continue;
      }

      const unresolvedIds = decisionIds.filter((id) => decisionMap.get(id) !== "resolved");
      if (unresolvedIds.length > 0) {
        errors.push(
          `promoted workflow '${workflow}' references unresolved decision IDs at ${registryPath}:${row.__line}: ${unresolvedIds.join(", ")}`,
        );
      }
    }
  }
}

function validateWorkflowAuthorityLanguage() {
  const workflowDoc = "docs/WORKFLOWS.md";
  if (!exists(workflowDoc)) {
    errors.push(`missing workflow doc: ${workflowDoc}`);
    return;
  }

  const text = readText(workflowDoc);
  const forbiddenPatterns = [
    {
      pattern: /Workflow Topology \(Product\)/i,
      message: "docs/WORKFLOWS.md must not define product workflow topology as authoritative",
    },
    {
      pattern: /Product workflow packages remain/i,
      message: "docs/WORKFLOWS.md must not describe product workflow packages as retained core behavior",
    },
    {
      pattern: /These are orchestration stubs in this phase\./i,
      message:
        "docs/WORKFLOWS.md must route candidate orchestration stubs through the incubating workflow registry",
    },
  ];

  for (const { pattern, message } of forbiddenPatterns) {
    if (pattern.test(text)) {
      errors.push(message);
    }
  }

  if (!text.includes("docs/workflows/INCUBATING_WORKFLOWS.md")) {
    errors.push("docs/WORKFLOWS.md must link to docs/workflows/INCUBATING_WORKFLOWS.md");
  }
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

function validateKeywordEntries(entries, label, routeName) {
  if (!Array.isArray(entries)) {
    errors.push(`task route '${routeName}' must define ${label}[]`);
    return;
  }

  for (const entry of entries) {
    const term = typeof entry === "string" ? entry : entry?.term;
    const weight = typeof entry === "string" ? 1 : entry?.weight;
    if (!term || typeof term !== "string") {
      errors.push(`task route '${routeName}' has ${label} entry without string term`);
    }
    if (weight !== undefined && (!Number.isFinite(Number(weight)) || Number(weight) <= 0)) {
      errors.push(`task route '${routeName}' has ${label} entry with invalid weight '${weight}'`);
    }
  }
}

function validateOps(ops, allowedOps, label) {
  if (!Array.isArray(ops) || ops.length === 0) {
    errors.push(`${label} must define non-empty operations`);
    return;
  }

  for (const operation of ops) {
    if (!allowedOps.has(operation)) {
      errors.push(`${label} references unknown operation '${operation}'`);
    }
  }
}

function validateTaskRouting(skillRegistry) {
  const routingPath = process.env.AGENT_OS_TASK_ROUTING_PATH ?? "config/agent-os/task-routing.json";
  if (!exists(routingPath)) {
    errors.push(`missing task routing config: ${routingPath}`);
    return;
  }

  const routing = readJson(routingPath);
  const requiredOps = [
    "read_docs",
    "write_docs",
    "write_code",
    "run_checks",
    "review",
    "create_release",
    "update_context",
  ];
  const requiredPhases = ["define", "plan", "build", "verify", "ship-maintain"];
  const requiredShapes = ["code", "docs", "validation", "research", "release"];
  const requiredFailureCodes = [
    "ROUTE_TASK_MISSING",
    "ROUTE_FORMAT_INVALID",
    "ROUTE_PHASE_INVALID",
    "ROUTE_UNCLASSIFIED",
    "ROUTE_AMBIGUOUS",
    "ROUTE_SKILL_MISSING",
    "ROUTE_CONTEXT_MISSING",
    "ROUTE_OPERATION_BLOCKED",
    "ROUTE_CONTEXT_BUDGET_EXCEEDED",
    "ROUTE_CONFIG_INVALID",
  ];

  if (!Number.isFinite(Number(routing.markdown_word_budget)) || routing.markdown_word_budget <= 0) {
    errors.push(`${routingPath} must define positive markdown_word_budget`);
  }

  if (!Array.isArray(routing.allowed_formats)) {
    errors.push(`${routingPath} must define allowed_formats[]`);
  } else {
    for (const format of ["json", "markdown", "both"]) {
      if (!routing.allowed_formats.includes(format)) {
        errors.push(`${routingPath} allowed_formats missing '${format}'`);
      }
    }
  }

  const allowedOps = new Set(routing.allowed_operations ?? []);
  for (const operation of requiredOps) {
    if (!allowedOps.has(operation)) {
      errors.push(`${routingPath} allowed_operations missing '${operation}'`);
    }
  }

  for (const code of requiredFailureCodes) {
    if (!routing.failure_codes?.[code]) {
      errors.push(`${routingPath} failure_codes missing '${code}'`);
    }
  }

  for (const phase of requiredPhases) {
    const phaseConfig = routing.phases?.[phase];
    if (!phaseConfig) {
      errors.push(`${routingPath} missing lifecycle phase '${phase}'`);
      continue;
    }
    validateOps(phaseConfig.permitted_ops, allowedOps, `task routing phase '${phase}'`);
  }

  const skillNames = new Set(skillRegistry.skills.map((skill) => skill.name));
  for (const shape of requiredShapes) {
    const shapeConfig = routing.shapes?.[shape];
    if (!shapeConfig) {
      errors.push(`${routingPath} missing task shape '${shape}'`);
      continue;
    }

    if (!shapeConfig.description) {
      errors.push(`task route '${shape}' missing description`);
    }

    validateOps(shapeConfig.default_ops, allowedOps, `task route '${shape}' default_ops`);
    validateKeywordEntries(shapeConfig.include_keywords, "include_keywords", shape);

    if ((shapeConfig.include_keywords?.length ?? 0) === 0) {
      errors.push(`task route '${shape}' has no classification rules`);
    }

    if (!Array.isArray(shapeConfig.skills) || shapeConfig.skills.length === 0) {
      errors.push(`task route '${shape}' must reference one or more skills`);
    } else {
      for (const skill of shapeConfig.skills) {
        if (!skillNames.has(skill)) {
          errors.push(`task route '${shape}' references missing skill '${skill}'`);
        }
      }
    }

    if (!Array.isArray(shapeConfig.context_files) || shapeConfig.context_files.length === 0) {
      errors.push(`task route '${shape}' must reference one or more context files`);
    } else {
      for (const contextFile of shapeConfig.context_files) {
        if (!exists(contextFile)) {
          errors.push(`task route '${shape}' references missing context file '${contextFile}'`);
          continue;
        }

        const text = readText(contextFile);
        if (isPlaceholderOnly(contextFile, text)) {
          errors.push(`task route '${shape}' references placeholder context file '${contextFile}'`);
        }
      }
    }

    if (!Array.isArray(shapeConfig.output_artifacts) || shapeConfig.output_artifacts.length === 0) {
      errors.push(`task route '${shape}' must define output_artifacts[]`);
    } else {
      for (const artifact of shapeConfig.output_artifacts) {
        if (!artifact.term) {
          errors.push(`task route '${shape}' has output artifact without term`);
        }
        if (artifact.ops) {
          validateOps(artifact.ops, allowedOps, `task route '${shape}' output artifact '${artifact.term}'`);
        }
      }
    }
  }
}

function validateGenericDecisionPlaceholders() {
  const targets = [
    "ROOT_CONTEXT.md",
    ...walkFiles("docs", [".md"]),
    ...walkFiles("skills", [".md"]),
    ...walkFiles("config", [".json"]),
  ];

  const regex = /TODO_DECISION(?!_\d{3}\b)/g;

  for (const relativePath of targets) {
    if (!exists(relativePath)) {
      continue;
    }

    const text = readText(relativePath);
    const lines = text.split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      if (regex.test(lines[i])) {
        errors.push(`generic TODO_DECISION placeholder found at ${relativePath}:${i + 1}`);
      }
      regex.lastIndex = 0;
    }
  }
}

function validateSessionStartHook() {
  const hooksPath = "hooks/hooks.json";
  if (!exists(hooksPath)) {
    errors.push("missing hooks/hooks.json");
    return;
  }

  const hooks = readJson(hooksPath);
  const sessionStart = hooks.session_start;
  if (!sessionStart?.enabled) {
    errors.push("hooks/hooks.json must enable session_start");
    return;
  }

  if (sessionStart.inject_skill !== "using-agent-skills") {
    errors.push("session_start.inject_skill must be 'using-agent-skills'");
  }

  if (!sessionStart.script || !exists(sessionStart.script)) {
    errors.push(`session_start script missing: ${sessionStart.script}`);
  }
}

function main() {
  const skillRegistry = readJson("config/agent-os/skill-registry.json");
  const lifecycleRegistry = readJson("config/agent-os/lifecycle-command-registry.json");
  const phaseGates = readJson("config/agent-os/phase-gates.json");
  const decisionMap = parseDecisionRegistry();

  validateSkillRegistry(skillRegistry);
  validateLifecycleRegistry(skillRegistry, lifecycleRegistry, decisionMap, phaseGates);
  validateIncubatingWorkflowRegistry(decisionMap);
  validateWorkflowAuthorityLanguage();
  validateTaskRouting(skillRegistry);
  validateGenericDecisionPlaceholders();
  validateSessionStartHook();

  if (warnings.length > 0) {
    console.warn("[agent-os] warnings:");
    for (const warning of warnings) {
      console.warn(`  - ${warning}`);
    }
  }

  if (errors.length > 0) {
    console.error("[agent-os] validation failed:");
    for (const error of errors) {
      console.error(`  - ${error}`);
    }
    process.exit(1);
  }

  console.info("[agent-os] validation passed.");
}

main();
