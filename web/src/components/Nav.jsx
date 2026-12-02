import { useState } from "react";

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
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-mono text-sm font-bold tracking-tight text-phos" aria-label="Five Nines home">
          99.999<span className="text-dim">%</span>
          <span className="ml-2 hidden text-xs font-medium tracking-[0.2em] text-text sm:inline">FIVE NINES</span>
        </a>

        <ul className="hidden items-center gap-6 text-sm text-dim md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="transition hover:text-text">{label}</a>
            </li>
          ))}
          <li>
            <a href="#join" className="rounded-md bg-phos px-3.5 py-1.5 font-semibold text-ink transition hover:brightness-110">
              Join
            </a>
          </li>
        </ul>

        <button
          className="rounded-md border border-line p-2 text-dim md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <ul className="border-t border-line bg-ink px-5 py-3 md:hidden">
          {[...links, ["Join", "#join"]].map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block py-2.5 text-sm text-dim hover:text-text">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
