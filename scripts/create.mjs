#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import {
  copyFile,
  cp,
  mkdir,
  readdir,
  readFile,
  stat,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const TEMPLATES_DIR = path.join(REPO_ROOT, "templates");
const PITCH_DIR = path.join(REPO_ROOT, "pitch-and-demo");

const TEMPLATE_DESCRIPTIONS = {
  "nextjs-tailwind-starter":
    "Next.js (App Router) + TypeScript + Tailwind + server-side /api/chat",
  "fastapi-ai-backend":
    "Python FastAPI + CORS + /health + OpenAI-compatible /api/chat",
  "streamlit-ai-app":
    "Single-file Python Streamlit AI chat app (fastest pure-Python UI)",
  "telegram-bot-starter":
    "Python Telegram bot with /start, /help, and optional LLM chat replies",
  "rag-starter":
    "Lightweight FastAPI RAG API indexing local docs/ with TF-IDF + LLM",
};

const TEMPLATE_NEXT_STEPS = {
  "nextjs-tailwind-starter": ["npm install", "npm run dev"],
  "fastapi-ai-backend": [
    "python -m venv .venv",
    "pip install -r requirements.txt",
    "uvicorn main:app --reload --port 8000",
  ],
  "streamlit-ai-app": [
    "python -m venv .venv",
    "pip install -r requirements.txt",
    "streamlit run app.py",
  ],
  "telegram-bot-starter": [
    "python -m venv .venv",
    "pip install -r requirements.txt",
    "python bot.py",
  ],
  "rag-starter": [
    "python -m venv .venv",
    "pip install -r requirements.txt",
    "uvicorn main:app --reload --port 8000",
  ],
};

const SKIP_DIRS = new Set([
  "node_modules",
  ".venv",
  "venv",
  ".next",
  "__pycache__",
  ".git",
]);

function printHelp() {
  console.log(`
Hackathon Toolkit Project Generator

Usage:
  node scripts/create.mjs [options]
  npx github:AyanSen-in/Hackathon-Toolkit [options]

Options:
  -t, --template <name>   Template folder name (use --list to view options)
  -n, --name <dir>        Target project folder name (default: my-hackathon-app)
      --with-pitch        Copy pitch & demo checklists into <project>/hackathon-docs/
      --no-env            Do not auto-create .env / .env.local from .env.example
      --git               Initialize a fresh git repository in the new project
      --force             Allow copying into an existing non-empty directory
  -y, --yes               Skip interactive prompts and use defaults/flags
  -l, --list              List available templates and exit
  -h, --help              Show this help message

Examples:
  node scripts/create.mjs
  node scripts/create.mjs --template fastapi-ai-backend --name my-api --git --yes
  node scripts/create.mjs -t nextjs-tailwind-starter -n cool-mvp --with-pitch -y
`);
}

function parseArgs(argv) {
  const args = {
    template: "",
    name: "",
    withPitch: null,
    initEnv: true,
    initGit: null,
    force: false,
    yes: false,
    list: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    switch (token) {
      case "-t":
      case "--template":
        args.template = argv[++i] ?? "";
        break;
      case "-n":
      case "--name":
        args.name = argv[++i] ?? "";
        break;
      case "--with-pitch":
        args.withPitch = true;
        break;
      case "--no-env":
        args.initEnv = false;
        break;
      case "--git":
        args.initGit = true;
        break;
      case "--force":
        args.force = true;
        break;
      case "-y":
      case "--yes":
        args.yes = true;
        break;
      case "-l":
      case "--list":
        args.list = true;
        break;
      case "-h":
      case "--help":
        args.help = true;
        break;
      default:
        throw new Error(`Unknown option: ${token}. Run with --help for usage.`);
    }
  }

  return args;
}

async function getAvailableTemplates() {
  const entries = await readdir(TEMPLATES_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({
      name: entry.name,
      description:
        TEMPLATE_DESCRIPTIONS[entry.name] ?? "Starter template in templates/",
      path: path.join(TEMPLATES_DIR, entry.name),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function pathExists(targetPath) {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function askYesNo(rl, promptText, defaultYes = true) {
  const suffix = defaultYes ? "[Y/n]" : "[y/N]";
  const answer = (await rl.question(`${promptText} ${suffix}: `))
    .trim()
    .toLowerCase();
  if (!answer) return defaultYes;
  return answer === "y" || answer === "yes";
}

function sanitizePackageName(folderName) {
  return (
    path
      .basename(folderName)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/^-+|-+$/g, "") || "hackathon-app"
  );
}

async function updatePackageJsonName(targetDir, projectName) {
  const pkgPath = path.join(targetDir, "package.json");
  if (!(await pathExists(pkgPath))) return;
  const raw = await readFile(pkgPath, "utf8");
  const pkg = JSON.parse(raw);
  pkg.name = sanitizePackageName(projectName);
  await writeFile(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, "utf8");
}

async function setupEnvFile(targetDir) {
  const envExample = path.join(targetDir, ".env.example");
  if (!(await pathExists(envExample))) return null;

  const isNextJs = await pathExists(path.join(targetDir, "next-env.d.ts")) ||
    (await pathExists(path.join(targetDir, "tailwind.config.ts")));
  const targetEnvName = isNextJs ? ".env.local" : ".env";
  const targetEnvPath = path.join(targetDir, targetEnvName);

  if (!(await pathExists(targetEnvPath))) {
    await copyFile(envExample, targetEnvPath);
    return targetEnvName;
  }
  return null;
}

async function copyPitchDocs(targetDir) {
  if (!(await pathExists(PITCH_DIR))) return false;
  const destDir = path.join(targetDir, "hackathon-docs");
  await mkdir(destDir, { recursive: true });
  await cp(PITCH_DIR, destDir, { recursive: true });
  return true;
}

function tryInitGit(targetDir) {
  try {
    execFileSync("git", ["init", "-b", "main"], {
      cwd: targetDir,
      stdio: "ignore",
    });
    return true;
  } catch {
    try {
      execFileSync("git", ["init"], { cwd: targetDir, stdio: "ignore" });
      return true;
    } catch {
      return false;
    }
  }
}

function printNextSteps(templateName, targetDir, envFileName, hasPitchDocs) {
  const relDir = path.relative(process.cwd(), targetDir) || ".";
  console.log(`\n✅ Created project in ${relDir} using "${templateName}"!`);
  if (envFileName) {
    console.log(`🔑 Created ${envFileName} from .env.example (remember to add your API key).`);
  }
  if (hasPitchDocs) {
    console.log(`🎤 Included pitch & demo checklists in ${relDir}/hackathon-docs/.`);
  }

  console.log("\nNext steps:");
  console.log(`  cd ${relDir}`);
  const commands = TEMPLATE_NEXT_STEPS[templateName] ?? [
    "Check README.md in the generated folder for setup commands.",
  ];
  for (const cmd of commands) {
    console.log(`  ${cmd}`);
  }
  console.log("");
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const templates = await getAvailableTemplates();
  if (templates.length === 0) {
    throw new Error(`No templates found in ${TEMPLATES_DIR}`);
  }

  if (args.list) {
    console.log("\nAvailable templates:");
    templates.forEach((tpl, idx) => {
      console.log(`  ${idx + 1}. ${tpl.name} — ${tpl.description}`);
    });
    console.log("");
    return;
  }

  let rl = null;
  try {
    if (!args.yes) {
      rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
      });
    }

    let selected = templates.find((t) => t.name === args.template);
    if (!selected) {
      if (args.template) {
        throw new Error(
          `Template "${args.template}" not found. Run with --list to see valid names.`
        );
      }
      if (args.yes) {
        selected = templates[0];
      } else {
        console.log("\n🚀 Hackathon Toolkit — Project Generator\n");
        templates.forEach((tpl, idx) => {
          console.log(`  ${idx + 1}. ${tpl.name}`);
          console.log(`     ${tpl.description}`);
        });
        console.log("");

        while (!selected) {
          const choice = (
            await rl.question(`Select template (1-${templates.length} or name): `)
          ).trim();
          const num = Number.parseInt(choice, 10);
          if (!Number.isNaN(num) && num >= 1 && num <= templates.length) {
            selected = templates[num - 1];
          } else {
            selected = templates.find((t) => t.name === choice);
          }
          if (!selected) {
            console.log("Invalid selection. Try again.");
          }
        }
      }
    }

    let projectName = args.name.trim();
    if (!projectName) {
      if (args.yes) {
        projectName = "my-hackathon-app";
      } else {
        const answer = (
          await rl.question("Project folder name [my-hackathon-app]: ")
        ).trim();
        projectName = answer || "my-hackathon-app";
      }
    }

    const targetDir = path.resolve(process.cwd(), projectName);
    if (await pathExists(targetDir)) {
      const existing = await readdir(targetDir);
      if (existing.length > 0 && !args.force) {
        throw new Error(
          `Target directory "${targetDir}" already exists and is not empty. Use --force or choose another name.`
        );
      }
    }

    const withPitch =
      args.withPitch !== null
        ? args.withPitch
        : args.yes
          ? false
          : await askYesNo(rl, "Include pitch & demo playbooks (hackathon-docs/)?", true);

    const initGit =
      args.initGit !== null
        ? args.initGit
        : args.yes
          ? true
          : await askYesNo(rl, "Initialize a new git repository?", true);

    await mkdir(targetDir, { recursive: true });
    await cp(selected.path, targetDir, {
      recursive: true,
      filter: (src) => !SKIP_DIRS.has(path.basename(src)),
    });

    await updatePackageJsonName(targetDir, projectName);
    const envFileName = args.initEnv ? await setupEnvFile(targetDir) : null;
    const hasPitchDocs = withPitch ? await copyPitchDocs(targetDir) : false;

    if (initGit) {
      tryInitGit(targetDir);
    }

    printNextSteps(selected.name, targetDir, envFileName, hasPitchDocs);
  } finally {
    rl?.close();
  }
}

main().catch((err) => {
  console.error(`\n❌ ${err.message}`);
  process.exit(1);
});
