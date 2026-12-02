import Background from "./components/Background";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Join from "./components/Join";
import Footer from "./components/Footer";
import { Stats, Mission, Tracks, Roadmap, Labs, Fit, Team, Faq } from "./components/Sections";

// Chromium supports SVG filters inside backdrop-filter; others get plain frosted glass.
if (typeof document !== "undefined" && navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium")) {
  document.documentElement.classList.add("warp");
}

export default function App() {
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
    </>
  );
}
