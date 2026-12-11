"use client";

import { useMemo, useState } from "react";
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

function ProjectionLines({ year, picked, toggle }: { year: number; picked: string[]; toggle: (c: string) => void }) {
  const W = 720, H = 340, PL = 8, PR = 64, PT = 18, PB = 30;
  const maxV = 60000;
  const x = (yr: number) => PL + ((yr - 2016) / (2050 - 2016)) * (W - PL - PR);
  const y = (v: number) => PT + (1 - v / maxV) * (H - PT - PB);
  const years = Array.from({ length: 35 }, (_, i) => 2016 + i);
  return (
    <svg className="projection-lines" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={`Projected GDP lines 2016 to 2050, flag markers at ${year}`}>
      {[0, 15000, 30000, 45000, 60000].map((v) => (
        <g key={v}>
          <line x1={PL} x2={W - PR + 8} y1={y(v)} y2={y(v)} className="projection-grid" />
          <text x={W - PR + 14} y={y(v) + 4} className="projection-axis">{v === 0 ? "0" : `$${v / 1000}T`}</text>
        </g>
      ))}
      {[2016, 2030, 2040, 2050].map((yr) => (
        <text key={yr} x={x(yr)} y={H - 8} textAnchor="middle" className="projection-axis">{yr}</text>
      ))}
      <line x1={x(year)} x2={x(year)} y1={PT - 6} y2={H - PB} className="projection-scrub-line" />
      {LINE_ROWS.map((r, i) => {
        const color = LINE_COLORS[i % LINE_COLORS.length];
        const active = picked.includes(r.code);
        const dim = picked.length > 0 && !active;
        const d = years.map((yr, j) => `${j ? "L" : "M"}${x(yr).toFixed(1)},${y(valueAt(r, yr) ?? 0).toFixed(1)}`).join(" ");
        const cx = x(year), cy = y(valueAt(r, year) ?? 0);
        return (
          <g key={r.code} className={dim ? "is-dim" : ""}>
            <path d={d} fill="none" stroke={color} strokeWidth={active ? 3.4 : 2}
              strokeLinejoin="round" strokeLinecap="round" className="projection-line"
              onClick={() => toggle(r.code)}>
              <title>{r.name} — tap to highlight</title>
            </path>
            <path d={d} fill="none" stroke="transparent" strokeWidth={16} className="projection-line-hit"
              onClick={() => toggle(r.code)} />
            <g className="projection-flag" transform={`translate(${cx},${cy})`} onClick={() => toggle(r.code)}>
              <circle r={active ? 13 : 10.5} fill="#081426" stroke={color} strokeWidth={active ? 2.6 : 1.8} />
              <image href={`/flags/${r.iso2}.svg`} x={-8} y={-6} width={16} height={12} preserveAspectRatio="xMidYMid slice" />
              <title>{r.name} {year}: {fmt(valueAt(r, year) ?? 0)}</title>
            </g>
            {active && (
              <text x={cx > W - 190 ? cx - 16 : cx + 16} y={cy - 14}
                textAnchor={cx > W - 190 ? "end" : "start"} className="projection-line-label" fill={color}>
                {r.name} {fmt(valueAt(r, year) ?? 0)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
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
        tap a line or flag to highlight · years between published points are interpolated (derived).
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
