# Labs

Hands-on labs for Five Nines members. Every lab is runnable on a laptop with Docker, and every lab has three phases: **deploy it, break it, defend it.**

| Lab | Track | Topic |
|---|---|---|
| [`lab-01-containerized-game-server`](lab-01-containerized-game-server/) | Core | Docker Compose, UDP service, Prometheus/Grafana, load testing, hardening |

## Why a game server?

A multiplayer server is one of the most honest benchmarks for infrastructure work. It has real-time latency requirements, spiky load, a hostile internet, and failures players notice immediately. It's an applied lab target, not a gaming program. We use it to practice production engineering.

## Lab rules

1. **Only test systems you own or have written permission to test.** Load and scan tools stay on your own laptop or the lab network.
2. **No campus or public targets.** Ever.
3. **Document what you learn.** Each lab ends with a short writeup in your own fork.
4. **Pin versions, don't commit secrets.** That's part of the grade.

## Proposing a new lab

Copy the structure of Lab 01 (`README.md`, a Compose stack, a hardening or review checklist) and open a pull request. See [`CONTRIBUTING.md`](../CONTRIBUTING.md).
