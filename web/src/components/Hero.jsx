import { useEffect, useState } from "react";
import { config } from "../config";

const lines = [
  { t: "$ docker compose up -d --build", c: "text-text" },
  { t: "[+] Running 4/4  gameserver  prometheus  grafana", c: "text-dim" },
  { t: "$ loadtest --clients 500 --pps 30", c: "text-text" },
  { t: "tick p95 = 3.1ms   dropped = 0   status = UP", c: "text-phos" },
  { t: "$ harden && retest", c: "text-text" },
  { t: "99.999% uptime. keep it running.", c: "text-phos" },
];

function Terminal() {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShown(lines.length);
      return;
    }
    if (shown >= lines.length) return;
    const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 700 : 900);
    return () => clearTimeout(id);
  }, [shown]);

  return (
    <div className="mx-auto mt-12 w-full max-w-2xl overflow-hidden rounded-xl border border-line bg-panel text-left shadow-2xl shadow-black/50">
      <div className="flex items-center gap-2 border-b border-line bg-panel2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-phos/80" />
        <span className="ml-3 font-mono text-xs text-dim">lab-01 ~ five-nines</span>
      </div>
      <div className="min-h-[11.5rem] space-y-1.5 p-4 font-mono text-[13px] leading-relaxed" aria-label="Terminal demo of Lab 01">
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} className={l.c}>{l.t}</div>
        ))}
        <span className="blink inline-block h-4 w-2 translate-y-0.5 bg-phos" />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      <div className="hero-bg absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3.5 py-1.5 font-mono text-xs text-dim">
          <span className="h-1.5 w-1.5 rounded-full bg-phos blink" />
          Recruiting founding members · first semester {config.term}
        </p>

        <h1 className="font-mono font-extrabold leading-none tracking-tighter text-phos glow text-[clamp(3.2rem,13vw,9rem)]">
          99.99<span className="blink">9</span>
          <span className="text-dim">%</span>
        </h1>
        <p className="mt-3 font-mono text-sm font-semibold tracking-[0.55em] text-text sm:text-base">FIVE NINES</p>

        <p className="mx-auto mt-8 max-w-2xl text-balance text-lg text-dim sm:text-xl">
          A student engineering society at Georgia State for people who want to{" "}
          <span className="text-text">build, run and defend production systems.</span> Linux, containers,
          Kubernetes, cloud and security, learned by operating real services.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#join" className="w-full rounded-lg bg-phos px-6 py-3 text-center font-semibold text-ink transition hover:brightness-110 sm:w-auto">
            Become a founding member
          </a>
          <a href="#tracks" className="w-full rounded-lg border border-line px-6 py-3 text-center font-medium text-text transition hover:border-phos/50 sm:w-auto">
            Explore the tracks
          </a>
        </div>

        <Terminal />
      </div>
    </section>
  );
}
