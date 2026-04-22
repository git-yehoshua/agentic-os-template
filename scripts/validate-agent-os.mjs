#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];
const warnings = [];

function readText(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function readJson(relativePath) {
  return JSON.parse(readText(relativePath));
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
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
