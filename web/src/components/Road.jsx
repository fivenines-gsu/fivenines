// Winding-road view of one roadmap phase: horizontal on wide screens, vertical below that.

// Smooth path through the points; `axis` is the direction of travel.
function curve(pts, axis) {
  return pts.slice(1).reduce((d, [x, y], i) => {
    const [px, py] = pts[i];
    const c = axis === "x" ? [(px + x) / 2, py, (px + x) / 2, y] : [px, (py + y) / 2, x, (py + y) / 2];
    return `${d} C ${c.join(" ")} ${x} ${y}`;
  }, `M ${pts[0].join(" ")}`);
}

function Asphalt({ d, width, w, h }) {
  const line = { d, fill: "none", vectorEffect: "non-scaling-stroke" };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
      <path {...line} stroke="rgba(255,255,255,0.22)" strokeWidth={width + 3} />
      <path {...line} stroke="#1b242d" strokeWidth={width} />
      <path {...line} stroke="rgba(255,255,255,0.65)" strokeWidth="2" strokeDasharray="10 10" />
    </svg>
  );
}

// One line-drawn symbol per week, 24x24.
const icons = {
  1: "M4 17l6-5-6-5M12 19h8", // terminal
  2: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9", // container
  3: "M12 3v6M5 21v-4h14v4M12 9v12M9 3h6v6H9z", // network
  4: "M12 2l8.5 5v10L12 22l-8.5-5V7zM12 8a4 4 0 100 8 4 4 0 000-8z", // cluster
  5: "M15 4a5 5 0 11-4.6 7L3 18.5V21h4v-3h3v-3l1.4-1.4M16 8h.01", // key
  6: "M3 12h4l3-8 4 16 3-8h4", // pulse
  7: "M7 18a5 5 0 01-.5-9.97A6 6 0 0118 9.5a4.25 4.25 0 01-.5 8.5z", // cloud
  8: "M12 3l8 3v6c0 5-3.500 7.7-8 9-4.5-1.3-8-4-8-9V6z", // shield
  9: "M6 11h12v10H6zM8 11V7a4 4 0 018 0v4", // lock
  10: "M10 4a6 6 0 100 12 6 6 0 000-12zM15 15l6 6", // magnifier
  11: "M20 11a8 8 0 00-14.5-4M4 4v4h4M4 13a8 8 0 0014.5 4M20 20v-4h-4", // recovery loop
  12: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4", // chip
  13: "M4 4l12 12M14 18l4-4M17 17l3 3M20 4L8 16M6 14l4 4M7 17l-3 3", // crossed swords
  14: "M8 4h8v5a4 4 0 01-8 0zM8 6H4a4 4 0 004 5M16 6h4a4 4 0 01-4 5M12 13v4M8 21h8M9 17h6v4H9z", // trophy
};

function Symbol({ week, lane }) {
  return (
    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-white/5 ${lane.ring}`} aria-hidden>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={icons[week]} />
      </svg>
    </span>
  );
}

function Pin({ week, lane }) {
  return (
    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] bg-ink font-mono text-lg font-bold shadow-lg shadow-black/50 ${lane.ring}`}>
      <span className="sr-only">Week </span>
      {week}
    </span>
  );
}

function Info({ w, lane, certs }) {
  return (
    <>
      <h3 className="text-sm font-semibold leading-snug">{w.title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-dim">
        <span className="sr-only">{lane.label}: </span>
        {w.desc}
      </p>
      {certs.length > 0 && <p className="mt-1 font-mono text-[10px] text-dim">{certs.join(" · ")}</p>}
    </>
  );
}

const H = 480;
const high = 210;
const low = 270;

function Wide({ items }) {
  const n = items.length;
  const pts = items.map((_, i) => [((i + 0.5) / n) * 1000, i % 2 ? low : high]);
  const d = curve([[0, low], ...pts, [1000, n % 2 ? low : high]], "x");
  return (
    <div className="relative hidden lg:block" style={{ height: H }}>
      <Asphalt d={d} width={34} w={1000} h={H} />
      <ol>
        {items.map(({ w, lane, certs }, i) => {
          const above = i % 2 === 0;
          const pole = <span className={`h-8 w-0.5 shrink-0 ${lane.dot}`} aria-hidden />;
          return (
            <li
              key={w.week}
              className={`absolute flex items-center px-1.5 text-center ${above ? "flex-col-reverse" : "flex-col"}`}
              style={{ left: `${(i / n) * 100}%`, width: `${100 / n}%`, ...(above ? { bottom: H - high } : { top: low }) }}
            >
              {pole}
              <Pin week={w.week} lane={lane} />
              <div className={`max-w-[14rem] ${above ? "mb-2" : "mt-2"}`}>
                <Info w={w} lane={lane} certs={certs} />
              </div>
              <span
                className="absolute left-1/2 -translate-x-1/2"
                style={above ? { top: "calc(100% + 3rem)" } : { bottom: "calc(100% + 3rem)" }}
              >
                <Symbol week={w.week} lane={lane} />
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const ROW = 128;

function Tall({ items }) {
  const h = items.length * ROW;
  const pts = items.map((_, i) => [i % 2 ? 52 : 28, i * ROW + ROW / 2]);
  const d = curve([[40, 0], ...pts, [40, h]], "y");
  return (
    <div className="relative lg:hidden">
      <div className="absolute inset-y-0 left-0 w-20">
        <Asphalt d={d} width={22} w={80} h={h} />
      </div>
      <ol>
        {items.map(({ w, lane, certs }, i) => (
          <li key={w.week} className="relative flex items-center" style={{ height: ROW }}>
            <span className="absolute -translate-x-1/2" style={{ left: pts[i][0] }}>
              <Pin week={w.week} lane={lane} />
            </span>
            <div className="ml-24 min-w-0 flex-1 pr-3">
              <Info w={w} lane={lane} certs={certs} />
            </div>
            <Symbol week={w.week} lane={lane} />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Road({ items }) {
  return (
    <>
      <Wide items={items} />
      <Tall items={items} />
    </>
  );
}
