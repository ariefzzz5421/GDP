"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GAIDAR_2100, GOLDMAN_2050, GOLDMAN_2075, PWC_2050 } from "@/lib/data/projections";

const fmt = (bn: number) => (bn >= 1000 ? `$${(bn / 1000).toFixed(2)}T` : `$${Math.round(bn)}B`);

/** Value at a year: published points only; between them, geometric
 * interpolation clearly flagged as derived in the caption. */
function valueAt(row: (typeof PWC_2050)[number], year: number): number | null {
  const pts: [number, number][] = [];
  if (row.y2016) pts.push([2016, row.y2016]);
  if (row.y2030) pts.push([2030, row.y2030]);
  pts.push([2050, row.y2050]);
  if (year <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (year <= pts[i][0]) {
      const [y0, v0] = pts[i - 1];
      const [y1, v1] = pts[i];
      const t = (year - y0) / (y1 - y0);
      return v0 * Math.pow(v1 / v0, t);
    }
  }
  return pts[pts.length - 1][1];
}


const LINE_COLORS = ["#7fe3b1", "#63c9ee", "#f2c14e", "#ff8a7a", "#c39bff", "#7ae0d4", "#f28fc2", "#a8e063", "#ffb35c", "#8fb8ff"];
const LINE_ROWS = PWC_2050.filter((r) => r.y2016).sort((a, b) => b.y2050 - a.y2050).slice(0, 10);

type View = { y0: number; y1: number; v0: number; v1: number };
const FULL: View = { y0: 2016, y1: 2050, v0: 0, v1: 60000 };
const clampView = (v: View): View => {
  const ySpan = Math.min(34, Math.max(4, v.y1 - v.y0));
  const vSpan = Math.min(60000, Math.max(4000, v.v1 - v.v0));
  const y0 = Math.min(2050 - ySpan, Math.max(2016, v.y0));
  const v0 = Math.min(60000 - vSpan, Math.max(0, v.v0));
  return { y0, y1: y0 + ySpan, v0, v1: v0 + vSpan };
};
const niceTicks = (a: number, b: number, target = 5) => {
  const raw = (b - a) / target;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  const out: number[] = [];
  for (let t = Math.ceil(a / step) * step; t <= b + 1e-9; t += step) out.push(Math.round(t * 100) / 100);
  return out;
};

function ProjectionLines({ year, picked, toggle }: { year: number; picked: string[]; toggle: (c: string) => void }) {
  const W = 720, H = 340, PL = 8, PR = 64, PT = 18, PB = 30;
  const [view, setView] = useState<View>(FULL);
  const viewRef = useRef(view);
  viewRef.current = view;
  const svgRef = useRef<SVGSVGElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ mode: string; startView: View; startMid: { x: number; y: number }; startDist: number; moved: number; lastTap: number }>(
    { mode: "", startView: FULL, startMid: { x: 0, y: 0 }, startDist: 0, moved: 0, lastTap: 0 });
  const suppressClick = useRef(false);
  const zoomed = view.y1 - view.y0 < 33.9 || view.v1 - view.v0 < 59900;
  const x = (yr: number) => PL + ((yr - view.y0) / (view.y1 - view.y0)) * (W - PL - PR);
  const y = (v: number) => PT + (1 - (v - view.v0) / (view.v1 - view.v0)) * (H - PT - PB);
  const years = Array.from({ length: 35 }, (_, i) => 2016 + i);

  const toSvg = (clientX: number, clientY: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((clientX - r.left) / r.width) * W, y: ((clientY - r.top) / r.height) * H };
  };
  const zoomAt = (cx: number, cy: number, factor: number, base: View) => {
    const fx = Math.min(1, Math.max(0, (cx - PL) / (W - PL - PR)));
    const fy = Math.min(1, Math.max(0, (cy - PT) / (H - PT - PB)));
    const ySpan = (base.y1 - base.y0) / factor;
    const vSpan = (base.v1 - base.v0) / factor;
    const yAt = base.y0 + fx * (base.y1 - base.y0);
    const vAt = base.v1 - fy * (base.v1 - base.v0);
    return clampView({ y0: yAt - fx * ySpan, y1: yAt + (1 - fx) * ySpan, v0: vAt - (1 - fy) * vSpan, v1: vAt + fy * vSpan });
  };

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = toSvg(e.clientX, e.clientY);
      setView((v) => zoomAt(p.x, p.y, Math.exp(-e.deltaY * 0.0016), v));
    };
    const onTouchMove = (e: TouchEvent) => {
      const v = viewRef.current;
      if (e.touches.length > 1 || v.y1 - v.y0 < 33.9) e.preventDefault();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => { el.removeEventListener("wheel", onWheel); el.removeEventListener("touchmove", onTouchMove); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    const p = toSvg(e.clientX, e.clientY);
    pointers.current.set(e.pointerId, p);
    const pts = [...pointers.current.values()];
    const g = gesture.current;
    g.startView = viewRef.current;
    g.moved = 0;
    if (pts.length === 2) {
      g.mode = "pinch";
      g.startMid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      g.startDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      suppressClick.current = true;
    } else {
      g.mode = "drag";
      g.startMid = p;
    }
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    const p = toSvg(e.clientX, e.clientY);
    pointers.current.set(e.pointerId, p);
    const pts = [...pointers.current.values()];
    const g = gesture.current;
    if (g.mode === "pinch" && pts.length === 2) {
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      let next = zoomAt(g.startMid.x, g.startMid.y, dist / g.startDist, g.startView);
      const dxYr = ((mid.x - g.startMid.x) / (W - PL - PR)) * (next.y1 - next.y0);
      const dyV = ((mid.y - g.startMid.y) / (H - PT - PB)) * (next.v1 - next.v0);
      next = clampView({ y0: next.y0 - dxYr, y1: next.y1 - dxYr, v0: next.v0 + dyV, v1: next.v1 + dyV });
      setView(next);
    } else if (g.mode === "drag") {
      const dx = p.x - g.startMid.x, dy = p.y - g.startMid.y;
      g.moved = Math.max(g.moved, Math.hypot(dx, dy));
      const base = g.startView;
      if (base.y1 - base.y0 < 33.9 || base.v1 - base.v0 < 59900) {
        if (g.moved > 6) suppressClick.current = true;
        const dxYr = (dx / (W - PL - PR)) * (base.y1 - base.y0);
        const dyV = (dy / (H - PT - PB)) * (base.v1 - base.v0);
        setView(clampView({ y0: base.y0 - dxYr, y1: base.y1 - dxYr, v0: base.v0 + dyV, v1: base.v1 + dyV }));
      }
    }
  };
  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    const g = gesture.current;
    if (pointers.current.size === 0) {
      const now = Date.now();
      if (g.mode === "drag" && g.moved < 6) {
        if (now - g.lastTap < 320) { setView(FULL); suppressClick.current = true; g.lastTap = 0; }
        else g.lastTap = now;
      }
      g.mode = "";
      setTimeout(() => { suppressClick.current = false; }, 60);
    }
  };
  const guardedToggle = (code: string) => { if (!suppressClick.current) toggle(code); };

  return (
    <div className="projection-chart-wrap">
      {zoomed && (
        <button type="button" className="projection-zoom-reset" onClick={() => setView(FULL)}>
          Reset zoom
        </button>
      )}
    <svg ref={svgRef} className="projection-lines" viewBox={`0 0 ${W} ${H}`} role="img"
      style={{ touchAction: zoomed ? "none" : "pan-y" }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove}
      onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
      aria-label={`Projected GDP lines 2016 to 2050, flag markers at ${year}. Pinch or scroll to zoom, drag to pan when zoomed, double-tap to reset.`}>
      <defs>
        <clipPath id="projection-clip">
          <rect x={PL} y={PT - 8} width={W - PL - PR + 8} height={H - PT - PB + 8} />
        </clipPath>
      </defs>
      {niceTicks(view.v0, view.v1).map((v) => (
        <g key={v}>
          <line x1={PL} x2={W - PR + 8} y1={y(v)} y2={y(v)} className="projection-grid" />
          <text x={W - PR + 14} y={y(v) + 4} className="projection-axis">{v === 0 ? "0" : `$${+(v / 1000).toFixed(1)}T`}</text>
        </g>
      ))}
      {niceTicks(view.y0, view.y1, 4).map((yr) => (
        <text key={yr} x={Math.min(W - PR, Math.max(PL + 14, x(yr)))} y={H - 8} textAnchor="middle" className="projection-axis">{Math.round(yr)}</text>
      ))}
      <g clipPath="url(#projection-clip)">
      <line x1={x(year)} x2={x(year)} y1={PT - 6} y2={H - PB} className="projection-scrub-line" />
      {LINE_ROWS.map((r, i) => {
        const color = LINE_COLORS[i % LINE_COLORS.length];
        const active = picked.includes(r.code);
        const dim = picked.length > 0 && !active;
        const d = years.map((yr, j) => `${j ? "L" : "M"}${x(yr).toFixed(1)},${y(valueAt(r, yr) ?? 0).toFixed(1)}`).join(" ");
        const cx = x(year), cy = y(valueAt(r, year) ?? 0);
        const flagVisible = cx >= PL - 14 && cx <= W - PR + 14 && cy >= PT - 16 && cy <= H - PB + 6;
        return (
          <g key={r.code} className={dim ? "is-dim" : ""}>
            <path d={d} fill="none" stroke={color} strokeWidth={active ? 3.4 : 2}
              strokeLinejoin="round" strokeLinecap="round" className="projection-line"
              onClick={() => guardedToggle(r.code)}>
              <title>{r.name} — tap to highlight</title>
            </path>
            <path d={d} fill="none" stroke="transparent" strokeWidth={16} className="projection-line-hit"
              onClick={() => guardedToggle(r.code)} />
            {flagVisible && (
            <g className="projection-flag" transform={`translate(${cx},${cy})`} onClick={() => guardedToggle(r.code)}>
              <circle r={active ? 13 : 10.5} fill="#081426" stroke={color} strokeWidth={active ? 2.6 : 1.8} />
              <image href={`/flags/${r.iso2}.svg`} x={-8} y={-6} width={16} height={12} preserveAspectRatio="xMidYMid slice" />
              <title>{r.name} {year}: {fmt(valueAt(r, year) ?? 0)}</title>
            </g>
            )}
            {active && flagVisible && (
              <text x={cx > W - 190 ? cx - 16 : cx + 16} y={Math.max(PT + 4, cy - 14)}
                textAnchor={cx > W - 190 ? "end" : "start"} className="projection-line-label" fill={color}>
                {r.name} {fmt(valueAt(r, year) ?? 0)}
              </text>
            )}
          </g>
        );
      })}
      </g>
    </svg>
    </div>
  );
}

export default function ProjectionExplorer() {
  const [year, setYear] = useState(2050);
  const [picked, setPicked] = useState<string[]>(["CHN", "IND", "USA", "IDN"]);
  const rows = useMemo(
    () =>
      PWC_2050.map((r) => ({ ...r, value: valueAt(r, year) ?? 0 }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 15),
    [year],
  );
  const max = rows[0]?.value || 1;
  const toggle = (code: string) =>
    setPicked((p) => (p.includes(code) ? p.filter((c) => c !== code) : [...p.slice(-5), code]));

  return (
    <div className="projection-explorer">
      <div className="projection-year">
        <strong>{year}</strong>
        <input
          type="range"
          min={2016}
          max={2050}
          step={1}
          value={year}
          aria-label="Projection year"
          onChange={(e) => setYear(Number(e.target.value))}
        />
        <span>2016 → 2050 · drag to scrub</span>
      </div>

      <ProjectionLines year={year} picked={picked} toggle={toggle} />
      <p className="projection-caption">
        Lines: top 10 by 2050 (PwC PPP, constant 2016 US$) · flags ride the scrub year ·
        tap a line or flag to highlight · pinch/scroll to zoom, drag to pan, double-tap to reset · years between published points are interpolated (derived).
      </p>

      <div className="projection-bars">
        {rows.map((r, i) => (
          <button
            key={r.code}
            type="button"
            className={`projection-bar${picked.includes(r.code) ? " is-picked" : ""}`}
            onClick={() => toggle(r.code)}
            aria-pressed={picked.includes(r.code)}
          >
            <span className="projection-bar-rank">#{i + 1}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/flags/${r.iso2}.svg`} alt="" width={20} height={15} />
            <span className="projection-bar-name">{r.name}</span>
            <span className="projection-bar-track">
              <i style={{ width: `${Math.max(2, (r.value / max) * 100)}%` }} />
            </span>
            <strong>{fmt(r.value)}</strong>
          </button>
        ))}
      </div>
      <p className="projection-caption">
        PwC <i>The World in 2050</i> (Feb 2017) · GDP at PPP, constant 2016 US$ · published points
        2016 / 2030 / 2050, years between are interpolated (derived). Projections are estimates,
        not facts.
      </p>

      <h2 className="projection-subtitle">Rank changes, 2016 → 2050</h2>
      <div className="projection-ranks">
        {[...PWC_2050]
          .sort((a, b) => b.y2050 - a.y2050)
          .slice(0, 10)
          .map((r, i) => {
            const rank2016 = r.y2016
              ? [...PWC_2050].filter((x) => x.y2016).sort((a, b) => (b.y2016 ?? 0) - (a.y2016 ?? 0)).findIndex((x) => x.code === r.code) + 1
              : null;
            return (
              <div key={r.code} className="projection-rank-row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/flags/${r.iso2}.svg`} alt="" width={20} height={15} />
                <span>{r.name}</span>
                <span className="projection-rank-move">
                  {rank2016 ? `#${rank2016} → ` : ""}<b>#{i + 1}</b>
                </span>
                <strong>{fmt(r.y2050)}</strong>
              </div>
            );
          })}
      </div>

      <h2 className="projection-subtitle">A second lens: Goldman Sachs</h2>
      <p className="projection-caption">
        Goldman Sachs <i>The Path to 2075</i> (Dec 2022) · real GDP in 2021 US$ — a different
        basis from PwC PPP above, shown separately, never blended.
      </p>
      <div className="projection-goldman">
        {[
          { title: "2050", rows: GOLDMAN_2050 },
          { title: "2075", rows: GOLDMAN_2075 },
        ].map((g) => (
          <div key={g.title} className="projection-goldman-card">
            <h3>{g.title}</h3>
            {g.rows.map((r) => (
              <div key={r.name} className="projection-rank-row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/flags/${r.iso2}.svg`} alt="" width={20} height={15} />
                <span>{r.name}</span>
                <span className="projection-rank-move"><b>#{r.rank}</b></span>
                <strong>${r.value.toFixed(1)}T</strong>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="projection-caption">
        Both are long-horizon model estimates published years ago; treat the direction (Asia
        rising, Indonesia into the top five) as the signal, not the decimals.
      </p>

      <h2 className="projection-subtitle">2100: the end of the century</h2>
      <p className="projection-caption">
        Benzell et al., <i>The Future of Global Economic Power</i> (Dec 2023) · Global Gaidar
        Model baseline · share of 2100 world GDP (PPP basis, calibrated to 2017 UN/IMF data).
        Regions, not only countries — Indonesia sits inside South Asia–Pacific. Shares only;
        no dollar levels are published, so none are shown.
      </p>
      <div className="projection-goldman-card projection-2100">
        <h3>2100</h3>
        {GAIDAR_2100.map((r) => (
          <div key={r.name} className="projection-rank-row">
            {r.iso2 ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/flags/${r.iso2}.svg`} alt="" width={20} height={15} />
            ) : (
              <span className="projection-region-dot" aria-hidden="true" />
            )}
            <span>{r.name}</span>
            <span className="projection-rank-move"><b>#{r.rank}</b></span>
            <strong>{r.share.toFixed(1)}%</strong>
          </div>
        ))}
      </div>
      <p className="projection-caption">
        Sensitivity is the story: under recent-productivity assumptions India leads 2100 at
        33.8%; under multivariate catch-up the US leads at 18.1% (same paper). Treat any single
        2100 ranking as a scenario, not a forecast.
      </p>
    </div>
  );
}
