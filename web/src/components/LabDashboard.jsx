import { useEffect, useState } from "react";

const N = 48;

// Illustrative mock of the Lab 01 Grafana view: values are simulated in the browser, not real metrics.
export default function LabDashboard() {
  const [pts, setPts] = useState(() => Array.from({ length: N }, (_, i) => 3 + Math.sin(i / 4) * 0.4));

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setPts((p) => {
        const last = p[p.length - 1];
        const next = Math.min(4.6, Math.max(2.4, last + (Math.random() - 0.5) * 0.6));
        return [...p.slice(1), next];
      });
    }, 700);
    return () => clearInterval(id);
  }, []);

  const path = pts.map((v, i) => `${i ? "L" : "M"}${(i / (N - 1)) * 300},${60 - ((v - 2) / 3) * 52}`).join(" ");
  const cur = pts[pts.length - 1];

  const tiles = [
    ["tick p95", `${cur.toFixed(1)} ms`, "text-phos"],
    ["packets/s", "15.0k", "text-cyan"],
    ["dropped", "0", "text-phos"],
  ];

  return (
    <div className="glass overflow-hidden rounded-xl">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2.5 text-xs text-dim">
        <span className="font-mono">grafana · game-server</span>
        <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] uppercase tracking-wider">illustrative</span>
      </div>
      <div className="grid grid-cols-3 gap-px bg-white/10">
        {tiles.map(([k, v, c]) => (
          <div key={k} className="bg-black/25 px-4 py-3">
            <div className="text-[11px] uppercase tracking-wider text-dim">{k}</div>
            <div className={`mt-1 font-mono text-xl font-bold tabular-nums ${c}`}>{v}</div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 300 64" className="block h-24 w-full" preserveAspectRatio="none" role="img" aria-label="Simulated tick latency graph">
        <defs>
          <linearGradient id="lab-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3dff8f" stopOpacity="0.35" />
            <stop offset="1" stopColor="#3dff8f" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${path} L300,64 L0,64 Z`} fill="url(#lab-fill)" />
        <path d={path} fill="none" stroke="#3dff8f" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
