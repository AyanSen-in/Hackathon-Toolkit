# Tool Entry Template

Copy this row format when adding or updating a tool inside [`README.md`](../README.md):

```markdown
| **[Tool Name](https://official-url.example/)** | Concise 1-line problem it solves | 🟢 Open Source | MIT | Web / Self-hosted | Unlimited free; optional paid cloud (`2026-12-09`) |
```

## Quick Reference

- **Valid Pricing Badges:** `🟢 Open Source`, `🔵 Free`, `🟡 Freemium`, `🟠 Paid`, `🟣 Free Trial`, `⚪ Self-hosted`, `🔴 Usage-based`
- **Multiple Badges:** Join with ` · ` (example: `🟢 Open Source · ⚪ Self-hosted` or `🟡 Freemium · 🔴 Usage-based`)
- **Date Format:** Always end the last column with `` (`YYYY-MM-DD`) ``
- **After editing `README.md`:** Run:
  ```bash
  npm run validate
  npm run export:json
  ```
