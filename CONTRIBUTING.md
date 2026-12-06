# Contributing to Hackathon Toolkit

Thank you for helping developers go from hackathon idea to working product faster!

---

## Adding or Updating a Resource

Please verify pricing, quotas, and authentication rules directly on the provider's site before opening a PR.

### Required Resource Contribution Format

Every resource submission must include:
1. **Tool name**
2. **Official website** (direct HTTPS link)
3. **Description** (1 concise sentence explaining what it does and why it helps in a hackathon)
4. **Pricing / free-tier information** (including whether a credit card is required)
5. **Authentication requirements** (e.g., No API key, API key, GitHub OAuth)
6. **Category** (`ai-tools`, `free-apis`, `databases`, `frontend`, `backend`, or `deployment`)

### Badge Verification Rules
- 🟢 **No Card**: Free tier works **without** adding a credit/debit card.
- 💳 **Card Required / Conditional**: Card required for signup, pre-auth hold, or recurring free tier.
- 🎓 **Student Perk**: Requires `.edu` email or GitHub Student Developer Pack.
- ⚡ **Fast Setup**: Usable in under 5 minutes.

Also update the `Last verified` date at the top of the edited `resources/*.md` file.

---

## Adding a Starter Template

1. Create a folder in `templates/<kebab-case-name>/`.
2. Include:
   - Proper folder structure & minimal working implementation
   - Dependencies file (`package.json` or `requirements.txt`)
   - `.env.example` (never commit real keys!)
   - `README.md` with clear setup instructions
3. Register the template description and next steps in `scripts/create.mjs` and `templates/README.md`.
4. Test generating the template with `node scripts/create.mjs --template <name> --yes` before opening a PR.

---

## Automated Checks

Run our local Markdown & link validator before pushing:

```bash
node scripts/check-markdown.mjs
```
