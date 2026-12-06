#!/usr/bin/env node

import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const SKIP_DIRS = new Set(["node_modules", ".venv", "venv", ".next", ".git"]);
const LINK_RE = /!?\[[^\]]*\]\(([^)]+)\)/g;
const IMG_SRC_RE = /<img[^>]+src=["']([^"']+)["']/gi;

async function collectMarkdownFiles(dir) {
  const results = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await collectMarkdownFiles(fullPath)));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      results.push(fullPath);
    }
  }
  return results;
}

async function exists(targetPath) {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

function stripCodeBlocks(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, "");
}

function checkBalancedCodeFences(markdown) {
  const lines = markdown.split(/\r?\n/);
  let open = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      open = !open;
    }
  }
  return !open;
}

async function checkExternalUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "hackathon-toolkit-link-check/2.0" },
    });
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "User-Agent": "hackathon-toolkit-link-check/2.0" },
      });
      return { ok: getRes.status < 400 || getRes.status === 403 || getRes.status === 429, status: getRes.status };
    }
    return { ok: res.status < 400 || res.status === 429, status: res.status };
  } catch (err) {
    return { ok: false, status: err.name === "AbortError" ? "TIMEOUT" : "ERR" };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const checkExternal = process.argv.includes("--check-external");
  const files = await collectMarkdownFiles(REPO_ROOT);
  const errors = [];
  const externalUrls = new Set();

  for (const filePath of files) {
    const relFile = path.relative(REPO_ROOT, filePath);
    const raw = await readFile(filePath, "utf8");

    if (!checkBalancedCodeFences(raw)) {
      errors.push(`${relFile}: Unclosed fenced code block (\`\`\`)`);
    }

    const stripped = stripCodeBlocks(raw);
    const targets = [];

    for (const match of stripped.matchAll(LINK_RE)) {
      targets.push(match[1].trim());
    }
    for (const match of stripped.matchAll(IMG_SRC_RE)) {
      targets.push(match[1].trim());
    }

    for (const rawTarget of targets) {
      const target = rawTarget.split(/\s+/)[0].replace(/^<|>$/g, "");
      if (!target || target.startsWith("#") || target.startsWith("mailto:")) {
        continue;
      }

      if (/^https?:\/\//i.test(target)) {
        if (target.startsWith("http://") && !target.includes("localhost")) {
          errors.push(`${relFile}: Prefer HTTPS instead of insecure HTTP link -> ${target}`);
        }
        if (!target.includes("<your-username>") && !target.includes("your-")) {
          externalUrls.add(target);
        }
        continue;
      }

      const [filePart] = target.split("#");
      if (!filePart) continue;
      const resolved = path.resolve(path.dirname(filePath), filePart);
      if (!(await exists(resolved))) {
        errors.push(`${relFile}: Broken relative path -> ${target}`);
      }
    }
  }

  if (checkExternal) {
    console.log(`Checking ${externalUrls.size} unique external URLs...`);
    const checks = await Promise.all(
      Array.from(externalUrls).map(async (url) => ({
        url,
        ...(await checkExternalUrl(url)),
      }))
    );
    for (const item of checks) {
      if (!item.ok) {
        console.warn(`⚠️  External URL warning (${item.status}): ${item.url}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error("\n❌ Markdown checks failed:");
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(`✅ Checked ${files.length} Markdown files — all internal links and code fences are valid.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
