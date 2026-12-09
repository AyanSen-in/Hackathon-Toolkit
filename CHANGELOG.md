# Changelog

All notable changes to **Hackathon Toolkit** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [3.0.0] - 2026-12-09

### Added
- **Production Planning & Governance Suite:** Added `PLAN.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`, and upgraded `CONTRIBUTING.md`.
- **Lean Architecture Documentation (`docs/`):** Added 8 core engineering/product docs (`01-vision-and-scope.md` through `08-maintenance-and-release.md`), `TOOL_ENTRY_TEMPLATE.md`, and auto-generated `tools.json` for future website integration.
- **Standardized Metadata Schema:** Every tool entry now includes `Problem Solved`, `Type / Pricing` badges (`🟢 Open Source`, `🔵 Free`, `🟡 Freemium`, `🟠 Paid`, `🟣 Free Trial`, `⚪ Self-hosted`, `🔴 Usage-based`), `License`, `Hosting`, `Free Tier / Limits`, and `Last Verified` date.
- **Automated Quality Guardrails:** Added `scripts/validate-tools.mjs` (`npm run validate`, `npm run export:json`) enforcing the 150–200 tool cap, duplicate detection, schema compliance, and link validation, plus `.github/workflows/validate.yml` and GitHub Issue/PR templates.

### Changed
- **Lifecycle-Ordered `README.md`:** Reorganized the entire directory into **18 sequential product-lifecycle stages** from Idea Generation & Market Research to Deployment, Monitoring, and Pitching (curated within 150–200 tools).
- **Inclusive Pricing Transparency:** Expanded coverage beyond free-only tools to include best-in-class freemium, usage-based, and paid tools (e.g., Wispr Flow, Cursor, Linear, Postman, etc.) alongside verified free and open-source alternatives.

---

## [2.1.0] - 2026-12

### Changed
- Simplified `README.md`, expanded free basic-to-advanced tools, voice typing, and dedicated public APIs, and consolidated guides (`24H-ROADMAP.md`, `AI-PROMPTS.md`, `PITCH-AND-DEMO.md`, `WINNING-README-TEMPLATE.md`).

---

## [2.0.0] - 2026-12

### Added
- Released v2.0.0 with curated developer resources, 4 hackathon playbooks in `guides/`, 5 starter templates in `templates/`, and `scripts/create.mjs` CLI generator.
