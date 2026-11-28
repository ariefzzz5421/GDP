import test from "node:test";
import assert from "node:assert/strict";
import {
  EARTH_FACTS,
  POPULATION_BASE,
  POPULATION_BASE_DATE,
  RELIGIONS,
  populationAt,
} from "../lib/data/earth.ts";

test("religion shares sum to 100 percent", () => {
  const total = RELIGIONS.reduce((sum, r) => sum + r.share, 0);
  assert.ok(Math.abs(total - 100) < 1e-9, `shares sum to ${total}`);
});

test("religion people counts sum to about 7.89B (2020 world population)", () => {
  const total = RELIGIONS.reduce((sum, r) => sum + r.people, 0);
  assert.ok(
    Math.abs(total - 7.89e9) <= 0.05e9,
    `people sum to ${total}, expected ~7.89B ±0.05B`,
  );
});

test("each religion has a distinct color", () => {
  const colors = RELIGIONS.map((r) => r.color);
  assert.equal(new Set(colors).size, colors.length);
});

test("populationAt returns the base population at the base date", () => {
  assert.equal(populationAt(new Date(POPULATION_BASE_DATE)), POPULATION_BASE);
});

test("populationAt is increasing over time", () => {
  const earlier = populationAt(new Date("2026-01-01T00:00:00Z"));
  const base = populationAt(new Date(POPULATION_BASE_DATE));
  const later = populationAt(new Date("2027-01-01T00:00:00Z"));
  assert.ok(earlier < base);
  assert.ok(base < later);
});

test("earth facts cover the headline measurements", () => {
  assert.ok(EARTH_FACTS.length >= 8);
  for (const fact of EARTH_FACTS) {
    assert.ok(fact.label.length > 0);
    assert.ok(fact.value.length > 0);
    assert.ok(fact.detail.length > 0);
  }
});
