# Lab 01: Containerized Game Server

**Track:** Core (all members) · **Time:** about 90 minutes · **Week:** 1

A live multiplayer-style service gives us something real to deploy, load-test, watch and defend. You won't write a game. You'll operate one. The server here is a small mock UDP game server that behaves like the real thing from an ops point of view: players join, send movement packets, and receive state broadcasts on a fixed tick.

**New to Docker or the terminal?** Start with the [beginner setup guide](SETUP.md).

## What you'll do

1. **Deploy** the stack with Docker Compose.
2. **Observe** it in Grafana.
3. **Break it** with the load tester.
4. **Harden it** and prove the hardening worked.

## Prerequisites

- Docker Engine or Docker Desktop with Compose v2 (`docker compose version` should work). The hardened override uses `!override`, which needs Compose v2.24 or newer.
- About 1 GB of free disk space.
- Python 3.10+ only if you want to run the load tester outside Docker.

## 1. Deploy

```bash
cd labs/lab-01-containerized-game-server
docker compose up -d --build
docker compose ps
```

| Service | URL / port | Notes |
|---|---|---|
| Game server | `udp/27015` | The thing we are operating |
| Game metrics | http://localhost:9100/metrics | Raw Prometheus metrics |
| Prometheus | http://localhost:9090 | Scrapes every 5 seconds |
| Grafana | http://localhost:3000 | Login `admin` / `admin` (note this as a finding later) |

In Grafana, open **Dashboards → Five Nines → Game Server (Lab 01)**.

## 2. Observe the baseline

Quick manual check from your host (needs `nc` with UDP support):

```bash
printf 'PING 0' | nc -u -w1 127.0.0.1 27015      # expect: PONG 0
```

Write down the idle baseline from the dashboard: players, tick duration p95, dropped packets.

## 3. Load-test it

```bash
# From Docker (uses the compose network)
docker compose --profile loadtest run --rm loadtest --clients 100 --pps 30 --duration 30

# Or from your host
python loadtest/udp_stress.py --host 127.0.0.1 --clients 100 --pps 30 --duration 30
```

Ramp up: try 20, 100, 500 and 1000 clients. Watch for:

- Tick duration p95/p99 climbing toward the 50 ms budget (20 Hz tick)
- Tick overruns
- Round-trip latency (p95) in the tester's summary
- Where the first thing breaks: the server, your laptop, or Docker networking

> **Safety rule:** the tester only accepts loopback/private targets and caps total packets per second. That's on purpose. Never aim stress tools at campus networks, public hosts, or anyone else's services. Only test systems you own or have written permission to test.

## 4. Harden it

Work through [`hardening/CHECKLIST.md`](hardening/CHECKLIST.md) yourself first. Then compare with the reference override:

```bash
cp .env.example .env     # set GRAFANA_ADMIN_PASSWORD
docker compose down
docker compose -f docker-compose.yml -f docker-compose.hardened.yml up -d --build
```

Re-run the same load test and compare before/after. A good report answers three questions:

1. What changed in the behavior under load?
2. What did hardening cost (latency, features, convenience)?
3. What is still exposed?

## Cleanup

```bash
docker compose down -v
```

## Troubleshooting

- **Port already in use:** change the host-side port in `docker-compose.yml` (`"27016:27015/udp"`).
- **Grafana shows no data:** check http://localhost:9090/targets and confirm `gameserver` is UP.
- **Load tester shows no PONGs:** the server is saturated or the hardened rate limit is dropping you. That's the point; check the "dropped packets" panel.
- **Hardened stack won't start:** confirm `.env` exists, and that `docker compose version` is 2.24 or newer. On older versions, make the same edits directly in the base file.
- **Read-only filesystem errors:** the game server needs no writable paths. If you see this on another service, add a `tmpfs` mount for the path it complains about.

## What this teaches (and where it shows up later)

| Skill | Later in the semester |
|---|---|
| Compose, images, ports, volumes | Docker and Kubernetes weeks |
| UDP vs TCP, packet types, rate limits | Networking and Security weeks |
| Prometheus and Grafana | Observability and SRE |
| Non-root, capabilities, read-only FS | Cluster hardening, Security Guild |
| Latency percentiles under load | Reliability and MLOps inference weeks |
