# Hackathon Toolkit

Everything you need to go from **hackathon idea to working live product** in one place — dedicated tool lists, verified free APIs, 5 starter templates, a 1-command project generator, and practical guides.

> **Last verified:** December 2026 — always double-check provider limits and card policies before demo day.

---

## Table of Contents

- [Project Generator CLI](#project-generator-cli)
- [Starter Templates](#starter-templates)
- [Dedicated Guides & Playbooks](#dedicated-guides--playbooks)
- [Where to Find Hackathons](#where-to-find-hackathons)
- [Ideation, Diagrams & Team Collaboration](#ideation-diagrams--team-collaboration)
- [UI, Design, Components & Assets](#ui-design-components--assets)
- [AI, LLMs & Vector Databases](#ai-llms--vector-databases)
- [Databases, Auth & Backend Services](#databases-auth--backend-services)
- [Free Public APIs](#free-public-apis)
- [Deployment, Hosting & Tunneling](#deployment-hosting--tunneling)
- [Pitching, Demo Video & Submission Tools](#pitching-demo-video--submission-tools)
- [Student Perks & Free Credits](#student-perks--free-credits)
- [Repo Structure & Contributing](#repo-structure--contributing)

---

## Project Generator CLI

Generate any starter template into a new folder with `.env` pre-configured (`Node.js >= 18`, zero external dependencies):

```bash
# Interactive mode (after cloning)
node scripts/create.mjs

# Non-interactive example
node scripts/create.mjs --template nextjs-tailwind-starter --name my-mvp --with-pitch --git --yes

# List all available templates
node scripts/create.mjs --list

# Or run directly from GitHub
npx github:AyanSen-in/Hackathon-Toolkit
```

---

## Starter Templates

Browse [`templates/`](./templates/README.md) or scaffold one automatically with [`scripts/create.mjs`](./scripts/create.mjs):

| Template | Stack | Best For | Setup Guide |
| :--- | :--- | :--- | :--- |
| **Next.js + Tailwind** | Next.js 15, TypeScript, Tailwind CSS | Web & AI SaaS apps with server-side `/api/chat` | [nextjs-tailwind-starter](./templates/nextjs-tailwind-starter/README.md) |
| **FastAPI AI Backend** | Python, FastAPI, Pydantic, HTTPX | REST APIs, ML wrappers, CORS + `/health` ready | [fastapi-ai-backend](./templates/fastapi-ai-backend/README.md) |
| **Streamlit AI App** | Python, Streamlit, HTTPX | Fastest pure-Python interactive AI/data demo | [streamlit-ai-app](./templates/streamlit-ai-app/README.md) |
| **Telegram Bot** | Python, Telegram Bot API, HTTPX | Chat & utility bots with optional LLM replies | [telegram-bot-starter](./templates/telegram-bot-starter/README.md) |
| **RAG Starter** | FastAPI, Local TF-IDF + LLM | Document Q&A over local `.md`/`.txt` files | [rag-starter](./templates/rag-starter/README.md) |

---

## Dedicated Guides & Playbooks

| Guide | What You Get | Link |
| :--- | :--- | :--- |
| **24-Hour Hackathon Roadmap** | Finding hackathons, idea filters, tech stack finder & hour-by-hour checklist | [guides/24H-ROADMAP.md](./guides/24H-ROADMAP.md) |
| **AI Prompt Playbook** | Copy-paste prompts for scoping, DB schemas, UI components, APIs & pitches | [guides/AI-PROMPTS.md](./guides/AI-PROMPTS.md) |
| **Pitch Deck & Demo Checklist** | 7-slide pitch outline, 30-second hook rule & pre-submission checks | [guides/PITCH-AND-DEMO.md](./guides/PITCH-AND-DEMO.md) |
| **Winning README Template** | Copy-paste project README structure for Devpost / GitHub submissions | [guides/WINNING-README-TEMPLATE.md](./guides/WINNING-README-TEMPLATE.md) |

---

## Where to Find Hackathons

| Platform | Focus | Link |
| :--- | :--- | :--- |
| **Devpost** | Global online, university & sponsor hackathons | [devpost.com/hackathons](https://devpost.com/hackathons) |
| **Major League Hacking (MLH)** | Student weekend hackathons & beginner-friendly tracks | [mlh.io/seasons](https://mlh.io/seasons) |
| **Devfolio** | Developer, AI & Web3 hackathons | [devfolio.co/hackathons](https://devfolio.co/hackathons) |
| **Unstop** | Campus, corporate & national innovation challenges | [unstop.com/hackathons](https://unstop.com/hackathons) |
| **DoraHacks** | Open-source, AI & Web3 global hackathons | [dorahacks.io/hackathon](https://dorahacks.io/hackathon) |
| **HackerEarth** | Corporate & developer coding challenges | [hackerearth.com/challenges](https://www.hackerearth.com/challenges/) |
| **Kaggle** | Data science & ML competitions | [kaggle.com/competitions](https://www.kaggle.com/competitions) |

---

## Ideation, Diagrams & Team Collaboration

| Tool | What It Does | Free Tier / Notes | Link |
| :--- | :--- | :--- | :--- |
| **Excalidraw** | Hand-drawn architecture diagrams & wireframes | Free, no signup required | [excalidraw.com](https://excalidraw.com/) |
| **Mermaid Live** | Diagrams-as-code (flowcharts, sequence, ER) | Free, no signup required | [mermaid.live](https://mermaid.live/) |
| **tldraw** | Fast collaborative infinite whiteboard | Free, no signup required | [tldraw.com](https://www.tldraw.com/) |
| **Miro** | Team brainstorming boards & user flows | Free tier (3 editable boards) | [miro.com](https://miro.com/) |
| **Notion** | Shared docs, task lists & pitch notes | Free personal plan + student perk | [notion.so](https://www.notion.so/) |
| **GitHub Projects** | Kanban board synced with issues & PRs | Free for public & private repos | [github.com](https://github.com/) |

---

## UI, Design, Components & Assets

### AI UI Builders & Design Tools

| Tool | What It Does | Free Tier / Notes | Link |
| :--- | :--- | :--- | :--- |
| **v0 by Vercel** | Generate React + Tailwind / shadcn UI from prompts | Free monthly credits, no card | [v0.dev](https://v0.dev/) |
| **Bolt.new** | Prompt-to-full-stack web prototype in browser | Free daily/monthly tokens | [bolt.new](https://bolt.new/) |
| **Figma** | UI design & interactive clickable prototypes | Free Starter + Education Pro | [figma.com](https://www.figma.com/) |

### Component Libraries, Icons & Media

| Resource | What It Provides | Link |
| :--- | :--- | :--- |
| **shadcn/ui** | Copy-paste accessible React + Tailwind components | [ui.shadcn.com](https://ui.shadcn.com/) |
| **daisyUI** | Ready-made Tailwind CSS component classes | [daisyui.com](https://daisyui.com/) |
| **Tailwind CSS** | Utility-first CSS framework | [tailwindcss.com](https://tailwindcss.com/) |
| **Lucide Icons** | Clean open-source SVG & React icon set | [lucide.dev](https://lucide.dev/) |
| **Heroicons** | Hand-crafted SVG icons by Tailwind team | [heroicons.com](https://heroicons.com/) |
| **unDraw** | Customizable open-source SVG illustrations | [undraw.co](https://undraw.co/) |
| **Coolors** | Instant color palette generator | [coolors.co](https://coolors.co/) |
| **Google Fonts** | Free web typography library | [fonts.google.com](https://fonts.google.com/) |

---

## AI, LLMs & Vector Databases

### LLM Inference APIs & Local Runners

| Tool | What It Does | Auth | Free Tier & Card Policy | Link |
| :--- | :--- | :--- | :--- | :--- |
| **Google AI Studio (Gemini)** | Fast multimodal LLM API (text, vision, audio) | API Key | Free tier with rate limits, no card | [aistudio.google.com](https://aistudio.google.com/) |
| **Groq** | Ultra-low-latency inference (Llama, Whisper) | API Key | Free tier with RPM/RPD caps, no card | [console.groq.com](https://console.groq.com/) |
| **OpenRouter** | Unified OpenAI-compatible API across models | API Key | `:free` model routes available, no card | [openrouter.ai](https://openrouter.ai/) |
| **Hugging Face Inference** | Open text, vision, audio & embedding models | API Token | Free rate-limited tier | [huggingface.co](https://huggingface.co/) |
| **Ollama** | Run open-weight LLMs locally & offline | None (Local) | 100% free local OpenAI-style API | [ollama.com](https://ollama.com/) |

### Vector Databases & AI SDKs

| Tool | What It Does | Free Tier & Card Policy | Link |
| :--- | :--- | :--- | :--- |
| **Qdrant Cloud** | Managed vector search engine | Free 1 GB single-node cluster, no card | [qdrant.tech](https://qdrant.tech/) |
| **Supabase pgvector** | Vector similarity search inside Postgres | Included in Supabase free tier, no card | [supabase.com](https://supabase.com/modules/vector) |
| **Chroma** | Lightweight local/embedded vector DB | Free open-source library | [trychroma.com](https://www.trychroma.com/) |
| **Vercel AI SDK** | Streaming LLM responses & tool calls in TS | Open-source MIT SDK | [sdk.vercel.ai](https://sdk.vercel.ai/) |

---

## Databases, Auth & Backend Services

| Tool | What It Does | Free Tier & Card Policy | Link |
| :--- | :--- | :--- | :--- |
| **Supabase** | Managed Postgres, Auth, Storage & Realtime | 2 free projects (500 MB DB), no card (pauses after 7d idle) | [supabase.com](https://supabase.com/) |
| **Neon** | Serverless Postgres with instant DB branching | Free 512 MB storage, scale-to-zero, no card | [neon.tech](https://neon.tech/) |
| **Turso** | Edge-hosted SQLite (libSQL) | Free Starter plan, no card | [turso.tech](https://turso.tech/) |
| **Convex** | Reactive TypeScript backend & real-time DB | Perpetual free Starter plan, no card | [convex.dev](https://www.convex.dev/) |
| **Firebase** | Auth, Firestore NoSQL DB & Hosting | Spark free plan, no card | [firebase.google.com](https://firebase.google.com/) |
| **Appwrite Cloud** | Auth, Databases, Storage & Functions | Free plan (up to 2 projects), no card | [appwrite.io](https://appwrite.io/) |
| **Clerk** | Drop-in auth UI (Google/GitHub/Email) | Free up to 50K MRUs, no card | [clerk.com](https://clerk.com/) |

---

## Free Public APIs

| API Name | Authentication | Free Tier | Best For | Documentation |
| :--- | :--- | :--- | :--- | :--- |
| **Open-Meteo** | No API key | Yes (non-commercial) | Weather & forecast apps | [open-meteo.com/en/docs](https://open-meteo.com/en/docs) |
| **OpenStreetMap / Nominatim** | No API key (User-Agent header) | Yes (rate-limited) | Maps & geocoding (with Leaflet) | [nominatim.org](https://nominatim.org/release-docs/latest/api/Overview/) |
| **Leaflet** | None (Client library) | Open source | Interactive map rendering | [leafletjs.com](https://leafletjs.com/) |
| **Frankfurter** | No API key | Yes (open source) | Currency exchange rates | [frankfurter.dev](https://frankfurter.dev/) |
| **REST Countries** | No API key | Yes | Country flags, languages & data | [restcountries.com](https://restcountries.com/) |
| **Open Food Facts** | No API key | Yes | Nutrition & barcode lookup | [openfoodfacts.github.io](https://openfoodfacts.github.io/openfoodfacts-server/api/) |
| **Open Library** | No API key | Yes | Books, ISBNs & reading apps | [openlibrary.org](https://openlibrary.org/developers/api) |
| **Wikipedia REST API** | No API key | Yes | Knowledge summaries & study apps | [en.wikipedia.org/api/rest_v1](https://en.wikipedia.org/api/rest_v1/) |
| **JSONPlaceholder** | No API key | Yes | Instant mock REST data | [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com/) |
| **GitHub REST API** | Optional Token | Yes | Developer tools & repo insights | [docs.github.com/rest](https://docs.github.com/en/rest) |
| **Resend** | API Key | Yes (3,000 emails/mo, no card) | Transactional emails & alerts | [resend.com/docs](https://resend.com/docs) |
| **UploadThing** | API Key | Yes (free tier, no card) | File uploads for Next.js apps | [uploadthing.com](https://uploadthing.com/) |
| **Stripe (Test Mode)** | API Key (Sandbox) | Yes (unlimited test mode) | Simulated checkout & SaaS billing | [stripe.com/docs/testing](https://stripe.com/docs/testing) |
| **Public APIs Index** | Varies | Directory | Finding niche domain APIs | [github.com/public-apis/public-apis](https://github.com/public-apis/public-apis) |

---

## Deployment, Hosting & Tunneling

### Frontend & Static Sites

| Platform | Best For | Free Tier & Card Policy | Link |
| :--- | :--- | :--- | :--- |
| **Vercel** | Next.js, React, Vite (GitHub auto-deploy) | Free Hobby plan, no card | [vercel.com](https://vercel.com/) |
| **Netlify** | Static sites, SPAs, quick deploys | Free plan (300 credits/mo cap), no card | [netlify.com](https://www.netlify.com/) |
| **Cloudflare Pages** | Static & edge apps | Core Pages hosting free, no card | [pages.cloudflare.com](https://pages.cloudflare.com/) |
| **GitHub Pages** | Docs, landing pages, static HTML/CSS/JS | Free for public repositories | [pages.github.com](https://pages.github.com/) |

### Backends, Containers, AI Demos & Tunnels

| Platform | Best For | Free Tier & Card Policy | Link |
| :--- | :--- | :--- | :--- |
| **Render** | FastAPI, Node & Go backends | Free web services, no card (sleeps after 15m idle; free DB expires in 30d) | [render.com](https://render.com/) |
| **Railway** | Full-stack apps & DBs from GitHub | GitHub-verified $5 trial (30d), then $1/mo free credit | [railway.app](https://railway.app/) |
| **Hugging Face Spaces** | Streamlit, Gradio & Docker ML demos | Free CPU Spaces, no card | [huggingface.co/spaces](https://huggingface.co/spaces) |
| **Fly.io** | Dockerized containers | 7-day $1 trial without card; $5/mo recurring allowance needs card | [fly.io](https://fly.io/) |
| **Koyeb** | Container / Python / Node microservices | Credit card required ($29 pre-auth hold) | [koyeb.com](https://www.koyeb.com/) |
| **ngrok** | Expose `localhost` in demo emergencies | Free tunnel tier | [ngrok.com](https://ngrok.com/) |
| **Cloudflare Tunnel** | Free secure tunnel from local server | Free (`cloudflared`) | [developers.cloudflare.com](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) |

---

## Pitching, Demo Video & Submission Tools

| Tool | What It Does | Link |
| :--- | :--- | :--- |
| **OBS Studio** | Free, watermark-free local screen recording for backup demo videos | [obsproject.com](https://obsproject.com/) |
| **Loom** | Fast browser screen & camera demo recording (free tier) | [loom.com](https://www.loom.com/) |
| **Canva** | Quick pitch decks, logos & hackathon social graphics | [canva.com](https://www.canva.com/) |
| **Pitch** | Collaborative startup-style slide decks | [pitch.com](https://pitch.com/) |
| **Slidesgo** | Free Google Slides & PowerPoint pitch deck templates | [slidesgo.com](https://slidesgo.com/) |
| **Shields.io** | Custom status & tech-stack badges for your project README | [shields.io](https://shields.io/) |

---

## Student Perks & Free Credits

| Program | What You Unlock | Link |
| :--- | :--- | :--- |
| **GitHub Student Developer Pack** | Free domains, cloud credits, JetBrains IDEs, Copilot & dev tools | [education.github.com/pack](https://education.github.com/pack) |
| **Figma for Education** | Free Figma Pro features for students & educators | [figma.com/education](https://www.figma.com/education/) |
| **AWS Educate** | Free cloud learning labs & AWS resources | [aws.amazon.com/education/awseducate](https://aws.amazon.com/education/awseducate/) |
| **Azure for Students** | Cloud credits for verified `.edu` / student emails (no card) | [azure.microsoft.com/free/students](https://azure.microsoft.com/en-us/free/students/) |

---

## Repo Structure & Contributing

```text
Hackathon-Toolkit/
├── README.md                  # All curated links, APIs, templates & guide index
├── CONTRIBUTING.md            # Guidelines for adding tools or templates
├── LICENSE                    # MIT License
├── package.json               # CLI entry for npx
├── scripts/
│   └── create.mjs             # 1-command template generator CLI
├── guides/
│   ├── 24H-ROADMAP.md         # Finding hackathons, stack finder & 24h checklist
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

Contributions are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) · Licensed under [MIT](./LICENSE).
