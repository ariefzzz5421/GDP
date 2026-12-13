"use client";

import { useRef, useState } from "react";

const TERMS = [
  { key: "C", label: "Consumption", desc: "Household consumption — what people spend on goods and services." },
  { key: "I", label: "Investment", desc: "Business investment — machinery, buildings, software and inventories." },
  { key: "G", label: "Government", desc: "Government spending — public services, infrastructure and defence." },
  { key: "X", label: "Exports", desc: "Exports — goods and services sold to the rest of the world." },
  { key: "M", label: "Imports", desc: "Imports — goods and services bought from abroad, subtracted because they were produced elsewhere." },
] as const;

type TermKey = (typeof TERMS)[number]["key"];

const PER_CAPITA_TERMS = [
  { key: "GDP", label: "Total GDP", desc: "Total GDP — the whole economy's output in a year, in current US dollars." },
  { key: "Population", label: "Population", desc: "Population — everyone who lives in the country. Dividing by it turns a total into an average per person." },
] as const;
type PerCapitaKey = (typeof PER_CAPITA_TERMS)[number]["key"];

/**
 * The GDP identity in big type: a horizontally draggable strip (geser if
 * it overflows), each term tappable, legend below explains the active term.
 */
export default function GdpFormula() {
  const [active, setActive] = useState<TermKey>("C");
  const [perCapita, setPerCapita] = useState<PerCapitaKey>("GDP");
  const stripRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const term = (k: TermKey) => (
    <button
      type="button"
      className={`gdp-formula-term${active === k ? " is-active" : ""}`}
      aria-pressed={active === k}
      aria-label={`${k} — ${TERMS.find((t) => t.key === k)?.label}`}
      onClick={() => { if (!drag.current?.moved) setActive(k); }}
    >
      {k}
    </button>
  );

  return (
    <section className="gdp-formula" aria-label="The GDP formula">
      <div
        ref={stripRef}
        className="gdp-formula-strip"
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, left: stripRef.current?.scrollLeft ?? 0, moved: false };
        }}
        onPointerMove={(e) => {
          if (!drag.current || !stripRef.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 6) drag.current.moved = true;
          stripRef.current.scrollLeft = drag.current.left - dx;
        }}
        onPointerUp={() => { window.setTimeout(() => { drag.current = null; }, 0); }}
        onPointerLeave={() => { drag.current = null; }}
      >
        <div className="gdp-formula-line">
          <span className="gdp-formula-gdp">GDP</span>
          <span className="gdp-formula-op">=</span>
          {term("C")}
          <span className="gdp-formula-op">+</span>
          {term("I")}
          <span className="gdp-formula-op">+</span>
          {term("G")}
          <span className="gdp-formula-op">+</span>
          <span className="gdp-formula-op">(</span>
          {term("X")}
          <span className="gdp-formula-op">−</span>
          {term("M")}
          <span className="gdp-formula-op">)</span>
        </div>
      </div>
      <div className="gdp-formula-legend">
        {TERMS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={active === t.key ? "is-active" : ""}
            aria-pressed={active === t.key}
            onClick={() => setActive(t.key)}
          >
            <b>{t.key}</b> {t.label}
          </button>
        ))}
      </div>
      <p className="gdp-formula-desc" aria-live="polite">
        <b>{active} · {TERMS.find((t) => t.key === active)?.label}.</b>{" "}
        {TERMS.find((t) => t.key === active)?.desc}
      </p>
      <div className="gdp-formula-strip gdp-formula-strip--percapita">
        <div className="gdp-formula-line gdp-formula-line--percapita">
          <span className="gdp-formula-gdp">GDP per capita</span>
          <span className="gdp-formula-op">=</span>
          <button type="button" className={`gdp-formula-term${perCapita === "GDP" ? " is-active" : ""}`} aria-pressed={perCapita === "GDP"} onClick={() => setPerCapita("GDP")}>GDP</button>
          <span className="gdp-formula-op">÷</span>
          <button type="button" className={`gdp-formula-term${perCapita === "Population" ? " is-active" : ""}`} aria-pressed={perCapita === "Population"} onClick={() => setPerCapita("Population")}>Population</button>
        </div>
      </div>
      <div className="gdp-formula-legend">
        {PER_CAPITA_TERMS.map((t) => (
          <button key={t.key} type="button" className={perCapita === t.key ? "is-active" : ""} aria-pressed={perCapita === t.key} onClick={() => setPerCapita(t.key)}>
            <b>{t.key}</b> {t.label}
          </button>
        ))}
      </div>
      <p className="gdp-formula-desc" aria-live="polite">
        <b>{perCapita} · {PER_CAPITA_TERMS.find((t) => t.key === perCapita)?.label}.</b>{" "}
        {PER_CAPITA_TERMS.find((t) => t.key === perCapita)?.desc}
      </p>
    </section>
  );
}
