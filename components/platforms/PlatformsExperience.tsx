"use client";

import { useEffect, useRef, useState } from "react";
import { BadgeCheck, BarChart3, Github, Globe2, Layers, Users } from "lucide-react";
import {
  PLATFORMS,
  PLATFORM_SOURCES,
  SOCIAL_IDENTITIES,
  TOTAL_PLATFORM_USERS,
  WORLD_POPULATION_2026,
  platformIconUrl,
  platformShare,
  type PlatformSource,
} from "@/lib/data/platforms";
import { POPULATION_GROWTH_PER_SECOND, populationAt } from "@/lib/data/earth";

const sourceIcons: Record<PlatformSource["id"], typeof BarChart3> = {
  rankings: BarChart3,
  population: Users,
  icons: BadgeCheck,
  code: Github,
};

function formatUsers(users: number) {
  if (users >= 1e9) return `${(users / 1e9).toFixed(2)}B users`;
  return `${Math.round(users / 1e6)}M users`;
}

function formatBillions(people: number) {
  return `${(people / 1e9).toFixed(2)}B`;
}

const metaCount = PLATFORMS.filter((p) => p.owner === "Meta").length;

const stats = [
  {
    label: "World population",
    value: formatBillions(WORLD_POPULATION_2026),
    icon: Globe2,
    live: true,
    detail:
      `Live estimate — UN World Population Prospects 2024 model, growing by about 69 million a year (≈${POPULATION_GROWTH_PER_SECOND.toFixed(1)} people every second). The denominator for every share on this page.`,
  },
  {
    label: "Social media identities",
    icon: Users,
    live: false,
    value: formatBillions(SOCIAL_IDENTITIES),
    detail: `${Math.round(platformShare(SOCIAL_IDENTITIES))}% of humanity has at least one social account — identities, not unique people.`,
  },
  {
    label: "Top-10 accounts combined",
    icon: Layers,
    live: false,
    value: formatBillions(TOTAL_PLATFORM_USERS),
    detail: `${Math.round(platformShare(TOTAL_PLATFORM_USERS))}% of the world population — more accounts than people, because one person holds many.`,
  },
];

/** Full-digit world population, ticking up in real time (UN WPP 2024 model). */
function LivePopulation() {
  const [people, setPeople] = useState(WORLD_POPULATION_2026);
  useEffect(() => {
    const update = () =>
      setPeople((prev) => {
        const next = populationAt(new Date());
        return next === prev ? prev : next;
      });
    update();
    const timer = setInterval(update, 120);
    return () => clearInterval(timer);
  }, []);
  return (
    <strong className="earth-fact-value earth-fact-value--live" aria-label={`World population, live estimate ${people.toLocaleString("en-US")}`}>
      {people.toLocaleString("en-US")}
    </strong>
  );
}

export default function PlatformsExperience() {
  const root = useRef<HTMLElement>(null);

  // Scroll reveal: stat cards and platform bars animate when they enter view.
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
  }, []);

  return (
    <main id="main" className="page earth-page" ref={root}>
      <section className="platforms-hero">
        <p className="eyebrow">
          <span className="live-dot" /> CONNECTED HUMANITY
        </p>
        <h1>
          One world, <span>logged in.</span>
        </h1>
        <p className="earth-hero-text">
          The world&apos;s biggest platforms, counted against everyone on
          Earth — all 8.3 billion of us. The largest single platform reaches
          more than a third of the entire human population; the top ten
          together hold more accounts than there are people.
        </p>
      </section>

      <section className="platforms-stats" aria-label="Headline numbers">
        <div className="earth-facts-grid">
          {stats.map((stat, index) => (
            <article
              key={stat.label}
              className="earth-fact reveal"
              style={{ transitionDelay: `${(index % 3) * 90}ms` }}
            >
              <span className="earth-fact-label">
                {stat.live && <span className="live-dot" aria-hidden="true" />} {stat.label}
              </span>
              {stat.live ? (
                <LivePopulation />
              ) : (
                <strong className="earth-fact-value">{stat.value}</strong>
              )}
              <p>{stat.detail}</p>
              <span className="stat-card-icon" aria-hidden="true">
                <stat.icon size={26} strokeWidth={1.6} />
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="earth-section" aria-labelledby="platforms-chart-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE TOP 10</p>
            <h2 id="platforms-chart-heading">Platforms, by users.</h2>
            <p className="muted">
              Monthly active users (and advertising reach where that is the
              public figure), October 2025. Bar lengths and percentages are
              each platform&apos;s share of the world population.
            </p>
          </div>
        </div>
        <div className="platform-list">
          {PLATFORMS.map((platform, index) => {
            const share = platformShare(platform.users);
            return (
              <div key={platform.name} className="platform-row reveal">
                <div className="platform-meta">
                  <span className="platform-name">
                    <span className="platform-rank">{index + 1}</span>
                    <span className="platform-icon-chip" aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={platformIconUrl(platform)}
                        alt=""
                        width={22}
                        height={22}
                        loading="lazy"
                      />
                    </span>
                    <span className="platform-name-text">
                      {platform.name}
                      <small>{platform.owner}</small>
                    </span>
                  </span>
                  <span className="platform-numbers">
                    <span className="platform-metric">{platform.metric}</span>
                    {formatUsers(platform.users)} ·{" "}
                    <strong>{share.toFixed(1)}%</strong>
                  </span>
                </div>
                <div
                  className="platform-track"
                  role="img"
                  aria-label={`${platform.name}: ${formatUsers(platform.users)}, ${share.toFixed(1)}% of world population`}
                >
                  <span
                    className="platform-bar"
                    style={
                      {
                        "--platform-share": `${share}%`,
                        background: platform.color,
                      } as React.CSSProperties
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>

        <section
          className="platforms-caveat"
          aria-labelledby="platforms-caveat-heading"
        >
          <h3 id="platforms-caveat-heading" className="earth-sources-heading">
            HOW TO READ THIS
          </h3>
          <ul className="platforms-caveat-list">
            <li>
              <strong>Accounts are not people.</strong> The top 10 sum to{" "}
              {formatBillions(TOTAL_PLATFORM_USERS)} accounts —{" "}
              {Math.round(platformShare(TOTAL_PLATFORM_USERS))}% of the world
              population — because most people hold accounts on several
              platforms at once.
            </li>
            <li>
              <strong>Unique humans are fewer.</strong> Across all platforms
              there are {formatBillions(SOCIAL_IDENTITIES)} social-media
              identities, about {Math.round(platformShare(SOCIAL_IDENTITIES))}
              % of humanity — and even identities can outnumber people.
            </li>
            <li>
              <strong>Two kinds of numbers.</strong> YouTube, TikTok,
              Messenger and Reddit figures are advertising reach from the
              platforms&apos; ad tools; the rest are company-reported monthly
              active users. Treat this as a comparison of scale, not an exact
              headcount.
            </li>
            <li>
              <strong>One owner, four giants.</strong> Meta owns {metaCount}{" "}
              of the top 10 — Facebook, WhatsApp, Instagram and Messenger.
            </li>
          </ul>
        </section>

        <section
          className="earth-sources-panel"
          aria-labelledby="platforms-sources-heading"
        >
          <h3 id="platforms-sources-heading" className="earth-sources-heading">
            SOURCES
          </h3>
          {PLATFORM_SOURCES.map((source) => {
            const Icon = sourceIcons[source.id];
            return (
              <div key={source.id} className="earth-source-row">
                <span className="earth-source-label">
                  <Icon size={13} aria-hidden="true" /> {source.label}
                </span>
                <p className="earth-source-body">
                  <a href={source.href} target="_blank" rel="noreferrer">
                    {source.title} ↗
                  </a>{" "}
                  — {source.note}
                </p>
              </div>
            );
          })}
        </section>
      </section>
    </main>
  );
}
