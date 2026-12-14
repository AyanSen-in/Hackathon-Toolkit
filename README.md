# Hackathon Toolkit

> **From blank idea to deployed, judge-ready product.**  
> A curated, lifecycle-ordered directory of **174 verified tools** (strictly capped at 150–200), **5 runnable starter templates**, a **1-command CLI generator**, and **hackathon execution playbooks**.

Students and builders lose hours in 24-to-72-hour hackathons searching for tools, guessing which ones are actually free vs. open source vs. paid, and wiring up boilerplates from scratch. Bookmark this repository, follow the stages sequentially from **Ideation** to **Pitching**, or scaffold an app in 10 seconds:

```bash
npx github:AyanSen-in/Hackathon-Toolkit
# or locally:
node scripts/create.mjs --template nextjs-tailwind-starter --name my-mvp --with-pitch --git --yes
```

---

## Pricing & Access Legend

Every tool separates **Pricing / Access**, **License**, **Hosting Model**, and **Free Tier / Limits** (see [`docs/05-pricing-and-licensing.md`](./docs/05-pricing-and-licensing.md)):

| Badge | Meaning |
| :--- | :--- |
| `🟢 Open Source` | OSI-approved open-source codebase (MIT, Apache-2.0, GPL, Unlicense, etc.) |
| `🔵 Free` | 100% free core product with no paid tiers (may be closed-source) |
| `🟡 Freemium` | Permanent free tier with optional paid upgrades for higher limits or teams |
| `🟠 Paid` | Paid purchase or subscription required (no permanent free tier) |
| `🟣 Free Trial` | Limited-time trial or one-time starter credits before billing applies |
| `⚪ Self-hosted` | Can run on your own machine, VPS, or Docker infrastructure |
| `🔴 Usage-based` | Metered billing per token, API request, GB, or compute second |

---

## Lifecycle Table of Contents

1. [Stage 01: Idea Generation & Hackathon Discovery](#stage-01-idea-generation--hackathon-discovery)
2. [Stage 02: Research & Market Intelligence](#stage-02-research--market-intelligence)
3. [Stage 03: Documentation, Notes & Architecture Diagrams](#stage-03-documentation-notes--architecture-diagrams)
4. [Stage 04: UI/UX Design, Wireframing & Visual Assets](#stage-04-uiux-design-wireframing--visual-assets)
5. [Stage 05: Coding Environments, Terminals & Version Control](#stage-05-coding-environments-terminals--version-control)
6. [Stage 06: AI Engineering, LLMs, Agents & Vector Search](#stage-06-ai-engineering-llms-agents--vector-search)
7. [Stage 07: Frontend & Mobile Frameworks](#stage-07-frontend--mobile-frameworks)
8. [Stage 08: Backend Frameworks, Auth & BaaS](#stage-08-backend-frameworks-auth--baas)
9. [Stage 09: Databases, Caching & File Storage](#stage-09-databases-caching--file-storage)
10. [Stage 10: Automation, Workflows & Webhooks](#stage-10-automation-workflows--webhooks)
11. [Stage 11: Public APIs & Developer Utilities](#stage-11-public-apis--developer-utilities)
12. [Stage 12: Communication, Voice Typing & Transcription](#stage-12-communication-voice-typing--transcription)
13. [Stage 13: Media Creation, Screen Recording & Assets](#stage-13-media-creation-screen-recording--assets)
14. [Stage 14: Testing, API Clients & Debugging](#stage-14-testing-api-clients--debugging)
15. [Stage 15: Security, Secrets & Vulnerability Scanning](#stage-15-security-secrets--vulnerability-scanning)
16. [Stage 16: Deployment, Containers & DevOps](#stage-16-deployment-containers--devops)
17. [Stage 17: Monitoring, Logging & Analytics](#stage-17-monitoring-logging--analytics)
18. [Stage 18: Presentation, Pitching & Student Perks](#stage-18-presentation-pitching--student-perks)
- [Starter Templates, CLI & Playbooks](#starter-templates-cli--playbooks)
- [Project Docs & Governance](#project-docs--governance)

---

## Stage 01: Idea Generation & Hackathon Discovery

Brainstorm winning angles, scope down to a 24-hour MVP, and find upcoming competitions.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[ChatGPT](https://chatgpt.com/)** | Brainstorm hackathon concepts, user personas, and edge-case critique | 🟡 Freemium | Proprietary | Cloud | Free tier with rate-limited flagship models; Plus $20/mo (`2026-12-09`) |
| **[Google Gemini](https://gemini.google.com/)** | Ideate multimodal concepts and summarize large problem statements | 🟡 Freemium | Proprietary | Cloud | Free consumer tier; Google AI Pro/Ultra upgrades (`2026-12-09`) |
| **[Claude](https://claude.ai/)** | Stress-test product specs, UX copy, and technical trade-offs | 🟡 Freemium | Proprietary | Cloud | Free tier with message caps; Pro $20/mo (`2026-12-09`) |
| **[Devpost](https://devpost.com/hackathons)** | Discover global online, university, and sponsor-backed hackathons | 🔵 Free | Proprietary | Cloud | Free for participants; browse winning past submissions (`2026-12-09`) |
| **[Major League Hacking (MLH)](https://mlh.io/seasons)** | Find beginner-friendly student weekend hackathons and swag tracks | 🔵 Free | Proprietary | Cloud | Free student registration and event directory (`2026-12-09`) |
| **[Devfolio](https://devfolio.co/hackathons)** | Join developer, AI, and Web3 hackathons popular in India and globally | 🔵 Free | Proprietary | Cloud | Free team formation and submission portal (`2026-12-09`) |
| **[Unstop](https://unstop.com/hackathons)** | Find campus, corporate, and national innovation competitions | 🔵 Free | Proprietary | Cloud | Free student participation (`2026-12-09`) |
| **[DoraHacks](https://dorahacks.io/hackathon)** | Explore open-source, AI, and Web3 bounty hackathons | 🔵 Free | Proprietary | Cloud | Free hacker registration and project hosting (`2026-12-09`) |
| **[Kaggle](https://www.kaggle.com/competitions)** | Find ML/data science competitions, public datasets, and free GPUs | 🔵 Free | Proprietary | Cloud | Free weekly GPU/TPU notebook quotas (`2026-12-09`) |
| **[Product Hunt](https://www.producthunt.com/)** | Validate whether your idea solves an existing market gap and inspect launches | 🔵 Free | Proprietary | Cloud | Free browsing and launch discovery (`2026-12-09`) |

---

## Stage 02: Research & Market Intelligence

Gather cited facts, read competitors, and extract clean markdown from web pages fast.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Perplexity](https://www.perplexity.ai/)** | Run cited real-time web research and competitor comparisons | 🟡 Freemium | Proprietary | Cloud | Unlimited basic + ~3 Pro searches/day free; Pro $20/mo (`2026-12-09`) |
| **[NotebookLM](https://notebooklm.google.com/)** | Synthesize PDFs, slides, and research links into grounded Q&A and audio | 🟡 Freemium | Proprietary | Cloud | Free up to 100 notebooks, 50 sources/notebook; AI Plus/Pro upgrades (`2026-12-09`) |
| **[Exa](https://exa.ai/)** | Neural semantic web search API built for AI agents and market research | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | Free starter API credits, then pay-as-you-go (`2026-12-09`) |
| **[Google Trends](https://trends.google.com/)** | Validate search demand and rising problem keywords before building | 🔵 Free | Proprietary | Cloud | Unlimited free keyword & regional trend lookup (`2026-12-09`) |
| **[Tavily](https://tavily.com/)** | Search API optimized to feed live web facts into RAG and LLM agents | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | 1,000 free API credits/month; no card required (`2026-12-09`) |
| **[Firecrawl](https://www.firecrawl.dev/)** | Convert any website or docs site into clean LLM-ready Markdown | 🟢 Open Source · 🟡 Freemium | AGPL-3.0 | Cloud / Self-hosted | 500 free one-time credits on cloud; unlimited self-hosted (`2026-12-09`) |

---

## Stage 03: Documentation, Notes & Architecture Diagrams

Sketch system flows, align your team on tasks, and keep architecture notes searchable.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Excalidraw](https://excalidraw.com/)** | Sketch system architecture diagrams, wireframes, and visual notes fast | 🟢 Open Source · ⚪ Self-hosted | MIT | Web / Self-hosted | Unlimited free app (no signup); optional paid Plus (`2026-12-09`) |
| **[Mermaid Live](https://mermaid.live/)** | Turn plain text into flowcharts, ERDs, and sequence diagrams for Markdown | 🟢 Open Source | MIT | Web / Self-hosted | 100% free open-source editor (`2026-12-09`) |
| **[draw.io](https://app.diagrams.net/)** | Build detailed cloud architecture, UML, and database schemas | 🟢 Open Source | Apache-2.0 | Web / Desktop | Unlimited free; saves directly to GitHub/local (`2026-12-09`) |
| **[tldraw](https://www.tldraw.com/)** | Instant multiplayer infinite whiteboard for team brainstorming | 🟡 Freemium | Custom / Source-available | Web | Free multiplayer rooms; commercial SDK requires license (`2026-12-09`) |
| **[Miro](https://miro.com/)** | Run sticky-note ideation and user journey mapping with teammates | 🟡 Freemium | Proprietary | Cloud | Free tier includes 3 editable boards (`2026-12-09`) |
| **[Obsidian](https://obsidian.md/)** | Maintain fast local Markdown knowledge bases and linked project notes | 🔵 Free | Proprietary | Desktop / Mobile | 100% free for personal & commercial use; paid Sync add-on (`2026-12-09`) |
| **[Logseq](https://logseq.com/)** | Local-first open-source outliner for daily hackathon logs and tasks | 🟢 Open Source | AGPL-3.0 | Desktop | 100% free local graph and task tracking (`2026-12-09`) |
| **[Notion](https://www.notion.so/)** | Centralize team wikis, specs, sprint boards, and pitch scripts | 🟡 Freemium | Proprietary | Cloud | Free individual plan; Plus free for verified students (`2026-12-09`) |
| **[Linear](https://linear.app/)** | Fast keyboard-first issue tracking and sprint planning for dev teams | 🟡 Freemium | Proprietary | Cloud | Free up to 250 active issues & unlimited members (`2026-12-09`) |

---

## Stage 04: UI/UX Design, Wireframing & Visual Assets

Design clean interfaces, generate Tailwind components, and grab crisp icons without a designer.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Figma](https://www.figma.com/)** | Create clickable UI prototypes and component design systems | 🟡 Freemium | Proprietary | Cloud / Desktop | Free Starter (3 Figma files); Education Pro free for students (`2026-12-09`) |
| **[Penpot](https://penpot.app/)** | Open-source collaborative UI design & prototyping without seat paywalls | 🟢 Open Source · ⚪ Self-hosted | MPL-2.0 | Cloud / Self-hosted | Unlimited free personal/team usage (`2026-12-09`) |
| **[v0 by Vercel](https://v0.dev/)** | Generate React + Tailwind / shadcn UI layouts directly from prompts | 🟡 Freemium | Proprietary | Cloud | Free monthly starter credits; paid Premium plans (`2026-12-09`) |
| **[Bolt.new](https://bolt.new/)** | Prompt, run, and preview full-stack web prototypes inside the browser | 🟡 Freemium | Proprietary | Cloud | Free daily/monthly token cap; Pro starts $20/mo (`2026-12-09`) |
| **[Lovable](https://lovable.dev/)** | Generate full-stack React + Supabase MVPs from natural-language specs | 🟡 Freemium | Proprietary | Cloud | Free daily prompt credits; paid plans from $25/mo (`2026-12-09`) |
| **[shadcn/ui](https://ui.shadcn.com/)** | Copy-paste accessible React + Tailwind components directly into your repo | 🟢 Open Source | MIT | Library | 100% free, zero-lock-in component code (`2026-12-09`) |
| **[Tailwind CSS](https://tailwindcss.com/)** | Style responsive interfaces rapidly with utility classes | 🟢 Open Source | MIT | Library | 100% free framework; optional paid Tailwind Plus templates (`2026-12-09`) |
| **[daisyUI](https://daisyui.com/)** | Add semantic Tailwind UI classes (`btn`, `card`, `modal`) in seconds | 🟢 Open Source | MIT | Library | 100% free component plugin (`2026-12-09`) |
| **[Lucide Icons](https://lucide.dev/)** | Crisp, uniform open-source SVG icons for React, Vue, and HTML | 🟢 Open Source | ISC | Library | 1,500+ free icons (`2026-12-09`) |
| **[Phosphor Icons](https://phosphoricons.com/)** | Flexible icon family with 6 weights (thin, duotone, fill, bold) | 🟢 Open Source | MIT | Library | 9,000+ free icons (`2026-12-09`) |
| **[unDraw](https://undraw.co/)** | Recolorable open-source SVG illustrations for landing pages & empty states | 🔵 Free | Custom Free | Web | Unlimited free downloads, no attribution required (`2026-12-09`) |
| **[Coolors](https://coolors.co/)** | Lock in a cohesive 5-color palette and contrast check in 30 seconds | 🟡 Freemium | Proprietary | Web | Free palette generator; Pro removes limits (`2026-12-09`) |
| **[Google Fonts](https://fonts.google.com/)** | Fast, reliable open-license typography for web and slides | 🟢 Open Source | OFL / Apache-2.0 | Cloud / CDN | 100% free CDN & font downloads (`2026-12-09`) |
| **[LottieFiles](https://lottiefiles.com/)** | Embed lightweight JSON vector animations that polish live demos | 🟡 Freemium | Proprietary | Cloud / Web | Free public animations & player; paid team workspace (`2026-12-09`) |

---

## Stage 05: Coding Environments, Terminals & Version Control

Set up a fast editor, AI coding copilot, runtime managers, and clean Git collaboration.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[VS Code](https://code.visualstudio.com/)** | Full-stack IDE with extensions, debugger, and remote containers | 🔵 Free | Proprietary (OSS Core) | Desktop | 100% free (`2026-12-09`) |
| **[Cursor](https://www.cursor.com/)** | AI-native code editor with multi-file agent edits and Tab completion | 🟡 Freemium | Proprietary | Desktop | Free Hobby tier (capped requests/completions); Pro $20/mo (`2026-12-09`) |
| **[Zed](https://zed.dev/)** | High-performance native editor with built-in real-time pair programming | 🟢 Open Source · 🟡 Freemium | GPL-3.0 / Apache-2.0 | Desktop | Free editor + free AI prompt tier; paid AI usage tiers (`2026-12-09`) |
| **[Neovim](https://neovim.io/)** | Ultra-fast keyboard-driven terminal editor for local and SSH coding | 🟢 Open Source | Apache-2.0 | CLI | 100% free (`2026-12-09`) |
| **[Git](https://git-scm.com/)** | Distributed version control for branching, merging, and rollback safety | 🟢 Open Source | GPL-2.0 | CLI | 100% free (`2026-12-09`) |
| **[GitHub](https://github.com/)** | Host repos, pull requests, issues, releases, and team collaboration | 🟡 Freemium | Proprietary | Cloud | Unlimited public/private repos free; Pro free with Student Pack (`2026-12-09`) |
| **[GitHub Copilot](https://github.com/features/copilot)** | AI code autocomplete and agent chat directly inside VS Code/JetBrains | 🟡 Freemium | Proprietary | Cloud | Free tier (2,000 completions + 50 chats/mo); free Pro for students (`2026-12-09`) |
| **[GitHub Codespaces](https://github.com/features/codespaces)** | Run a full cloud VS Code dev environment from any low-spec laptop | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | 120 core-hours/mo + 15 GB storage free for personal accounts (`2026-12-09`) |
| **[uv](https://docs.astral.sh/uv/)** | Install Python versions and resolve packages 10–100x faster than `pip` | 🟢 Open Source | Apache-2.0 / MIT | CLI | 100% free (`2026-12-09`) |
| **[fnm](https://github.com/Schniz/fnm)** | Switch Node.js versions instantaneously per project directory | 🟢 Open Source | GPL-3.0 | CLI | 100% free (`2026-12-09`) |
| **[Windows Terminal](https://apps.microsoft.com/detail/9n0dx20hk701)** | Modern tabbed PowerShell, CMD, and WSL terminal on Windows | 🟢 Open Source | MIT | Desktop | 100% free (`2026-12-09`) |
| **[Warp](https://www.warp.dev/)** | Modern terminal with command blocks, searchable history, and AI help | 🟡 Freemium | Proprietary | Desktop | Free individual tier with monthly AI credits; Pro paid (`2026-12-09`) |

---

## Stage 06: AI Engineering, LLMs, Agents & Vector Search

Add multimodal LLMs, fast open-weight inference, local models, RAG, and agent orchestration.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Google AI Studio](https://aistudio.google.com/)** | Prototype and call Gemini multimodal models via API key fast | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | Generous free API rate-limited tier (no card); pay-as-you-go (`2026-12-09`) |
| **[OpenAI Platform](https://platform.openai.com/)** | Access GPT reasoning, Whisper, Embeddings, and Realtime APIs | 🔴 Usage-based | Proprietary | Cloud | Pay-per-token API billing (prepaid credits required) (`2026-12-09`) |
| **[Anthropic Console](https://console.anthropic.com/)** | Build agentic coding, tool-use, and document workflows with Claude API | 🔴 Usage-based | Proprietary | Cloud | Pay-per-token API billing (`2026-12-09`) |
| **[Groq](https://console.groq.com/)** | Ultra-low-latency inference for open-weight Llama & Whisper APIs | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | Free rate-limited developer tier (no card); paid pay-as-you-go (`2026-12-09`) |
| **[OpenRouter](https://openrouter.ai/)** | Single OpenAI-compatible endpoint routing 200+ cloud & `:free` LLMs | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | `:free` models rate-limited with no card; pay-per-token for others (`2026-12-09`) |
| **[Hugging Face](https://huggingface.co/)** | Host models, datasets, and call Inference APIs for embeddings/vision | 🟡 Freemium | Mixed / Open Weights | Cloud | Free public models, datasets, and rate-limited inference (`2026-12-09`) |
| **[Ollama](https://ollama.com/)** | Run open-weight LLMs (Llama, Qwen, Mistral) locally offline via CLI/API | 🟢 Open Source | MIT | Local / Self-hosted | 100% free local inference (`2026-12-09`) |
| **[LM Studio](https://lmstudio.ai/)** | Desktop GUI to download, benchmark, and serve local GGUF models | 🔵 Free | Proprietary | Desktop | Free for personal & local work use (`2026-12-09`) |
| **[Vercel AI SDK](https://sdk.vercel.ai/)** | Stream LLM tokens, structured JSON, and tool calls into TypeScript UIs | 🟢 Open Source | Apache-2.0 | Library | 100% free SDK (`2026-12-09`) |
| **[LangChain / LangGraph](https://www.langchain.com/)** | Orchestrate multi-step LLM chains, tool-calling agents, and state graphs | 🟢 Open Source | MIT | Library | Free open-source SDKs; optional paid LangSmith observability (`2026-12-09`) |
| **[LlamaIndex](https://www.llamaindex.ai/)** | Index documents, parse PDFs, and build production RAG pipelines | 🟢 Open Source | MIT | Library | Free open-source framework; LlamaCloud has free tier (`2026-12-09`) |
| **[Qdrant](https://qdrant.tech/)** | High-speed vector search database with metadata filtering for RAG | 🟢 Open Source · 🟡 Freemium | Apache-2.0 | Cloud / Self-hosted | Free 1 GB managed cluster (no card) or unlimited self-hosted (`2026-12-09`) |
| **[Chroma](https://www.trychroma.com/)** | Lightweight embedded vector store for Python/JS RAG prototypes | 🟢 Open Source | Apache-2.0 | Local / Self-hosted | 100% free open-source (`2026-12-09`) |
| **[Supabase pgvector](https://supabase.com/modules/vector)** | Store and query vector embeddings directly inside PostgreSQL | 🟢 Open Source · 🟡 Freemium | PostgreSQL / Apache-2.0 | Cloud / Self-hosted | Included in Supabase 500 MB free DB (`2026-12-09`) |

---

## Stage 07: Frontend & Mobile Frameworks

Build web apps, mobile prototypes, and pure-Python AI interfaces quickly.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Next.js](https://nextjs.org/)** | Full-stack React framework with SSR, App Router, and API routes | 🟢 Open Source | MIT | Library | 100% free framework (`2026-12-09`) |
| **[Vite](https://vite.dev/)** | Instant HMR build tool for React, Vue, Svelte, and TypeScript SPAs | 🟢 Open Source | MIT | Library | 100% free (`2026-12-09`) |
| **[Astro](https://astro.build/)** | Ship zero-JS-by-default landing pages, docs, and content sites | 🟢 Open Source | MIT | Library | 100% free (`2026-12-09`) |
| **[SvelteKit](https://svelte.dev/)** | Reactive full-stack web apps with minimal boilerplate and tiny bundles | 🟢 Open Source | MIT | Library | 100% free (`2026-12-09`) |
| **[Expo](https://expo.dev/)** | Build iOS/Android React Native apps and test via QR code in seconds | 🟢 Open Source · 🟡 Freemium | MIT | Library / Cloud | Free local SDK & Expo Go; EAS cloud builds have free monthly cap (`2026-12-09`) |
| **[Flutter](https://flutter.dev/)** | Compile mobile, web, and desktop UIs from a single Dart codebase | 🟢 Open Source | BSD-3-Clause | Library | 100% free (`2026-12-09`) |
| **[Streamlit](https://streamlit.io/)** | Turn Python data/AI scripts into interactive web dashboards in minutes | 🟢 Open Source | Apache-2.0 | Library / Cloud | Free framework & Community Cloud hosting (`2026-12-09`) |
| **[Gradio](https://www.gradio.app/)** | Wrap ML/AI models into shareable web demos with auto-generated APIs | 🟢 Open Source | Apache-2.0 | Library | 100% free; pairs natively with Hugging Face Spaces (`2026-12-09`) |

---

## Stage 08: Backend Frameworks, Auth & BaaS

Stand up REST/WebSocket APIs, authentication, and backend-as-a-service platforms fast.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[FastAPI](https://fastapi.tiangolo.com/)** | Build high-speed Python APIs with automatic OpenAPI/Swagger docs | 🟢 Open Source | MIT | Library | 100% free (`2026-12-09`) |
| **[Hono](https://hono.dev/)** | Ultrafast TypeScript APIs running on Node, Bun, Deno, or Cloudflare Workers | 🟢 Open Source | MIT | Library | 100% free (`2026-12-09`) |
| **[Express](https://expressjs.com/)** | Minimal, battle-tested Node.js server framework for REST & webhooks | 🟢 Open Source | MIT | Library | 100% free (`2026-12-09`) |
| **[Django](https://www.djangoproject.com/)** | Batteries-included Python web framework with ORM, auth, and admin UI | 🟢 Open Source | BSD-3-Clause | Library | 100% free (`2026-12-09`) |
| **[PocketBase](https://pocketbase.io/)** | Single-file Go backend with embedded SQLite, auth, realtime & admin UI | 🟢 Open Source · ⚪ Self-hosted | MIT | Self-hosted | 100% free single binary (`2026-12-09`) |
| **[Supabase](https://supabase.com/)** | Managed Postgres, Auth, Storage, Edge Functions & Realtime in one | 🟢 Open Source · 🟡 Freemium | Apache-2.0 | Cloud / Self-hosted | 2 free projects, 500 MB DB (no card; pauses after 7d idle) (`2026-12-09`) |
| **[Firebase](https://firebase.google.com/)** | Managed NoSQL (Firestore), Auth, and hosting with mobile SDKs | 🟡 Freemium | Proprietary | Cloud | Free Spark plan (50K auth MAUs, 1 GB Firestore); Blaze pay-as-you-go (`2026-12-09`) |
| **[Appwrite](https://appwrite.io/)** | Open-source BaaS with Auth, Databases, Storage, and Functions | 🟢 Open Source · 🟡 Freemium | BSD-3-Clause | Cloud / Self-hosted | Free cloud starter (2 projects) or unlimited self-hosted (`2026-12-09`) |
| **[Clerk](https://clerk.com/)** | Drop-in Google/GitHub/Passkey login UI components in 5 minutes | 🟡 Freemium | Proprietary | Cloud | Free up to 10,000+ monthly active users (check current MRU cap) (`2026-12-09`) |

---

## Stage 09: Databases, Caching & File Storage

Persist relational data, real-time state, Redis caches, and user file uploads reliably.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[PostgreSQL](https://www.postgresql.org/)** | Industry-standard open-source relational SQL database | 🟢 Open Source · ⚪ Self-hosted | PostgreSQL License | Self-hosted / Cloud | 100% free self-hosted (`2026-12-09`) |
| **[Neon](https://neon.tech/)** | Serverless Postgres with instant copy-on-write DB branching for PRs | 🟢 Open Source · 🟡 Freemium | Apache-2.0 | Cloud | Free tier (0.5 GB storage, 100 CU-hours, no card) (`2026-12-09`) |
| **[Turso](https://turso.tech/)** | Distributed edge SQLite (libSQL) for low-latency multi-tenant apps | 🟢 Open Source · 🟡 Freemium | MIT | Cloud / Self-hosted | Free starter tier (multiple DBs, 5 GB storage, no card) (`2026-12-09`) |
| **[Convex](https://www.convex.dev/)** | Reactive TypeScript backend + database syncing live UI state automatically | 🟡 Freemium | Proprietary (OSS Client) | Cloud / Self-hosted | Generous free Starter tier (1M function calls/mo, no card) (`2026-12-09`) |
| **[MongoDB Atlas](https://www.mongodb.com/atlas)** | Managed document NoSQL database for flexible JSON schemas | 🟡 Freemium | SSPL (Server) | Cloud | Free shared M0 cluster (512 MB, no card) (`2026-12-09`) |
| **[Upstash Redis](https://upstash.com/)** | Serverless Redis over HTTP/REST for rate limiting, queues & caching | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | Free tier up to 500K commands/mo (no card) (`2026-12-09`) |
| **[Cloudinary](https://cloudinary.com/)** | Store, resize, optimize, and deliver images/videos via URL transforms | 🟡 Freemium | Proprietary | Cloud | Free plan with 25 monthly credits (no card) (`2026-12-09`) |
| **[UploadThing](https://uploadthing.com/)** | Type-safe file uploads for Next.js & TypeScript apps without S3 boilerplate | 🟡 Freemium | Proprietary (MIT SDK) | Cloud | 2 GB free storage (no card) (`2026-12-09`) |

---

## Stage 10: Automation, Workflows & Webhooks

Connect APIs, run scheduled background jobs, and inspect incoming webhooks live.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[n8n](https://n8n.io/)** | Visual node-based workflow and AI agent automation with 400+ integrations | 🟡 Freemium · ⚪ Self-hosted | Fair-Code (SUL) | Cloud / Self-hosted | Free unlimited Community self-hosted; Cloud 14-day trial then €20/mo (`2026-12-09`) |
| **[Activepieces](https://www.activepieces.com/)** | MIT open-source Zapier alternative with AI workflow pieces | 🟢 Open Source · 🟡 Freemium | MIT (+ Enterprise) | Cloud / Self-hosted | Free self-hosted; Cloud free tier (1,000 tasks/mo) (`2026-12-09`) |
| **[Make](https://www.make.com/)** | Visual no-code scenario builder for complex multi-branch automations | 🟡 Freemium | Proprietary | Cloud | Free tier includes 1,000 ops/mo & 2 active scenarios (`2026-12-09`) |
| **[Zapier](https://zapier.com/)** | Quick 2-step SaaS triggers connecting 7,000+ web apps | 🟡 Freemium | Proprietary | Cloud | Free tier includes 100 tasks/mo & single-step Zaps (`2026-12-09`) |
| **[Trigger.dev](https://trigger.dev/)** | Long-running reliable background jobs & AI workflows in TypeScript | 🟢 Open Source · 🟡 Freemium | Apache-2.0 | Cloud / Self-hosted | Free Cloud tier with starter compute credits; Hobby $10/mo (`2026-12-09`) |
| **[Webhook.site](https://webhook.site/)** | Inspect incoming HTTP webhooks (Stripe, GitHub, Telegram) in real time | 🟡 Freemium | Proprietary (OSS Core) | Web | Free instant temporary endpoint (no signup) (`2026-12-09`) |

---

## Stage 11: Public APIs & Developer Utilities

Plug real-world data into your app without scraping, and decode/format payloads locally.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[JellyKit](https://jellykit.net/)** | 500+ client-side dev utilities (JWT, Regex, JSON, Diff, LLM token counter) | 🔵 Free | Proprietary | Web (Client-side / PWA) | 100% free, zero signup, zero limits, works offline (`2026-12-09`) |
| **[Open-Meteo](https://open-meteo.com/en/docs)** | Hourly weather, climate, and air-quality forecasts via JSON API | 🟢 Open Source · 🔵 Free | AGPL-3.0 | Cloud / Self-hosted | Free without API key for non-commercial use (`2026-12-09`) |
| **[OpenStreetMap Nominatim](https://nominatim.org/release-docs/latest/api/Overview/)** | Address search, forward & reverse geocoding using OSM data | 🟢 Open Source · 🔵 Free | GPL-2.0 | Cloud / Self-hosted | Free without key (`User-Agent` required; max 1 req/s) (`2026-12-09`) |
| **[Leaflet](https://leafletjs.com/)** | Interactive mobile-friendly web maps without billing accounts | 🟢 Open Source | BSD-2-Clause | Library | 100% free JS mapping library (`2026-12-09`) |
| **[Frankfurter](https://frankfurter.dev/)** | Live & historical foreign exchange currency rates from ECB data | 🟢 Open Source · 🔵 Free | MIT | Cloud / Self-hosted | Free, no API key required (`2026-12-09`) |
| **[REST Countries](https://restcountries.com/)** | Country flags, currencies, timezones, languages, and demographics API | 🟢 Open Source · 🔵 Free | MPL-2.0 | Cloud / Self-hosted | Free, no API key required (`2026-12-09`) |
| **[Open Food Facts](https://openfoodfacts.github.io/openfoodfacts-server/api/)** | Food nutrition, ingredients, and barcode scanner lookup API | 🟢 Open Source · 🔵 Free | AGPL-3.0 / ODbL | Cloud | Free public API (`User-Agent` recommended) (`2026-12-09`) |
| **[Open Library API](https://openlibrary.org/developers/api)** | Book metadata, covers, authors, and ISBN search API | 🟢 Open Source · 🔵 Free | AGPL-3.0 | Cloud | Free, no API key required (`2026-12-09`) |
| **[Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/)** | Instant encyclopedia summaries, page content, and knowledge cards | 🟢 Open Source · 🔵 Free | CC BY-SA / GPL | Cloud | Free, no key required (respect rate limits) (`2026-12-09`) |
| **[NASA Open APIs](https://api.nasa.gov/)** | Space imagery, Mars rover photos, and asteroid tracking APIs | 🔵 Free | Public Domain / US Gov | Cloud | Free API key (`DEMO_KEY` 30 req/hr; free key 1,000 req/hr) (`2026-12-09`) |
| **[Unsplash API](https://unsplash.com/developers)** | High-resolution stock photography search & attribution API | 🟡 Freemium | Custom API Terms | Cloud | Free Demo tier (50 req/hr); free Production approval (`2026-12-09`) |
| **[Pexels API](https://www.pexels.com/api/)** | Free stock photos and videos searchable via REST API | 🔵 Free | Custom API Terms | Cloud | Free API key (200 req/hr default) (`2026-12-09`) |
| **[JSONPlaceholder](https://jsonplaceholder.typicode.com/)** | Instant fake REST API (`/posts`, `/users`, `/todos`) for UI prototyping | 🟢 Open Source · 🔵 Free | MIT | Cloud | Free, zero auth (`2026-12-09`) |
| **[GitHub REST API](https://docs.github.com/en/rest)** | Query repos, commits, issues, and profiles for dev dashboards | 🟡 Freemium | Proprietary | Cloud | 60 req/hr unauthenticated; 5,000 req/hr with free PAT (`2026-12-09`) |
| **[Resend](https://resend.com/)** | Developer-first transactional email API with React Email templates | 🟡 Freemium | Proprietary (MIT SDKs) | Cloud | 3,000 emails/mo & 100/day free (no card) (`2026-12-09`) |
| **[Stripe (Test Mode)](https://stripe.com/docs/testing)** | Simulate SaaS checkouts, webhooks, and subscriptions before launch | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | Unlimited free Sandbox/Test mode (live payouts take % fee) (`2026-12-09`) |
| **[Public APIs Index](https://github.com/public-apis/public-apis)** | Searchable directory of hundreds of niche public APIs across domains | 🟢 Open Source | MIT | Web / GitHub | 100% free community index (`2026-12-09`) |

---

## Stage 12: Communication, Voice Typing & Transcription

Dictate prompts hands-free at 3 AM, code by voice, or transcribe audio cleanly.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Wispr Flow](https://wisprflow.ai/)** | Context-aware AI voice dictation across apps, IDEs, and notes | 🟡 Freemium | Proprietary | Desktop / Mobile | Free tier: 2,000 words/wk (Mac/Win) & 1,000/wk (iOS); Pro $15/mo (`2026-12-09`) |
| **[Handy](https://github.com/cjpais/Handy)** | Offline, privacy-first push-to-talk dictation straight into any window | 🟢 Open Source | MIT | Desktop (Local) | 100% free & unlimited offline (`2026-12-09`) |
| **[whisper.cpp](https://github.com/ggml-org/whisper.cpp)** | High-speed C/C++ local Whisper speech-to-text engine for custom pipelines | 🟢 Open Source | MIT | Local / CLI | 100% free (`2026-12-09`) |
| **[Talon Voice](https://talonvoice.com/)** | Complete hands-free coding, mouse control, and OS scripting by voice | 🟡 Freemium | Proprietary | Desktop (Local) | Free public release; Beta features via Patreon (`2026-12-09`) |
| **[Speechnotes](https://speechnotes.co/)** | Zero-install browser voice notepad for fast brain-dumps | 🟡 Freemium | Proprietary | Web | Free browser dictation; Pro paid for file transcription (`2026-12-09`) |
| **[Windows Voice Access](https://support.microsoft.com/en-us/topic/get-started-with-voice-access-bd2aa2dc-46c4-4868-942b-566a59e54b27)** | Built-in OS voice typing (`Win + H` / Voice Access) with zero downloads | 🔵 Free | Proprietary (OS Built-in) | Desktop | 100% free on Windows 11 (`2026-12-09`) |
| **[Deepgram](https://deepgram.com/)** | Real-time streaming speech-to-text & text-to-speech API for voice apps | 🟣 Free Trial · 🔴 Usage-based | Proprietary | Cloud | $200 free starter credit (no card for signup), then pay-per-minute (`2026-12-09`) |

---

## Stage 13: Media Creation, Screen Recording & Assets

Record crisp backup demos, trim videos, process audio/video, and generate speech.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[OBS Studio](https://obsproject.com/)** | Watermark-free screen + webcam recording and live streaming | 🟢 Open Source | GPL-2.0 | Desktop | 100% free (`2026-12-09`) |
| **[Loom](https://www.loom.com/)** | Record and share instant linkable demo walkthroughs in seconds | 🟡 Freemium | Proprietary | Cloud / Desktop | Free Starter: up to 25 videos, 5-min limit (`2026-12-09`) |
| **[DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve)** | Pro-grade video cutting, audio cleanup, and color grading without watermarks | 🟡 Freemium | Proprietary | Desktop | Free core edition handles 4K exports; Studio paid one-time (`2026-12-09`) |
| **[CapCut](https://www.capcut.com/)** | Fast auto-captioned pitch reels and short demo edits | 🟡 Freemium | Proprietary | Web / Desktop / Mobile | Free tier available; Pro assets/exports require subscription (`2026-12-09`) |
| **[yt-dlp](https://github.com/yt-dlp/yt-dlp)** | Download supported online video/audio & subtitles via CLI | 🟢 Open Source | The Unlicense | CLI (Local) | 100% free; respect copyright & platform ToS (`2026-12-09`) |
| **[FFmpeg](https://ffmpeg.org/)** | Convert, compress, trim, and transcode any audio/video format via CLI | 🟢 Open Source | LGPL / GPL | CLI (Local) | 100% free industry-standard engine (`2026-12-09`) |
| **[ElevenLabs](https://elevenlabs.io/)** | Lifelike AI voiceovers, dubbing, and sound effects for demos or apps | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | 10,000 free characters/mo (attribution required); Starter $5/mo (`2026-12-09`) |

---

## Stage 14: Testing, API Clients & Debugging

Verify endpoints, run automated browser/unit tests, and catch UI regressions before judging.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Bruno](https://www.usebruno.com/)** | Offline, Git-friendly `.bru` API client without cloud lock-in | 🟢 Open Source · 🟡 Freemium | MIT (Core) | Desktop / CLI | Free open-source core; Pro $6/user/mo for team Git UI (`2026-12-09`) |
| **[Hoppscotch](https://hoppscotch.io/)** | Fast browser & self-hosted REST, GraphQL, and WebSocket API tester | 🟢 Open Source · ⚪ Self-hosted | MIT | Web / Self-hosted | Free personal cloud & unlimited self-hosted; Cloud Business $8/user/mo (`2026-12-09`) |
| **[Postman](https://www.postman.com/)** | Full API lifecycle workspace with mock servers and automated monitors | 🟡 Freemium | Proprietary | Desktop / Cloud | Free for 1 user; Team collaboration requires $19/user/mo (`2026-12-09`) |
| **[Playwright](https://playwright.dev/)** | Cross-browser end-to-end testing, tracing, and automated screenshots | 🟢 Open Source | Apache-2.0 | CLI / CI | 100% free (`2026-12-09`) |
| **[Vitest](https://vitest.dev/)** | Blazing-fast Vite-native unit & component test runner for JS/TS | 🟢 Open Source | MIT | CLI / CI | 100% free (`2026-12-09`) |
| **[Pytest](https://docs.pytest.org/)** | Clean, extensible Python unit and API integration testing | 🟢 Open Source | MIT | CLI / CI | 100% free (`2026-12-09`) |
| **[Lighthouse](https://developer.chrome.com/docs/lighthouse/overview)** | Audit performance, SEO, PWA, and accessibility inside Chrome/CLI | 🟢 Open Source | Apache-2.0 | Browser / CLI | 100% free (`2026-12-09`) |
| **[Storybook](https://storybook.js.org/)** | Build and visually test isolated UI components across states | 🟢 Open Source | MIT | Local / Web | 100% free (`2026-12-09`) |
| **[MSW (Mock Service Worker)](https://mswjs.io/)** | Intercept & mock REST/GraphQL network requests cleanly during dev/tests | 🟢 Open Source | MIT | Library | 100% free (`2026-12-09`) |

---

## Stage 15: Security, Secrets & Vulnerability Scanning

Keep API keys out of Git, scan dependencies, and audit apps before shipping to production.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[OWASP ZAP](https://www.zaproxy.org/)** | Automated dynamic web application vulnerability scanner (DAST) | 🟢 Open Source | Apache-2.0 | Desktop / CLI | 100% free (`2026-12-09`) |
| **[Snyk](https://snyk.io/)** | Scan code, open-source dependencies, and containers for CVEs | 🟡 Freemium | Proprietary | Cloud / CLI | Free tier for individual developers & open-source repos (`2026-12-09`) |
| **[Gitleaks](https://gitleaks.io/)** | Detect hardcoded API keys and secrets in Git history & pre-commit | 🟢 Open Source · 🟡 Freemium | MIT | CLI / CI | Free CLI & personal GitHub use; Org GitHub Action requires license key (`2026-12-09`) |
| **[Infisical](https://infisical.com/)** | End-to-end encrypted secrets manager syncing `.env` across teams & CI | 🟢 Open Source · ⚪ Self-hosted | MIT (+ Enterprise) | Cloud / Self-hosted | Free Cloud starter (up to 5 members) or unlimited self-hosted (`2026-12-09`) |
| **[Doppler](https://www.doppler.com/)** | Managed `.env` secrets sync across local dev, Vercel, and Render | 🟡 Freemium | Proprietary | Cloud | Free Developer tier for small teams/projects (`2026-12-09`) |
| **[Dependabot](https://docs.github.com/en/code-security/dependabot)** | Automatic GitHub PRs alerting and patching vulnerable packages | 🔵 Free | Proprietary | Cloud (GitHub) | Free on all public & private GitHub repositories (`2026-12-09`) |
| **[Trivy](https://trivy.dev/)** | Fast open-source vulnerability & IaC misconfiguration scanner for containers | 🟢 Open Source | Apache-2.0 | CLI / CI | 100% free (`2026-12-09`) |

---

## Stage 16: Deployment, Containers & DevOps

Containerize services, automate CI/CD, expose local ports safely, and deploy live URLs.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Docker](https://www.docker.com/)** | Package backends, DBs, and workers into reproducible containers | 🟡 Freemium | Apache-2.0 (Engine) | Desktop / Engine | Free Engine on Linux & free Desktop Personal tier (paid for large companies) (`2026-12-09`) |
| **[Podman](https://podman.io/)** | Daemonless, rootless open-source Docker alternative with no Desktop fees | 🟢 Open Source | Apache-2.0 | CLI / Desktop | 100% free for all personal & commercial use (`2026-12-09`) |
| **[GitHub Actions](https://github.com/features/actions)** | Run automated tests, linters, and deploy workflows on every push | 🟡 Freemium | Proprietary | Cloud | Unlimited free on public repos; 2,000 min/mo free on private (`2026-12-09`) |
| **[act](https://github.com/nektos/act)** | Run and debug GitHub Actions workflows locally via Docker | 🟢 Open Source | MIT | CLI | 100% free (`2026-12-09`) |
| **[ngrok](https://ngrok.com/)** | Expose `localhost` over HTTPS in seconds to test webhooks or mobile UIs | 🟡 Freemium | Proprietary | CLI / Cloud | Free tier with 1 static domain & monthly bandwidth cap (`2026-12-09`) |
| **[Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/)** | Securely expose local services to custom domains via `cloudflared` | 🔵 Free | Apache-2.0 (`cloudflared`) | CLI / Cloud | Free core tunnels (`2026-12-09`) |
| **[Vercel](https://vercel.com/)** | Zero-config deployment & preview URLs for Next.js, React, and Vite | 🟡 Freemium | Proprietary | Cloud | Free Hobby tier (non-commercial, no card) (`2026-12-09`) |
| **[Netlify](https://www.netlify.com/)** | Continuous deployment for static sites, SPAs, and serverless functions | 🟡 Freemium | Proprietary | Cloud | Free Starter tier (no card, monthly credit cap) (`2026-12-09`) |
| **[Cloudflare Pages / Workers](https://pages.cloudflare.com/)** | Global edge hosting with unlimited static bandwidth & serverless workers | 🟡 Freemium · 🔴 Usage-based | Proprietary | Cloud | Free core Pages & 100K Workers req/day (no card) (`2026-12-09`) |
| **[GitHub Pages](https://pages.github.com/)** | Free static site hosting directly from any GitHub branch or Actions build | 🔵 Free | Proprietary | Cloud | Free for public repos & Pro/Student private repos (`2026-12-09`) |
| **[Render](https://render.com/)** | Host Python FastAPI, Node, Go APIs, and cron jobs from Git | 🟡 Freemium | Proprietary | Cloud | Free web services (no card; spins down after 15m idle) (`2026-12-09`) |
| **[Railway](https://railway.app/)** | Deploy full-stack apps + databases from GitHub or Dockerfiles in seconds | 🟣 Free Trial · 🔴 Usage-based | Proprietary | Cloud | $5 30-day GitHub-verified trial, then $1/mo free allowance (`2026-12-09`) |
| **[Hugging Face Spaces](https://huggingface.co/spaces)** | Free hosting for Streamlit, Gradio, and Docker AI web apps | 🟡 Freemium | Proprietary | Cloud | Free 2-vCPU / 16 GB RAM CPU Spaces; paid GPU upgrades (`2026-12-09`) |

---

## Stage 17: Monitoring, Logging & Analytics

Catch live errors before judges see them, track uptime, and measure real product usage.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Sentry](https://sentry.io/)** | Real-time frontend & backend error tracking with full stack traces | 🟢 Open Source · 🟡 Freemium | FSL / BSL | Cloud / Self-hosted | Free Developer plan (5K errors/mo) (`2026-12-09`) |
| **[Grafana](https://grafana.com/)** | Visualize metrics, logs, and traces across dashboards & alerts | 🟢 Open Source · 🟡 Freemium | AGPL-3.0 | Cloud / Self-hosted | Free Grafana Cloud tier (10K metrics, 50 GB logs) or self-hosted (`2026-12-09`) |
| **[Prometheus](https://prometheus.io/)** | Open-source time-series metrics collection and alerting engine | 🟢 Open Source · ⚪ Self-hosted | Apache-2.0 | Self-hosted | 100% free (`2026-12-09`) |
| **[PostHog](https://posthog.com/)** | Product analytics, session replays, feature flags & LLM observability | 🟢 Open Source · 🟡 Freemium | MIT (Core) | Cloud / Self-hosted | Free 1M events + 5K session replays/mo on Cloud (`2026-12-09`) |
| **[Umami](https://umami.is/)** | Privacy-friendly, cookie-free web analytics (Google Analytics alternative) | 🟢 Open Source · 🟡 Freemium | MIT | Cloud / Self-hosted | Free Cloud Hobby tier or unlimited self-hosted (`2026-12-09`) |
| **[Better Stack](https://betterstack.com/)** | Uptime monitoring, status pages, incident alerts, and log tailing | 🟡 Freemium | Proprietary | Cloud | Free tier: 10 monitors, 3-min checks, status page (`2026-12-09`) |
| **[Uptime Kuma](https://uptime.kuma.pet/)** | Sleek self-hosted uptime monitor & status page in 1 Docker command | 🟢 Open Source · ⚪ Self-hosted | MIT | Self-hosted | 100% free (`2026-12-09`) |

---

## Stage 18: Presentation, Pitching & Student Perks

Craft winning decks, polish your GitHub README, and unlock thousands in student cloud credits.

| Tool | Problem Solved | Type / Pricing | License | Hosting | Free Tier / Limits & Verified |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Gamma](https://gamma.app/)** | Turn project notes into clean, modern pitch decks in minutes via AI | 🟡 Freemium | Proprietary | Cloud | 400 one-time free AI credits (with badge); Plus $10/mo (`2026-12-09`) |
| **[Canva](https://www.canva.com/)** | Design pitch slides, logos, and Devpost cover banners rapidly | 🟡 Freemium | Proprietary | Cloud | Free plan with templates; Pro free for eligible students/education (`2026-12-09`) |
| **[Pitch](https://pitch.com/)** | Collaborative startup-style slide decks with clean animations | 🟡 Freemium | Proprietary | Cloud | Free plan with unlimited presentations (`2026-12-09`) |
| **[Slidesgo](https://slidesgo.com/)** | Download ready-made Google Slides and PowerPoint hackathon templates | 🟡 Freemium | Proprietary | Web | Free template downloads with attribution; Premium paid (`2026-12-09`) |
| **[Shields.io](https://shields.io/)** | Generate crisp tech-stack, build, and license badges for your README | 🟢 Open Source · 🔵 Free | CC0-1.0 | Cloud / Self-hosted | 100% free SVG badge API (`2026-12-09`) |
| **[Carbon](https://carbon.now.sh/)** | Turn code snippets into clean, presentation-ready syntax images | 🟢 Open Source · 🔵 Free | MIT | Web | 100% free (`2026-12-09`) |
| **[GitHub Student Developer Pack](https://education.github.com/pack)** | Unlock free domains, Copilot Pro, JetBrains, DigitalOcean & partner perks | 🔵 Free (Verified Student) | Proprietary | Cloud | Free with verified `.edu` / student ID (`2026-12-09`) |
| **[Figma for Education](https://www.figma.com/education/)** | Unlock Figma Professional unlimited files & Dev Mode for students | 🔵 Free (Verified Student) | Proprietary | Cloud | Free with student verification (`2026-12-09`) |
| **[Azure for Students](https://azure.microsoft.com/en-us/free/students/)** | Get $100 Azure cloud credit with zero credit card required | 🔵 Free (Verified Student) | Proprietary | Cloud | $100/yr free credit for verified university students (`2026-12-09`) |
| **[AWS Educate](https://aws.amazon.com/education/awseducate/)** | Access free AWS cloud labs and learning sandboxes for students | 🔵 Free | Proprietary | Cloud | Free student registration (`2026-12-09`) |
| **[Stack Credits](https://github.com/FlicLabs/creditable-mcp/tree/main/plugins/stack-credits)** | Match npm and Python dependencies to startup credit programs before deployment | 🟢 Open Source · 🔵 Free | MIT | CLI | Local scan of 250 package names across 48 providers. Each provider decides eligibility (`2026-12-14`) |

---

## Starter Templates, CLI & Playbooks

### 1-Command Project Generator (`Node.js >= 18`)

Scaffold any starter into a new folder with `.env` pre-created from `.env.example`:

```bash
node scripts/create.mjs
# or non-interactive:
node scripts/create.mjs --template nextjs-tailwind-starter --name my-mvp --with-pitch --git --yes
# or run directly from GitHub:
npx github:AyanSen-in/Hackathon-Toolkit
```

### Starter Templates ([`templates/`](./templates/README.md))

| Template | Stack | Best When... |
| :--- | :--- | :--- |
| [`nextjs-tailwind-starter`](./templates/nextjs-tailwind-starter/README.md) | Next.js + TypeScript + Tailwind | You want a full-stack React & AI web app with `/api/chat` proxy and instant Vercel deploy |
| [`fastapi-ai-backend`](./templates/fastapi-ai-backend/README.md) | Python + FastAPI + HTTPX | You need a fast Python REST API with CORS + `/health` + LLM wrapper |
| [`streamlit-ai-app`](./templates/streamlit-ai-app/README.md) | Python + Streamlit | You want an interactive pure-Python AI or data UI shipped in minutes |
| [`telegram-bot-starter`](./templates/telegram-bot-starter/README.md) | Python + Telegram Bot API | You want a chat/bot product users can test immediately inside Telegram |
| [`rag-starter`](./templates/rag-starter/README.md) | Python + FastAPI + TF-IDF | You want document-grounded Q&A over local `.md`/`.txt` files with zero DB setup |

### Execution Playbooks ([`guides/`](./guides/))

- **[24-Hour Hackathon Roadmap](./guides/24H-ROADMAP.md)** — Idea validation, tech stack selection, and hour-by-hour sprint plan.
- **[AI Prompt Playbook](./guides/AI-PROMPTS.md)** — Copy-paste prompts to cut scope, design schemas, build UI, and draft pitches.
- **[Pitch Deck & Demo Checklist](./guides/PITCH-AND-DEMO.md)** — 7-slide pitch structure, 30-second hook, and demo-day checks.
- **[Winning README Template](./guides/WINNING-README-TEMPLATE.md)** — Submission-ready README boilerplate for Devpost & GitHub.

---

## Project Docs & Governance

- **[PLAN.md](./PLAN.md)** — Product blueprint, architectural decisions, and phased roadmap
- **[docs/01-vision-and-scope.md](./docs/01-vision-and-scope.md)** — Problem statement, target personas, and scope limits
- **[docs/02-architecture-and-roadmap.md](./docs/02-architecture-and-roadmap.md)** — Repository layout and future website data pipeline
- **[docs/03-category-taxonomy.md](./docs/03-category-taxonomy.md)** — 18 lifecycle stage definitions
- **[docs/04-selection-and-deduplication.md](./docs/04-selection-and-deduplication.md)** — 150–200 tool cap and anti-duplication policy
- **[docs/05-pricing-and-licensing.md](./docs/05-pricing-and-licensing.md)** — Classification badges and license separation rules
- **[docs/06-tool-metadata-schema.md](./docs/06-tool-metadata-schema.md)** — Table columns and `docs/tools.json` schema
- **[docs/07-quality-and-verification.md](./docs/07-quality-and-verification.md)** — Verification checklist and QA rules
- **[docs/08-maintenance-and-release.md](./docs/08-maintenance-and-release.md)** — Versioning, quarterly audits, and release checklist
- **[docs/tools.json](./docs/tools.json)** — Machine-readable catalog exported from this `README.md`
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** · **[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)** · **[SECURITY.md](./SECURITY.md)** · **[CHANGELOG.md](./CHANGELOG.md)** · **[LICENSE](./LICENSE)**
