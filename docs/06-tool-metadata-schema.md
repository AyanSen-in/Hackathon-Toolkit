# 06 — Tool Metadata Schema

Every tool in [`README.md`](../README.md) must live inside a standardized Markdown table under one of the 18 lifecycle stage headings (`## Stage XX: ...`). This guarantees visual clarity for humans and deterministic parsing into [`docs/tools.json`](./tools.json) for a future web application.

---

## 1. Standard Markdown Table Format

Each stage table uses these **exact 6 columns**:

```markdown
| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Excalidraw](https://excalidraw.com/)** | Sketch system architecture, wireframes, and visual notes fast | 🟢 Open Source | MIT | Web / Self-hosted | Unlimited free; optional Plus (`2026-12-09`) |
```

### Column Specification

| Column | Required | Rules |
| :--- | :---: | :--- |
| **Tool** | Yes | Bold Markdown link to official canonical HTTPS URL: `**[Name](https://...)**` |
| **Problem Solved** | Yes | Concise 1-line outcome stating *what problem it solves* (no marketing fluff) |
| **Type / Pricing** | Yes | One or two valid badges from [`05-pricing-and-licensing.md`](./05-pricing-and-licensing.md) (`🟢 Open Source`, `🔵 Free`, `🟡 Freemium`, `🟠 Paid`, `🟣 Free Trial`, `⚪ Self-hosted`, `🔴 Usage-based`) |
| **License** | Yes | Exact license (`MIT`, `Apache-2.0`, `GPL-3.0`, `Unlicense`, `Proprietary`, etc.) |
| **Hosting** | Yes | Runtime/deployment model (`Cloud`, `Web`, `Desktop`, `CLI`, `Library`, `Self-hosted`, `Cloud / Self-hosted`, etc.) |
| **Free Tier / Limits & Verified** | Yes | Concrete limits/cost summary followed by ISO date in backticks: ``(`YYYY-MM-DD`)`` |

---

## 2. Exported JSON Schema (`docs/tools.json`)

Running `npm run export:json` parses every stage table in `README.md` into `docs/tools.json`:

```json
{
  "schemaVersion": "3.0.0",
  "generatedAt": "2026-12-09T00:00:00.000Z",
  "totalTools": 165,
  "stages": [
    {
      "stageNumber": 1,
      "stageTitle": "Idea Generation & Hackathon Discovery",
      "tools": []
    }
  ],
  "tools": [
    {
      "id": "excalidraw",
      "name": "Excalidraw",
      "url": "https://excalidraw.com/",
      "stageNumber": 3,
      "stageTitle": "Documentation, Notes & Architecture Diagrams",
      "problemSolved": "Sketch system architecture, wireframes, and visual notes fast",
      "classifications": ["Open Source"],
      "typeRaw": "🟢 Open Source",
      "license": "MIT",
      "hosting": "Web / Self-hosted",
      "limits": "Unlimited free; optional Plus",
      "lastVerified": "2026-12-09"
    }
  ]
}
```
