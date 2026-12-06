<p align="center">
  <img src="./assets/banner.png" alt="Hackathon Toolkit Banner" width="100%" />
</p>

<h1 align="center">Hackathon Toolkit</h1>

<p align="center">
  <strong>An open-source toolkit that helps developers go from hackathon idea to working product faster.</strong><br />
  Discover verified free tools · Build with working starter templates · Ship with 24-hour playbooks &amp; pitch decks
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-2.0.0-3B82F6?style=for-the-badge" alt="Version 2.0.0" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Templates-5%20Starters-F97316?style=for-the-badge" alt="5 Starter Templates" />
  <img src="https://img.shields.io/badge/Verified-December%202026-111827?style=for-the-badge" alt="Verified December 2026" />
  <a href="./CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-Welcome-3B82F6?style=for-the-badge" alt="PRs Welcome" /></a>
</p>

---

## ⚡ Why Hackathon Toolkit?

Most hackathon lists are just walls of links. **Hackathon Toolkit** combines three pillars in one bookmarkable repo:

1. **🔍 Discover (`resources/`):** Curated tools, databases, and public APIs with **verified free-tier & credit-card policies** (`Last verified: December 2026`).
2. **🛠️ Build (`templates/` + CLI):** **5 working starter templates** and a zero-dependency **project generator CLI** (`node scripts/create.mjs`).
3. **🚀 Ship (`guides/` + `pitch-and-demo/`):** A **24-hour roadmap**, Tech Stack Finder, deployment playbooks, and judge-ready pitch/README templates.

<p align="center">
  <img src="./assets/architecture.png" alt="Hackathon Toolkit Workflow Architecture" width="100%" />
</p>

---

## 🧭 Table of Contents

- [⚡ 1-Command Project Generator](#-1-command-project-generator)
- [🔍 Discover: Curated Resources](#-discover-curated-resources)
- [🛠️ Build: Starter Templates](#️-build-starter-templates)
- [🚀 Ship: 24-Hour Roadmap & Pitch Playbooks](#-ship-24-hour-roadmap--pitch-playbooks)
- [📂 Project Structure](#-project-structure)
- [🤝 Contributing & Maintenance](#-contributing--maintenance)

---

## ⚡ 1-Command Project Generator

Skip the first 2 hours of boilerplate setup. Clone this repo (or run via `npx`) to generate a configured starter project with `.env` setup and optional pitch checklists:

```bash
# Interactive mode (after cloning)
node scripts/create.mjs

# Non-interactive mode
node scripts/create.mjs --template nextjs-tailwind-starter --name my-mvp --with-pitch --git --yes

# List all templates
node scripts/create.mjs --list

# Or run directly from GitHub
npx github:AyanSen-in/Hackathon-Toolkit
```

---

## 🔍 Discover: Curated Resources

> **Last verified:** December 2026  
> **Badge Key:** 🟢 **No Credit Card** · 💳 **Card Required / Conditional** · 🎓 **Student Perk** · ⚡ **Fast Setup**

Browse the full categorized directories in [`./resources`](./resources):

| Category | Highlights | Guide |
| :--- | :--- | :--- |
| **🤖 AI, LLMs & Vector DBs** | Google AI Studio (🟢), Groq (🟢), OpenRouter `:free` (🟢), Ollama (🟢), Qdrant Cloud (🟢), pgvector (🟢) | [`resources/ai-tools.md`](./resources/ai-tools.md) |
| **🔌 Free Public APIs** | Open-Meteo, OpenStreetMap/Nominatim, REST Countries, Open Food Facts, GitHub REST, Resend, Stripe Test | [`resources/free-apis.md`](./resources/free-apis.md) |
| **🗄️ Databases & Auth** | Supabase (🟢), Neon (🟢), Turso (🟢), Convex (🟢), Firebase Spark (🟢), Clerk (🟢) | [`resources/databases.md`](./resources/databases.md) |
| **🎨 Frontend & UI/UX** | v0 by Vercel (🟢), Bolt.new (🟢), Figma (🟢 🎓), Excalidraw (🟢), shadcn/ui (🟢), Lucide (🟢) | [`resources/frontend.md`](./resources/frontend.md) |
| **⚙️ Backend & Utilities** | FastAPI, Next.js Route Handlers, Hono, Streamlit, Gradio, UploadThing, ngrok | [`resources/backend.md`](./resources/backend.md) |
| **🚀 Deployment & Hosting** | Vercel (🟢), Netlify (🟢), Render (🟢 sleeps idle), Railway (🟢 trial), HF Spaces (🟢), Fly.io (💳), Koyeb (💳) | [`resources/deployment.md`](./resources/deployment.md) |

### Quick Sample: Public APIs Format

Each API in [`resources/free-apis.md`](./resources/free-apis.md) tracks authentication, free-tier status, and best use case:

| API Name | Authentication | Free Tier | Documentation | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Open-Meteo** | No API key | Yes | [open-meteo.com/en/docs](https://open-meteo.com/en/docs) | Weather applications |
| **OpenStreetMap / Nominatim** | No API key (User-Agent) | Yes | [nominatim.org](https://nominatim.org/release-docs/latest/api/Overview/) | Maps & geocoding |
| **Resend** | API Key | Yes (3,000/mo, no card) | [resend.com/docs](https://resend.com/docs) | Transactional email alerts |

---

## 🛠️ Build: Starter Templates

Every template in [`./templates`](./templates) includes a clean folder layout, dependency manifest, `.env.example`, `README.md`, and a minimal working implementation:

| Template | Stack | Best For | Path |
| :--- | :--- | :--- | :--- |
| **Next.js + Tailwind Starter** | Next.js 15, TypeScript, Tailwind CSS | Web apps & SaaS MVPs with server-side `/api/chat` | [`templates/nextjs-tailwind-starter`](./templates/nextjs-tailwind-starter) |
| **FastAPI AI Backend** | Python, FastAPI, Pydantic, HTTPX | REST APIs, ML wrappers, CORS + `/health` ready | [`templates/fastapi-ai-backend`](./templates/fastapi-ai-backend) |
| **Streamlit AI App** | Python, Streamlit, HTTPX | Fastest possible pure-Python AI/data UI | [`templates/streamlit-ai-app`](./templates/streamlit-ai-app) |
| **Telegram Bot Starter** | Python, Telegram Bot API, HTTPX | Interactive chat/utility bots with LLM replies | [`templates/telegram-bot-starter`](./templates/telegram-bot-starter) |
| **RAG Application Starter** | FastAPI, Local TF-IDF + LLM | Grounded Q&A over local `.md`/`.txt` files | [`templates/rag-starter`](./templates/rag-starter) |

### Starter Previews

<table>
  <tr>
    <td width="33%"><img src="./assets/screenshots/nextjs-starter.png" alt="Next.js Starter Preview" /></td>
    <td width="33%"><img src="./assets/screenshots/fastapi-starter.png" alt="FastAPI Starter Preview" /></td>
    <td width="33%"><img src="./assets/screenshots/streamlit-starter.png" alt="Streamlit Starter Preview" /></td>
  </tr>
</table>

---

## 🚀 Ship: 24-Hour Roadmap & Pitch Playbooks

### 24-Hour Hackathon Roadmap

| Time | Activity | Playbook Link |
| :--- | :--- | :--- |
| **Hour 0–2** | Problem selection and planning | [`guides/PROJECT-IDEATION.md`](./guides/PROJECT-IDEATION.md) |
| **Hour 2–4** | UI/UX and architecture | [`guides/TECH-STACK-FINDER.md`](./guides/TECH-STACK-FINDER.md) |
| **Hour 4–10** | Core development | [`guides/24H-HACKATHON-TIMELINE.md`](./guides/24H-HACKATHON-TIMELINE.md) |
| **Hour 10–15** | Backend and integration | [`templates/README.md`](./templates/README.md) |
| **Hour 15–19** | Testing and debugging | [`guides/24H-HACKATHON-CHECKLIST.md`](./guides/24H-HACKATHON-CHECKLIST.md) |
| **Hour 19–22** | Deployment | [`guides/DEPLOYMENT-GUIDE.md`](./guides/DEPLOYMENT-GUIDE.md) |
| **Hour 22–24** | Pitch preparation and submission | [`pitch-and-demo/DEMO-DAY-CHECKLIST.md`](./pitch-and-demo/DEMO-DAY-CHECKLIST.md) |

### Pitch & Submission Templates

- 📄 [**Winning README Template**](./pitch-and-demo/WINNING-README-TEMPLATE.md) — Copy-paste structure judges love
- 🎯 [**7-Slide Pitch Deck Outline**](./pitch-and-demo/PITCH-DECK-OUTLINE.md) — Crisp 2–3 minute pitch script
- ✅ [**Demo Day Survival Checklist**](./pitch-and-demo/DEMO-DAY-CHECKLIST.md) — Prevent live-demo failures on stage
- 📥 [**Downloadable 24-Hour Checklist**](./guides/24H-HACKATHON-CHECKLIST.md) — Printable / copy-ready sprint tracker

---

## 📂 Project Structure

```text
hackathon-toolkit/
├── README.md                        # Main overview & quick navigation
├── CHANGELOG.md                     # Version history & updates
├── CONTRIBUTING.md                  # Resource & template contribution rules
├── LICENSE                          # MIT License
├── package.json                     # CLI bin entry & validation scripts
│
├── assets/                          # Banner, workflow diagram & template previews
│   ├── banner.png
│   ├── architecture.png
│   └── screenshots/
│
├── scripts/
│   ├── create.mjs                   # 1-command project generator CLI
│   └── check-markdown.mjs           # Automated link & markdown check script
│
├── templates/                       # Working hackathon starter codebases
│   ├── nextjs-tailwind-starter/
│   ├── fastapi-ai-backend/
│   ├── streamlit-ai-app/
│   ├── telegram-bot-starter/
│   └── rag-starter/
│
├── resources/                       # Verified tools, free APIs, DBs & hosting
│   ├── ai-tools.md
│   ├── free-apis.md
│   ├── databases.md
│   ├── frontend.md
│   ├── backend.md
│   └── deployment.md
│
├── guides/                          # Ideation, stack selection, roadmap & deploy
│   ├── 24H-HACKATHON-TIMELINE.md
│   ├── 24H-HACKATHON-CHECKLIST.md
│   ├── PROJECT-IDEATION.md
│   ├── TECH-STACK-FINDER.md
│   └── DEPLOYMENT-GUIDE.md
│
├── pitch-and-demo/                  # README, pitch deck & demo day checklists
│   ├── WINNING-README-TEMPLATE.md
│   ├── PITCH-DECK-OUTLINE.md
│   └── DEMO-DAY-CHECKLIST.md
│
└── .github/
    ├── ISSUE_TEMPLATE/              # Bug, broken link, resource & template issues
    └── workflows/
        └── markdown-check.yml       # Automated GitHub Actions link checker
```

---

## 🤝 Contributing & Maintenance

- Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) for the required 6-field resource format and badge verification rules.
- See [`CHANGELOG.md`](./CHANGELOG.md) for release notes.
- Open an issue using our [templates](./.github/ISSUE_TEMPLATE/suggest-tool.md) if a free tier changes or a link breaks.

---

<p align="center">
  Bookmark this repo before your next hackathon — and ship something great. 🚀
</p>
