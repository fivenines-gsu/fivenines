import { useEffect, useRef, useState } from "react";

// Animates every run of digits in `text` from 0 up to its value once scrolled into view.
export default function CountUp({ text, className = "" }) {
  const ref = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1100);
        setP(1 - Math.pow(1 - t, 3));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const parts = text.split(/(\d+)/);
  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={text}>
      {parts.map((s, i) => (/^\d+$/.test(s) ? Math.round(Number(s) * p) : s))}
    </span>
  );
}
