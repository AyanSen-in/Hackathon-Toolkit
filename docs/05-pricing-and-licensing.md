# 05 — Pricing & Licensing Classification System

Many directories confuse "free" with "open source" or hide paywalls behind vague labels. **Hackathon Toolkit** separates **Access/Pricing**, **License**, **Hosting Model**, and **Usage Limits** into distinct fields.

---

## 1. Official Pricing & Access Badges

Every tool row uses **one primary badge** (and optionally one secondary badge if dual-mode, e.g., `🟢 Open Source` + `⚪ Self-hosted` or `🟢 Open Source` + `🟡 Freemium` for open-core SaaS):

| Badge | Label | Meaning |
| :---: | :--- | :--- |
| `🟢` | **Open Source** | Source code is publicly available under an OSI-approved license (MIT, Apache-2.0, GPL, BSD, Unlicense, etc.). |
| `🔵` | **Free** | 100% free to use with no paid tiers for core features, though source code may be proprietary/closed (e.g., JellyKit, Google AI Studio free tier/Docs, Windows Voice Access). |
| `🟡` | **Freemium** | Meaningful permanent free tier available, with paid upgrades for higher quotas, team seats, or pro features (e.g., Figma, Vercel, Wispr Flow, Cursor). |
| `🟠` | **Paid** | Requires an upfront purchase or paid subscription with no permanent free tier (e.g., JetBrains paid-only IDEs outside student packs, paid-only SaaS). |
| `🟣` | **Free Trial** | Temporarily free for a limited time or fixed one-time credit grant, after which payment is required (e.g., Railway $5 30-day trial before $1/mo tier). |
| `⚪` | **Self-hosted** | Can be deployed and run on your own laptop, VPS, or Docker host for full data control and zero SaaS seat fees. |
| `🔴` | **Usage-based** | Charges strictly per token, API call, compute second, or GB transferred after any free allowance (e.g., OpenAI API, Cloudflare Workers paid usage). |

---

## 2. How We Separate the Four Dimensions

To avoid misleading labels, every tool specifies:
1. **Type / Pricing:** Badge(s) from the table above (e.g., `🟢 Open Source · ⚪ Self-hosted` or `🟡 Freemium`).
2. **License:** Exact OSI license (`MIT`, `Apache-2.0`, `GPL-3.0`, `AGPL-3.0`, `Unlicense`, `BSL-1.1`) or `Proprietary` (or `Open Weights` / `Mixed` where applicable).
3. **Hosting:** Where it runs — `Cloud`, `Web (Client-side)`, `Desktop`, `CLI`, `Library / SDK`, `Self-hosted`, or `Cloud / Self-hosted`.
4. **Free Tier / Limits:** Concrete numbers or constraints when known (e.g., `2,000 words/wk free`, `No card required`, `512 MB DB`, `Rate-limited`), or `Unlimited (local)` for local open-source tools.

---

## 3. Dual-Use & Copyright Compliance Policy

For tools capable of downloading third-party media (such as `yt-dlp`) or automating web requests:
- Include a brief compliance note (`Respect copyright & site ToS`) in the limits/notes field.
- See [`SECURITY.md`](../SECURITY.md) for the full legal & terms notice.
