import styles from "./signal-ring.module.css";

type NodeId = "a1" | "a2" | "a3" | "banned";
type Pt = { x: number; y: number };
type Rect = { x: number; y: number; w: number; h: number };

type Layout = {
  w: number;
  h: number;
  font: number;
  pill: { w: number; h: number; center: boolean };
  sources: { label: string; x: number; y: number; ax: number; ay: number }[];
  nodes: Record<NodeId, Pt>;
  signals: { from: number; to: Exclude<NodeId, "banned"> }[];
  links: { a: NodeId; b: NodeId; label: string; lx: number; ly: number }[];
  bannedLabel: Pt;
  hull: { cx: number; cy: number; rx: number; ry: number; lx: number; ly: number };
  badges: { node: Exclude<NodeId, "banned">; text: string; x: number; y: number }[];
  dots: { x0: number; x1: number; y0: number; y1: number; n: number; seed: number };
};

const desktop: Layout = {
  w: 1000,
  h: 420,
  font: 14,
  pill: { w: 124, h: 34, center: false },
  sources: [
    { label: "Stream", x: 20, y: 60, ax: 144, ay: 77 },
    { label: "Your app", x: 20, y: 145, ax: 144, ay: 162 },
    { label: "Fingerprint", x: 20, y: 230, ax: 144, ay: 247 },
    { label: "Hive", x: 20, y: 315, ax: 144, ay: 332 },
  ],
  nodes: {
    a1: { x: 470, y: 105 },
    a2: { x: 505, y: 320 },
    a3: { x: 640, y: 215 },
    banned: { x: 850, y: 140 },
  },
  signals: [
    { from: 0, to: "a1" },
    { from: 1, to: "a1" },
    { from: 2, to: "a3" },
    { from: 3, to: "a2" },
  ],
  links: [
    { a: "a1", b: "a3", label: "Same device", lx: 578, ly: 150 },
    { a: "a2", b: "a3", label: "Same payout card", lx: 600, ly: 284 },
    { a: "a3", b: "banned", label: "Banned device", lx: 735, ly: 163 },
  ],
  bannedLabel: { x: 850, y: 112 },
  hull: { cx: 548, cy: 212, rx: 150, ry: 158, lx: 548, ly: 404 },
  badges: [
    { node: "a1", text: "Messaging paused · 7 days", x: 488, y: 50 },
    { node: "a3", text: "Suspension awaiting review", x: 660, y: 238 },
    { node: "a2", text: "New account suspended", x: 400, y: 340 },
  ],
  dots: { x0: 240, x1: 990, y0: 18, y1: 412, n: 46, seed: 7 },
};

const mobile: Layout = {
  w: 360,
  h: 520,
  font: 13,
  pill: { w: 84, h: 30, center: true },
  sources: [
    { label: "Stream", x: 0, y: 0, ax: 42, ay: 30 },
    { label: "Your app", x: 92, y: 0, ax: 134, ay: 30 },
    { label: "Fingerprint", x: 184, y: 0, ax: 226, ay: 30 },
    { label: "Hive", x: 276, y: 0, ax: 318, ay: 30 },
  ],
  nodes: {
    a1: { x: 90, y: 170 },
    a2: { x: 270, y: 190 },
    a3: { x: 180, y: 300 },
    banned: { x: 180, y: 462 },
  },
  signals: [
    { from: 0, to: "a1" },
    { from: 1, to: "a1" },
    { from: 2, to: "a2" },
    { from: 3, to: "a3" },
  ],
  links: [
    { a: "a1", b: "a3", label: "Same device", lx: 112, ly: 252 },
    { a: "a2", b: "a3", label: "Same card", lx: 242, ly: 252 },
    { a: "a3", b: "banned", label: "Banned device", lx: 180, ly: 410 },
  ],
  bannedLabel: { x: 180, y: 497 },
  hull: { cx: 180, cy: 236, rx: 152, ry: 106, lx: 180, ly: 362 },
  badges: [
    { node: "a1", text: "Paused · 7 days", x: 104, y: 152 },
    { node: "a2", text: "Suspended", x: 262, y: 206 },
    { node: "a3", text: "Awaiting review", x: 196, y: 286 },
  ],
  dots: { x0: 12, x1: 348, y0: 52, y1: 515, n: 24, seed: 11 },
};

function badgeRect(text: string, x: number, y: number, font: number): Rect {
  return { x, y, w: Math.round(text.length * font * 0.58 + 22), h: font + 14 };
}
function labelRect(text: string, cx: number, cy: number, font: number): Rect {
  const w = Math.round(text.length * (font - 1) * 0.58 + 14);
  return { x: cx - w / 2, y: cy - (font + 6) / 2, w, h: font + 6 };
}
function inside(p: Pt, r: Rect, pad: number) {
  return (
    p.x > r.x - pad && p.x < r.x + r.w + pad && p.y > r.y - pad && p.y < r.y + r.h + pad
  );
}

/** Deterministic background accounts that stay clear of the story. */
function backgroundDots(l: Layout): Pt[] {
  let s = l.dots.seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const blocks: Rect[] = [
    ...l.badges.map((b) => badgeRect(b.text, b.x, b.y, l.font)),
    ...l.links.map((k) => labelRect(k.label, k.lx, k.ly, l.font)),
    ...l.sources.map((src) => ({ x: src.x, y: src.y, w: l.pill.w, h: l.pill.h })),
    labelRect("Banned account", l.bannedLabel.x, l.bannedLabel.y, l.font),
    labelRect("One person · three accounts", l.hull.lx, l.hull.ly, l.font),
  ];
  const out: Pt[] = [];
  let tries = 0;
  while (out.length < l.dots.n && tries < 4000) {
    tries++;
    const p = {
      x: l.dots.x0 + rand() * (l.dots.x1 - l.dots.x0),
      y: l.dots.y0 + rand() * (l.dots.y1 - l.dots.y0),
    };
    const { cx, cy, rx, ry } = l.hull;
    if (((p.x - cx) / (rx + 14)) ** 2 + ((p.y - cy) / (ry + 14)) ** 2 < 1) continue;
    if (Object.values(l.nodes).some((n) => Math.hypot(n.x - p.x, n.y - p.y) < 30)) continue;
    if (blocks.some((r) => inside(p, r, 10))) continue;
    if (out.some((o) => Math.hypot(o.x - p.x, o.y - p.y) < 34)) continue;
    out.push(p);
  }
  return out;
}

function Scene({ l, className }: { l: Layout; className: string }) {
  const f = l.font;
  const dots = backgroundDots(l);
  const a = styles.anim;

  return (
    <svg
      viewBox={`0 0 ${l.w} ${l.h}`}
      className={className}
      role="img"
      aria-label="Signals from Stream, your app, Fingerprint, and Hive flag three new accounts. Veras links them by a shared device and payout card to a banned account, then pauses messaging on one, suspends another, and holds the third suspension for a reviewer."
      fontFamily="inherit"
    >
      {/* Everyone else on the platform */}
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={4.5} fill="#e2dfdb" />
      ))}

      {/* 01 Catch: signals arrive from each tool */}
      {l.signals.map((s, i) => {
        const src = l.sources[s.from];
        const n = l.nodes[s.to];
        return (
          <line
            key={i}
            x1={src.ax}
            y1={src.ay}
            x2={n.x}
            y2={n.y}
            pathLength={1}
            stroke="#c9b48a"
            strokeWidth={1.5}
            className={`${a} ${styles.sig}`}
            style={{ animationDelay: `${i * 0.45}s` }}
          />
        );
      })}
      {l.sources.map((src) => (
        <g key={src.label}>
          <rect
            x={src.x}
            y={src.y}
            width={l.pill.w}
            height={l.pill.h}
            rx={8}
            fill="#ffffff"
            stroke="#e7e5e4"
          />
          <text
            x={l.pill.center ? src.x + l.pill.w / 2 : src.x + 14}
            y={src.y + l.pill.h / 2 + 4.5}
            textAnchor={l.pill.center ? "middle" : "start"}
            fontSize={l.pill.center ? 12 : 13}
            fontWeight={600}
            fill="#57534e"
          >
            {src.label}
          </text>
        </g>
      ))}

      {/* 02 Identify: linked accounts, one person */}
      <ellipse
        cx={l.hull.cx}
        cy={l.hull.cy}
        rx={l.hull.rx}
        ry={l.hull.ry}
        fill="rgba(29,97,70,0.05)"
        stroke="#1d6146"
        strokeOpacity={0.35}
        strokeDasharray="4 6"
        className={`${a} ${styles.hull}`}
      />
      {l.links.map((k, i) => {
        const p = l.nodes[k.a];
        const q = l.nodes[k.b];
        const r = labelRect(k.label, k.lx, k.ly, f);
        const delay = { animationDelay: `${i * 0.5}s` };
        return (
          <g key={k.label}>
            <line
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              pathLength={1}
              stroke="#1d6146"
              strokeWidth={2}
              className={`${a} ${styles.link}`}
              style={delay}
            />
            <g className={`${a} ${styles.linkLabel}`} style={delay}>
              <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={r.h / 2} fill="#fbfaf7" stroke="#d6e3da" />
              <text x={k.lx} y={k.ly + (f - 1) * 0.35} textAnchor="middle" fontSize={f - 1} fill="#1d6146">
                {k.label}
              </text>
            </g>
          </g>
        );
      })}

      {(() => {
        const r = labelRect("One person · three accounts", l.hull.lx, l.hull.ly, f);
        return (
          <rect
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            rx={r.h / 2}
            fill="#ffffff"
            className={`${a} ${styles.hull}`}
          />
        );
      })()}
      <text
        x={l.hull.lx}
        y={l.hull.ly + 4}
        textAnchor="middle"
        fontSize={f - 1}
        fontWeight={600}
        fill="#1d6146"
        className={`${a} ${styles.hull}`}
      >
        One person · three accounts
      </text>

      {/* The banned account they all trace back to */}
      <circle cx={l.nodes.banned.x} cy={l.nodes.banned.y} r={13} fill="#1c1917" />
      <path
        d={`M${l.nodes.banned.x - 4.5} ${l.nodes.banned.y - 4.5} l9 9 M${l.nodes.banned.x + 4.5} ${l.nodes.banned.y - 4.5} l-9 9`}
        stroke="#fbfaf7"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <text
        x={l.bannedLabel.x}
        y={l.bannedLabel.y + 4}
        textAnchor="middle"
        fontSize={f - 1}
        fill="#57534e"
      >
        Banned account
      </text>

      {/* The three new accounts: neutral, then flagged */}
      {(["a1", "a2", "a3"] as const).map((id, i) => {
        const n = l.nodes[id];
        const delay = { animationDelay: `${[0.45, 0.9, 1.35][i]}s` };
        return (
          <g key={id}>
            <circle cx={n.x} cy={n.y} r={9} fill="#d6d3d1" />
            <circle
              cx={n.x}
              cy={n.y}
              r={16}
              fill="none"
              stroke="#f59e0b"
              strokeOpacity={0.35}
              strokeWidth={6}
              className={`${a} ${styles.flag}`}
              style={delay}
            />
            <circle cx={n.x} cy={n.y} r={9} fill="#f59e0b" className={`${a} ${styles.flag}`} style={delay} />
          </g>
        );
      })}

      {/* 03 Enforce: proportional actions in the customer's app */}
      {l.badges.map((b, i) => {
        const r = badgeRect(b.text, b.x, b.y, f);
        return (
          <g
            key={b.node}
            className={`${a} ${styles.pop}`}
            style={{ animationDelay: `${i * 0.4}s` }}
          >
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={7} fill="#14231c" />
            <text x={r.x + 11} y={r.y + r.h / 2 + f * 0.35} fontSize={f} fontWeight={600} fill="#f4f1ea">
              {b.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const steps = [
  ["01", "Catch", "Signals from every tool", styles.step1],
  ["02", "Identify", "Linked to a banned account", styles.step2],
  ["03", "Enforce", "Actions that fit the offense", styles.step3],
] as const;

/** Hero visual: one sample case, from signals to linked accounts to enforcement. */
export function SignalRing() {
  return (
    <figure className="m-0 rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-[0_1px_2px_rgba(28,25,23,0.04)] sm:p-6">
      <ol className="m-0 grid list-none grid-cols-3 gap-2 p-0">
        {steps.map(([num, title, sub, cls]) => (
          <li
            key={title}
            className={`${styles.anim} ${styles.step} ${cls} rounded-lg border px-3 py-2`}
          >
            <span className="block whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em]">
              <span className="hidden sm:inline">{num} · </span>
              {title}
            </span>
            <span className="mt-0.5 hidden text-[13px] sm:block">{sub}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5">
        <Scene l={desktop} className="hidden h-auto w-full sm:block" />
        <Scene l={mobile} className="block h-auto w-full sm:hidden" />
      </div>
      <figcaption className="mt-3 text-center text-xs text-stone-500">
        Sample case: three new accounts, one banned user. Illustrative data.
      </figcaption>
    </figure>
  );
}
