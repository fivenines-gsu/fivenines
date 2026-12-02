import Background from "./components/Background";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Join from "./components/Join";
import Footer from "./components/Footer";
import { Stats, Mission, Tracks, Roadmap, Labs, Fit, Team, Faq } from "./components/Sections";

export default function App() {
  return (
    <>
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
