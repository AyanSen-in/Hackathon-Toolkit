# 02 — Architecture & Product Roadmap

## Repository Architecture

**Hackathon Toolkit** follows a **Single Source of Truth + Automated Export** architecture:

```text
Hackathon-Toolkit/
├── README.md                    # Master lifecycle directory (150–200 curated tools)
├── PLAN.md                      # Strategic execution blueprint
├── CONTRIBUTING.md              # PR rules & validation workflow
├── CODE_OF_CONDUCT.md           # Community standards
├── SECURITY.md                  # Vulnerability & link safety policy
├── CHANGELOG.md                 # Release history
├── LICENSE                      # MIT License
├── package.json                 # CLI binary + npm run validate / export:json
│
├── docs/                        # Lean architecture, taxonomy, schema & QA docs
│   ├── 01-vision-and-scope.md
│   ├── 02-architecture-and-roadmap.md
│   ├── 03-category-taxonomy.md
│   ├── 04-selection-and-deduplication.md
│   ├── 05-pricing-and-licensing.md
│   ├── 06-tool-metadata-schema.md
│   ├── 07-quality-and-verification.md
│   ├── 08-maintenance-and-release.md
│   ├── TOOL_ENTRY_TEMPLATE.md
│   └── tools.json               # Machine-readable catalog generated from README.md
│
├── guides/                      # Hackathon execution playbooks
│   ├── 24H-ROADMAP.md
│   ├── AI-PROMPTS.md
│   ├── PITCH-AND-DEMO.md
│   └── WINNING-README-TEMPLATE.md
│
├── scripts/
│   ├── create.mjs               # 1-command project generator CLI
│   └── validate-tools.mjs       # Schema validator, cap enforcer & JSON exporter
│
├── templates/                   # 5 runnable starter templates
│   ├── nextjs-tailwind-starter/
│   ├── fastapi-ai-backend/
│   ├── streamlit-ai-app/
│   ├── telegram-bot-starter/
│   └── rag-starter/
│
└── .github/
    ├── ISSUE_TEMPLATE/          # Structured tool add & outdated-report forms
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/
        └── validate.yml         # CI validation on PRs and main branch pushes
```

---

## Why `README.md` + `docs/tools.json` (No Separate `tools/` Folder)

1. **Zero Friction for Builders:** Anyone opening the GitHub repository can immediately `Ctrl+F` across all 18 lifecycle stages inside `README.md` without clicking through 20 nested folders.
2. **Zero Drift for Maintainers:** Contributors edit one table row in `README.md`, then run `npm run export:json` to regenerate `docs/tools.json`. There is never a mismatch between Markdown files and JSON data.
3. **Website-Ready Backend:** When building the companion discovery website in Phase 6, the frontend simply consumes `docs/tools.json` (which includes stage IDs, tool names, URLs, descriptions, pricing badges, license, hosting model, limits, and `lastVerified`).

---

## Product Roadmap

| Release | Focus | Key Deliverables |
| :--- | :--- | :--- |
| **v2.x (Completed)** | Initial toolkit & starters | 5 starter templates, `scripts/create.mjs`, 4 guides, initial free tools list |
| **v3.0.0 (Current)** | Production directory & governance | `PLAN.md`, `docs/`, 18-stage lifecycle `README.md` (150–200 tools), pricing/license badges, `validate-tools.mjs`, `docs/tools.json`, CI |
| **v3.1.0 (Next)** | Link health & community polish | Automated live HTTP link checker workflow (non-blocking scheduled audit), expanded starter template tests |
| **v4.0.0 (Future)** | Companion Web Discovery App | Searchable, multi-filter web app (filter by Stage, Open Source / Free / Paid, Hosting, No-Card) powered directly by `docs/tools.json` |
