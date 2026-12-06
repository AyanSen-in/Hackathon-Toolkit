# Hackathon Toolkit

An open-source toolkit that helps developers go from **hackathon idea to live working product** faster.

**Discover** verified free tools and APIs · **Build** with 5 starter templates and a 1-command CLI · **Ship** with a 24-hour roadmap, prompt playbook, and pitch guides.

---

## Table of Contents

- [Quick Start (Project Generator)](#quick-start-project-generator)
- [Step-by-Step Hackathon Roadmap](#step-by-step-hackathon-roadmap)
- [Curated Resources](#curated-resources)
- [Starter Templates](#starter-templates)
- [Pitch & Submission Playbooks](#pitch--submission-playbooks)
- [Project Structure](#project-structure)
- [Contributing & Changelog](#contributing--changelog)

---

## Quick Start (Project Generator)

Skip the first 2 hours of setup by generating a working starter project in one command using [`scripts/create.mjs`](./scripts/create.mjs):

```bash
# Interactive mode (after cloning)
node scripts/create.mjs

# Non-interactive example
node scripts/create.mjs --template nextjs-tailwind-starter --name my-mvp --with-pitch --git --yes

# List all templates
node scripts/create.mjs --list

# Or run directly from GitHub
npx github:AyanSen-in/Hackathon-Toolkit
```

---

## Step-by-Step Hackathon Roadmap

Think of a hackathon as a **24–72 hour mini-startup**. Follow these guides in order:

| Step | Focus | Guide |
| :--- | :--- | :--- |
| 1. **Find & Plan** | Hackathon platforms, team roles, problem domains, red-flag ideas to avoid | [Project Ideation & Strategy](./guides/PROJECT-IDEATION.md) |
| 2. **Pick Your Stack** | Fast stack decision matrix for web, Python API, Streamlit, bots & RAG | [Tech Stack Finder](./guides/TECH-STACK-FINDER.md) |
| 3. **Follow the Clock** | 7-phase sprint plan from Hour 0 to Hour 24 | [24-Hour Hackathon Timeline](./guides/24H-HACKATHON-TIMELINE.md) |
| 4. **Track Progress** | Copy-paste sprint checklist for your team repo or Notion | [Downloadable 24-Hour Checklist](./guides/24H-HACKATHON-CHECKLIST.md) |
| 5. **Build Faster with AI** | Prompt templates for scope cutting, DB schemas, UI & pitch scripts | [AI Prompt Playbook](./guides/AI-PROMPT-PLAYBOOK.md) |
| 6. **Collaborate Cleanly** | Branching rules and fast Git loop so teammates don't break `main` | [Git & Team Workflow](./guides/GIT-TEAM-WORKFLOW.md) |
| 7. **Deploy Early** | Step-by-step Vercel, Render, Hugging Face Spaces & `ngrok` setup | [Deployment Guide](./guides/DEPLOYMENT-GUIDE.md) |

---

## Curated Resources

> **Last verified:** December 2026 — free tiers and credit-card rules are audited directly on provider docs.  
> **Key:** `No Card` (free without credit card) · `Card Required / Conditional` · `Student Perk`

| Category | What's Inside | Link |
| :--- | :--- | :--- |
| **AI, LLMs & Vector DBs** | Google AI Studio, Groq, OpenRouter (`:free`), Ollama, Qdrant Cloud, pgvector, Chroma | [resources/ai-tools.md](./resources/ai-tools.md) |
| **Free Public APIs** | Open-Meteo, OpenStreetMap/Nominatim, REST Countries, Open Food Facts, GitHub REST, Resend, Stripe Test | [resources/free-apis.md](./resources/free-apis.md) |
| **Databases & Auth** | Supabase, Neon, Turso, Convex, Firebase Spark, Clerk | [resources/databases.md](./resources/databases.md) |
| **Frontend & UI/UX** | v0, Bolt.new, Figma, Excalidraw, Mermaid Live, shadcn/ui, daisyUI, Lucide | [resources/frontend.md](./resources/frontend.md) |
| **Backend & Utilities** | FastAPI, Next.js Route Handlers, Hono, Streamlit, Gradio, UploadThing, ngrok | [resources/backend.md](./resources/backend.md) |
| **Deployment & Hosting** | Vercel, Netlify, Cloudflare Pages, Render, Railway, HF Spaces, Fly.io, Koyeb | [resources/deployment.md](./resources/deployment.md) |

---

## Starter Templates

Every folder in [`templates/`](./templates/README.md) contains dependencies, `.env.example`, setup instructions, and a minimal working implementation:

| Template | Stack | Best For | Link |
| :--- | :--- | :--- | :--- |
| **Next.js + Tailwind Starter** | Next.js 15, TypeScript, Tailwind CSS | Web apps & SaaS MVPs with server-side `/api/chat` | [templates/nextjs-tailwind-starter](./templates/nextjs-tailwind-starter/README.md) |
| **FastAPI AI Backend** | Python, FastAPI, Pydantic, HTTPX | REST APIs, ML wrappers, CORS + `/health` ready | [templates/fastapi-ai-backend](./templates/fastapi-ai-backend/README.md) |
| **Streamlit AI App** | Python, Streamlit, HTTPX | Fastest possible pure-Python AI/data demo | [templates/streamlit-ai-app](./templates/streamlit-ai-app/README.md) |
| **Telegram Bot Starter** | Python, Telegram Bot API, HTTPX | Chat & utility bots with optional LLM replies | [templates/telegram-bot-starter](./templates/telegram-bot-starter/README.md) |
| **RAG Application Starter** | FastAPI, Local TF-IDF + LLM | Document Q&A over local `.md`/`.txt` files | [templates/rag-starter](./templates/rag-starter/README.md) |

---

## Pitch & Submission Playbooks

- [Winning README Template](./pitch-and-demo/WINNING-README-TEMPLATE.md) — Copy-paste project README structure for Devpost / GitHub
- [7-Slide Pitch Deck Outline](./pitch-and-demo/PITCH-DECK-OUTLINE.md) — 2–3 minute pitch script, 30-second hook & monetization tips
- [Demo Day Survival Checklist](./pitch-and-demo/DEMO-DAY-CHECKLIST.md) — Final 60-minute checks before submission

---

## Project Structure

```text
Hackathon-Toolkit/
├── README.md                  # Simple index & links
├── CHANGELOG.md               # Release history
├── CONTRIBUTING.md            # Resource & template contribution rules
├── LICENSE                    # MIT License
├── package.json               # CLI entry & markdown validation script
├── scripts/                   # Project generator CLI & markdown link checker
├── templates/                 # 5 working starter codebases
├── resources/                 # Verified tools, free APIs, DBs & hosting
├── guides/                    # Ideation, prompts, git workflow, roadmap & deploy
├── pitch-and-demo/            # README, pitch deck & demo day checklists
└── .github/                   # Issue templates & GitHub Actions markdown check
```

---

## Contributing & Changelog

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting a new tool or starter template.
- View release notes in [CHANGELOG.md](./CHANGELOG.md).
- Report broken links, outdated free tiers, or suggest resources via [Issue Templates](./.github/ISSUE_TEMPLATE/suggest-tool.md).
- Licensed under the [MIT License](./LICENSE).
