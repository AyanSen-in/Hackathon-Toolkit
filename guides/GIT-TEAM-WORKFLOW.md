# 🔀 Git & Team Workflow for Hackathons

Avoid broken `main` branches and 2-hour merge conflicts right before submission.

---

## 1. Golden Rules

1. **Never push directly to `main` after Hour 4** — use short feature branches (`feat/chat-ui`, `feat/rag-api`).
2. **Pull before you start a new task:** `git pull origin main`.
3. **Never commit `.env`, `.env.local`, `node_modules/`, or `.venv/`** — always commit `.env.example` instead.
4. **Keep PRs small and frequent** — merge every 1–2 hours, not once at Hour 22.

---

## 2. Fast Daily Loop

```bash
# Start a new feature
git checkout main
git pull origin main
git checkout -b feat/my-feature

# Save work
git add .
git commit -m "feat: add sample prompt presets"
git push -u origin feat/my-feature
```

Merge via GitHub Pull Request (1 teammate quick-checks that the app still builds), then delete the branch and pull `main`.

---

## 3. Emergency Undo Commands

```bash
# Discard uncommitted changes to one file
git checkout -- path/to/file

# Stash work before switching branches
git stash
git stash pop
```
