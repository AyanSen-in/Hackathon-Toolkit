import os
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
from pydantic import BaseModel, Field
from rag import LocalRagIndex

load_dotenv()

DOCS_DIR = Path(__file__).parent / "docs"
index = LocalRagIndex(DOCS_DIR)

app = FastAPI(title="Hackathon RAG Starter", version="0.2.0")

raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000")
allowed_origins = [o.strip() for o in raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AskRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=4000)
    top_k: int = Field(default=3, ge=1, le=8)


class SourceChunk(BaseModel):
    source: str
    score: float
    excerpt: str


class AskResponse(BaseModel):
    answer: str
    sources: list[SourceChunk]


@app.get("/health")
def health() -> dict[str, str | int]:
    return {"status": "ok", "indexed_chunks": len(index.chunks)}


@app.post("/api/reindex")
def reindex() -> dict[str, int]:
    count = index.rebuild()
    return {"indexed_chunks": count}


@app.post("/api/ask", response_model=AskResponse)
async def ask(req: AskRequest) -> AskResponse:
    matches = index.search(req.question, top_k=req.top_k)
    sources = [
        SourceChunk(source=chunk.source, score=round(score, 4), excerpt=chunk.text)
        for chunk, score in matches
    ]

    if not sources:
        return AskResponse(
            answer="No matching context found in docs/. Add .md or .txt files and reindex.",
            sources=[],
        )

    base_url = os.getenv("LLM_BASE_URL", "").rstrip("/")
    api_key = os.getenv("LLM_API_KEY", "").strip()
    model = os.getenv("LLM_MODEL", "").strip()

    if not (base_url and api_key and model):
        joined = "\n\n".join(f"[{s.source}] {s.excerpt}" for s in sources)
        return AskResponse(
            answer=f"Retrieval-only mode (set LLM_API_KEY in .env for synthesized answers):\n\n{joined}",
            sources=sources,
        )

    context = "\n\n".join(f"Source ({s.source}):\n{s.excerpt}" for s in sources)
    payload = {
        "model": model,
        "messages": [
            {
                "role": "system",
                "content": "Answer using ONLY the provided context. Cite source filenames when helpful.",
            },
            {
                "role": "user",
                "content": f"Context:\n{context}\n\nQuestion: {req.question}",
            },
        ],
        "temperature": 0.2,
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            res = await client.post(
                f"{base_url}/chat/completions",
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {api_key}",
                },
                json=payload,
            )
            res.raise_for_status()
        except httpx.HTTPError as exc:
            raise HTTPException(status_code=502, detail=f"LLM request failed: {exc}") from exc

    answer = res.json()["choices"][0]["message"]["content"]
    return AskResponse(answer=answer, sources=sources)
