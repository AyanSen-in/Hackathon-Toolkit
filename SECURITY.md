# Security Policy

## Supported Scope

This policy covers:
- CLI generator and validation scripts in `scripts/`
- Starter templates in `templates/`
- External tool links and metadata listed in `README.md` and `docs/tools.json`

## Reporting a Vulnerability or Unsafe Link

If you discover:
- A security vulnerability in any starter template (`templates/`) or script (`scripts/`)
- A hijacked domain, malicious binary, phishing mirror, or compromised tool link in `README.md`
- Exposed credentials or sensitive data accidentally committed to the repository

**Please do not open a public issue with exploit details for unpatched code vulnerabilities.** Instead:
1. Use GitHub's **Private Vulnerability Reporting** ("Security" tab -> "Report a vulnerability") on `AyanSen-in/Hackathon-Toolkit` if enabled, or contact the maintainer (`@AyanSen-in`) privately.
2. Include the affected file/URL, reproduction steps or evidence, and suggested remediation.

We aim to acknowledge reports within **72 hours** and resolve or delist compromised external links immediately upon verification.

## Security & Secret-Hygiene Standards for Contributors

- **No Secrets in Templates or Docs:** Starter templates must only include `.env.example` files with placeholder values (e.g., `OPENAI_API_KEY=your_key_here`). Never commit real tokens, `.env`, or credentials.
- **Canonical HTTPS Links Only:** Every tool link in `README.md` must use `https://` and point to the official vendor domain, GitHub repository, or official documentation.
- **No Unverified Installers or URL Shorteners:** Avoid bit.ly, tinyurl, or third-party mirror links.

## Legal & Platform Terms Notice

Some developer utilities listed in this directory (such as media downloaders like `yt-dlp` or web scraping frameworks) are dual-purpose tools. Listing a tool does not endorse violating copyright law or third-party platform Terms of Service. Users are solely responsible for complying with applicable laws, licenses, and platform policies.
