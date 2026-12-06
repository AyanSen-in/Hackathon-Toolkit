# Demo Day Survival Checklist ✅

Run through this **60 minutes before submission deadline** — not 5 minutes before!

## 1. Live Deployment & Environment
- [ ] Frontend & backend are deployed to public URLs (no `localhost` links in submission).
- [ ] All `.env` secrets are set in the hosting dashboard (Vercel / Render / HF Spaces).
- [ ] CORS allows your deployed frontend URL (not just `http://localhost:3000`).
- [ ] **Wake up sleeping backends:** If using a free tier that sleeps on idle (e.g., Render), hit `/health` 5 minutes before judging starts.

## 2. Demo Reliability
- [ ] **Pre-seed demo data** so judges don't see empty tables or blank charts.
- [ ] Create a **1-click demo login** or bypass auth during the pitch if login isn't the core feature.
- [ ] Record a **1–2 minute backup video** (OBS / Loom / QuickTime) of the working live flow.
- [ ] Test on **mobile / judge laptop viewport** so layouts don't overflow on projectors.

## 3. GitHub & Submission Hygiene
- [ ] No `.env` or API keys committed (`git log` / `.gitignore` checked).
- [ ] `README.md` has screenshots, live URL, video link, and clear local setup steps.
- [ ] Repo is set to **Public** before submitting to Devpost / Unstop / DoraHacks.
- [ ] All team members are added to the submission platform before the clock hits zero.
