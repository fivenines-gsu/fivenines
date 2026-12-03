# Five Nines

**Cloud & systems engineering at Georgia State. Keep it running. Keep it secure.**

*Cloud Native & Systems Engineering Society, a proposed student organization at Georgia State University (Atlanta Campus).*

> Status: **pre-registration.** We are recruiting founding members (5+ enrolled GSU students) and a Computer Science faculty advisor. First-semester programming is planned for **Fall 2027**. This is not an official GSU repository.

---

## Mission

Five Nines teaches students to **build, run and defend production systems**: Linux, containers, Kubernetes, networking, cloud deployment, security and reliability. "Five nines" (99.999%) is the availability standard for critical services, about 5 minutes of downtime a year, and the bar we train toward.

We learn by operating real services, not just reading about them.

## How we're organized: Core + 3 Guilds

```
                        ┌──────────────────────────────┐
                        │   CORE (every member)        │
                        │  Linux · Docker · Kubernetes │
                        │  Networking · Cloud deploy   │
                        └───────┬──────────┬───────────┘
              ┌─────────────────┘          │          └─────────────────┐
   ┌──────────▼───────────┐   ┌────────────▼─────────────┐   ┌──────────▼───────────┐
   │ Platform Guild       │   │ Security Guild           │   │ AI Systems Guild     │
   │ Platform & Cloud     │   │ Security & Infra Defense │   │ AI & HPC Systems     │
   │ Orchestration, IaC,  │   │ Hardening, zero trust,   │   │ Model serving, GPU/  │
   │ HA clusters, SRE     │   │ vuln scanning, Red/Blue  │   │ CPU inference, low-  │
   │                      │   │                          │   │ latency compute      │
   └──────────────────────┘   └──────────────────────────┘   └──────────────────────┘
        led by President         led by Head of Security        led by Head of AI Systems
```

**Applied labs** tie everything together. We use multiplayer game-server workloads (deployment, load testing, telemetry, defense) as practical benchmarks. It is production engineering, not a gaming club.

**Where we fit:** we complement existing GSU groups such as progsu (general software and hackathons), PantherDev (game design) and GSU Esports (competitive play) by owning production infrastructure, cloud and systems security.

## Repository layout

| Path | What's inside |
|---|---|
| [`docs/governance/CONSTITUTION.md`](docs/governance/CONSTITUTION.md) | Draft RSO constitution and bylaws (Core + 3 Guilds, officers, elections, anti-hazing) |
| [`docs/security-guild/FIRST_SEMESTER_PLAN.md`](docs/security-guild/FIRST_SEMESTER_PLAN.md) | Security Guild first-semester plan and lab safety rules (draft) |
| [`docs/outreach/ADVISOR_OUTREACH.md`](docs/outreach/ADVISOR_OUTREACH.md) | Faculty advisor outreach email and one-pager (draft) |
| [`docs/governance/PITCH_DECK.md`](docs/governance/PITCH_DECK.md) | One-page pitch for co-founders and a faculty advisor |
| [`web/`](web/) | Public landing page (Vite + React + Tailwind) |
| [`labs/`](labs/) | Hands-on labs; start with [`lab-01-containerized-game-server`](labs/lab-01-containerized-game-server/) |
| [`.github/`](.github/) | Issue and PR templates, CI |

## Quick start

```bash
git clone https://github.com/fivenines-gsu/fivenines.git
cd fivenines
```

**Run the Week 1 lab** (Docker with Compose v2 required):

```bash
cd labs/lab-01-containerized-game-server
docker compose up -d --build
# Grafana: http://localhost:3000  (admin / admin in the baseline)
docker compose --profile loadtest run --rm loadtest --clients 100 --pps 30 --duration 30
```

**Run the website locally:**

```bash
cd web
npm install
npm run dev        # http://localhost:5173
npm run build      # static output in web/dist
```

Copy `web/.env.example` to `web/.env` and set `VITE_CONTACT_EMAIL` (and optionally `VITE_INTEREST_FORM_URL`, `VITE_GITHUB_URL`) before deploying.

## Contribution workflow

Everyone is welcome to contribute, from fixing a typo to proposing a new lab.

1. **Fork** the repo and create a branch: `git checkout -b lab-02-k8s-basics`.
2. **Make your change.** Keep labs self-contained and runnable with one command.
3. **Check it:** labs run from a clean checkout; the site builds with `npm run build`; no secrets committed.
4. **Open a pull request** using the template. Explain what you learned or changed.
5. **Review:** at least one Officer or Guild lead reviews. Be kind and specific.
6. **Merge:** squash-merge into `main`.

Full details: [`CONTRIBUTING.md`](CONTRIBUTING.md). Behavior expectations: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

### Ground rules for labs

- Only test systems you **own or have written permission to test**.
- Never aim load, scan or attack tools at GSU, campus, or any third-party systems.
- Pin versions and never commit credentials.

## Semester cadence

| Phase | What happens |
|---|---|
| Weeks 1-6 | **Core**: Linux, containers, networking, Kubernetes, observability (Lab 01 in Week 1) |
| Weeks 7-12 | **Guild sprints**: IaC and reliability (Platform Guild), hardening and scanning (Security Guild), model serving (AI Systems Guild), with Security+/CKA concept alignment |
| Week 13 | **Red vs. Blue night**: attack and defend lab services in a contained range |
| Week 14 | **Showcase and elections**: demos, retrospective, officer elections |

Weekly rhythm: one Core workshop, one Guild session, and open lab hours. The week-by-week plan is on the website's roadmap and in `web/src/data.js`.

## Roadmap to launch

- [ ] Recruit 5+ founding GSU students
- [ ] Recruit a CS faculty advisor
- [ ] Finalize the constitution and file in PIN
- [x] Create the GitHub organization ([github.com/fivenines-gsu](https://github.com/fivenines-gsu))
- [x] Publish this repo
- [x] Deploy the landing page ([fivenines-gsu.github.io/fivenines](https://fivenines-gsu.github.io/fivenines/))
- [ ] Run a pilot of Lab 01 with founding members
- [ ] Launch Fall 2027

## Leadership (founding Executive Board)

| Role | Status |
|---|---|
| President (Core cloud/Kubernetes lead; leads the Platform Guild) | Open |
| Head of Security (PIN secondary contact; leads the Security Guild) | Founder |
| Head of AI Systems (leads the AI Systems Guild) | Open |
| Treasurer (PIN financial contact) | Filled |
| Head of Community & Labs | Open |

## License

Code is released under the [MIT License](LICENSE). Documentation and curriculum are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

*Kubernetes, CKA, CKAD, Security+ and other names are trademarks of their respective owners. This project is not affiliated with or endorsed by them or by Georgia State University.*
