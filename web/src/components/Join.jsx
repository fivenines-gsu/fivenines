import { useState } from "react";
import Reveal from "./Reveal";
import { config } from "../config";

const interests = [
  "Founding co-founder / member",
  "Founding officer: VP of DevSecOps",
  "Founding officer: VP of AI Infrastructure",
  "Founding officer: Treasurer",
  "Founding officer: Director of Community & Labs",
  "Faculty advisor (GSU CS)",
  "Just keep me posted",
];

export default function Join() {
  const [f, setF] = useState({ name: "", email: "", interest: interests[0], note: "" });
  const [status, setStatus] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  function submit(e) {
    e.preventDefault();
    if (!config.contactEmail) {
      setStatus("not-configured");
      return;
    }
    const body = [
      `Name: ${f.name}`,
      `GSU email: ${f.email}`,
      `Interested in: ${f.interest}`,
      "",
      f.note,
    ].join("\n");
    window.location.href = `mailto:${config.contactEmail}?subject=${encodeURIComponent(
      "Five Nines interest: " + f.interest
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  const input =
    "w-full rounded-lg border border-line bg-ink px-3.5 py-2.5 text-sm text-text outline-none transition placeholder:text-dim/60 focus:border-phos/60";

  return (
    <section id="join" className="border-t border-line bg-panel/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-phos">Join</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Help us launch in {config.term}.</h2>
          <p className="mt-4 text-lg text-dim">
            We need at least five enrolled GSU students to register, plus founding officers and a faculty advisor. No
            experience required for general membership.
          </p>
          <ul className="mt-6 space-y-2 font-mono text-sm">
            {["Shape the club from day one", "Ship real projects to your portfolio", "Open to every GSU major and year"].map((t) => (
              <li key={t} className="flex gap-2"><span className="text-phos">▸</span>{t}</li>
            ))}
          </ul>
          {config.interestFormUrl && (
            <a href={config.interestFormUrl} className="mt-6 inline-block font-medium text-phos underline underline-offset-4" target="_blank" rel="noreferrer">
              Prefer a form? Open the interest form →
            </a>
          )}
        </Reveal>

        <Reveal delay={100} className="lg:col-span-3">
          <form onSubmit={submit} className="space-y-4 rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-dim">Name</span>
                <input required className={input} value={f.name} onChange={set("name")} placeholder="Panther Pat" autoComplete="name" />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-dim">GSU email</span>
                <input required type="email" className={input} value={f.email} onChange={set("email")} placeholder="you@student.gsu.edu" autoComplete="email" />
              </label>
            </div>
            <label className="block text-sm">
              <span className="mb-1.5 block text-dim">I'm interested in</span>
              <select className={input} value={f.interest} onChange={set("interest")}>
                {interests.map((i) => <option key={i}>{i}</option>)}
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block text-dim">Anything we should know? (optional)</span>
              <textarea rows={4} className={input} value={f.note} onChange={set("note")} placeholder="Experience, goals, what you want to build..." />
            </label>
            <button type="submit" className="w-full rounded-lg bg-phos px-6 py-3 font-semibold text-ink transition hover:brightness-110">
              Send interest
            </button>
            <div aria-live="polite" className="min-h-5 text-sm">
              {status === "sent" && <p className="text-phos">Your email app should open with a pre-filled message. Just hit send.</p>}
              {status === "not-configured" && (
                <p className="text-amber">Contact email isn't configured yet. Set VITE_CONTACT_EMAIL in web/.env and rebuild.</p>
              )}
            </div>
            <p className="text-xs text-dim">Opens your email app; nothing is stored on this site.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
