import { useEffect, useState } from "react";

// Floating "Join" pill for phones: appears after the hero, hides while the Join section is on screen.
export default function MobileJoin() {
  const [pastHero, setPastHero] = useState(false);
  const [atJoin, setAtJoin] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = document.getElementById("join");
    const io = el && new IntersectionObserver(([e]) => setAtJoin(e.isIntersecting), { threshold: 0.1 });
    io?.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const show = pastHero && !atJoin;
  return (
    <a
      href="#join"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`glass fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-full px-6 py-3 text-sm font-semibold text-phos transition duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      Join Five Nines →
    </a>
  );
}
