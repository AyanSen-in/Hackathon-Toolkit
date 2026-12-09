# Project Plan — Hackathon Toolkit (`AyanSen-in/Hackathon-Toolkit`)

> **Status:** Active (v3.0.0 Production Architecture)  
> **Last Updated:** 2026-12-09

---

## 1. Executive Summary

**Hackathon Toolkit** is a curated, lifecycle-ordered discovery directory and starter kit for students, indie hackers, and engineering teams building software products under tight hackathon deadlines (24–72 hours) and taking MVPs to production.

Instead of forcing builders to waste hours searching across scattered blogs, comparing pricing pages, or guessing which tools are genuinely free versus paid, this repository organizes **150 to 200 high-signal tools** step by step from **Idea Generation** to **Deployment, Monitoring, and Pitching**, alongside **5 runnable starter templates**, a **1-command CLI project generator**, and **hackathon execution playbooks**.

---

## 2. Finalized Architectural Decisions

| Decision Area | Finalized Choice | Rationale |
| :--- | :--- | :--- |
| **Product Direction** | **GitHub-first + Website-ready** | Ship a production-grade GitHub repository first while exporting a validated JSON catalog (`docs/tools.json`) so a searchable web UI can be built directly on top of the same data later. |
| **Repository Strategy** | **In-place upgrade** | Preserve and integrate existing `templates/` (5 starters), `guides/` (4 playbooks), `scripts/create.mjs`, and `LICENSE` rather than breaking existing links or `npx` usage. |
| **Documentation Scope** | **Lean & Production-Essential** | Maintain focused, high-value documents in `docs/` plus standard GitHub governance files instead of bloated documentation nobody will maintain. |
| **Directory Layout** | **`README.md` + `docs/` (no `tools/` folder)** | Keep `README.md` as the single human-readable, `Ctrl+F`-friendly source of truth, backed by an automated parser/validator (`scripts/validate-tools.mjs`) that generates `docs/tools.json`. |
| **Pricing Inclusivity** | **All pricing models with explicit badges** | Include `Open Source`, `Free`, `Freemium`, `Paid`, `Free Trial`, `Self-hosted`, and `Usage-based` tools so builders know best-in-class options *and* exact free-tier limits or costs upfront. |

---

## 3. Core Constraints & Quality Guardrails

1. **Strict Directory Cap (150–200 Tools):** Never exceed 200 tools. Aim for ~150–185 high-signal entries.
2. **One Best Tool Per Niche (Deduplication):** Skip near-identical clones. Only list multiple tools in the same niche if they serve a meaningfully different pricing, licensing, or hosting model (e.g., *Figma* [Freemium SaaS] vs. *Penpot* [Open Source / Self-hosted]).
3. **End-to-End Lifecycle Ordering:** Tools are ordered sequentially along the real journey of shipping a software product—from ideation and research to testing, security, hosting, and demo pitching.
4. **Honest Metadata:** Every tool explicitly separates:
   - **Pricing / Access Type** (badge)
   - **Software License** (e.g., `MIT`, `Apache-2.0`, `Proprietary`, etc.)
   - **Hosting Model** (`Cloud`, `Local`, `Browser`, `Self-hosted`, `CLI`, `Desktop`)
   - **Free Tier / Usage Limits**
   - **Last Verified Date** (`YYYY-MM-DD`)

---

## 4. Lifecycle Taxonomy (18 Stages)

1. **Stage 01 — Idea Generation & Hackathon Discovery**
2. **Stage 02 — Research & Market Intelligence**
3. **Stage 03 — Documentation, Notes & Architecture Diagrams**
4. **Stage 04 — UI/UX Design, Wireframing & Visual Assets**
5. **Stage 05 — Coding Environments, Terminals & Version Control**
6. **Stage 06 — AI Engineering, LLMs, Agents & Vector Search**
7. **Stage 07 — Frontend & Mobile Frameworks**
8. **Stage 08 — Backend Frameworks, Auth & BaaS**
9. **Stage 09 — Databases, Caching & File Storage**
10. **Stage 10 — Automation, Workflows & Webhooks**
11. **Stage 11 — Public APIs & Developer Utilities**
12. **Stage 12 — Communication, Voice Typing & Transcription**
13. **Stage 13 — Media Creation, Screen Recording & Assets**
14. **Stage 14 — Testing, API Clients & Debugging**
15. **Stage 15 — Security, Secrets & Vulnerability Scanning**
16. **Stage 16 — Deployment, Containers & DevOps**
17. **Stage 17 — Monitoring, Logging & Analytics**
18. **Stage 18 — Presentation, Pitching & Student Perks**

*(Plus integrated access to the repository's **Starter Templates**, **CLI Generator**, and **Hackathon Playbooks**.)*

---

## 5. Phased Production Roadmap

| Phase | Scope | Deliverables | Status |
| :--- | :--- | :--- | :--- |
| **Phase 1: Governance & Plan** | Define product blueprint, contributor standards, conduct, and security rules | `PLAN.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md` | Complete |
| **Phase 2: Core Documentation** | Document vision, taxonomy, selection rules, pricing badges, schema, QA, and release workflow | `docs/01-*` through `docs/08-*`, `docs/TOOL_ENTRY_TEMPLATE.md` | Complete |
| **Phase 3: Curated Tool Directory** | Audit, verify, classify, and organize 150–200 tools across all 18 lifecycle stages | Upgraded `README.md` with structured tool tables & `Last Verified` dates | Complete |
| **Phase 4: Automation & Data Feed** | Enforce tool cap, schema validity, duplicate checks, and future-website JSON export | `scripts/validate-tools.mjs`, `docs/tools.json`, `package.json` scripts | Complete |
| **Phase 5: Community & CI** | Add GitHub Issue/PR forms and automated CI validation on pull requests | `.github/ISSUE_TEMPLATE/*`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/workflows/validate.yml` | Complete |
| **Phase 6: Companion Web UI (Future)** | Build searchable/filterable web discovery UI powered by `docs/tools.json` | Static web app (Next.js / Astro) consuming `docs/tools.json` | Planned |

---

## 6. Maintenance & Verification Plan

- **Before every release / quarterly:** Run `npm run validate` to check tool count (`150 <= count <= 200`), zero duplicate URLs or names, valid classification badges, and up-to-date `docs/tools.json`.
- **Link & Pricing Audits:** Verify free tiers, rate limits, and active domains before updating `Last Verified` dates.
- **Deprecations:** Replace dead, paywalled-without-notice, or superseded tools rather than inflating the directory past 200 entries.
