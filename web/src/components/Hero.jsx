import Terminal from "./Terminal";
import { config } from "../config";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      <div className="hero-bg absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 font-mono text-xs text-dim">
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
          <a href="#tracks" className="w-full rounded-lg border border-white/20 bg-white/5 px-6 py-3 backdrop-blur-md text-center font-medium text-text transition hover:border-phos/50 sm:w-auto">
            Explore the tracks
          </a>
        </div>

        <Terminal />
      </div>
    </section>
  );
}
