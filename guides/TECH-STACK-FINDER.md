# 🧭 Tech Stack Finder

Stop debating frameworks at Hour 1. Pick the row that matches what you are building and who is on your team:

---

## Quick Decision Matrix

| What You Are Building | Recommended Stack | Starter Template | Hosting |
| :--- | :--- | :--- | :--- |
| **Web App + AI / SaaS MVP** | Next.js + Tailwind + `/api/chat` | [`nextjs-tailwind-starter`](../templates/nextjs-tailwind-starter) | Vercel (frontend + API routes) |
| **Python ML / Scraping + Custom Frontend** | React/Next.js + FastAPI | [`fastapi-ai-backend`](../templates/fastapi-ai-backend) | Vercel (UI) + Render (API) |
| **Pure-Python AI / Data Demo** | Streamlit + Groq/Gemini API | [`streamlit-ai-app`](../templates/streamlit-ai-app) | Hugging Face Spaces |
| **Chat / Notification / Community Bot** | Python + Telegram Bot API | [`telegram-bot-starter`](../templates/telegram-bot-starter) | Render / Railway / Local + Tunnel |
| **Document Q&A / Knowledge Assistant** | FastAPI + Local TF-IDF / pgvector | [`rag-starter`](../templates/rag-starter) | Render + Vercel |

---

## Add-On Picks (Only When Needed)

- **Need Auth in 5 minutes?** → [Clerk](https://clerk.com/) or [Supabase Auth](https://supabase.com/) (skip custom JWT auth!).
- **Need a Postgres Database?** → [Neon](https://neon.tech/) or [Supabase](https://supabase.com/) (both free without credit card).
- **Need Fast Free LLM Inference?** → [Groq](https://console.groq.com/) or [Google AI Studio](https://aistudio.google.com/) (both free without credit card).
- **Need Maps?** → Leaflet + OpenStreetMap / Nominatim (no billing account needed).
