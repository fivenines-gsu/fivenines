import { useState } from "react";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import LabDashboard from "./LabDashboard";
import { tracks, roadmap, officers, neighbors, faq } from "../data";

const tone = {
  phos: { text: "text-phos", border: "border-phos/40", bg: "bg-phos/10" },
  cyan: { text: "text-cyan", border: "border-cyan/40", bg: "bg-cyan/10" },
  red: { text: "text-red", border: "border-red/40", bg: "bg-red/10" },
  amber: { text: "text-amber", border: "border-amber/40", bg: "bg-amber/10" },
};

export function SectionHead({ kicker, title, children }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-phos">{kicker}</p>
      <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-dim">{children}</p>}
    </Reveal>
  );
}

export function Stats() {
  const items = [
    ["5m 16s", "of downtime per year at 99.999% availability"],
    ["1 + 3", "a shared Core and three specialty Guilds"],
    ["14 wks", "of workshops in the first semester"],
    ["0", "experience required to start"],
  ];
  return (
    <section aria-label="At a glance" className="mx-auto max-w-6xl px-5 py-8">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {items.map(([n, label], i) => (
          <Reveal key={n} delay={i * 90} className="rounded-xl glass px-4 py-7 text-center">
            <div className="font-mono text-3xl font-bold text-phos"><CountUp text={n} /></div>
            <div className="mx-auto mt-2 max-w-[14rem] text-sm text-dim">{label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Mission() {
  const cards = [
    ["Build", "Deploy real services with containers, Kubernetes and Infrastructure as Code, not slideware."],
    ["Run", "Watch, load-test and troubleshoot them like an on-call engineer. Learn what \"it works on my machine\" is hiding."],
    ["Defend", "Harden everything you ship and test it from both sides, always on systems we own."],
  ];
  return (
    <section id="mission" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead kicker="Mission" title="The skills behind every service that stays online.">
        Five nines (99.999%) is the availability bar for critical systems. We train toward it: reliable, secure,
        observable infrastructure.
      </SectionHead>
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map(([t, d], i) => (
          <Reveal key={t} delay={i * 90} className="rounded-xl glass p-6">
            <div className="font-mono text-sm text-phos">0{i + 1}</div>
            <h3 className="mt-3 text-xl font-semibold">{t}</h3>
            <p className="mt-2 text-dim">{d}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="text-xl font-semibold">Where we fit</h3>
        <p className="mt-2 max-w-2xl text-dim">
          We complement the groups students already love by owning the layer beneath them: production infrastructure,
          cloud and systems security.
        </p>
        <ul className="mt-5 divide-y divide-line rounded-xl glass">
          {neighbors.map((n) => (
            <li key={n.name} className="grid gap-1 p-4 text-sm md:grid-cols-[9rem_1fr_1fr] md:gap-4">
              <span className="font-mono font-bold">{n.name}</span>
              <span className="text-dim">{n.they}</span>
              <span><span className="font-mono text-phos">+ </span>{n.we}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-xs text-dim">Mentioned organizations are independent; this is not an endorsement or partnership.</p>
      </Reveal>
    </section>
  );
}

export function Tracks() {
  const [core, ...guilds] = tracks;
  const c = tone[core.color];
  return (
    <section id="tracks" className="border-t border-white/10 bg-black/20">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead kicker="Structure" title="One Core. Three specialties.">
          Everyone learns the Core. Then pick a Guild (or work across all three) and build projects that go on your
          resume.
        </SectionHead>

        <Reveal className={`rounded-2xl border ${c.border} ${c.bg} p-7 sm:p-9`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl">
              <span className={`font-mono text-xs font-bold tracking-[0.25em] ${c.text}`}>{core.tag} · {core.who.toUpperCase()}</span>
              <h3 className="mt-2 text-2xl font-bold">{core.name}</h3>
              <p className="mt-3 text-dim">{core.blurb}</p>
            </div>
            <ul className="grid grid-cols-1 gap-2 font-mono text-sm sm:grid-cols-2 md:max-w-md">
              {core.topics.map((t) => (
                <li key={t} className="flex gap-2"><span className={c.text}>▸</span>{t}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="relative mt-5 grid gap-5 md:grid-cols-3">
          {guilds.map((s, i) => {
            const t = tone[s.color];
            return (
              <Reveal key={s.id} delay={i * 90} className="rounded-xl glass p-6">
                <span className={`font-mono text-xs font-bold tracking-[0.25em] ${t.text}`}>{s.tag}</span>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{s.name}</h3>
                <p className="mt-2 text-sm text-dim">{s.blurb}</p>
                <ul className="mt-4 space-y-1.5 font-mono text-[13px]">
                  {s.topics.map((x) => (
                    <li key={x} className="flex gap-2"><span className={t.text}>▸</span>{x}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const phases = [
  { name: "Core", from: 1, to: 6, summary: "Linux, containers, networking, Kubernetes and observability." },
  { name: "Specialize", from: 7, to: 12, summary: "Cloud and IaC, security hardening, reliability and model serving." },
  { name: "Finale", from: 13, to: 14, summary: "Red vs. Blue night, showcase and elections." },
];

// Each week gets the colour of the group that leads it.
const lanes = {
  core: { label: "Core", dot: "bg-phos", ring: "border-phos/50 text-phos" },
  "Platform Guild": { label: "Platform", dot: "bg-cyan", ring: "border-cyan/50 text-cyan" },
  "Security Guild": { label: "Security", dot: "bg-red", ring: "border-red/50 text-red" },
  "AI Systems Guild": { label: "AI Systems", dot: "bg-amber", ring: "border-amber/50 text-amber" },
};
const laneOf = (w) => lanes[w.tags.find((t) => lanes[t])] || lanes.core;

export function Roadmap() {
  const [active, setActive] = useState(0);
  const phase = phases[active];
  const weeks = roadmap.filter((w) => w.week >= phase.from && w.week <= phase.to);

  return (
    <section id="roadmap" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead kicker="First semester" title="A 14-week roadmap, built for certification prep.">
        Weekly workshops align to concepts from the CKAD, CKA and Security+ exams. Study support, not a guarantee;
        always check the official exam objectives.
      </SectionHead>

      <div className="rounded-2xl glass p-4 sm:p-7">
        {/* Semester bar: one block per week, grouped by phase. Tap a phase to open it. */}
        <div className="flex gap-2" role="group" aria-label="Semester phases">
          {phases.map((p, i) => {
            const on = i === active;
            return (
              <button
                key={p.name}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                style={{ flexGrow: p.to - p.from + 1 }}
                className={`min-w-[4.75rem] basis-0 rounded-lg border p-2 text-left transition sm:p-3 ${on ? "border-phos/50 bg-white/10" : "border-transparent hover:bg-white/5"}`}
              >
                <span className="flex gap-1" aria-hidden>
                  {roadmap.filter((w) => w.week >= p.from && w.week <= p.to).map((w) => (
                    <span key={w.week} className={`h-2 flex-1 rounded-full ${laneOf(w).dot} ${on ? "" : "opacity-35"}`} />
                  ))}
                </span>
                <span className={`mt-2 block text-xs font-semibold sm:text-base ${on ? "text-text" : "text-dim"}`}>{p.name}</span>
                <span className="block font-mono text-[10px] text-dim sm:text-xs">Wk {p.from}–{p.to}</span>
              </button>
            );
          })}
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-dim">
          {Object.values(lanes).map((l) => (
            <li key={l.label} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${l.dot}`} />
              {l.label}
            </li>
          ))}
        </ul>

        <p className="mt-6 border-t border-white/10 pt-5 text-dim">{phase.summary}</p>

        <ol className="mt-5">
          {weeks.map((w, i) => {
            const lane = laneOf(w);
            const certs = w.tags.filter((t) => t !== "Core" && !lanes[t]);
            return (
              <li key={w.week} className="relative flex gap-4 pb-6 last:pb-0">
                {i < weeks.length - 1 && <span className="absolute bottom-0 left-5 top-10 w-px bg-white/15" aria-hidden />}
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 bg-ink font-mono font-bold ${lane.ring}`}>
                  <span className="sr-only">Week </span>
                  {w.week}
                </span>
                <div className="min-w-0 pt-1">
                  <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold">
                    {w.title}
                    {certs.map((t) => (
                      <span key={t} className="rounded border border-white/20 px-1.5 py-0.5 font-mono text-[10px] font-normal text-dim">{t}</span>
                    ))}
                  </h3>
                  <p className="mt-0.5 text-sm text-dim">
                    <span className="sr-only">{lane.label}: </span>
                    {w.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-6 font-mono text-xs text-dim">
        CKA, CKAD and Security+ are credentials owned by their respective organizations. Five Nines is not affiliated with or endorsed by them.
      </p>
    </section>
  );
}

export function Labs() {
  const phases = [
    ["Deploy", "Bring up a live UDP service with Docker Compose, plus Prometheus and Grafana."],
    ["Break", "Ramp simulated players until tick time climbs and packets drop. Find the limit."],
    ["Defend", "Run non-root, drop capabilities, rate-limit, lock down ports. Prove it with data."],
  ];
  return (
    <section id="labs" className="border-t border-white/10 bg-black/20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHead kicker="Applied labs" title="Learn on services that push back.">
            Multiplayer game servers are one of the toughest, most honest benchmarks in infrastructure: spiky load,
            strict latency and a hostile internet. We use them as labs for deployment, load testing, telemetry and
            defense. It's production engineering, not gaming.
          </SectionHead>
          <ul className="space-y-4">
            {phases.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80} className="flex gap-4">
                <span className="mt-0.5 font-mono text-sm font-bold text-phos">0{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="text-sm text-dim">{d}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 text-sm text-dim">
            Safety first: tools target only our own lab stack. We never test University or third-party systems.
          </p>
        </div>

        <div className="space-y-6">
        <Reveal className="overflow-hidden rounded-xl glass font-mono text-[13px] shadow-xl shadow-black/40">
          <div className="border-b border-white/10 bg-white/5 px-4 py-2.5 text-xs text-dim">labs/lab-01-containerized-game-server</div>
          <pre className="overflow-x-auto p-4 leading-relaxed text-text">
{`# 1. deploy
docker compose up -d --build

# 2. watch it in Grafana
open http://localhost:3000

# 3. break it
docker compose --profile loadtest run --rm loadtest \\
  --clients 500 --pps 30 --duration 30

# 4. defend it
docker compose -f docker-compose.yml \\
  -f docker-compose.hardened.yml up -d --build`}
          </pre>
        </Reveal>
        <Reveal delay={120}><LabDashboard /></Reveal>
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="border-t border-white/10 bg-black/20">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead kicker="Leadership" title="Five officer seats. Three are open.">
          We're forming the founding Executive Board and looking for a Computer Science faculty advisor.
        </SectionHead>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {officers.map((o, i) => {
            const open = o.status === "Open";
            return (
              <Reveal key={o.role} delay={(i % 3) * 80} className="rounded-xl glass p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold">{o.role}</h3>
                  <span className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] ${open ? "border-amber/40 text-amber" : "border-phos/40 text-phos"}`}>
                    {o.status.toUpperCase()}
                  </span>
                </div>
                <p className="mt-2 text-sm text-dim">{o.focus}</p>
              </Reveal>
            );
          })}
          <Reveal delay={160} className="rounded-xl border border-dashed border-white/20 bg-black/20 p-5">
            <h3 className="font-semibold">Faculty advisor</h3>
            <p className="mt-2 text-sm text-dim">A GSU Computer Science faculty member to guide the organization. Light time commitment, real student impact.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
      <SectionHead kicker="FAQ" title="Questions, answered." />
      <div className="divide-y divide-line rounded-xl glass">
        {faq.map((f) => (
          <details key={f.q} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {f.q}
              <span className="font-mono text-phos transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-dim">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
