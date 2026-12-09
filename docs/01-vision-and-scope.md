# 01 — Vision, Problem Statement & Scope

## Problem Statement

During 24-to-72-hour hackathons—and early MVP sprints—students and builders routinely lose hours to avoidable friction:
1. **Discovery overload:** Thousands of developer tools launch every year, yet students under pressure stick to clunky defaults or miss high-leverage tools (e.g., *Excalidraw*, *JellyKit*, *Bruno*, *PocketBase*, *uv*).
2. **Pricing ambiguity:** Many "free tools" lists hide strict paywalls, credit-card gates, or tiny weekly quotas (e.g., *Wispr Flow*'s 2,000-word weekly free tier vs. *Handy*'s 100% offline open-source model).
3. **Fragmented lifecycle:** Most awesome lists dump links alphabetically or by random tags rather than following the real sequence of shipping a product from **idea -> prototype -> backend -> test -> deploy -> pitch**.

---

## Project Vision & Unique Value Proposition

**Hackathon Toolkit** is an end-to-end, opinionated product-building directory and starter system that helps builders go from **blank page to deployed demo** with minimal wasted time.

What makes it different from generic "awesome-*" link dumps:
- **Lifecycle-Ordered Discovery:** 18 sequential stages mirroring how real software is built.
- **Strict 150–200 Tool Cap:** Quality over quantity. Every category highlights the sharpest tools instead of 1,000 redundant clones.
- **Honest Pricing & Licensing Matrix:** Separates **Pricing Model**, **Open-Source License**, **Hosting Model**, and **Free-Tier Limits**, with a **Last Verified** date on every single row.
- **Runnable Starters & Playbooks Included:** Built-in CLI (`npx github:AyanSen-in/Hackathon-Toolkit`), 5 templates, and 4 execution guides.
- **Website-Ready Data Feed:** Single-source Markdown in `README.md` automatically validates and exports to `docs/tools.json`.

---

## Target Audience

| Persona | Primary Need | How They Use This Repo |
| :--- | :--- | :--- |
| **Student Hackathon Builder** | Pick a zero-friction free stack, scaffold an MVP, and ship a working demo in 24–48h | Follows Stages 01–18 + runs `scripts/create.mjs` + uses `guides/24H-ROADMAP.md` |
| **Solo Indie Hacker / Maker** | Compare free tiers vs. paid accelerators (AI editors, voice dictation, hosted DBs) | Checks pricing badges & limits to stay under budget while moving fast |
| **Team Lead / Architect** | Align teammates quickly on diagrams, API contracts, testing, and deployment | Uses Stage 03 (Diagrams), Stage 14 (Testing), Stage 16 (Deployment), Stage 18 (Pitch) |

---

## Scope & Limitations

### In Scope
- **150 to 200 curated tools** spanning ideation, research, design, coding, AI, backend, databases, APIs, automation, communication, media, testing, security, deployment, monitoring, and pitching.
- **Actionable metadata** per tool: problem solved, pricing classification, license, hosting model, limits, and verification date.
- **Starter templates & execution playbooks** in `templates/` and `guides/`.

### Out of Scope
- **Exhaustive catalogs (>200 tools):** Redundant tools are deliberately excluded.
- **Tutorials or deep documentation for third-party tools:** We link to official docs rather than duplicating vendor manuals.
- **Unverified or abandoned tools:** Projects without active maintenance, broken links, or opaque pricing are excluded or removed during audits.
