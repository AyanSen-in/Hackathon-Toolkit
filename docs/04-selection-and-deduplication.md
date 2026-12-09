# 04 — Tool Selection & Deduplication Policy

## 1. Selection Criteria (Must Pass All 4)

Every tool included in **Hackathon Toolkit** must satisfy:
1. **Clear Problem Solved:** Solves a real, specific bottleneck in building or shipping a software product.
2. **High Time-to-Value:** Can be adopted in minutes during a hackathon or production sprint without multi-week enterprise onboarding.
3. **Active & Trustworthy:** Actively maintained (or industry-standard stable), canonical HTTPS source, transparent documentation and pricing.
4. **Best-in-Class Signal:** Represents a top choice in its niche rather than an obscure clone.

---

## 2. Duplicate Tool Policy ("Skip Similar, Pick One")

Because our repository enforces a strict **150–200 tool cap**, we do **not** list five tools that do the exact same thing.

### When to Skip a Tool
- It duplicates an already-listed tool with the **same pricing model, hosting model, and core workflow** (e.g., listing 6 identical Tailwind CSS button libraries or 5 identical dummy JSON APIs).
- It is a thin wrapper around another listed tool without meaningful workflow gains.

### When Multiple Tools in One Niche Are Allowed
You may keep 2–3 tools in the same niche **only** when they serve clearly distinct builder constraints:
- **Open Source / Self-hosted vs. Cloud SaaS:** e.g., *Penpot* (`🟢 Open Source` / `⚪ Self-hosted`) alongside *Figma* (`🟡 Freemium` / Cloud), or *Bruno* (`🟢 Open Source` / Local) alongside *Postman* (`🟡 Freemium` / Cloud).
- **Offline / Free vs. Freemium AI Convenience:** e.g., *Handy* (`🟢 Open Source` / Local offline) alongside *Wispr Flow* (`🟡 Freemium` / Cloud AI dictation).
- **Language / Ecosystem Split:** e.g., *FastAPI* (Python) vs. *Hono* (TypeScript/Edge) vs. *PocketBase* (Go single-binary BaaS).

---

## 3. Adding Beyond 185–200 Tools (Replacement Rule)

If the directory approaches **200 tools**:
1. New additions **must** propose a replacement for an existing lower-impact or overlapping tool in the same stage, OR demonstrate an uncovered problem gap.
2. `npm run validate` will **fail CI** if total tools exceed `200` or drop below `150`.

---

## 4. Deprecation & Removal Policy

A tool is removed or replaced if:
- Its domain is dead, parked, or hijacked.
- It shifts to an abusive bait-and-switch pricing model or unannounced malware/adware bundling.
- It is officially sunset or superseded by a strictly better maintained successor.
