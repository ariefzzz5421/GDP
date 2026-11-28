/**
 * Earth & world-population reference data for the /earth page.
 *
 * Population model: UN World Population Prospects 2024, as surfaced by
 * Worldometers — a linear interpolation from a fixed mid-2026 anchor.
 * Religion shares: Pew Research Center, "How the Global Religious
 * Landscape Changed From 2010 to 2020" (June 2025), reference year 2020.
 */

export const POPULATION_BASE = 8_300_678_396;
export const POPULATION_BASE_DATE = "2026-07-01T00:00:00Z";
export const POPULATION_GROWTH_PER_YEAR = 69_065_326;
export const POPULATION_SOURCE_LABEL =
  "UN World Population Prospects 2024 (via Worldometers)";
export const RELIGION_SOURCE_LABEL =
  "Pew Research Center (June 2025), reference year 2020";

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;
const baseTime = Date.parse(POPULATION_BASE_DATE);

/** Estimated world population at a given moment (linear from the base). */
export function populationAt(date: Date): number {
  const elapsedYears = (date.getTime() - baseTime) / MS_PER_YEAR;
  return Math.round(POPULATION_BASE + elapsedYears * POPULATION_GROWTH_PER_YEAR);
}

/** Net population growth per second, derived from the yearly rate. */
export const POPULATION_GROWTH_PER_SECOND =
  POPULATION_GROWTH_PER_YEAR / (365.25 * 24 * 60 * 60);

export type Religion = {
  name: string;
  /** Estimated adherents in 2020, in people. */
  people: number;
  /** Share of world population in 2020, in percent. */
  share: number;
  color: string;
};

export const RELIGIONS: Religion[] = [
  { name: "Christians", people: 2_270_000_000, share: 28.8, color: "#58caf0" },
  { name: "Muslims", people: 2_020_000_000, share: 25.6, color: "#76bfa7" },
  {
    name: "Religiously unaffiliated",
    people: 1_910_000_000,
    share: 24.2,
    color: "#aab8c9",
  },
  { name: "Hindus", people: 1_180_000_000, share: 14.9, color: "#e69b5b" },
  { name: "Buddhists", people: 324_000_000, share: 4.1, color: "#e9c47b" },
  {
    name: "Other religions",
    people: 172_000_000,
    share: 2.2,
    color: "#ac9ae1",
  },
  { name: "Jews", people: 14_800_000, share: 0.2, color: "#db879f" },
];

export type EarthFact = {
  label: string;
  value: string;
  detail: string;
};

export const EARTH_FACTS: EarthFact[] = [
  {
    label: "Diameter",
    value: "12,742 km",
    detail: "Measured at the equator — wide enough for about 3.7 Moons side by side.",
  },
  {
    label: "Circumference",
    value: "40,075 km",
    detail: "The distance around the equator, a little over 40,000 kilometres.",
  },
  {
    label: "Surface area",
    value: "510.1M km²",
    detail: "Of which land makes up only about 148.9 million km².",
  },
  {
    label: "Ocean coverage",
    value: "71%",
    detail: "Nearly three quarters of the surface is water — the original blue marble.",
  },
  {
    label: "Age",
    value: "4.54 billion years",
    detail: "Formed from the solar nebula alongside the rest of the solar system.",
  },
  {
    label: "Day length",
    value: "23h 56m",
    detail: "One sidereal rotation; the solar day we live by averages 24 hours.",
  },
  {
    label: "Orbital period",
    value: "365.25 days",
    detail: "One trip around the Sun — the quarter day is why leap years exist.",
  },
  {
    label: "Distance from the Sun",
    value: "149.6M km",
    detail: "One astronomical unit. Sunlight takes about 8 minutes 20 seconds to arrive.",
  },
  {
    label: "Moons",
    value: "1",
    detail: "The Moon — unusually large for its planet, and slowly drifting away.",
  },
];
