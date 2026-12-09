# 07 — Quality Assurance & Verification Guidelines

## 1. Pre-Addition Verification Checklist

Before adding or updating any tool in `README.md`:
1. **Official URL Check:** Confirm the link resolves to the official vendor site or official GitHub repository over `https://` with zero affiliate/referral parameters.
2. **Pricing & Card-Requirement Check:** Verify directly on the tool's `/pricing` or docs page whether a free tier exists, whether a credit card is required, and what the concrete limits are.
3. **License Verification:** For `🟢 Open Source` tools, confirm the OSI license in the project's `LICENSE` file or repository metadata. Do not label "source-available" or "freeware" tools as `🟢 Open Source`.
4. **Last Verified Date:** Stamp ``(`YYYY-MM-DD`)`` at the end of the `Free Tier / Limits & Verified` column.

---

## 2. Automated Validation (`npm run validate`)

`scripts/validate-tools.mjs` enforces the following checks on every commit and Pull Request:
- **Tool Count Bounds:** Total tools across Stages 01–18 must be **>= 150 and <= 200**.
- **No Duplicate Names or URLs:** Case-insensitive check across all stages (normalized trailing slashes).
- **Schema Integrity:** Every row must have all 6 columns populated, a valid `https://` link, at least one recognized pricing badge (`🟢`, `🔵`, `🟡`, `🟠`, `🟣`, `⚪`, `🔴`), and a valid ``(`YYYY-MM-DD`)`` date.
- **Internal Doc & Template Integrity:** Verifies `PLAN.md`, core `docs/`, `guides/`, and `templates/` paths referenced in `README.md` exist on disk.

---

## 3. Edge Cases & Handling

| Edge Case | Standard Resolution |
| :--- | :--- |
| **Open-core tool with paid cloud + free self-hosted** | Use `🟢 Open Source · ⚪ Self-hosted` or `🟢 Open Source · 🟡 Freemium` and note both Cloud limits and self-hosting in Limits. |
| **OS-bundled built-in tool** (e.g., Windows Voice Access) | Link to official Microsoft/Apple documentation page so every row keeps a valid canonical `https://` URL. |
| **Free AI models via API aggregator** (e.g., OpenRouter) | Mark `🟡 Freemium · 🔴 Usage-based` and clarify `:free` endpoints vs. paid token usage. |
| **Dual-use media downloader** (e.g., `yt-dlp`) | Explicitly include `Respect copyright & platform ToS` in the limits/notes column. |
