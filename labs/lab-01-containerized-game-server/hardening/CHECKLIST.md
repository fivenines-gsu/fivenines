# Week 1 Hardening Checklist

Do these on the baseline stack. For each item, record **what you found**, **what you changed**, and **how you verified it**. The reference solution is in `../docker-compose.hardened.yml`, so try it yourself first.

## A. Container hardening

- [ ] **Run as non-root.** Check with `docker compose exec gameserver id`. Baseline runs as root.
- [ ] **Drop all capabilities.** The server binds a port above 1024 and needs none (`cap_drop: [ALL]`).
- [ ] **Read-only root filesystem.** Does the server still work? What breaks if it doesn't?
- [ ] **No new privileges** (`no-new-privileges:true`).
- [ ] **Resource limits.** Set CPU, memory and PID limits. What happens to tick duration when the limit is hit?
- [ ] **Pinned image versions.** No `latest` tags. Why does that matter for supply-chain risk?

## B. Network exposure

- [ ] **Publish only what's needed.** Only `udp/27015` should be reachable from outside. Metrics belong on the internal network.
- [ ] **Bind admin UIs to loopback.** Prometheus and Grafana should not listen on all interfaces.
- [ ] **Confirm with a scan of your own lab.** For example `nmap -sU -p 27015 127.0.0.1` and `nmap -p 3000,9090,9100 127.0.0.1`. Only scan your own machine.

## C. Application-level defense

- [ ] **Rate limit per source.** Set `RATE_LIMIT_PPS` and re-run the load test. Does the dashboard show drops by reason `rate_limit`?
- [ ] **Malformed input.** Send garbage bytes. Does the server survive? Is it counted in metrics?
- [ ] **Player cap.** Is `MAX_PLAYERS` sensible for your hardware?
- [ ] **Think like an attacker.** UDP source addresses can be spoofed. Why is per-source rate limiting only a partial defense? (Hint: reflection and amplification, and real defenses living upstream at the network edge.)

## D. Secrets and defaults

- [ ] **Change default credentials.** Grafana ships as `admin` / `admin` in the baseline.
- [ ] **No secrets in git.** Credentials live in `.env`, which is git-ignored. Check that `.env` is in `.gitignore`.
- [ ] **Disable anonymous access** in Grafana.

## E. Detect and prove it

- [ ] **Alert idea.** Write down one Prometheus alert rule you'd want (for example, drop rate above X for 1 minute).
- [ ] **Before/after table.** Fill it in:

| Metric (same load test) | Baseline | Hardened |
|---|---|---|
| Tick duration p95 | | |
| Tick overruns (5 min) | | |
| Dropped packets/s | | |
| Client RTT p95 | | |
| Ports reachable from outside | | |

## Stretch goals

- Add a Trivy scan of the game server image (Security Guild preview).
- Capture traffic with Wireshark or `tcpdump` on your own loopback and identify each packet type.
- Re-implement the server in another language and compare tick performance (AI Systems Guild preview).
