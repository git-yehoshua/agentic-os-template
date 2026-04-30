#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function resolvePath(relativePath) {
  return path.join(root, relativePath);
}

function toRelative(filePath) {
  return path.relative(root, filePath).replaceAll(path.sep, "/");
}

function exists(relativePath) {
  return fs.existsSync(resolvePath(relativePath));
}

function readText(relativePath) {
  return fs.readFileSync(resolvePath(relativePath), "utf8");
}

function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function fileWordCount(relativePath) {
  if (!exists(relativePath)) {
    return 0;
  }

  return countWords(readText(relativePath));
}

function walkMarkdown(relativePath, options = {}) {
  const absolutePath = resolvePath(relativePath);
  if (!fs.existsSync(absolutePath)) {
    return [];
  }

  const ignoredSegments = new Set(options.ignoredSegments ?? []);
  const out = [];
  const stack = [absolutePath];

  while (stack.length > 0) {
    const current = stack.pop();
    const stat = fs.statSync(current);
    const relative = toRelative(current);
    const segments = relative.split("/");

    if (segments.some((segment) => ignoredSegments.has(segment))) {
      continue;
    }

    if (stat.isDirectory()) {
      const entries = fs.readdirSync(current).map((entry) => path.join(current, entry));
      stack.push(...entries);
      continue;
    }

    if (current.endsWith(".md")) {
      out.push(relative);
    }
  }

  return out.sort();
}

function skillFiles() {
  return walkMarkdown("skills").filter((relativePath) => relativePath.endsWith("/SKILL.md"));
}

function summarizeGroup(name, files) {
  const existingFiles = files.filter((file) => exists(file));
  const words = existingFiles.reduce((sum, file) => sum + fileWordCount(file), 0);

  return {
    name,
    files: existingFiles.length,
    words,
  };
}

function printGroupSummary(groups) {
  console.info("## Context Audit");
  console.info("");
  console.info("| Area | Files | Words |");
  console.info("| --- | ---: | ---: |");
  for (const group of groups) {
    console.info(`| ${group.name} | ${group.files} | ${group.words} |`);
  }
}

function printRouteFootprints() {
  const routingPath = "config/agent-os/task-routing.json";
  if (!exists(routingPath)) {
    return;
  }

  const routing = JSON.parse(readText(routingPath));
  const rootWords = fileWordCount("ROOT_CONTEXT.md");

  console.info("");
  console.info("## Route Footprints");
  console.info("");
  console.info("| Shape | Context Files | Skills | Baseline + Route Words | Duplicate Loads |");
  console.info("| --- | ---: | ---: | ---: | --- |");

  for (const [shapeName, shapeConfig] of Object.entries(routing.shapes ?? {})) {
    const contextFiles = shapeConfig.context_files ?? [];
    const skills = shapeConfig.skills ?? [];
    const skillPaths = skills.map((skill) => `skills/${skill}/SKILL.md`);
    const loadedPaths = [...contextFiles, ...skillPaths];
    const uniquePaths = [...new Set(loadedPaths)];
    const duplicatePaths = loadedPaths.filter((file, index) => loadedPaths.indexOf(file) !== index);
    const routeWords = uniquePaths.reduce((sum, file) => sum + fileWordCount(file), 0);
    const duplicateText = duplicatePaths.length > 0 ? [...new Set(duplicatePaths)].join(", ") : "none";

    console.info(
      `| ${shapeName} | ${contextFiles.length} | ${skills.length} | ${
        rootWords + routeWords
      } | ${duplicateText} |`,
    );
  }
}

const groups = [
  summarizeGroup("Root context", ["ROOT_CONTEXT.md"]),
  summarizeGroup("Active context", walkMarkdown("docs/context")),
  summarizeGroup("Skills", skillFiles()),
  summarizeGroup("Curated archive", walkMarkdown("docs/archive", { ignoredSegments: ["local", "tmp"] })),
  summarizeGroup("Ignored scratch", [
    ...walkMarkdown("docs/archive/local"),
    ...walkMarkdown("docs/archive/tmp"),
    ...walkMarkdown(".agent-context"),
  ]),
];

printGroupSummary(groups);
printRouteFootprints();

console.info("");
console.info("Note: archive and scratch files are reported for visibility only; routes should not load them by default.");
