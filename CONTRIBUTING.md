# Contributing to Five Nines

Thanks for helping. Every contribution counts, from a typo fix to a whole new lab.

## Before you start

- Read the [Code of Conduct](CODE_OF_CONDUCT.md).
- **Lab safety rules apply to everything:** only test systems you own or have written permission to test. Never target GSU, campus or third-party systems.
- Never commit secrets (API keys, passwords, cloud credentials, `.env` files).

## Workflow

1. **Find or open an issue** describing what you want to do (labs, docs, site, or bug).
2. **Fork** the repository and create a branch with a short descriptive name (`lab-02-k8s-basics`, `fix-roadmap-typo`).
3. **Make your change** in small, focused commits.
4. **Test it** (see below).
5. **Open a pull request** using the template and link the issue.
6. **Respond to review.** At least one Officer or Guild lead approves before merge.
7. We **squash-merge** into `main`.

## What to test

| Area | Check |
|---|---|
| `web/` | `npm install && npm run build` succeeds; the page works on mobile width |
| `labs/` | `docker compose config -q` passes; the lab runs from a clean checkout with the commands in its README |
| `docs/` | Links resolve; no placeholder text left except marked `[TBD]` items |

## Writing a new lab

Copy the layout of `labs/lab-01-containerized-game-server/`:

```
lab-XX-name/
├── README.md            # goal, prerequisites, steps, cleanup, troubleshooting
├── docker-compose.yml   # or manifests/ for Kubernetes labs
├── hardening/ or review/ # checklist
└── ...
```

Every lab should have three phases: **deploy it, break it, defend it.** Pin image versions, document resource needs, and say how to clean up.

## Style

- Plain, friendly writing. Explain the "why", not only the commands.
- Prefer short scripts you can read in one sitting.
- Python: standard library where possible; add dependencies sparingly and pin them.
- Docs: Markdown, wrapped naturally, one idea per paragraph.

## Reporting security issues

If you find a vulnerability in this repository or its labs, don't open a public issue. Contact an Officer directly `[TBD: security contact email]`. If you find a vulnerability in any GSU or third-party system, stop testing and report it through that owner's official channel.

## Licensing

By contributing, you agree that your code contribution is licensed under the MIT License and your documentation contribution under CC BY 4.0.
