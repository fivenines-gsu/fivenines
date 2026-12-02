import { useEffect, useRef, useState } from "react";
import { formatUptime } from "./Uptime";

const intro = [
  { t: "$ docker compose up -d --build", c: "text-text" },
  { t: "[+] Running 4/4  gameserver  prometheus  grafana", c: "text-dim" },
  { t: "$ loadtest --clients 500 --pps 30", c: "text-text" },
  { t: "tick p95 = 3.1ms   dropped = 0   status = UP", c: "text-phos" },
  { t: "$ harden && retest", c: "text-text" },
  { t: "99.999% uptime. keep it running.", c: "text-phos" },
  { t: "type 'help' to explore.", c: "text-dim" },
];

const out = (...rows) => rows.map((t) => ({ t, c: "text-dim" }));

const commands = {
  help: () => out("commands: about  tracks  labs  uptime  join  clear", "also: ls, whoami"),
  about: () =>
    out(
      "Five Nines: a student engineering society at Georgia State.",
      "We build, run and defend production systems."
    ),
  tracks: () => out("core     Linux, networking, containers, Git, CI/CD", "sigs     DevSecOps · AI infrastructure · Community & Labs"),
  labs: () => out("lab-01   containerized game server", "         deploy, load test, observe, harden."),
  uptime: () => out(`site uptime ${formatUptime()}   status = UP`),
  ls: () => out("labs/  docs/  web/  README.md"),
  whoami: () => out("a future founding member."),
};

export default function Terminal() {
  const [shown, setShown] = useState(0);
  const [history, setHistory] = useState([]);
  const [value, setValue] = useState("");
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const done = shown >= intro.length;

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShown(intro.length);
      return;
    }
    if (done) return;
    const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 700 : 800);
    return () => clearTimeout(id);
  }, [shown, done]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [history, shown]);

  function run(e) {
    e.preventDefault();
    const cmd = value.trim();
    setValue("");
    if (!cmd) return;
    const key = cmd.toLowerCase();
    if (key === "clear") return setHistory([]);
    let res;
    if (key === "join") {
      res = out("opening the sign-up form…");
      setTimeout(() => document.getElementById("join")?.scrollIntoView({ behavior: "smooth" }), 250);
    } else if (key.startsWith("sudo")) {
      res = [{ t: "nice try. you're not in the sudoers file yet. join first.", c: "text-amber" }];
    } else if (commands[key]) {
      res = commands[key]();
    } else {
      res = [{ t: `command not found: ${cmd}. try 'help'.`, c: "text-red" }];
    }
    setHistory((h) => [...h, { t: `$ ${cmd}`, c: "text-text" }, ...res]);
  }

  return (
    <div
      className="mx-auto mt-12 w-full max-w-2xl overflow-hidden rounded-xl glass text-left shadow-2xl shadow-black/50"
      onClick={() => done && inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-phos/80" />
        <span className="ml-3 font-mono text-xs text-dim">lab-01 ~ five-nines</span>
      </div>
      <div
        ref={bodyRef}
        className="h-[13.5rem] space-y-1.5 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
        aria-label="Interactive terminal. Type help for commands."
      >
        {[...intro.slice(0, shown), ...history].map((l, i) => (
          <div key={i} className={l.c}>{l.t}</div>
        ))}
        {done ? (
          <form onSubmit={run} className="flex items-center gap-2">
            <span className="text-phos">$</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              aria-label="Terminal command"
              className="min-w-0 flex-1 bg-transparent text-text caret-phos outline-none"
            />
          </form>
        ) : (
          <span className="blink inline-block h-4 w-2 translate-y-0.5 bg-phos" />
        )}
      </div>
    </div>
  );
}
