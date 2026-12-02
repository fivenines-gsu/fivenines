"""Five Nines Lab 01 - mock multiplayer game server.

A deliberately small UDP server that behaves like a real game server from an
operations point of view: players join, send movement updates, and receive
periodic world-state broadcasts on a fixed tick. It exposes Prometheus metrics
so you can watch it under load.

Protocol (UTF-8 text datagrams):
    JOIN <name>        -> WELCOME <player_id>
    MOVE <x> <y>       -> (no reply; updates position)
    PING <client_ts>   -> PONG <client_ts>
    LEAVE              -> (no reply; removes player)
Every tick, each joined player receives: STATE <n_players> <tick>

This is a teaching tool, not a real game. It is intentionally simple and, in
the baseline configuration, intentionally unhardened (no rate limiting).
"""

import asyncio
import os
import time
from itertools import count

from prometheus_client import Counter, Gauge, Histogram, start_http_server

HOST = os.getenv("GAME_HOST", "0.0.0.0")
PORT = int(os.getenv("GAME_PORT", "27015"))
METRICS_PORT = int(os.getenv("METRICS_PORT", "9100"))
TICK_RATE = int(os.getenv("TICK_RATE", "20"))  # ticks per second
PLAYER_TIMEOUT = float(os.getenv("PLAYER_TIMEOUT", "10"))  # seconds idle
MAX_PLAYERS = int(os.getenv("MAX_PLAYERS", "5000"))
# Hardening knob for the lab: max packets/sec accepted per source address.
# 0 disables rate limiting (baseline). Students enable it in the hardened stack.
RATE_LIMIT_PPS = int(os.getenv("RATE_LIMIT_PPS", "0"))

PACKETS_IN = Counter("game_packets_received_total", "Datagrams received", ["type"])
PACKETS_OUT = Counter("game_packets_sent_total", "Datagrams sent")
PACKETS_DROPPED = Counter("game_packets_dropped_total", "Datagrams dropped", ["reason"])
PLAYERS = Gauge("game_players_connected", "Connected players")
TICK_SECONDS = Histogram(
    "game_tick_duration_seconds",
    "Time spent processing one server tick",
    buckets=(0.001, 0.0025, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25),
)
TICK_OVERRUN = Counter("game_tick_overruns_total", "Ticks that exceeded the tick budget")


class GameServer(asyncio.DatagramProtocol):
    def __init__(self):
        self.transport = None
        self.players = {}  # addr -> {"id", "pos", "last_seen"}
        self.ids = count(1)
        self.tick = 0
        self.rate_window = {}  # addr -> (window_start, count)

    # --- asyncio callbacks -------------------------------------------------
    def connection_made(self, transport):
        self.transport = transport

    def datagram_received(self, data, addr):
        if RATE_LIMIT_PPS and not self._allow(addr):
            PACKETS_DROPPED.labels(reason="rate_limit").inc()
            return
        try:
            parts = data.decode("utf-8", errors="strict").strip().split()
        except UnicodeDecodeError:
            PACKETS_DROPPED.labels(reason="malformed").inc()
            return
        if not parts:
            PACKETS_DROPPED.labels(reason="malformed").inc()
            return

        kind = parts[0].upper()
        PACKETS_IN.labels(type=kind if kind in {"JOIN", "MOVE", "PING", "LEAVE"} else "OTHER").inc()
        now = time.monotonic()

        if kind == "JOIN":
            if addr not in self.players and len(self.players) >= MAX_PLAYERS:
                PACKETS_DROPPED.labels(reason="server_full").inc()
                return
            if addr not in self.players:
                self.players[addr] = {"id": next(self.ids), "pos": (0.0, 0.0), "last_seen": now}
            self.players[addr]["last_seen"] = now
            self._send(f"WELCOME {self.players[addr]['id']}", addr)
        elif kind == "MOVE" and addr in self.players and len(parts) >= 3:
            try:
                self.players[addr]["pos"] = (float(parts[1]), float(parts[2]))
            except ValueError:
                PACKETS_DROPPED.labels(reason="malformed").inc()
                return
            self.players[addr]["last_seen"] = now
        elif kind == "PING":
            self._send("PONG " + (parts[1] if len(parts) > 1 else "0"), addr)
            if addr in self.players:
                self.players[addr]["last_seen"] = now
        elif kind == "LEAVE":
            self.players.pop(addr, None)
        else:
            PACKETS_DROPPED.labels(reason="unknown_or_unjoined").inc()
        PLAYERS.set(len(self.players))

    # --- helpers -----------------------------------------------------------
    def _allow(self, addr):
        now = time.monotonic()
        start, n = self.rate_window.get(addr, (now, 0))
        if now - start >= 1.0:
            start, n = now, 0
        n += 1
        self.rate_window[addr] = (start, n)
        return n <= RATE_LIMIT_PPS

    def _send(self, message, addr):
        if self.transport:
            self.transport.sendto(message.encode("utf-8"), addr)
            PACKETS_OUT.inc()

    # --- simulation loop ---------------------------------------------------
    async def run_ticks(self):
        interval = 1.0 / TICK_RATE
        next_deadline = time.monotonic()
        while True:
            started = time.monotonic()
            self.tick += 1
            # Drop idle players, then broadcast state.
            stale = [a for a, p in self.players.items() if started - p["last_seen"] > PLAYER_TIMEOUT]
            for addr in stale:
                del self.players[addr]
            # Prune rate-limit bookkeeping so it cannot grow without bound.
            if self.tick % (TICK_RATE * 5) == 0:
                self.rate_window = {a: v for a, v in self.rate_window.items() if started - v[0] < 5}
            state = f"STATE {len(self.players)} {self.tick}"
            for addr in list(self.players):
                self._send(state, addr)
            PLAYERS.set(len(self.players))

            elapsed = time.monotonic() - started
            TICK_SECONDS.observe(elapsed)
            if elapsed > interval:
                TICK_OVERRUN.inc()
            next_deadline += interval
            await asyncio.sleep(max(0.0, next_deadline - time.monotonic()))


async def main():
    start_http_server(METRICS_PORT)
    loop = asyncio.get_running_loop()
    server = GameServer()
    await loop.create_datagram_endpoint(lambda: server, local_addr=(HOST, PORT))
    print(f"game server listening on udp/{PORT}, metrics on tcp/{METRICS_PORT}, tick={TICK_RATE}Hz", flush=True)
    await server.run_ticks()


if __name__ == "__main__":
    asyncio.run(main())
