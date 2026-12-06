# 24-Hour Hackathon Roadmap & Playbook

Think of a hackathon as a **24–72 hour mini-startup**: judges care about a working demo solving a clear pain point, not complex slides or over-engineered code.

---

## 1. Where to Find Hackathons

- **Devpost** — [devpost.com/hackathons](https://devpost.com/hackathons) (Global online & university events)
- **Major League Hacking (MLH)** — [mlh.io/seasons](https://mlh.io/seasons) (Student weekend hackathons)
- **Devfolio** — [devfolio.co/hackathons](https://devfolio.co/hackathons) (Developer, AI & Web3 hackathons)
- **Unstop** — [unstop.com/hackathons](https://unstop.com/hackathons) (Campus & corporate challenges)
- **DoraHacks** — [dorahacks.io/hackathon](https://dorahacks.io/hackathon) (Open-source, AI & Web3)

---

## 2. Picking a Winning Idea & Team

**Balanced 3–4 person team:** Backend/AI Builder · Frontend/UI Builder · Product/Design & Pitch.

**Avoid these red flags:**
- "Everything" platforms (marketplace + social network + AI tutor in 24h).
- Training custom ML models from scratch (use pre-trained APIs instead).
- Generic CRUD/chat clones with no clear user pain point.

**Scope-cut rule:** Pick **1 P0 end-to-end demo flow**. Cut settings pages, admin panels, and custom auth unless auth *is* your product.

---

## 3. Tech Stack Finder

| Building... | Stack | Template | Deploy To |
| :--- | :--- | :--- | :--- |
| **Web / AI SaaS MVP** | Next.js + Tailwind + `/api/chat` | `nextjs-tailwind-starter` | Vercel |
| **Python API + Custom UI** | FastAPI + React/Next.js | `fastapi-ai-backend` | Render + Vercel |
| **Pure-Python AI Demo** | Streamlit + Groq/Gemini | `streamlit-ai-app` | Hugging Face Spaces |
| **Chat / Utility Bot** | Python + Telegram Bot API | `telegram-bot-starter` | Render / Railway |
| **Document Q&A (RAG)** | FastAPI + Local TF-IDF + LLM | `rag-starter` | Render |

---

## 4. 24-Hour Sprint Checklist

### Hour 0–2: Problem Selection & Planning
- [ ] Define **who** has the problem and **why** existing tools fail them.
- [ ] Lock in **1 core user flow** (3–4 screens max) and cut everything else.

### Hour 2–4: UI/UX, Repo & Skeleton Deploy
- [ ] Sketch screens on Excalidraw (15 min max).
- [ ] Run `node scripts/create.mjs` to scaffold your starter and push to GitHub.
- [ ] Use short feature branches (`git checkout -b feat/ui`) — never break `main`, and never commit `.env`.

### Hour 4–10: Core Development
- [ ] Build the primary user flow end-to-end before adding polish.
- [ ] Commit working chunks every 1–2 hours.

### Hour 10–15: Backend & Integration
- [ ] Connect frontend, database/APIs, and LLM calls using `.env` variables.
- [ ] Seed realistic sample data so the demo never looks empty.

### Hour 15–19: Testing & Debugging
- [ ] **Feature freeze at Hour 18** — stop adding features and fix bugs only.
- [ ] Test loading states, error handling, and projector/mobile screen sizes.

### Hour 19–22: Deployment
- [ ] Deploy frontend and backend to public URLs and verify CORS + env vars live.
- [ ] **Note on Render free tier:** Services sleep after 15m idle — hit `/health` 5 minutes before judging!
- [ ] Emergency fallback if cloud breaks: `ngrok http 8000`.
- [ ] Record a **1–2 minute backup demo video** while everything works.

### Hour 22–24: Pitch & Submission
- [ ] Set your GitHub repo to **Public** and fill out `README.md` with live link + screenshots.
- [ ] Submit at least 45 minutes before the deadline, then rehearse your 3-minute pitch 3 times.
