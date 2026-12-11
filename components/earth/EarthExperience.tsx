"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Github, Globe2, Users } from "lucide-react";
import HeroGlobe from "@/components/HeroGlobe";
import Flag from "@/components/Flag";
import { countryColor } from "@/components/charts/RaceChart";
import manifest from "@/data/processed/manifest.json";
import {
  ranked,
  type Country,
  type Dataset,
} from "@/lib/data/model";
import {
  EARTH_FACTS,
  POPULATION_GROWTH_PER_SECOND,
  RELIGIONS,
  populationAt,
} from "@/lib/data/earth";

const countries = manifest.countries as Country[];
const countryMap = new Map(countries.map((c) => [c.code, c]));

type CountryPopulation = {
  year: number;
  total: number;
  economyCount: number;
  source: string;
  rows: {
    code: string;
    country: Country | null;
    name: string;
    pop: number;
    share: number;
    width: number;
    color: string;
  }[];
};

function formatPeople(people: number) {
  if (people >= 1e9) return `${(people / 1e9).toFixed(2)}B people`;
  if (people >= 1e6) return `${(people / 1e6).toFixed(1)}M people`;
  return `${people.toLocaleString("en-US")} people`;
}

export default function EarthExperience() {
  const [population, setPopulation] = useState<number | null>(null);
  const [countryPop, setCountryPop] = useState<CountryPopulation | null>(
    null,
  );
  const [countryPopFailed, setCountryPopFailed] = useState(false);
  const root = useRef<HTMLElement>(null);

  // Live counter: tick from the UN WPP 2024 linear model.
  useEffect(() => {
    const update = () => setPopulation(populationAt(new Date()));
    update();
    const timer = setInterval(update, 250);
    return () => clearInterval(timer);
  }, []);

  // Population by country: the modern (World Bank) snapshot, latest year
  // that actually carries population observations. Shares are computed
  // from the data — the world total is the sum over every row that year.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/data/modern.json", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error("Snapshot could not be loaded");
        return r.json();
      })
      .then((d: Dataset) => {
        if (!d.rows?.length) throw Error("Invalid snapshot");
        let year = d.maxYear;
        let yearRows = ranked(d.rows, year, "pop");
        while (year > d.minYear && yearRows.length === 0) {
          year -= 1;
          yearRows = ranked(d.rows, year, "pop");
        }
        if (yearRows.length === 0) throw Error("No population data");
        const total = yearRows.reduce((sum, r) => sum + (r.pop ?? 0), 0);
        const top = yearRows
          .filter((r) => countryMap.get(r.code)?.national)
          .slice(0, 12);
        const topPop = top[0]?.pop ?? 1;
        const rows: CountryPopulation["rows"] = top.map((r) => {
          const country = countryMap.get(r.code)!;
          const pop = r.pop ?? 0;
          return {
            code: r.code,
            country,
            name: country.name,
            pop,
            share: (pop / total) * 100,
            width: Math.min(100, (pop / topPop) * 100),
            color: countryColor(r.code),
          };
        });
        const topSum = rows.reduce((sum, r) => sum + r.pop, 0);
        const topShare = rows.reduce((sum, r) => sum + r.share, 0);
        rows.push({
          code: "REST",
          country: null,
          name: "Rest of the world",
          pop: total - topSum,
          share: 100 - topShare,
          width: 100,
          color: "#5b7186",
        });
        setCountryPop({
          year,
          total,
          economyCount: yearRows.length,
          source: d.source,
          rows,
        });
      })
      .catch((e) => {
        if (e.name !== "AbortError") setCountryPopFailed(true);
      });
    return () => controller.abort();
  }, []);

  // Scroll reveal: facts and religion bars animate when they enter view.
  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const targets = container.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [countryPop]);

  return (
    <main id="main" className="page earth-page" ref={root}>
      <section className="earth-hero">
        <div className="earth-hero-copy">
          <p className="eyebrow">
            <span className="live-dot" /> THE PLANET BEHIND THE NUMBERS
          </p>
          <h1>
            One planet.
            <br />
            <span>Every economy on it.</span>
          </h1>
          <p className="earth-hero-text">
            Every GDP figure in this observatory happens somewhere — on a
            4.54-billion-year-old rock, covered mostly by ocean, home to more
            than eight billion people. This is that place, counted live.
          </p>
          <div className="earth-population" aria-live="off">
            <span className="earth-population-label">
              <Globe2 size={16} strokeWidth={1.8} aria-hidden="true" />
              <span className="live-dot" /> WORLD POPULATION · RIGHT NOW (EST.)
            </span>
            <strong className="earth-population-value">
              {population === null
                ? "—"
                : population.toLocaleString("en-US")}
            </strong>
            <span className="earth-population-note">
              ≈ +{POPULATION_GROWTH_PER_SECOND.toFixed(1)} people per second,
              net of births and deaths
            </span>
          </div>
        </div>
        <div className="earth-hero-visual">
          <HeroGlobe />
          <small className="globe-hint">
            DRAG TO ROTATE ·{" "}
            <a
              href="https://svs.gsfc.nasa.gov/2915"
              target="_blank"
              rel="noreferrer"
            >
              NASA BLUE MARBLE ↗
            </a>
          </small>
        </div>
      </section>

      <section className="earth-section" aria-labelledby="earth-facts-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE STAGE</p>
            <h2 id="earth-facts-heading">Earth, by the numbers.</h2>
            <p className="muted">
              The physical facts underneath every chart on this site.
            </p>
          </div>
        </div>
        <div className="earth-facts-grid">
          {EARTH_FACTS.map((fact, index) => (
            <article
              key={fact.label}
              className="earth-fact reveal"
              style={{ transitionDelay: `${(index % 3) * 90}ms` }}
            >
              <span className="earth-fact-label">{fact.label}</span>
              <strong className="earth-fact-value">{fact.value}</strong>
              <p>{fact.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="earth-section" aria-labelledby="earth-countries-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHO LIVES HERE</p>
            <h2 id="earth-countries-heading">One world, divided by country.</h2>
            <p className="muted">
              The world&apos;s total population, split by the country people
              live in
              {countryPop ? ` — ${countryPop.year}` : ""}. Two countries
              alone hold more than a third of everyone alive.
            </p>
          </div>
        </div>
        {countryPopFailed ? (
          <p className="source-note">
            Population by country could not be loaded right now — the rest of
            this page is unaffected.
          </p>
        ) : !countryPop ? (
          <p className="earth-loading" role="status">
            Loading population by country…
          </p>
        ) : (
          <>
            <div className="religion-list">
              {countryPop.rows.map((row) => (
                <div key={row.code} className="religion-row reveal">
                  <div className="religion-meta">
                    <span className="religion-name">
                      {row.country ? (
                        <Flag country={row.country} />
                      ) : (
                        <Globe2
                          size={16}
                          className="country-rest-icon"
                          aria-hidden="true"
                        />
                      )}
                      {row.name}
                    </span>
                    <span className="religion-numbers">
                      {formatPeople(row.pop)} ·{" "}
                      <strong>{row.share.toFixed(1)}%</strong>
                    </span>
                  </div>
                  <div
                    className="religion-track"
                    role="img"
                    aria-label={`${row.name}: ${row.share.toFixed(1)}% of world population`}
                  >
                    <span
                      className="religion-bar"
                      style={
                        {
                          "--religion-share": `${row.width}%`,
                          background: row.color,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="source-note earth-countries-note">
              World Bank population data (SP.POP.TOTL) via this site&apos;s
              modern dataset ({countryPop.source}) · {countryPop.year} ·
              World total {formatPeople(countryPop.total)} across{" "}
              {countryPop.economyCount} economies with reported population.
              Bar lengths are scaled to the largest country; percentages are
              each country&apos;s share of the world total.
            </p>
          </>
        )}
      </section>

      <section className="earth-section" aria-labelledby="earth-religions-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHO LIVES HERE</p>
            <h2 id="earth-religions-heading">Belief, across the planet.</h2>
            <p className="muted">
              Religious composition of the world population in 2020, as
              estimated by the Pew Research Center.
            </p>
          </div>
        </div>
        <div className="religion-list">
          {RELIGIONS.map((religion) => (
            <div key={religion.name} className="religion-row reveal">
              <div className="religion-meta">
                <span className="religion-name">
                  <i
                    className="religion-swatch"
                    style={{ background: religion.color }}
                  />
                  {religion.name}
                </span>
                <span className="religion-numbers">
                  {formatPeople(religion.people)} ·{" "}
                  <strong>{religion.share.toFixed(1)}%</strong>
                </span>
              </div>
              <div
                className="religion-track"
                role="img"
                aria-label={`${religion.name}: ${religion.share.toFixed(1)}% of world population`}
              >
                <span
                  className="religion-bar"
                  style={
                    {
                      "--religion-share": `${religion.share}%`,
                      background: religion.color,
                    } as React.CSSProperties
                  }
                />
              </div>
            </div>
          ))}
        </div>
        <section
          className="earth-sources-panel"
          aria-labelledby="earth-sources-heading"
        >
          <h3 id="earth-sources-heading" className="earth-sources-heading">
            SOURCES
          </h3>
          <div className="earth-source-row">
            <span className="earth-source-label">
              <Users size={13} aria-hidden="true" /> POPULATION
            </span>
            <p className="earth-source-body">
              <a
                href="https://www.worldometers.info/world-population/"
                target="_blank"
                rel="noreferrer"
              >
                UN World Population Prospects 2024 (via Worldometers) ↗
              </a>{" "}
              — The live counter is a linear estimate projected from 1 July
              2026, not a headcount.
            </p>
          </div>
          <div className="earth-source-row">
            <span className="earth-source-label">
              <BookOpen size={13} aria-hidden="true" /> RELIGIONS
            </span>
            <p className="earth-source-body">
              <a
                href="https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/"
                target="_blank"
                rel="noreferrer"
              >
                Pew Research Center, “How the Global Religious Landscape
                Changed From 2010 to 2020” (June 2025) ↗
              </a>{" "}
              — Shares are 2020 estimates and sum to 100%.
            </p>
          </div>
          <div className="earth-source-row">
            <span className="earth-source-label">
              <Github size={13} aria-hidden="true" /> SOURCE CODE
            </span>
            <p className="earth-source-body">
              <a
                href="https://github.com/ariefzzz5421/GDP"
                target="_blank"
                rel="noreferrer"
              >
                github.com/ariefzzz5421/GDP ↗
              </a>{" "}
              — The code, data pipeline and snapshots behind this page are
              open source.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
