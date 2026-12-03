# Security Guild: First-Semester Plan (Draft)

Led by the Head of Security. This is a working draft for the Fall 2027 launch. Dates, room and meeting times are `[TBD]`.

## What the Security Guild is

The Security Guild is the part of Five Nines that teaches members to **defend the systems the Core teaches them to build**: hardening containers and clusters, locking down networks, scanning for vulnerabilities, and responding when something breaks. It is open to every member. No prior security experience is required, only completion of (or willingness to catch up on) the Core basics.

## Goals for the semester

1. Every Guild member can harden a containerized service and show before/after evidence.
2. The Guild ships at least **one public lab write-up** and **one reusable security check** (for example a CI scan) into the club repo.
3. The Guild runs one **Red vs. Blue night** inside a contained range we own.
4. Members who want certifications get concept-aligned study support for **Security+** and **CKAD/CKA**. This is study support, not a guarantee. Always check the official exam objectives.

## Session plan (biweekly Guild sessions)

Matches the roadmap on the website. Weeks refer to the 14-week first semester.

| Week | Session | Output |
|---|---|---|
| 3 | Networking for engineers: ports, TCP vs UDP, packet capture (with the Core) | Capture and annotate lab traffic |
| 5 | Threat modeling a small service | One-page threat model for Lab 01 |
| 7 | Secrets, least privilege and identity basics | Remove hard-coded secrets from a lab |
| 9 | Cluster hardening: RBAC, NetworkPolicies, Pod security | Default-deny policy applied and tested |
| 10 | Vulnerability scanning: image scans, CI gates, patch workflow | Scan step added to CI; triage report |
| 12 | Detection and logging: what to alert on, basic incident response | Alert rule plus a short runbook |
| 13 | **Red vs. Blue night** in a contained range | Attack/defend scorecards and a debrief |
| 14 | Postmortem and showcase | Public write-ups; next-semester proposals |

## Lab safety rules (Head of Security owns these)

These apply to every lab and event. Anyone who breaks them loses lab access, and serious violations go to the Faculty Advisor.

1. **Only our own targets.** Test only the lab stacks in this repository, running on member-owned or club-provided machines. Never test University, student-organization, or third-party systems, networks or accounts.
2. **Contained environments.** Offensive exercises run only on isolated lab networks. Do not expose vulnerable services to the public internet.
3. **No real data.** Use synthetic data. Never use real credentials, personal data or student records.
4. **Authorized scope in writing.** Each exercise has a written scope (targets, allowed techniques, start and end time) approved by the Head of Security before it begins.
5. **Responsible disclosure.** If you find a real vulnerability in someone else's system, stop and tell the Head of Security. Do not probe further.
6. **Follow University policy.** All activities comply with GSU's acceptable-use and information-security policies and applicable law. `[TBD: link the current policies after confirming with the Faculty Advisor]`
7. **No harm.** No denial-of-service against shared infrastructure, no malware outside the sandbox, no social engineering of real people.

## Prerequisites and support

- **Core basics:** Linux shell, Docker, networking fundamentals, Git. Core workshops cover these.
- **Study support:** shared notes and practice labs aligned to Security+ domains and to CKAD/CKA concepts. Exam objectives change, so link to the official guides when you use them.
- **Starting point in this repo:** `labs/lab-01-containerized-game-server/hardening/CHECKLIST.md`.

## How we'll know it worked

- Members finishing at least one hardening exercise with evidence: `[TBD target, e.g. 10]`
- Public write-ups published: `[TBD target, e.g. 3]`
- Red vs. Blue night held with no out-of-scope activity.
- Member feedback survey at week 14.

## Open questions

- Which machines or cloud credits will host the contained range? `[TBD]`
- Who is the Guild Lead assistant (a non-officer role under Constitution 4.3)? `[TBD]`
- Does the Faculty Advisor want to review the safety rules before launch? `[TBD]`
