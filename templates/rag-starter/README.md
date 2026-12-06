# RAG Application Starter (Lightweight FastAPI + Local Docs)

Minimal **Retrieval-Augmented Generation (RAG)** API that indexes `.md` and `.txt` files inside `docs/` using pure-Python TF-IDF cosine similarity (no heavy C++ dependencies or external vector DB required to start) and answers questions grounded in those documents via any OpenAI-compatible LLM.

## Quick Start

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

Try it at `http://localhost:8000/docs` with `POST /api/ask`:

```json
{
  "question": "How long should our demo video be?"
}
```

Drop any `.md` or `.txt` files into `docs/` and call `POST /api/reindex` (or restart the server) to update the index.
