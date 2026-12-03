import { useEffect, useState } from "react";

const links = [
  ["Mission", "#mission"],
  ["Tracks", "#tracks"],
  ["Roadmap", "#roadmap"],
  ["Labs", "#labs"],
  ["Team", "#team"],
  ["FAQ", "#faq"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the section currently crossing the upper part of the screen.
  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const el of document.querySelectorAll("main > section[id]")) {
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = `#${el.id}`;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 glass-bar">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-mono text-sm font-bold tracking-tight text-phos" aria-label="Five Nines home">
          99.999<span className="text-dim">%</span>
          <span className="ml-2 hidden text-xs font-medium tracking-[0.2em] text-text sm:inline">FIVE NINES</span>
        </a>

        <ul className="hidden items-center gap-6 text-sm text-dim md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} aria-current={active === href ? "true" : undefined} className={`transition hover:text-text ${active === href ? "text-phos" : ""}`}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#join" className="rounded-md bg-phos px-3.5 py-1.5 font-semibold text-ink transition hover:brightness-110">
              Join
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3 md:hidden">
          {!open && (
            <a href="#join" className="rounded-md bg-phos px-4 py-1.5 text-sm font-semibold text-ink transition hover:brightness-110">
              Join
            </a>
          )}
          <button
            className="rounded-md border border-white/15 bg-white/5 p-2 text-dim"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="glass-bar px-5 py-3 md:hidden">
          {[...links, ["Join", "#join"]].map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className={href === "#join" ? "mt-2 block rounded-md bg-phos py-2.5 text-center text-sm font-semibold text-ink" : "block py-2.5 text-sm text-dim hover:text-text"}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
