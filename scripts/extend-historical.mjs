// Build the explorer dataset: real published values, no splice scaling.
//   1900-1959  Maddison Project Database (2011 intl $ PPP), historical
//              estimates — the only long-run source for those years.
//   1960-2025  World Bank WDI nominal GDP (NY.GDP.MKTP.CD, current US$)
//              exactly as published (modern.json snapshot, reverified
//              against api.worldbank.org).
// The basis seam at 1960 is labelled in source/unit/methodology; values
// on either side are never blended or rescaled.
import { readFileSync, writeFileSync } from "node:fs";

const HIST = new URL("../public/data/historical.json", import.meta.url);
const MODERN = new URL("../public/data/modern.json", import.meta.url);
const MANIFESTS = [
  new URL("../data/processed/manifest.json", import.meta.url),
  new URL("../public/data/manifest.json", import.meta.url),
];
const SEAM_YEAR = 1960;

const historical = JSON.parse(readFileSync(HIST, "utf8"));
const modern = JSON.parse(readFileSync(MODERN, "utf8"));

// Idempotent: pre-seam rows are always the Maddison originals.
const maddison = historical.rows.filter((r) => r.year < SEAM_YEAR);
const wb = modern.rows.filter((r) => r.year >= SEAM_YEAR);
const rows = [...maddison, ...wb].sort(
  (a, b) => a.year - b.year || a.code.localeCompare(b.code),
);

const meta = {
  source: "World Bank WDI (1960–2025) · Maddison Project (1900–1959)",
  version:
    "WDI nominal GDP NY.GDP.MKTP.CD as published; pre-1960 Maddison Project Database 2023 (2011 intl $ PPP) — basis seam at 1960, never blended",
  unit: "current US dollars · 2011 intl $ PPP before 1960",
  minYear: 1900,
  maxYear: modern.maxYear,
};
Object.assign(historical, meta, { rows, retrievedAt: new Date().toISOString() });
writeFileSync(HIST, JSON.stringify(historical));

for (const path of MANIFESTS) {
  const manifest = JSON.parse(readFileSync(path, "utf8"));
  Object.assign(manifest.datasets.historical, meta);
  writeFileSync(path, JSON.stringify(manifest));
}

console.log(
  `explorer rows ${rows.length} (Maddison ${maddison.length} pre-${SEAM_YEAR} + WDI ${wb.length} ${SEAM_YEAR}-${modern.maxYear})`,
);
const top = rows
  .filter((r) => r.year === modern.maxYear && r.gdp != null)
  .sort((a, b) => b.gdp - a.gdp)
  .slice(0, 10);
console.log(
  `${modern.maxYear} top10:`,
  top.map((r, i) => `#${i + 1} ${r.code} $${(r.gdp / 1e12).toFixed(2)}T`).join(" · "),
);
