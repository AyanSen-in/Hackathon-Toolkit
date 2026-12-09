#!/usr/bin/env node

import { access, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const README_PATH = path.join(REPO_ROOT, "README.md");
const OUTPUT_JSON_PATH = path.join(REPO_ROOT, "docs", "tools.json");

const MIN_TOOLS = 150;
const MAX_TOOLS = 200;
const EXPECTED_STAGES = 18;

const BADGE_MAP = new Map([
  ["🟢 Open Source", "Open Source"],
  ["🔵 Free", "Free"],
  ["🟡 Freemium", "Freemium"],
  ["🟠 Paid", "Paid"],
  ["🟣 Free Trial", "Free Trial"],
  ["⚪ Self-hosted", "Self-hosted"],
  ["🔴 Usage-based", "Usage-based"],
]);

const REQUIRED_FILES = [
  "PLAN.md",
  "CONTRIBUTING.md",
  "CODE_OF_CONDUCT.md",
  "SECURITY.md",
  "CHANGELOG.md",
  "LICENSE",
  "docs/01-vision-and-scope.md",
  "docs/02-architecture-and-roadmap.md",
  "docs/03-category-taxonomy.md",
  "docs/04-selection-and-deduplication.md",
  "docs/05-pricing-and-licensing.md",
  "docs/06-tool-metadata-schema.md",
  "docs/07-quality-and-verification.md",
  "docs/08-maintenance-and-release.md",
  "docs/TOOL_ENTRY_TEMPLATE.md",
  "guides/24H-ROADMAP.md",
  "guides/AI-PROMPTS.md",
  "guides/PITCH-AND-DEMO.md",
  "guides/WINNING-README-TEMPLATE.md",
  "templates/README.md",
];

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeUrl(url) {
  return url.trim().replace(/\/+$/, "").toLowerCase();
}

function parseStageTools(markdown) {
  const lines = markdown.split(/\r?\n/);
  const stages = [];
  const tools = [];
  const errors = [];

  let currentStage = null;
  let inTable = false;

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const line = lines[i].trim();

    const stageMatch = /^##\s+Stage\s+(\d{2}):\s+(.+)$/.exec(line);
    if (stageMatch) {
      currentStage = {
        stageNumber: Number.parseInt(stageMatch[1], 10),
        stageTitle: stageMatch[2].trim(),
        tools: [],
      };
      stages.push(currentStage);
      inTable = false;
      continue;
    }

    if (line.startsWith("## ") && currentStage) {
      currentStage = null;
      inTable = false;
      continue;
    }

    if (!currentStage) {
      continue;
    }

    if (line.startsWith("| Tool |")) {
      inTable = true;
      continue;
    }

    if (inTable && line.startsWith("| :---")) {
      continue;
    }

    if (inTable && line.startsWith("|")) {
      const cells = line
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());

      if (cells.length !== 6) {
        errors.push(`Line ${lineNum}: Expected 6 table columns, got ${cells.length}.`);
        continue;
      }

      const [toolCell, problemSolved, typeRaw, license, hosting, limitsAndDate] = cells;

      const linkMatch = /^\*\*\[([^\]]+)\]\((https:\/\/[^)\s]+)\)\*\*$/.exec(toolCell);
      if (!linkMatch) {
        errors.push(
          `Line ${lineNum}: Tool column must match **[Name](https://...)** (got "${toolCell}").`
        );
        continue;
      }

      const name = linkMatch[1].trim();
      const url = linkMatch[2].trim();

      if (!problemSolved) {
        errors.push(`Line ${lineNum} (${name}): Missing Problem Solved.`);
      }
      if (!license) {
        errors.push(`Line ${lineNum} (${name}): Missing License.`);
      }
      if (!hosting) {
        errors.push(`Line ${lineNum} (${name}): Missing Hosting.`);
      }

      const classifications = [];
      for (const [badge, label] of BADGE_MAP.entries()) {
        if (typeRaw.includes(badge)) {
          classifications.push(label);
        }
      }
      if (classifications.length === 0) {
        errors.push(
          `Line ${lineNum} (${name}): No valid pricing badge found in "${typeRaw}".`
        );
      }

      const dateMatch = /^(.*?)\s*\(`(\d{4}-\d{2}-\d{2})`\)$/.exec(limitsAndDate);
      if (!dateMatch) {
        errors.push(
          `Line ${lineNum} (${name}): Last column must end with (\`YYYY-MM-DD\`) (got "${limitsAndDate}").`
        );
        continue;
      }

      const limits = dateMatch[1].trim();
      const lastVerified = dateMatch[2];
      if (!limits) {
        errors.push(`Line ${lineNum} (${name}): Missing free-tier/limits summary before date.`);
      }

      const entry = {
        id: slugify(name),
        name,
        url,
        stageNumber: currentStage.stageNumber,
        stageTitle: currentStage.stageTitle,
        problemSolved,
        classifications,
        typeRaw,
        license,
        hosting,
        limits,
        lastVerified,
      };

      currentStage.tools.push(entry);
      tools.push(entry);
    } else if (inTable && line === "") {
      inTable = false;
    }
  }

  return { stages, tools, errors };
}

async function checkRequiredFiles() {
  const missing = [];
  for (const relPath of REQUIRED_FILES) {
    try {
      await access(path.join(REPO_ROOT, relPath));
    } catch {
      missing.push(relPath);
    }
  }
  return missing;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const shouldExport = args.has("--export");
  const checkExport = args.has("--check-export");

  const markdown = await readFile(README_PATH, "utf8");
  const { stages, tools, errors } = parseStageTools(markdown);

  if (stages.length !== EXPECTED_STAGES) {
    errors.push(`Expected ${EXPECTED_STAGES} stages, found ${stages.length}.`);
  }

  stages.forEach((stage, idx) => {
    const expectedNum = idx + 1;
    if (stage.stageNumber !== expectedNum) {
      errors.push(
        `Stage ordering mismatch: expected Stage ${String(expectedNum).padStart(2, "0")}, got Stage ${stage.stageNumber}.`
      );
    }
    if (stage.tools.length === 0) {
      errors.push(`Stage ${stage.stageNumber} (${stage.stageTitle}) has 0 tools.`);
    }
  });

  if (tools.length < MIN_TOOLS || tools.length > MAX_TOOLS) {
    errors.push(
      `Tool count ${tools.length} is outside allowed bounds (${MIN_TOOLS}–${MAX_TOOLS}).`
    );
  }

  const seenNames = new Map();
  const seenUrls = new Map();
  for (const tool of tools) {
    const nameKey = tool.name.toLowerCase();
    const urlKey = normalizeUrl(tool.url);

    if (seenNames.has(nameKey)) {
      errors.push(
        `Duplicate tool name "${tool.name}" in Stage ${tool.stageNumber} (already in Stage ${seenNames.get(nameKey)}).`
      );
    } else {
      seenNames.set(nameKey, tool.stageNumber);
    }

    if (seenUrls.has(urlKey)) {
      errors.push(
        `Duplicate tool URL "${tool.url}" (${tool.name}) in Stage ${tool.stageNumber} (already used by "${seenUrls.get(urlKey)}").`
      );
    } else {
      seenUrls.set(urlKey, tool.name);
    }
  }

  const missingFiles = await checkRequiredFiles();
  for (const relPath of missingFiles) {
    errors.push(`Missing required repository file: ${relPath}`);
  }

  if (errors.length > 0) {
    console.error("Validation failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
    process.exit(1);
  }

  const catalogPayload = {
    schemaVersion: "3.0.0",
    totalTools: tools.length,
    stageCount: stages.length,
    stages,
    tools,
  };

  if (checkExport) {
    let existingRaw;
    try {
      existingRaw = await readFile(OUTPUT_JSON_PATH, "utf8");
    } catch {
      console.error("docs/tools.json is missing. Run: npm run export:json");
      process.exit(1);
    }
    const existing = JSON.parse(existingRaw);
    const { generatedAt: _ignored, ...existingComparable } = existing;
    if (JSON.stringify(existingComparable) !== JSON.stringify(catalogPayload)) {
      console.error("docs/tools.json is out of sync with README.md. Run: npm run export:json");
      process.exit(1);
    }
  }

  if (shouldExport) {
    const output = {
      schemaVersion: catalogPayload.schemaVersion,
      generatedAt: new Date().toISOString(),
      totalTools: catalogPayload.totalTools,
      stageCount: catalogPayload.stageCount,
      stages: catalogPayload.stages,
      tools: catalogPayload.tools,
    };
    await writeFile(OUTPUT_JSON_PATH, JSON.stringify(output, null, 2) + "\n", "utf8");
    console.log(`Exported ${tools.length} tools across ${stages.length} stages -> docs/tools.json`);
  } else {
    console.log(
      `Validation passed: ${tools.length} tools across ${stages.length} stages (cap ${MIN_TOOLS}-${MAX_TOOLS}), 0 duplicates, all required files present.`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
