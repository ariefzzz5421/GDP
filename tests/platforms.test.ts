import test from "node:test";
import assert from "node:assert/strict";
import {
  PLATFORMS,
  SOCIAL_IDENTITIES,
  TOTAL_PLATFORM_USERS,
  WORLD_POPULATION_2026,
  platformShare,
} from "../lib/data/platforms.ts";

test("there are exactly 10 platforms", () => {
  assert.equal(PLATFORMS.length, 10);
});

test("platforms are sorted descending by users", () => {
  for (let i = 1; i < PLATFORMS.length; i++) {
    assert.ok(
      PLATFORMS[i - 1].users >= PLATFORMS[i].users,
      `${PLATFORMS[i - 1].name} should rank above ${PLATFORMS[i].name}`,
    );
  }
});

test("every platform share is between 0 and 100 percent of world population", () => {
  for (const platform of PLATFORMS) {
    const share = platformShare(platform.users);
    assert.ok(share > 0 && share < 100, `${platform.name} share is ${share}`);
  }
});

test("Facebook's share of world population is about 37.0 percent", () => {
  const facebook = PLATFORMS.find((p) => p.name === "Facebook");
  assert.ok(facebook);
  const share = platformShare(facebook.users);
  assert.ok(Math.abs(share - 37.0) <= 0.1, `Facebook share is ${share}`);
});

test("combined top-10 users are about 18.689B — more than the world population", () => {
  assert.ok(
    Math.abs(TOTAL_PLATFORM_USERS - 18.689e9) < 1e6,
    `combined users are ${TOTAL_PLATFORM_USERS}`,
  );
  assert.ok(TOTAL_PLATFORM_USERS > WORLD_POPULATION_2026);
});

test("social identities are a plausible share of world population", () => {
  const share = platformShare(SOCIAL_IDENTITIES);
  assert.ok(share > 60 && share < 75, `identities share is ${share}`);
});

test("every platform has an icon slug and a valid hex color", () => {
  for (const platform of PLATFORMS) {
    assert.ok(platform.iconSlug.length > 0, `${platform.name} icon slug`);
    assert.match(
      platform.color,
      /^#[0-9A-Fa-f]{6}$/,
      `${platform.name} color ${platform.color}`,
    );
    assert.ok(platform.owner.length > 0, `${platform.name} owner`);
    assert.ok(
      platform.metric === "MAU" || platform.metric === "Ad reach",
      `${platform.name} metric`,
    );
  }
});
