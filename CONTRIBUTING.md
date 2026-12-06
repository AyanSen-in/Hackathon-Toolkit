# Contributing to Hackathon Toolkit

Thank you for helping make hackathons faster and more accessible!

## How to Add a Tool

1. Check that the tool is **not already listed** in `README.md`.
2. Verify it has a **genuinely useful free tier** (ideally 🟢 No Credit Card required, or clearly marked 🎓 Student Perk).
3. Keep descriptions **short, factual, and 1 line** explaining *what it does* and *why it helps in a hackathon*.
4. Place it under the most appropriate category table in `README.md`.

### Badge Rules
- 🟢 **No Card**: Free tier works without adding a credit/debit card.
- 🎓 **Student Perk**: Requires `.edu` email or GitHub Student Developer Pack.
- ⚡ **Fast Setup**: Usable in under 5 minutes.

*Do not mark a tool as 🟢 No Card unless you verified the signup/pricing flow doesn't require a card.*

## How to Add a Starter Template

1. Put your template in `templates/<kebab-case-name>/`.
2. Include:
   - A clear `README.md` with setup steps (< 5 commands)
   - An `.env.example` (never commit real API keys!)
   - Minimal, clean dependencies (avoid massive unused packages)
3. Test the template from a fresh directory before opening a PR.
