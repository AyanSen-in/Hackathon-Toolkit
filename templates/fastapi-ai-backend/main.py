import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
from pydantic import BaseModel, Field


load_dotenv()

app = FastAPI(title="Hackathon AI Backend", version="0.1.0")

raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000")
allowed_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=8000)
    system_prompt: str = Field(
        default="You are a concise, helpful hackathon assistant.",
        max_length=2000,
    )


class ChatResponse(BaseModel):
    reply: str
    model: str


@app.get("/health")
def health_check() -> dict[str, str]:
    """Lightweight health endpoint for Render/Railway/Koyeb checks."""
    return {"status": "ok"}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    """Proxy chat completions to any OpenAI-compatible LLM endpoint."""
    base_url = os.getenv("LLM_BASE_URL", "").rstrip("/")
    api_key = os.getenv("LLM_API_KEY", "")
    model = os.getenv("LLM_MODEL", "")

    if not base_url or not model:
        raise HTTPException(status_code=500, detail="LLM_BASE_URL and LLM_MODEL must be configured.")

    headers = {"Content-Type": "application/json"}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"

    payload = {
        "model": model,
        "messages": [
            {"role": "system", "content": request.system_prompt},
            {"role": "user", "content": request.prompt},
        ],
        "temperature": 0.7,
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.post(f"{base_url}/chat/completions", headers=headers, json=payload)
            response.raise_for_status()
        except httpx.HTTPStatusError as exc:
            raise HTTPException(
                status_code=502,
                detail=f"Upstream LLM error ({exc.response.status_code}): {exc.response.text}",
            ) from exc
        except httpx.RequestError as exc:
            raise HTTPException(status_code=502, detail=f"Failed to reach LLM provider: {exc}") from exc

    data = response.json()
    reply = data["choices"][0]["message"]["content"]
    return ChatResponse(reply=reply, model=model)
