# Hackathon Toolkit

Everything you need to go from **hackathon idea to working live demo** faster — curated free tools, verified APIs, 5 starter templates, a 1-command project generator, and practical guides.

---

## Quick Navigation

- [Project Generator CLI](#project-generator-cli)
- [Guides & Playbooks](#guides--playbooks)
- [Starter Templates](#starter-templates)
- [Curated Free Tools & APIs](#curated-free-tools--apis)
- [Repo Structure](#repo-structure)

---

## Project Generator CLI

Generate any starter template into a new folder with `.env` pre-created (`node >= 18`, zero dependencies):

```bash
# Interactive mode
node scripts/create.mjs

# Non-interactive example
node scripts/create.mjs --template nextjs-tailwind-starter --name my-mvp --with-pitch --git --yes

# Or run directly from GitHub
npx github:AyanSen-in/Hackathon-Toolkit
```

---

## Guides & Playbooks

- [24-Hour Hackathon Roadmap](./guides/24H-ROADMAP.md) — Finding hackathons, scope cutting, tech stack finder, and hour-by-hour checklist
- [AI Prompt Playbook](./guides/AI-PROMPTS.md) — Copy-paste prompts for scoping, DB schemas, UI components, APIs, and pitches
- [Pitch Deck & Demo Checklist](./guides/PITCH-AND-DEMO.md) — 7-slide pitch outline, 30-second hook rule, and demo-day checks
- [Winning README Template](./guides/WINNING-README-TEMPLATE.md) — Copy-paste README template for Devpost / GitHub submissions

---

## Starter Templates

Browse [`templates/`](./templates/README.md) or generate one with `node scripts/create.mjs`:

| Template | Stack | Best For | Link |
| :--- | :--- | :--- | :--- |
| **Next.js + Tailwind** | Next.js 15, TypeScript, Tailwind | Web / AI SaaS apps with server-side `/api/chat` | [nextjs-tailwind-starter](./templates/nextjs-tailwind-starter/README.md) |
| **FastAPI AI Backend** | Python, FastAPI, Pydantic, HTTPX | REST APIs, ML backends, CORS + `/health` ready | [fastapi-ai-backend](./templates/fastapi-ai-backend/README.md) |
| **Streamlit AI App** | Python, Streamlit, HTTPX | Fastest pure-Python interactive AI demo | [streamlit-ai-app](./templates/streamlit-ai-app/README.md) |
| **Telegram Bot** | Python, Telegram Bot API, HTTPX | Chat & utility bots with optional LLM replies | [telegram-bot-starter](./templates/telegram-bot-starter/README.md) |
| **RAG Starter** | FastAPI, Local TF-IDF + LLM | Document Q&A over local `.md`/`.txt` files | [rag-starter](./templates/rag-starter/README.md) |

---

## Curated Free Tools & APIs

> **Last verified:** December 2026 — check provider docs for current quotas before demo day.

### AI, LLMs & Vector Databases

| Tool | What It Does | Free Tier / Card Policy | Link |
| :--- | :--- | :--- | :--- |
| **Google AI Studio (Gemini)** | Fast multimodal LLM API | Free tier with rate limits, no card | [aistudio.google.com](https://aistudio.google.com/) |
| **Groq** | Ultra-low-latency Llama & Whisper inference | Free tier with RPM/RPD caps, no card | [console.groq.com](https://console.groq.com/) |
| **OpenRouter** | Unified OpenAI-compatible LLM API | `:free` models available without card | [openrouter.ai](https://openrouter.ai/) |
| **Hugging Face Inference** | Open text, vision, audio & embedding models | Free rate-limited tier | [huggingface.co](https://huggingface.co/) |
| **Ollama** | Run open-weight LLMs locally & offline | 100% free local runner | [ollama.com](https://ollama.com/) |
| **Qdrant Cloud** | Managed vector database | Free 1 GB cluster, no card | [qdrant.tech](https://qdrant.tech/) |
| **Supabase pgvector** | Vector search inside Postgres | Included in Supabase free tier, no card | [supabase.com](https://supabase.com/modules/vector) |
| **Chroma** | Embedded vector DB for Python & JS | Free local open-source library | [trychroma.com](https://www.trychroma.com/) |

### Public APIs

| API Name | Authentication | Free Tier | Documentation | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Open-Meteo** | No API key | Yes (non-commercial) | [open-meteo.com](https://open-meteo.com/en/docs) | Weather & forecasts |
| **OpenStreetMap / Nominatim** | No API key (User-Agent) | Yes (rate-limited) | [nominatim.org](https://nominatim.org/release-docs/latest/api/Overview/) | Maps & geocoding |
| **REST Countries** | No API key | Yes | [restcountries.com](https://restcountries.com/) | Country metadata & currencies |
| **Open Food Facts** | No API key | Yes | [openfoodfacts.github.io](https://openfoodfacts.github.io/openfoodfacts-server/api/) | Nutrition & barcode lookup |
| **JSONPlaceholder** | No API key | Yes | [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com/) | Mock REST data |
| **GitHub REST API** | Optional Token | Yes | [docs.github.com/rest](https://docs.github.com/en/rest) | Developer tools |
| **Resend** | API Key | Yes (3,000/mo, no card) | [resend.com/docs](https://resend.com/docs) | Transactional emails |
| **Stripe (Test Mode)** | API Key (Sandbox) | Yes (unlimited test) | [stripe.com/docs/testing](https://stripe.com/docs/testing) | Simulated checkout |
| **Public APIs Index** | Varies | Directory | [github.com/public-apis/public-apis](https://github.com/public-apis/public-apis) | Finding niche APIs |

### Databases, Auth & BaaS

| Tool | What It Does | Free Tier / Card Policy | Link |
| :--- | :--- | :--- | :--- |
| **Supabase** | Postgres, Auth, Storage & Realtime | 2 free projects, no card (pauses after 7d idle) | [supabase.com](https://supabase.com/) |
| **Neon** | Serverless Postgres with branching | Free 512 MB tier, no card | [neon.tech](https://neon.tech/) |
| **Turso** | Edge SQLite (libSQL) | Free Starter plan, no card | [turso.tech](https://turso.tech/) |
| **Convex** | Reactive TypeScript backend & DB | Free Starter plan, no card | [convex.dev](https://www.convex.dev/) |
| **Firebase** | Auth & Firestore NoSQL DB | Spark free plan, no card | [firebase.google.com](https://firebase.google.com/) |
| **Clerk** | Drop-in auth UI & user management | Free up to 50K MRUs, no card | [clerk.com](https://clerk.com/) |

### UI, Design & Prototyping

| Tool | What It Does | Link |
| :--- | :--- | :--- |
| **v0 by Vercel** | Prompt-to-React/Tailwind UI components | [v0.dev](https://v0.dev/) |
| **Bolt.new** | Prompt-to-full-stack browser prototypes | [bolt.new](https://bolt.new/) |
| **Figma** | Collaborative UI design & prototypes | [figma.com](https://www.figma.com/) |
| **Excalidraw** | Quick architecture diagrams & wireframes | [excalidraw.com](https://excalidraw.com/) |
| **shadcn/ui** | Copy-paste accessible React + Tailwind components | [ui.shadcn.com](https://ui.shadcn.com/) |
| **Lucide Icons** | Open-source SVG/React icon library | [lucide.dev](https://lucide.dev/) |
| **unDraw** | Free customizable SVG illustrations | [undraw.co](https://undraw.co/) |

### Deployment & Hosting

| Platform | Best For | Free Tier / Card Policy | Link |
| :--- | :--- | :--- | :--- |
| **Vercel** | Next.js, React, Vite | Free Hobby plan, no card | [vercel.com](https://vercel.com/) |
| **Netlify** | Static sites & SPAs | Free plan (300 credits/mo cap), no card | [netlify.com](https://www.netlify.com/) |
| **Cloudflare Pages** | Static & edge apps | Free core hosting, no card | [pages.cloudflare.com](https://pages.cloudflare.com/) |
| **Render** | FastAPI, Node & Go backends | Free web services, no card (sleeps after 15m idle) | [render.com](https://render.com/) |
| **Railway** | Full-stack apps & DBs | GitHub-verified $5 trial, then $1/mo free credit | [railway.app](https://railway.app/) |
| **Hugging Face Spaces** | Streamlit, Gradio & ML demos | Free CPU Spaces, no card | [huggingface.co/spaces](https://huggingface.co/spaces) |
| **Fly.io** | Dockerized containers | 7-day $1 trial without card; $5/mo plan needs card | [fly.io](https://fly.io/) |
| **Koyeb** | Container / Python / Node services | Credit card required ($29 pre-auth hold) | [koyeb.com](https://www.koyeb.com/) |
| **ngrok** | Expose `localhost` in emergencies | Free tunnel tier | [ngrok.com](https://ngrok.com/) |

---

## Repo Structure

```text
Hackathon-Toolkit/
├── README.md                  # Curated tools, APIs, templates & guide links
├── CONTRIBUTING.md            # Guidelines for PRs
├── LICENSE                    # MIT License
├── package.json               # CLI entry for npx
├── scripts/
│   └── create.mjs             # 1-command template generator CLI
├── guides/
│   ├── 24H-ROADMAP.md         # Ideation, stack finder & 24h sprint checklist
│   ├── AI-PROMPTS.md          # Copy-paste AI prompts
│   ├── PITCH-AND-DEMO.md      # 7-slide pitch outline & demo checklist
│   └── WINNING-README-TEMPLATE.md
└── templates/
    ├── nextjs-tailwind-starter/
    ├── fastapi-ai-backend/
    ├── streamlit-ai-app/
    ├── telegram-bot-starter/
    └── rag-starter/
```

---

## Contributing & License

See [CONTRIBUTING.md](./CONTRIBUTING.md) · Licensed under [MIT](./LICENSE).
