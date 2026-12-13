"use client";

import { useState } from "react";
import { Banknote, Castle, Coins, Cross, Crown, Diamond, Flower2, Gem, Landmark, MoonStar, Orbit, Rocket, Star, Vault, Wallet } from "lucide-react";
import { BEYOND, VERIFIED_RELIGION, WEALTH_LADDER, WEALTH_TIERS, type ReligionGroup } from "@/lib/data/networth";
import { WORLD_POPULATION_2026 } from "@/lib/data/platforms";
import { COUNTRY_RICHEST } from "@/lib/data/country-richest";

const fmt = (n: number) => n.toLocaleString("en-US");

const TIER_ICONS: Record<string, typeof Wallet> = {
  hnwi: Wallet,
  uhnwi: Gem,
  centimillionaire: Landmark,
  billionaire: Crown,
};
const LADDER_ICONS = [Wallet, Coins, Gem, Landmark, Crown, Castle, Rocket, Orbit];
const BEYOND_ICONS = [Castle, Rocket, Orbit];
const FAITH_FILTERS: { id: ReligionGroup; icon: typeof Star }[] = [
  { id: "Jews", icon: Star },
  { id: "Islam", icon: MoonStar },
  { id: "Christian", icon: Cross },
  { id: "Hinduism", icon: Flower2 },
];

export default function NetworthExplorer() {
  const [tierId, setTierId] = useState(WEALTH_TIERS[0].id);
  const [showAll, setShowAll] = useState(false);
  const [odds, setOdds] = useState<number | null>(null);
  const [openCountry, setOpenCountry] = useState<string | null>(null);
  const [faith, setFaith] = useState<ReligionGroup>("Jews");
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
            onClick={() => { setTierId(t.id); setShowAll(false); setOpenCountry(null); }}
          >
            <strong>
              {(() => { const Icon = TIER_ICONS[t.id] ?? Banknote; return <Icon size={20} aria-hidden="true" />; })()}
              {t.name}
            </strong>
            <span>{t.threshold}</span>
          </button>
        ))}
        {BEYOND.map((b, i) => { const Icon = BEYOND_ICONS[i] ?? Vault; return (
          <a key={b.id} className="networth-beyond-link" href={`#${b.id}`}>
            <strong><Icon size={20} aria-hidden="true" />{b.name}</strong>
            <span>{b.threshold}</span>
          </a>
        ); })}
      </div>

      <div className="networth-table-scroll">
      <table className="networth-ladder" aria-label="Wealth ladder, minimum wealth per level">
        <thead>
          <tr><th>Level</th><th>Minimum wealth</th><th>People worldwide</th></tr>
        </thead>
        <tbody>
          {WEALTH_LADDER.map((l, i) => {
            const Icon = LADDER_ICONS[i] ?? Diamond;
            return (
              <tr key={l.name} className="networth-ladder-row" onClick={() => setOdds(i)} title="Real odds">
                <td>
                  <span className={`networth-tier-badge networth-tier-badge--${i}`}>
                    <Icon size={15} aria-hidden="true" /> {l.name}
                  </span>
                </td>
                <td className="networth-ladder-min">{l.minimum}+</td>
                <td className="networth-ladder-count">{l.count}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
      <p className="networth-note">
        The named ladder, level by level. Counts are the sourced totals used on
        this page; — means no primary publisher reports an official global
        count for that level.
      </p>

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
        {(showAll ? tier.countries : tier.countries.slice(0, 10)).map((c, i) => {
          const share = (c.count / (tier.shareBase ?? tier.globalCount)) * 100;
          const people = COUNTRY_RICHEST[c.iso2];
          const open = openCountry === c.iso2 && !!people;
          return (
            <li key={c.name} className={open ? "networth-row-open" : ""}>
              <button
                type="button"
                className="networth-row-main"
                aria-expanded={people ? open : undefined}
                onClick={() => people && setOpenCountry(open ? null : c.iso2)}
                title={people ? `Top ${people.length} richest in ${c.name}` : undefined}
              >
                <span className="networth-rank">{i + 1}</span>
                <span className="networth-country">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/flags/${c.iso2}.svg`} alt="" width={24} height={18} loading="lazy" />
                  {c.name}
                  {people && <span className="networth-row-chevron" aria-hidden="true">{open ? "▾" : "▸"}</span>}
                </span>
                <span className="networth-bar" aria-hidden="true">
                  <span style={{ width: `${Math.max(1.5, (c.count / max) * 100)}%` }} />
                </span>
                <span className="networth-count">{fmt(c.count)}</span>
                <span className="networth-share">{share.toFixed(share < 1 ? 2 : 1)}%</span>
              </button>
              {open && people && (
                <div className="networth-people">
                  <p className="networth-people-head">Top {people.length} richest · {c.name} · Forbes 2026</p>
                  <ol>
                    {people.map((person, j) => (
                      <li key={person.name}>
                        <span className="networth-people-rank">{j + 1}</span>
                        {person.photo ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img className="networth-avatar" src={person.photo} alt={person.name} width={40} height={40} loading="lazy" />
                        ) : (
                          <span className="networth-avatar networth-avatar--mono" aria-hidden="true">{person.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                        )}
                        <span className="networth-people-name">
                          {person.name}
                          <small>{person.source} · world #{person.rank}</small>
                        </span>
                        <span className="networth-people-worth">US${person.worth.toFixed(person.worth < 10 ? 2 : 1)}B</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {tier.countries.length > 10 && (
        <button type="button" className="networth-expand" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
          {showAll ? "Show top 10" : `Show top ${tier.countries.length} countries`}
        </button>
      )}
      <p className="networth-note">
        {tier.note} Percentage = share of the global {tier.name} population
        (derived: country count ÷ global total).
      </p>

      <section id="beyond" className="networth-beyond">
        <h2>
          <Crown size={22} aria-hidden="true" /> Decabillionaire · Centibillionaire · Trillionaire
        </h2>
        <div className="networth-beyond-grid">
          {BEYOND.map((b, i) => { const Icon = BEYOND_ICONS[i] ?? Rocket; return (
            <article key={b.name} id={b.id}>
              <p className="networth-beyond-count">{b.count}</p>
              <h3><Icon size={20} aria-hidden="true" /> {b.name}</h3>
              <p className="networth-beyond-threshold">{b.threshold}</p>
              <p>{b.detail}</p>
            </article>
          ); })}
        </div>
        <p className="networth-note">
          Source: Altrata Billionaire Census 2026 (Decabillionaire, 2025) and
          Forbes World&apos;s Billionaires 2026 (Centibillionaire, 1 March 2026;
          Trillionaire, June 2026 estimates). Each tier uses its own source —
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
        <h3 className="networth-faith-title">Billionaires by religion</h3>
        <div className="networth-faith-filters" role="tablist" aria-label="Religion filter">
          {FAITH_FILTERS.map((f) => { const Icon = f.icon; return (
            <button key={f.id} type="button" role="tab" aria-selected={faith === f.id}
              className={faith === f.id ? "is-active" : ""} onClick={() => setFaith(f.id)}>
              <Icon size={17} aria-hidden="true" /> {f.id}
              <span>{VERIFIED_RELIGION.filter((r) => r.group === f.id).length}</span>
            </button> ); })}
        </div>
        <div className="networth-religion-scroll">
        <table className="networth-religion-table">
          <thead>
            <tr><th>Person</th><th>Country</th><th>Basis</th><th>Net worth</th><th>Source</th></tr>
          </thead>
          <tbody>
          {VERIFIED_RELIGION.filter((r) => r.group === faith).sort((a, b) => (b.worth ?? -1) - (a.worth ?? -1)).map((r) => (
            <tr key={r.name}>
              <td>
                <span className="networth-religion-person">
                  {r.photo ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img className="networth-avatar" src={r.photo} alt={r.name} width={44} height={44} loading="lazy" />
                  ) : (
                    <span className="networth-avatar networth-avatar--mono" aria-hidden="true">{r.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  )}
                  <strong>{r.name}</strong>
                </span>
              </td>
              <td>
                <span className="networth-country">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/flags/${r.iso2}.svg`} alt="" width={24} height={18} loading="lazy" />
                  {r.country}
                </span>
              </td>
              <td className="networth-religion-basis">{r.basis}</td>
              <td><strong className="networth-religion-worth">{r.worth !== null ? `US$${r.worth.toFixed(r.worth < 10 ? 2 : 1)}B` : "—"}</strong></td>
              <td><a href={r.sourceUrl} target="_blank" rel="noreferrer">Source ↗</a></td>
            </tr>
          ))}
          </tbody>
        </table>
        </div>
      </section>
      {odds !== null && (() => {
        const l = WEALTH_LADDER[odds];
        const n = l.count === "—" ? null : Number(l.count.replace(/,/g, ""));
        const Icon = LADDER_ICONS[odds] ?? Diamond;
        return (
          <div className="networth-popup-backdrop" onClick={() => setOdds(null)}>
            <div className="networth-popup" role="dialog" aria-modal="true" aria-label={`${l.name} real odds`} onClick={(e) => e.stopPropagation()}>
              <button type="button" className="networth-popup-close" aria-label="Close" onClick={() => setOdds(null)}>×</button>
              <span className={`networth-tier-badge networth-tier-badge--${odds}`}><Icon size={15} aria-hidden="true" /> {l.name}</span>
              <p className="networth-popup-min">{l.minimum}+ minimum wealth</p>
              {n === null ? (
                <p>No primary publisher reports an official global count for this level, so no honest odds can be shown.</p>
              ) : (
                <>
                  <p className="networth-popup-odds">1 in {fmt(Math.round(WORLD_POPULATION_2026 / n))}</p>
                  <p>{fmt(n)} people worldwide — {((n / WORLD_POPULATION_2026) * 100).toFixed(n / WORLD_POPULATION_2026 * 100 < 0.01 ? 4 : 2)}% of humanity.</p>
                  <p className="networth-popup-note">Derived: sourced tier count ÷ world population 2026 ({fmt(WORLD_POPULATION_2026)}, UN-based model used on this site). A population share, not a personal probability.</p>
                </>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
