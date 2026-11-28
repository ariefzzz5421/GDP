/**
 * Platform & connected-humanity reference data for the /platforms page.
 *
 * Platform user counts: Statista, "Most popular social networks worldwide
 * as of October 2025, by number of monthly active users", compiled with
 * DataReportal. Some figures are company-reported monthly active users
 * (MAU); others — marked "Ad reach" — are advertising-reach numbers from
 * the platforms' own ad tools, the closest public equivalent.
 *
 * World population: UN World Population Prospects 2024 (the same model
 * the /earth page uses). Social-media identities: DataReportal, October
 * 2025. Accounts are not people — one person holds many accounts, which
 * is why the top 10 sum to more than the population of the Earth.
 */

export interface Platform {
  name: string;
  owner: string;
  /** Users in people/accounts, as reported for October 2025. */
  users: number;
  /** Simple Icons slug, used for the official brand glyph. */
  iconSlug: string;
  /** Brand colour as a hex string, e.g. "#1877F2". */
  color: string;
  metric: "MAU" | "Ad reach";
}

/** Mid-2026 world population estimate (UN WPP 2024 model). */
export const WORLD_POPULATION_2026 = 8_300_678_396;

/** Social-media user identities worldwide, October 2025 (DataReportal). */
export const SOCIAL_IDENTITIES = 5_660_000_000;

export const PLATFORMS: Platform[] = [
  { name: "Facebook", owner: "Meta", users: 3_070_000_000, iconSlug: "facebook", color: "#1877F2", metric: "MAU" },
  { name: "WhatsApp", owner: "Meta", users: 3_000_000_000, iconSlug: "whatsapp", color: "#25D366", metric: "MAU" },
  { name: "Instagram", owner: "Meta", users: 3_000_000_000, iconSlug: "instagram", color: "#E4405F", metric: "MAU" },
  { name: "YouTube", owner: "Google", users: 2_580_000_000, iconSlug: "youtube", color: "#FF0000", metric: "Ad reach" },
  { name: "TikTok", owner: "ByteDance", users: 1_990_000_000, iconSlug: "tiktok", color: "#FE2C55", metric: "Ad reach" },
  { name: "WeChat", owner: "Tencent", users: 1_410_000_000, iconSlug: "wechat", color: "#07C160", metric: "MAU" },
  { name: "Telegram", owner: "Telegram", users: 1_000_000_000, iconSlug: "telegram", color: "#26A5E4", metric: "MAU" },
  { name: "Messenger", owner: "Meta", users: 942_000_000, iconSlug: "messenger", color: "#00B2FF", metric: "Ad reach" },
  { name: "Snapchat", owner: "Snap", users: 932_000_000, iconSlug: "snapchat", color: "#FFFC00", metric: "MAU" },
  { name: "Reddit", owner: "Reddit", users: 765_000_000, iconSlug: "reddit", color: "#FF4500", metric: "Ad reach" },
];

/** A platform's user count as a share of everyone on Earth, in percent. */
export function platformShare(users: number): number {
  return (users / WORLD_POPULATION_2026) * 100;
}

/** Combined user count across all listed platforms. */
export const TOTAL_PLATFORM_USERS = PLATFORMS.reduce(
  (sum, p) => sum + p.users,
  0,
);

/** Official brand-icon URL (Simple Icons CDN) in the platform's colour. */
export function platformIconUrl(platform: Platform): string {
  return `https://cdn.simpleicons.org/${platform.iconSlug}/${platform.color.replace("#", "")}`;
}

export type PlatformSource = {
  id: "rankings" | "population" | "icons" | "code";
  label: string;
  title: string;
  href: string;
  note: string;
};

export const PLATFORM_SOURCES: PlatformSource[] = [
  {
    id: "rankings",
    label: "PLATFORM RANKINGS",
    title: "Statista — most popular social networks worldwide (October 2025)",
    href: "https://www.statista.com/statistics/272014/global-social-networks-ranked-by-number-of-users/",
    note: "Monthly active users and advertising reach as reported by each platform, compiled with DataReportal's global digital reporting.",
  },
  {
    id: "population",
    label: "WORLD POPULATION",
    title: "UN World Population Prospects 2024 (via Worldometers)",
    href: "https://www.worldometers.info/world-population/",
    note: "The 8.30 billion denominator is the mid-2026 estimate — the same model behind the live counter on the Earth page.",
  },
  {
    id: "icons",
    label: "BRAND ICONS",
    title: "Simple Icons",
    href: "https://simpleicons.org/",
    note: "Official brand glyphs, served by the Simple Icons CDN in each platform's brand colour.",
  },
  {
    id: "code",
    label: "SOURCE CODE",
    title: "github.com/ariefzzz5421/GDP",
    href: "https://github.com/ariefzzz5421/GDP",
    note: "The code and data behind this page are open source.",
  },
];
