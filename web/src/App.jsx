import Background from "./components/Background";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Join from "./components/Join";
import Footer from "./components/Footer";
import MobileJoin from "./components/MobileJoin";
import { useEffect } from "react";
import { Stats, Mission, Tracks, Roadmap, Labs, Fit, Team, Faq } from "./components/Sections";

// Chromium supports SVG filters inside backdrop-filter; others get plain frosted glass.
// Skipped on touch devices, where the extra filter cost is not worth it.
if (
  typeof document !== "undefined" &&
  navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium") &&
  window.matchMedia?.("(hover: hover) and (pointer: fine)").matches
) {
  document.documentElement.classList.add("warp");
}

export default function App() {
  // Cursor-following sheen on glass surfaces.
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".glass");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
        <filter id="lg-warp" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.016" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="46" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <a href="#mission" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-phos focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Background />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Mission />
        <Tracks />
        <Roadmap />
        <Labs />
        <Fit />
        <Team />
        <Join />
        <Faq />
      </main>
      <Footer />
      <MobileJoin />
    </>
  );
}
