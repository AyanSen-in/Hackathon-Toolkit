# ⏱️ 24-Hour Hackathon Roadmap

> **Golden Rule:** Ship one complete vertical slice early. Most teams lose because they over-scope at Hour 1 and deploy at Hour 23.

---

## Visual Sprint Flow

```mermaid
flowchart LR
    A["0-2h: Problem & Plan"] --> B["2-4h: UI/UX & Arch"]
    B --> C["4-10h: Core Build"]
    C --> D["10-15h: Backend & APIs"]
    D --> E["15-19h: Test & Debug"]
    E --> F["19-22h: Deploy & Video"]
    F --> G["22-24h: Pitch & Submit"]
```

---

## Hour-by-Hour Execution Table

| Time | Phase | Key Deliverable | Link / Action |
| :--- | :--- | :--- | :--- |
| **Hour 0–2** | **Problem selection and planning** | 1-sentence problem + 1 core user journey | Use [Project Ideation](./PROJECT-IDEATION.md) |
| **Hour 2–4** | **UI/UX and architecture** | Wireframe + repo initialized + starter chosen | Run `node scripts/create.mjs` + [Tech Stack Finder](./TECH-STACK-FINDER.md) |
| **Hour 4–10** | **Core development** | Working primary UI + core logic slice | Cut nice-to-haves ruthlessly |
| **Hour 10–15** | **Backend and integration** | Real APIs, DB & LLM calls wired end-to-end | Seed realistic sample data |
| **Hour 15–19** | **Testing and debugging** | **Feature freeze at Hour 18**, bug bash | Test mobile & error states |
| **Hour 19–22** | **Deployment** | Live public URLs + backup demo video | Follow [Deployment Guide](./DEPLOYMENT-GUIDE.md) |
| **Hour 22–24** | **Pitch preparation and submission** | Devpost/GitHub submitted + 3 timed rehearsals | Use [Demo Day Checklist](../pitch-and-demo/DEMO-DAY-CHECKLIST.md) |

---

## 📥 Downloadable Checklist

Grab the standalone checklist you can copy into your repo or Notion:
👉 **[Download / Copy `24H-HACKATHON-CHECKLIST.md`](./24H-HACKATHON-CHECKLIST.md)**
