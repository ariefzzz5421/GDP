"use client";

import { useMemo, useState } from "react";
import { GOLDMAN_2050, GOLDMAN_2075, PWC_2050 } from "@/lib/data/projections";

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
    </div>
  );
}
