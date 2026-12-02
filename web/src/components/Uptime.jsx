import { useEffect, useState } from "react";
import { config } from "../config";

export function formatUptime(since = config.liveSince, now = Date.now()) {
  const s = Math.max(0, Math.floor((now - new Date(since).getTime()) / 1000));
  const d = Math.floor(s / 86400);
  const p = (n) => String(n).padStart(2, "0");
  return `${d}d ${p(Math.floor((s % 86400) / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}

export function useUptime() {
  const [v, setV] = useState(() => formatUptime());
  useEffect(() => {
    const id = setInterval(() => setV(formatUptime()), 1000);
    return () => clearInterval(id);
  }, []);
  return v;
}

export default function Uptime() {
  const v = useUptime();
  return (
    <p className="flex items-center gap-2 font-mono text-xs text-dim">
      <span className="h-1.5 w-1.5 rounded-full bg-phos blink" aria-hidden />
      all systems operational · site uptime <span className="tabular-nums text-text">{v}</span>
    </p>
  );
}
