# 08 — Maintenance, Versioning & Release Policy

## 1. Maintenance Cadence

- **Pull Requests (Continuous):** Every PR adding or editing tools runs `.github/workflows/validate.yml` (`npm run validate` + `npm run export:json -- --check`).
- **Quarterly Audit (Every 3 Months):**
  1. Check all tools whose `lastVerified` date is older than 180 days.
  2. Re-verify pricing tiers, free quotas, and active URLs.
  3. Deprecate/replace tools that shut down or removed meaningful free/usable tiers.
  4. Update `CHANGELOG.md` and bump version in `package.json`.

---

## 2. Versioning Strategy (SemVer)

- **MAJOR (`X.0.0`):** Structural directory overhaul, schema changes, or new major companion platform (e.g., `v3.0.0` lifecycle overhaul).
- **MINOR (`3.X.0`):** New starter templates, CLI generator features, new guides, or batch tool refreshes (10+ verified tool updates).
- **PATCH (`3.0.X`):** Individual tool additions/replacements, pricing corrections, typo fixes, and broken link repairs.

---

## 3. Release Checklist

Before tagging a release:
- [ ] `npm run validate` passes with `150 <= totalTools <= 200` and zero warnings/errors.
- [ ] `npm run export:json` ran and `docs/tools.json` is up to date and committed.
- [ ] `node scripts/create.mjs --list` lists all templates cleanly.
- [ ] `CHANGELOG.md` and `package.json` version numbers match.
- [ ] Internal links across `README.md`, `PLAN.md`, `CONTRIBUTING.md`, and `docs/` resolve cleanly.
