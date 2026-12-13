"use client";

import { useState } from "react";
import { Crown } from "lucide-react";
import { BEYOND, WEALTH_TIERS } from "@/lib/data/networth";

const fmt = (n: number) => n.toLocaleString("en-US");

export default function NetworthExplorer() {
  const [tierId, setTierId] = useState(WEALTH_TIERS[0].id);
  const tier = WEALTH_TIERS.find((t) => t.id === tierId) ?? WEALTH_TIERS[0];
  const max = tier.countries[0]?.count ?? 1;

  return (
    <div className="networth">
      <div className="networth-tiers" role="tablist" aria-label="Wealth tier">
        {WEALTH_TIERS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === tierId}
            className={t.id === tierId ? "is-active" : ""}
            onClick={() => setTierId(t.id)}
          >
            <strong>{t.name}</strong>
            <span>{t.threshold}</span>
          </button>
        ))}
        <a className="networth-beyond-link" href="#beyond">
          <strong>Beyond</strong>
          <span>US$100 billion+</span>
        </a>
      </div>

      <div className="networth-head">
        <div>
          <p className="networth-global">{fmt(tier.globalCount)}</p>
          <p className="networth-global-label">
            {tier.name}s worldwide · {tier.asOf}
            {tier.globalWealth ? ` · ${tier.globalWealth}` : ""}
          </p>
        </div>
        <p className="networth-source">
          Source:{" "}
          <a href={tier.sourceUrl} target="_blank" rel="noreferrer">
            {tier.source} ↗
          </a>
        </p>
      </div>

      <ol className="networth-rows">
        {tier.countries.map((c, i) => {
          const share = (c.count / tier.globalCount) * 100;
          return (
            <li key={c.name}>
              <span className="networth-rank">{i + 1}</span>
              <span className="networth-country">{c.name}</span>
              <span className="networth-bar" aria-hidden="true">
                <span style={{ width: `${Math.max(1.5, (c.count / max) * 100)}%` }} />
              </span>
              <span className="networth-count">{fmt(c.count)}</span>
              <span className="networth-share">{share.toFixed(share < 1 ? 2 : 1)}%</span>
            </li>
          );
        })}
      </ol>
      <p className="networth-note">
        {tier.note} Percentage = share of the global {tier.name} population
        (derived: country count ÷ global total).
      </p>

      <section id="beyond" className="networth-beyond">
        <h2>
          <Crown size={22} aria-hidden="true" /> And beyond
        </h2>
        <div className="networth-beyond-grid">
          {BEYOND.map((b) => (
            <article key={b.name}>
              <p className="networth-beyond-count">{b.count}</p>
              <h3>{b.name}</h3>
              <p className="networth-beyond-threshold">{b.threshold}</p>
              <p>{b.detail}</p>
            </article>
          ))}
        </div>
        <p className="networth-note">
          Source: Forbes World&apos;s Billionaires 2026 (1 March 2026) and Forbes
          estimates thereafter. Each tier uses its own source and definition —
          counts across tiers are not one blended series.
        </p>
      </section>

      <section className="networth-beyond">
        <h2>Where billionaire wealth comes from</h2>
        <div className="networth-beyond-grid">
          <article>
            <p className="networth-beyond-count">67%</p>
            <h3>Self-made</h3>
            <p className="networth-beyond-threshold">Forbes 2025 · Hurun 2025</p>
            <p>Two independent counts agree: 67% of billionaires built their
            fortune, 33% inherited it. UBS counted 1,877 self-made vs 805
            multigenerational billionaires in 2024.</p>
          </article>
          <article>
            <p className="networth-beyond-count">464</p>
            <h3>Finance &amp; investments</h3>
            <p className="networth-beyond-threshold">Most billionaires · Forbes 2025</p>
            <p>Finance produces the most billionaires (464, 15.3%), ahead of
            technology (401) and manufacturing (344) — but technology holds
            the most wealth: US$3.2 trillion combined.</p>
          </article>
          <article>
            <p className="networth-beyond-count">90%</p>
            <h3>Self-made in China</h3>
            <p className="networth-beyond-threshold">Hurun 2025, by country</p>
            <p>China&apos;s billionaires are 90% self-made, the United States 71%,
            India 56% — inheritance weighs heaviest where fortunes are oldest.</p>
          </article>
        </div>
        <p className="networth-note">
          By religion: no primary publisher (Forbes, Hurun, UBS, Altrata)
          breaks the world&apos;s billionaires down by faith — their tables split
          by country, industry, age and wealth source only. Any religion
          ranking circulating online is an unofficial estimate, so this page
          does not publish one as data.
        </p>
      </section>
    </div>
  );
}
