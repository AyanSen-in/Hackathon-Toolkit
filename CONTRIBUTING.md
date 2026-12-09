# Contributing to Hackathon Toolkit

Thank you for helping keep **Hackathon Toolkit** accurate, high-signal, and genuinely useful for students and builders under deadline pressure.

Please read the core standards in `docs/` before opening a pull request:
- [Selection & Deduplication Rules](./docs/04-selection-and-deduplication.md)
- [Pricing & Licensing Classification](./docs/05-pricing-and-licensing.md)
- [Tool Metadata Schema](./docs/06-tool-metadata-schema.md)

---

## Core Directory Rules

1. **Respect the 150–200 Tool Cap:** This repository intentionally stays curated (maximum **200 tools**). If adding a new tool pushes the total over 200—or if a tool overlaps heavily with an existing entry—propose replacing the weaker/outdated tool instead of creating duplicates.
2. **One Best Tool Per Niche:** Only propose a second tool in the same niche if it offers a distinct licensing or hosting model (for example, an `🟢 Open Source` / `⚪ Self-hosted` alternative alongside a `🟡 Freemium` cloud SaaS).
3. **Verify Directly Before Submitting:** Never guess pricing, credit-card requirements, or open-source licenses. Check the official pricing/docs page and repository license, and set `Last Verified` to today's date (`YYYY-MM-DD`).
4. **No Affiliate Spam or Referral Links:** Always use the canonical official HTTPS URL without `?ref=`, UTM tags, or affiliate parameters.

---

## How to Add or Update a Tool

1. Fork this repository and create a descriptive branch (e.g., `feat/add-tool-name` or `fix/update-pricing-tool-name`).
2. Add or edit the row in the matching lifecycle stage table in [`README.md`](./README.md) using the exact columns defined in [`docs/06-tool-metadata-schema.md`](./docs/06-tool-metadata-schema.md) and [`docs/TOOL_ENTRY_TEMPLATE.md`](./docs/TOOL_ENTRY_TEMPLATE.md).
3. Run the validator and JSON catalog exporter locally:
   ```bash
   npm run validate
   npm run export:json
   ```
4. Commit both `README.md` and the updated `docs/tools.json`.
5. Open a Pull Request using [`.github/PULL_REQUEST_TEMPLATE.md`](./.github/PULL_REQUEST_TEMPLATE.md).

---

## How to Add a Starter Template

1. Create a new folder inside `templates/<template-name>/`.
2. Include at minimum:
   - `README.md` with setup, environment variables, and run instructions
   - `.env.example` (never commit real secrets or `.env`)
   - Dependency manifest (`package.json`, `requirements.txt`, etc.)
   - Minimal, runnable source code
3. Register the template description and next-step commands in `scripts/create.mjs` and list it in `templates/README.md` and `README.md`.
4. Test scaffolding a fresh project end-to-end with:
   ```bash
   node scripts/create.mjs --template <template-name> --name test-app --yes
   ```
