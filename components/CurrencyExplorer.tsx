"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TOP30_CURRENCIES } from "@/lib/data/currency";

type Point = [string, number];
type FxData = { source: string; end: string; pairs: Record<string, Point[]> };

const fmtRate = (v: number) =>
  v >= 1000
    ? v.toLocaleString("en-US", { maximumFractionDigits: 0 })
    : v >= 100
      ? v.toFixed(1)
      : v >= 10
        ? v.toFixed(2)
        : v.toFixed(4);

type View = { t0: number; t1: number; v0: number; v1: number };

function CurrencyChart({ points, pair }: { points: Point[]; pair: string }) {
  const W = 720, H = 320, PL = 8, PR = 76, PT = 16, PB = 28;
  const series = useMemo(
    () => points.map(([d, v]) => ({ t: Date.parse(d), d, v })),
    [points],
  );
  const full = useMemo<View>(() => {
    const vs = series.map((p) => p.v);
    const lo = Math.min(...vs), hi = Math.max(...vs), pad = (hi - lo) * 0.08 || hi * 0.05;
    return { t0: series[0].t, t1: series[series.length - 1].t, v0: lo - pad, v1: hi + pad };
  }, [series]);
  const [view, setView] = useState<View | null>(null);
  const [range, setRange] = useState("10Y");
  const [cursor, setCursor] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ mode: "", startView: full, startMid: { x: 0, y: 0 }, startDist: 0, moved: 0, lastTap: 0 });
  const v = view ?? full;
  const zoomed = view !== null && (v.t1 - v.t0 < (full.t1 - full.t0) * 0.99);
  const x = (t: number) => PL + ((t - v.t0) / (v.t1 - v.t0)) * (W - PL - PR);
  const y = (val: number) => PT + (1 - (val - v.v0) / (v.v1 - v.v0)) * (H - PT - PB);

  useEffect(() => { setView(null); setRange("10Y"); setCursor(null); }, [pair]);

  const clamp = (nv: View): View => {
    const span = Math.min(full.t1 - full.t0, Math.max(30 * 864e5, nv.t1 - nv.t0));
    const t0 = Math.min(full.t1 - span, Math.max(full.t0, nv.t0));
    const inView = series.filter((p) => p.t >= t0 && p.t <= t0 + span);
    const vs = (inView.length ? inView : series).map((p) => p.v);
    const lo = Math.min(...vs), hi = Math.max(...vs), pad = (hi - lo) * 0.1 || hi * 0.05;
    return { t0, t1: t0 + span, v0: lo - pad, v1: hi + pad };
  };
  const applyRange = (r: string) => {
    setRange(r);
    if (r === "ALL") return setView(null);
    const years = r === "1Y" ? 1 : r === "5Y" ? 5 : 10;
    setView(clamp({ ...full, t0: full.t1 - years * 365.25 * 864e5, t1: full.t1 }));
  };
  const toSvg = (cx: number, cy: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((cx - r.left) / r.width) * W, y: ((cy - r.top) / r.height) * H };
  };
  const zoomAt = (cx: number, factor: number, base: View) => {
    const fx = Math.min(1, Math.max(0, (cx - PL) / (W - PL - PR)));
    const tAt = base.t0 + fx * (base.t1 - base.t0);
    const span = (base.t1 - base.t0) / factor;
    return clamp({ ...base, t0: tAt - fx * span, t1: tAt + (1 - fx) * span });
  };

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setView((cur) => zoomAt(toSvg(e.clientX, e.clientY).x, Math.exp(-e.deltaY * 0.0016), cur ?? full));
    };
    const onTouch = (e: TouchEvent) => { if (e.touches.length > 1) e.preventDefault(); };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchmove", onTouch, { passive: false });
    return () => { el.removeEventListener("wheel", onWheel); el.removeEventListener("touchmove", onTouch); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [full, series]);

  const onDown = (e: React.PointerEvent) => {
    const p = toSvg(e.clientX, e.clientY);
    pointers.current.set(e.pointerId, p);
    const pts = [...pointers.current.values()];
    const g = gesture.current;
    g.startView = v; g.moved = 0;
    if (pts.length === 2) {
      g.mode = "pinch";
      g.startMid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      g.startDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
    } else { g.mode = "drag"; g.startMid = p; }
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    const p = toSvg(e.clientX, e.clientY);
    pointers.current.set(e.pointerId, p);
    const pts = [...pointers.current.values()];
    const g = gesture.current;
    if (g.mode === "pinch" && pts.length === 2) {
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      let next = zoomAt(g.startMid.x, dist / g.startDist, g.startView);
      const dt = ((mid.x - g.startMid.x) / (W - PL - PR)) * (next.t1 - next.t0);
      next = clamp({ ...next, t0: next.t0 - dt, t1: next.t1 - dt });
      setView(next); setCursor(null);
    } else if (g.mode === "drag") {
      const dx = p.x - g.startMid.x;
      g.moved = Math.max(g.moved, Math.abs(dx));
      if (zoomed && g.moved > 4) {
        const dt = (dx / (W - PL - PR)) * (g.startView.t1 - g.startView.t0);
        setView(clamp({ ...g.startView, t0: g.startView.t0 - dt, t1: g.startView.t1 - dt }));
        setCursor(null);
      } else {
        const t = v.t0 + ((p.x - PL) / (W - PL - PR)) * (v.t1 - v.t0);
        let best = 0, bd = Infinity;
        series.forEach((pt, i) => { const d = Math.abs(pt.t - t); if (d < bd) { bd = d; best = i; } });
        setCursor(best);
      }
    }
  };
  const onUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    const g = gesture.current;
    if (pointers.current.size === 0) {
      const now = Date.now();
      if (g.mode === "drag" && g.moved < 6) {
        if (now - g.lastTap < 320) { setView(null); setRange("ALL"); g.lastTap = 0; }
        else g.lastTap = now;
      }
      g.mode = "";
    }
  };

  const visible = series.filter((p) => p.t >= v.t0 - 8 * 864e5 && p.t <= v.t1 + 8 * 864e5);
  const d = visible.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const area = `${d} L${x(visible[visible.length - 1].t).toFixed(1)},${H - PB} L${x(visible[0].t).toFixed(1)},${H - PB} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => v.v0 + f * (v.v1 - v.v0));
  const yearTicks: number[] = [];
  for (let yr = new Date(v.t0).getUTCFullYear(); yr <= new Date(v.t1).getUTCFullYear(); yr++) {
    const t = Date.UTC(yr, 0, 1);
    if (t >= v.t0 && t <= v.t1) yearTicks.push(yr);
  }
  const step = Math.max(1, Math.ceil(yearTicks.length / 5));
  const cur = cursor !== null ? series[cursor] : null;
  const last = series[series.length - 1];

  return (
    <div className="currency-chart-wrap">
      <div className="currency-ranges" role="group" aria-label="Chart range">
        {["1Y", "5Y", "10Y", "ALL"].map((r) => (
          <button key={r} type="button" className={range === r ? "is-active" : ""} onClick={() => applyRange(r)}>{r}</button>
        ))}
        {zoomed && <button type="button" onClick={() => { setView(null); setRange("ALL"); }}>Reset zoom</button>}
      </div>
      <svg ref={svgRef} className="projection-lines" viewBox={`0 0 ${W} ${H}`} role="img"
        style={{ touchAction: zoomed ? "none" : "pan-y" }}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        aria-label={`${pair} exchange rate chart. Pinch or scroll to zoom, drag to pan when zoomed, double-tap to reset.`}>
        <defs>
          <clipPath id="currency-clip"><rect x={PL} y={PT - 8} width={W - PL - PR + 8} height={H - PT - PB + 8} /></clipPath>
          <linearGradient id="currency-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#63c9ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#63c9ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((val, i) => (
          <g key={i}>
            <line x1={PL} x2={W - PR + 8} y1={y(val)} y2={y(val)} className="projection-grid" />
            <text x={W - PR + 14} y={y(val) + 4} className="projection-axis">{fmtRate(val)}</text>
          </g>
        ))}
        {yearTicks.filter((_, i) => i % step === 0).map((yr) => (
          <text key={yr} x={x(Date.UTC(yr, 0, 1))} y={H - 8} textAnchor="middle" className="projection-axis">{yr}</text>
        ))}
        <g clipPath="url(#currency-clip)">
          <path d={area} fill="url(#currency-fill)" />
          <path d={d} fill="none" stroke="#63c9ee" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />
          {cur && (
            <g>
              <line x1={x(cur.t)} x2={x(cur.t)} y1={PT - 6} y2={H - PB} className="projection-scrub-line" />
              <circle cx={x(cur.t)} cy={y(cur.v)} r={5} fill="#081426" stroke="#7fe3b1" strokeWidth={2.4} />
            </g>
          )}
          <circle cx={x(last.t)} cy={y(last.v)} r={4} fill="#7fe3b1" />
        </g>
      </svg>
      <p className="currency-cursor" aria-live="polite">
        {cur ? `${cur.d} · ${pair} ${fmtRate(cur.v)}` : `Latest ${last.d} · ${pair} ${fmtRate(last.v)} · drag to scrub · pinch to zoom`}
      </p>
    </div>
  );
}

export default function CurrencyExplorer() {
  const [data, setData] = useState<FxData | null>(null);
  const [error, setError] = useState(false);
  const [picked, setPicked] = useState("IDR");

  useEffect(() => {
    fetch("/data/currency.json")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setData)
      .catch(() => setError(true));
  }, []);

  const stats = (cur: string) => {
    const pts = data?.pairs[cur];
    if (!pts?.length) return null;
    const last = pts[pts.length - 1];
    const yearAgo = [...pts].reverse().find(([d]) => Date.parse(d) <= Date.parse(last[0]) - 365 * 864e5);
    const change = yearAgo ? ((last[1] / yearAgo[1]) - 1) * 100 : null;
    return { rate: last[1], date: last[0], change };
  };
  const pickedCountry = TOP30_CURRENCIES.find((c) => c.currency === picked);
  const pickedStats = stats(picked);

  return (
    <div className="currency-explorer">
      <div className="currency-hero">
        <span className="currency-pair">USD/{picked}</span>
        <strong>{pickedStats ? fmtRate(pickedStats.rate) : "—"}</strong>
        <span className="currency-hero-sub">
          {pickedCountry ? `${pickedCountry.currencyName} per 1 US dollar` : ""}
          {pickedStats?.change != null && (
            <> · <b className={pickedStats.change >= 0 ? "is-up" : "is-down"}>
              {pickedStats.change >= 0 ? "▲" : "▼"} {Math.abs(pickedStats.change).toFixed(1)}% vs a year ago
            </b></>
          )}
        </span>
      </div>

      {error && <p className="projection-caption">Exchange-rate data failed to load.</p>}
      {data?.pairs[picked] && <CurrencyChart points={data.pairs[picked]} pair={`USD/${picked}`} />}

      <h2 className="projection-subtitle">Top 30 economies, paired with USD</h2>
      <div className="currency-list">
        {TOP30_CURRENCIES.map((c) => {
          const s = c.currency === "USD" ? { rate: 1, change: 0 } : stats(c.currency);
          const selectable = c.currency !== "USD" && !!data?.pairs[c.currency];
          return (
            <button key={c.code} type="button" disabled={!selectable}
              className={`currency-row${picked === c.currency && selectable ? " is-picked" : ""}`}
              onClick={() => selectable && setPicked(c.currency)}
              aria-pressed={picked === c.currency && selectable}>
              <span className="projection-bar-rank">#{c.rank}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/flags/${c.iso2}.svg`} alt="" width={20} height={15} />
              <span className="currency-row-name">{c.name}<small>USD/{c.currency}</small></span>
              <strong>{s ? fmtRate(s.rate) : "—"}</strong>
              <span className={`currency-change ${s?.change == null ? "" : s.change >= 0 ? "is-up" : "is-down"}`}>
                {s?.change == null ? "n/a" : `${s.change >= 0 ? "▲" : "▼"} ${Math.abs(s.change).toFixed(1)}%`}
              </span>
            </button>
          );
        })}
      </div>
      <p className="projection-caption">
        {data ? `${data.source} · latest ${data.end} · weekly samples since 2016 · change is vs one year ago (▲ = more ${"units"} per dollar, dollar stronger). ` : ""}
        RUB, SAR and ARS are not published in the ECB feed, so they show — rather than an invented rate. Euro-area countries share USD/EUR.
      </p>
    </div>
  );
}
