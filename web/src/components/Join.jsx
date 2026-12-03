import { useState } from "react";
import Reveal from "./Reveal";
import { config } from "../config";

const interests = [
  "Founding co-founder / member",
  "Founding officer: Head of Security",
  "Founding officer: Head of AI Systems",
  "Founding officer: Head of Community & Labs",
  "Faculty advisor (GSU CS)",
  "Just keep me posted",
];

export default function Join() {
  const [f, setF] = useState({ name: "", email: "", interest: interests[0], note: "", _gotcha: "" });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (f._gotcha) return; // honeypot
    if (config.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(config.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: f.name, email: f.email, interest: f.interest, note: f.note }),
        });
        setStatus(res.ok ? "done" : "error");
      } catch {
        setStatus("error");
      }
      return;
    }
    if (!config.contactEmail) {
      setStatus("not-configured");
      return;
    }
    const body = [`Name: ${f.name}`, `GSU email: ${f.email}`, `Interested in: ${f.interest}`, "", f.note].join("\n");
    window.location.href = `mailto:${config.contactEmail}?subject=${encodeURIComponent(
      "Five Nines interest: " + f.interest
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(config.contactEmail);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(config.contactEmail)}&su=${encodeURIComponent("Five Nines interest")}`;

  const input =
    "w-full rounded-lg border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-text outline-none transition placeholder:text-dim/60 focus:border-phos/60";

  return (
    <section id="join" className="border-t border-white/10 bg-black/20">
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
          {status === "done" ? (
            <div className="rounded-2xl glass p-8 text-center sm:p-12" role="status">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-phos/40 bg-phos/10 font-mono text-xl text-phos">✓</div>
              <h3 className="text-2xl font-bold">You're on the list.</h3>
              <p className="mt-3 text-dim">Thanks, {f.name.split(" ")[0] || "friend"}. We'll email you at {f.email} as we get closer to launch.</p>
            </div>
          ) : (
          <form onSubmit={submit} className="space-y-4 rounded-2xl glass p-6 sm:p-8">
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden value={f._gotcha} onChange={set("_gotcha")} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-dim">Name</span>
                <input required maxLength={100} className={input} value={f.name} onChange={set("name")} placeholder="Panther Pat" autoComplete="name" />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-dim">GSU email</span>
                <input required type="email" maxLength={254} className={input} value={f.email} onChange={set("email")} placeholder="you@student.gsu.edu" autoComplete="email" />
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
              <textarea rows={4} maxLength={2000} className={input} value={f.note} onChange={set("note")} placeholder="Experience, goals, what you want to build..." />
            </label>
            <button type="submit" className="w-full rounded-lg bg-phos px-6 py-3 font-semibold text-ink transition hover:brightness-110">
              {status === "sending" ? "Sending…" : "Send interest"}
            </button>
            <div aria-live="polite" className="min-h-5 text-sm">
              {status === "sent" && <p className="text-phos">Your email app should open with a pre-filled message. Just hit send.</p>}
              {status === "error" && (
                <p className="text-red">
                  That didn't go through. Email us directly at{" "}
                  <a className="underline" href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a>.
                </p>
              )}
              {status === "not-configured" && (
                <p className="text-amber">Contact email isn't configured yet. Set VITE_CONTACT_EMAIL in web/.env and rebuild.</p>
              )}
            </div>
            <p className="text-xs text-dim">
              {config.formEndpoint ? "We only use this to contact you about Five Nines." : "Opens your email app; nothing is stored on this site."}
              {config.contactEmail && (
                <>
                  {" "}Or email <span className="select-all text-text">{config.contactEmail}</span>{" "}
                  <button type="button" onClick={copyEmail} className="text-phos underline underline-offset-2">{copied ? "Copied" : "Copy"}</button>
                  {" · "}
                  <a className="text-phos underline underline-offset-2" href={gmailUrl} target="_blank" rel="noreferrer">Write in Gmail</a>
                </>
              )}
            </p>
          </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
