# 🚀 Hackathon Deployment Guide

> **Rule of thumb:** Deploy a barebones skeleton by **Hour 4**, not Hour 23.

---

## 1. Deploying Frontend (`nextjs-tailwind-starter`) to Vercel

1. Push your project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com/) → **Add New Project** → Import your repo.
3. Add environment variables from `.env.example` (`LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`).
4. Click **Deploy**. Every future `git push` updates the live URL automatically.

---

## 2. Deploying Python API (`fastapi-ai-backend` or `rag-starter`) to Render

1. Push your backend to GitHub.
2. Go to [render.com](https://render.com/) → **New Web Service** → Connect repo.
3. Set:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables (`ALLOWED_ORIGINS` = your Vercel URL, `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`).
5. **Important Demo Tip:** Render's free web services sleep after 15 minutes of inactivity (~50s cold start). Hit `/health` 3–5 minutes before judging starts!

---

## 3. Deploying `streamlit-ai-app` to Hugging Face Spaces

1. Create a new Space on [huggingface.co/spaces](https://huggingface.co/spaces) and choose **Streamlit** SDK.
2. Upload `app.py` and `requirements.txt` (or push via Git).
3. Add `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL` in **Space Settings → Variables and secrets**.

---

## 4. Emergency Local Fallback (`ngrok`)

If cloud deployment breaks 20 minutes before judging:
```bash
ngrok http 8000
```
Share or point your frontend to the temporary HTTPS URL while you present live from your laptop.
