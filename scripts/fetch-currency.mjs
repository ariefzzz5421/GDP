// Fetch USD exchange-rate history from Frankfurter (ECB reference rates)
// and write a weekly-sampled static dataset. Re-run to refresh.
// Source: https://api.frankfurter.dev (European Central Bank daily
// reference rates). No invented rates: pairs ECB does not publish
// (RUB, SAR, ARS) are absent and shown as unavailable in the UI.
import { writeFileSync } from "node:fs";

const SYMBOLS = ["CNY","EUR","JPY","GBP","INR","CAD","BRL","KRW","MXN","AUD","TRY","IDR","CHF","PLN","SEK","ILS","SGD","THB","NOK"];
const START = "2016-01-01";
const url = `https://api.frankfurter.dev/v1/${START}..?base=USD&symbols=${SYMBOLS.join(",")}`;
const res = await fetch(url);
if (!res.ok) throw new Error(`Frankfurter HTTP ${res.status}`);
const data = await res.json();
const dates = Object.keys(data.rates).sort();
const weekly = dates.filter((_, i) => i % 5 === 0);
if (weekly[weekly.length - 1] !== dates[dates.length - 1]) weekly.push(dates[dates.length - 1]);
const pairs = {};
for (const s of SYMBOLS) {
  pairs[s] = weekly
    .filter((d) => data.rates[d][s] != null)
    .map((d) => [d, data.rates[d][s]]);
}
const out = {
  source: "Frankfurter · European Central Bank daily reference rates",
  sourceUrl: "https://api.frankfurter.dev",
  base: "USD",
  start: weekly[0],
  end: weekly[weekly.length - 1],
  retrievedAt: new Date().toISOString(),
  pairs,
};
writeFileSync(new URL("../public/data/currency.json", import.meta.url), JSON.stringify(out));
console.log(`currency.json ${weekly.length} weekly points ${out.start}..${out.end}`);
for (const s of ["IDR","CNY","EUR","JPY"]) console.log(s, pairs[s].at(-1));
