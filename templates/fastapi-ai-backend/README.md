# FastAPI AI Backend Starter

Minimal, hackathon-ready **FastAPI** backend with CORS enabled, a `/health` endpoint (for Render/Railway uptime checks), and an OpenAI-compatible `/api/chat` endpoint that works with **Groq, OpenRouter, Gemini (OpenAI compatibility), or local Ollama**.

## Quick Start

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

Interactive API docs will be available at `http://localhost:8000/docs`.
