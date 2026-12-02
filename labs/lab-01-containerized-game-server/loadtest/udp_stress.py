#!/usr/bin/env python3
"""Five Nines Lab 01 - UDP load tester for the mock game server.

Simulates N clients that join, send MOVE packets at a target rate, and measure
round-trip latency with PING/PONG. Prints a summary you can compare against the
Grafana dashboard.

SAFETY: this tool only targets the lab stack. It refuses any target that is not
loopback or a known lab hostname, and caps total rate. Do NOT point load tools
at campus, public, or anyone else's systems; that can violate GSU policy and
the law. Only test infrastructure you own or have written permission to test.

Examples:
    python udp_stress.py --host 127.0.0.1 --clients 50 --pps 20 --duration 30
    docker compose --profile loadtest run --rm loadtest --clients 200 --pps 50
"""

import argparse
import asyncio
import ipaddress
import random
import socket
import statistics
import time

ALLOWED_HOSTNAMES = {"localhost", "gameserver"}
MAX_TOTAL_PPS = 50_000  # hard ceiling across all clients


def assert_lab_target(host: str) -> str:
    """Resolve host and refuse anything that is not loopback/lab-private."""
    if host in ALLOWED_HOSTNAMES:
        ip = socket.gethostbyname(host)
    else:
        ip = host
    try:
        addr = ipaddress.ip_address(ip)
    except ValueError:
        raise SystemExit(f"refusing target {host!r}: not an IP address or known lab hostname")
    # Loopback, or the private ranges Docker uses for compose networks.
    if not (addr.is_loopback or addr.is_private):
        raise SystemExit(f"refusing target {host!r} ({addr}): not loopback/private")
    return str(addr)


class Client(asyncio.DatagramProtocol):
    def __init__(self, name, pps, results, done):
        self.name, self.pps, self.results, self.done = name, pps, results, done
        self.transport = None

    def connection_made(self, transport):
        self.transport = transport
        self.transport.sendto(f"JOIN {self.name}".encode())
        self.results["sent"] += 1

    def datagram_received(self, data, addr):
        msg = data.decode(errors="replace").split()
        self.results["received"] += 1
        if msg and msg[0] == "PONG" and len(msg) > 1:
            try:
                self.results["rtt_ms"].append((time.perf_counter() - float(msg[1])) * 1000)
            except ValueError:
                pass

    def error_received(self, exc):
        self.results["errors"] += 1


async def run_client(idx, host, port, pps, duration, results):
    loop = asyncio.get_running_loop()
    done = asyncio.Event()
    transport, _ = await loop.create_datagram_endpoint(
        lambda: Client(f"bot{idx}", pps, results, done), remote_addr=(host, port)
    )
    end = time.monotonic() + duration
    interval = 1.0 / pps
    await asyncio.sleep(random.random() * interval)  # de-synchronise clients
    n = 0
    try:
        while time.monotonic() < end:
            if n % 10 == 0:
                transport.sendto(f"PING {time.perf_counter()}".encode())
            else:
                transport.sendto(f"MOVE {random.uniform(-100, 100):.2f} {random.uniform(-100, 100):.2f}".encode())
            results["sent"] += 1
            n += 1
            await asyncio.sleep(interval)
        transport.sendto(b"LEAVE")
    finally:
        transport.close()


async def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--host", default="127.0.0.1")
    p.add_argument("--port", type=int, default=27015)
    p.add_argument("--clients", type=int, default=20)
    p.add_argument("--pps", type=int, default=20, help="packets per second per client")
    p.add_argument("--duration", type=int, default=20, help="seconds")
    args = p.parse_args()

    if args.clients * args.pps > MAX_TOTAL_PPS:
        raise SystemExit(f"refusing: {args.clients} x {args.pps} pps exceeds the {MAX_TOTAL_PPS} pps lab ceiling")
    host = assert_lab_target(args.host)

    results = {"sent": 0, "received": 0, "errors": 0, "rtt_ms": []}
    print(f"target {host}:{args.port} | {args.clients} clients x {args.pps} pps | {args.duration}s")
    started = time.monotonic()
    await asyncio.gather(
        *(run_client(i, host, args.port, args.pps, args.duration, results) for i in range(args.clients))
    )
    elapsed = time.monotonic() - started

    rtts = sorted(results["rtt_ms"])
    print("\n=== summary ===")
    print(f"sent        : {results['sent']} ({results['sent'] / elapsed:.0f} pps)")
    print(f"received    : {results['received']}")
    print(f"errors      : {results['errors']}")
    if rtts:
        print(f"rtt p50     : {statistics.median(rtts):.2f} ms")
        print(f"rtt p95     : {rtts[int(len(rtts) * 0.95) - 1]:.2f} ms")
        print(f"rtt max     : {rtts[-1]:.2f} ms")
    else:
        print("no PONG replies received (server down, saturated, or rate limiting you)")


if __name__ == "__main__":
    asyncio.run(main())
