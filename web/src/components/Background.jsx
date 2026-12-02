import { useEffect, useRef } from "react";

// Fixed, full-page animated backdrop.
// Passive: soft colour blobs drift on slow Lissajous orbits.
// Interactive: blobs are pushed away from the cursor and spring back,
// and a light follows the pointer, brightening as it moves faster.
const COLORS = [
  [61, 255, 143],
  [77, 225, 255],
  [31, 158, 88],
  [90, 120, 255],
  [61, 255, 190],
  [77, 160, 255],
  [120, 90, 255],
];

export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const SCALE = window.innerWidth < 768 ? 0.3 : 0.5; // low-res draw; gradients are smooth anyway

    let w = 0, h = 0, raf = 0, last = 0, t = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, speed: 0, active: false };

    const blobs = COLORS.map((c, i) => ({
      c,
      ax: 0.5 + 0.35 * Math.cos(i * 2.4),
      ay: 0.5 + 0.35 * Math.sin(i * 1.7),
      fx: 0.05 + (i % 4) * 0.018,
      fy: 0.04 + ((i + 2) % 5) * 0.014,
      px: i * 1.3,
      py: i * 0.9,
      r: 0.28 + (i % 3) * 0.07,
      x: 0, y: 0, vx: 0, vy: 0,
    }));

    function resize() {
      w = Math.round(window.innerWidth * SCALE);
      h = Math.round(window.innerHeight * SCALE);
      canvas.width = w;
      canvas.height = h;
      blobs.forEach((b) => { b.x = b.ax * w; b.y = b.ay * h; });
      draw();
    }

    function draw() {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#06080a";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const m = Math.min(w, h);
      const scroll = (window.scrollY || 0) * SCALE * 0.12;

      for (const b of blobs) {
        const r = b.r * Math.max(w, h) * 0.55;
        const y = b.y - scroll;
        const g = ctx.createRadialGradient(b.x, y, 0, b.x, y, r);
        g.addColorStop(0, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},0.30)`);
        g.addColorStop(0.5, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},0.10)`);
        g.addColorStop(1, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(b.x - r, y - r, r * 2, r * 2);
      }

      if (mouse.active) {
        const r = m * (0.32 + Math.min(mouse.speed, 40) * 0.006);
        const a = 0.2 + Math.min(mouse.speed, 40) * 0.006;
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, r);
        g.addColorStop(0, `rgba(150,255,210,${a})`);
        g.addColorStop(0.4, `rgba(77,225,255,${a * 0.4})`);
        g.addColorStop(1, "rgba(77,225,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - r, mouse.y - r, r * 2, r * 2);
      }
    }

    function step(now) {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
      last = now;
      t += dt;

      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 8);
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 8);
      mouse.speed *= Math.pow(0.02, dt);

      const reach = Math.min(w, h) * 0.45;
      for (const b of blobs) {
        const hx = (b.ax + 0.22 * Math.sin(t * b.fx * 6.28 + b.px)) * w;
        const hy = (b.ay + 0.22 * Math.cos(t * b.fy * 6.28 + b.py)) * h;
        let fx = (hx - b.x) * 3.2;
        let fy = (hy - b.y) * 3.2;
        if (mouse.active) {
          const dx = b.x - mouse.x;
          const dy = b.y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < reach * 1.6) {
            const k = (1 - d / (reach * 1.6)) * (900 + mouse.speed * 40);
            fx += (dx / d) * k;
            fy += (dy / d) * k;
          }
        }
        b.vx = (b.vx + fx * dt) * Math.pow(0.08, dt);
        b.vy = (b.vy + fy * dt) * Math.pow(0.08, dt);
        b.x += b.vx * dt;
        b.y += b.vy * dt;
      }
      draw();
      raf = requestAnimationFrame(step);
    }

    function onMove(e) {
      const x = e.clientX * SCALE;
      const y = e.clientY * SCALE;
      if (!mouse.active) { mouse.x = x; mouse.y = y; }
      mouse.speed = Math.max(mouse.speed, Math.hypot(x - mouse.tx, y - mouse.ty));
      mouse.tx = x;
      mouse.ty = y;
      mouse.active = true;
    }
    function onLeave() { mouse.active = false; }
    function onVisibility() {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) { last = performance.now(); raf = requestAnimationFrame(step); }
    }

    resize();
    window.addEventListener("resize", resize);
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVisibility);
      last = performance.now();
      raf = requestAnimationFrame(step);
    } else {
      window.addEventListener("scroll", draw, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", draw);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
