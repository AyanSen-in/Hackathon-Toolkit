# Starter Templates 📦

Generate a new project automatically with the interactive CLI from the repo root:

```bash
node scripts/create.mjs
# or non-interactive:
node scripts/create.mjs --template fastapi-ai-backend --name my-api --with-pitch --git --yes
```

Or pick a template folder manually below:

| Folder | Stack | Best When... |
| :--- | :--- | :--- |
| [`nextjs-tailwind-starter`](./nextjs-tailwind-starter) | Next.js + TypeScript + Tailwind | You want a sleek web UI with a built-in `/api/chat` backend route and instant Vercel deploy |
| [`fastapi-ai-backend`](./fastapi-ai-backend) | Python + FastAPI + HTTPX | You need a separate Python API for AI pipelines, scraping, or ML inference |
| [`streamlit-ai-app`](./streamlit-ai-app) | Python + Streamlit | You have limited frontend bandwidth and need a working interactive AI demo fast |
| [`telegram-bot-starter`](./telegram-bot-starter) | Python + Telegram Bot API + HTTPX | You want a chat/bot interface users can test immediately inside Telegram |
| [`rag-starter`](./rag-starter) | Python + FastAPI + Local TF-IDF | You want document-grounded Q&A over local `.md`/`.txt` files with zero DB setup |
