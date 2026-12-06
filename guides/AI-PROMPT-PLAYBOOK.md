# 🧠 AI Prompt Playbook for Hackathons

Copy-paste prompt templates to move faster during ideation, schema design, UI building, and pitching.

---

## 1. Scope Cutter & Architecture Prompt

```text
We are building [IDEA] in a 24-hour hackathon for [TARGET USERS].
Constraints: 1 core user flow, free-tier APIs only, deployable in under 15 minutes.
1. Define the single P0 end-to-end user journey.
2. List 5 features we should explicitly CUT to finish on time.
3. Suggest the minimal database tables and API endpoints needed.
```

---

## 2. Database Schema Prompt (Supabase / Postgres)

```text
Design a clean PostgreSQL schema for [PROJECT] supporting only these core features: [LIST 2-3 FEATURES].
Include:
- Primary keys (UUID), created_at timestamps, and foreign keys
- Minimal realistic seed SQL (3-5 sample rows) so the app looks populated on demo day
Avoid over-normalized tables or unused columns.
```

---

## 3. UI Component Prompt (Next.js + Tailwind)

```text
Build a single responsive React + Tailwind CSS component for [SCREEN NAME].
Requirements:
- Clean dark/slate aesthetic, clear hierarchy, mobile-friendly
- Pre-populated "Try Sample Input" button for live demos
- Loading state, empty state, and inline error state
Keep it self-contained in one file with TypeScript types.
```

---

## 4. API & Payment/Auth Integration Prompt

```text
Write a minimal server-side Next.js App Router route (or FastAPI endpoint) to integrate [SERVICE e.g., Stripe Test Checkout / Resend / Groq].
Requirements:
- Read all secrets from environment variables
- Validate request input cleanly and return structured JSON errors
- Include a .env.example snippet and a 1-line curl test command
```

---

## 5. 3-Minute Pitch Script Prompt

```text
Write a crisp 2.5-minute hackathon pitch script for [PROJECT].
Structure:
- 20s Hook & relatable problem
- 20s What we built (1-line value proposition)
- 70s Live demo narration (step-by-step)
- 20s Technical architecture & hard problem solved
- 20s Real-world impact, simple sustainability/monetization model & next steps
Keep sentences short and natural to speak aloud.
```
