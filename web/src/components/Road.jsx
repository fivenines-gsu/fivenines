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
            <div className="ml-24 min-w-0">
              <Info w={w} lane={lane} certs={certs} />
            </div>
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
