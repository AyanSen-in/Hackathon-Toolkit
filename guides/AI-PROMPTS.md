# AI Prompt Playbook

Copy-paste prompts to speed up scoping, database design, UI building, and pitching.

---

## 1. Scope Cutter & Architecture

```text
We are building [IDEA] in a 24-hour hackathon for [TARGET USERS].
Constraints: 1 core user flow, free-tier APIs only, deployable in 15 minutes.
1. Define the single P0 end-to-end user journey.
2. List 5 features we should CUT to finish on time.
3. Suggest the minimal database tables and API endpoints needed.
```

## 2. Database Schema + Demo Seed Data

```text
Design a minimal PostgreSQL schema for [PROJECT] supporting only: [2-3 CORE FEATURES].
Include primary keys, created_at timestamps, foreign keys, and 3-5 realistic seed rows for demo day.
Avoid unused columns or over-normalized tables.
```

## 3. UI Component (React + Tailwind)

```text
Build a single responsive React + Tailwind CSS component for [SCREEN NAME].
Include a "Try Sample Input" button for live demos, plus loading, empty, and error states.
Keep it self-contained in one TypeScript file.
```

## 4. API Integration Route

```text
Write a minimal server-side Next.js App Router route (or FastAPI endpoint) to integrate [SERVICE].
Read secrets from env vars, validate input, return clean JSON errors, and provide a curl test command.
```

## 5. 3-Minute Pitch Script

```text
Write a 2.5-minute hackathon pitch script for [PROJECT]:
- 20s Hook & relatable problem
- 20s 1-line solution
- 70s Live demo narration
- 20s Tech stack & hard problem solved
- 20s Real-world impact, simple monetization model & next steps
Keep sentences short and natural to speak aloud.
```
