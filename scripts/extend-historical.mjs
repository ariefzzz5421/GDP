// Extend the Maddison historical dataset (1900-2022, 2011 intl $ PPP)
// through 2025 by splicing World Bank WDI GDP PPP (constant 2021 intl $,
// NY.GDP.MKTP.PP.KD) onto each country's Maddison 2022 level:
//   spliced(year) = maddison(2022) * wbPPP(year) / wbPPP(2022)
// Population and real growth for 2023-2025 are WDI actuals
// (SP.POP.TOTL, NY.GDP.MKTP.KD.ZG); per-capita = spliced GDP / population.
// Spliced GDP/per-capita rows carry status "spliced estimate" so the join
// is never blended unflagged. Countries without a Maddison 2022 value or
// without WDI PPP data keep a gap (no invented values).
import { readFileSync, writeFileSync } from "node:fs";

const HIST = new URL("../public/data/historical.json", import.meta.url);
const MANIFESTS = [
  new URL("../data/processed/manifest.json", import.meta.url),
  new URL("../public/data/manifest.json", import.meta.url),
];
const JOIN_YEAR = 2022;
const END_YEAR = 2025;

async function fetchIndicator(indicator) {
  const url =
    `https://api.worldbank.org/v2/country/all/indicator/${indicator}` +
    `?format=json&per_page=20000&date=${JOIN_YEAR}:${END_YEAR}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${indicator}: HTTP ${res.status}`);
  const [, rows] = await res.json();
  const map = new Map();
  for (const r of rows ?? []) {
    if (r.value == null || !r.countryiso3code) continue;
    map.set(`${r.countryiso3code}:${r.date}`, r.value);
  }
  return map;
}

const [ppp, pop, growth] = await Promise.all([
  fetchIndicator("NY.GDP.MKTP.PP.KD"),
  fetchIndicator("SP.POP.TOTL"),
  fetchIndicator("NY.GDP.MKTP.KD.ZG"),
]);

const dataset = JSON.parse(readFileSync(HIST, "utf8"));
// Idempotent: drop any previously spliced years before re-adding.
dataset.rows = dataset.rows.filter((r) => r.year <= JOIN_YEAR);
const base = new Map(
  dataset.rows
    .filter((r) => r.year === JOIN_YEAR && r.gdp != null)
    .map((r) => [r.code, r.gdp]),
);

let added = 0;
const covered = new Set();
for (const [code, maddison2022] of base) {
  const wb2022 = ppp.get(`${code}:${JOIN_YEAR}`);
  if (!wb2022) continue;
  for (let year = JOIN_YEAR + 1; year <= END_YEAR; year++) {
    const wb = ppp.get(`${code}:${year}`);
    if (!wb) continue;
    const gdp = maddison2022 * (wb / wb2022);
    const population = pop.get(`${code}:${year}`) ?? null;
    dataset.rows.push({
      code,
      year,
      gdp,
      pc: population ? gdp / population : null,
      pop: population,
      growth: growth.get(`${code}:${year}`) ?? null,
      status: "spliced estimate",
      pcStatus: "spliced estimate",
      popStatus: "actual",
      growthStatus: "actual",
    });
    added++;
    covered.add(code);
  }
}
dataset.rows.sort((a, b) => a.year - b.year || a.code.localeCompare(b.code));

const meta = {
  source:
    "Maddison Project Database · World Bank WDI (2023–2025 splice)",
  version:
    "MPD 2023 · Bolt & van Zanden (2024); 2023–2025 spliced from WDI GDP PPP (constant 2021 intl $) at each country's 2022 level",
  unit: "2011 international dollars (PPP)",
  maxYear: END_YEAR,
};
Object.assign(dataset, meta, { retrievedAt: new Date().toISOString() });
writeFileSync(HIST, JSON.stringify(dataset));

for (const path of MANIFESTS) {
  const manifest = JSON.parse(readFileSync(path, "utf8"));
  Object.assign(manifest.datasets.historical, meta);
  writeFileSync(path, JSON.stringify(manifest));
}

console.log(
  `spliced ${added} rows for ${covered.size} countries, ${JOIN_YEAR + 1}-${END_YEAR}; total rows ${dataset.rows.length}`,
);
for (const code of ["CHN", "USA", "IDN"]) {
  const rows = dataset.rows.filter((r) => r.code === code && r.year >= 2022);
  console.log(code, rows.map((r) => `${r.year}:$${(r.gdp / 1e12).toFixed(2)}T`).join(" "));
}
