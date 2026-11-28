# Security notes

These snippets are **defensive building blocks, not a complete security solution.** Read each snippet's *Security considerations* section.

- **Secrets**: nothing here contains keys. AI and JWT snippets read secrets from environment variables. Never ship secrets to browser code, never commit `.env`.
- **Validation**: validate on the server even if you validate in the browser.
- **Rate limiting**: the bundled limiter is in-memory and per process; use a shared store (e.g. Redis) when you scale out.
- **CSP**: the Next.js middleware uses nonces; test third-party scripts before enabling in production.
- **Webhooks**: verify the raw body and match your provider's exact signing scheme.
- **Passwords**: use Argon2id (CVX-SEC-001) or bcrypt/scrypt via maintained libraries. Never invent your own scheme.
- **Dependencies**: pin versions, enable Dependabot (CVX-DEVOPS-002), run `npm audit` / `pip-audit`, and verify package names to avoid typosquatting.
- **Reporting**: found a vulnerability in a snippet? Open a private security advisory on the repository.
