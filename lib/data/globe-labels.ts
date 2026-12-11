/**
 * Top-15 GDP labels for the hero globe. Values are taken verbatim from
 * public/data/modern.json (World Bank · World Development Indicators, 2025, current US$) — regenerate
 * from that file when the dataset refreshes; do not hand-edit numbers.
 * Coordinates are capital-city lat/lon, used only to place markers.
 */
export const GLOBE_LABEL_YEAR = 2025;
export type GlobeLabel = { rank: number; code: string; iso2: string; gdp: number; lat: number; lon: number };
export const GLOBE_LABELS: GlobeLabel[] = [
  { rank: 1, code: "USA", iso2: "us", gdp: 30769700000000, lat: 38.9, lon: -77.0 },
  { rank: 2, code: "CHN", iso2: "cn", gdp: 19498039388043, lat: 39.9, lon: 116.4 },
  { rank: 3, code: "DEU", iso2: "de", gdp: 5050922925047, lat: 52.5, lon: 13.4 },
  { rank: 4, code: "JPN", iso2: "jp", gdp: 4435162999977, lat: 35.7, lon: 139.7 },
  { rank: 5, code: "GBR", iso2: "gb", gdp: 4002587541846, lat: 51.5, lon: -0.1 },
  { rank: 6, code: "IND", iso2: "in", gdp: 3956067115772, lat: 28.6, lon: 77.2 },
  { rank: 7, code: "FRA", iso2: "fr", gdp: 3366315927447, lat: 48.9, lon: 2.35 },
  { rank: 8, code: "RUS", iso2: "ru", gdp: 2561310169359, lat: 55.8, lon: 37.6 },
  { rank: 9, code: "ITA", iso2: "it", gdp: 2551556954100, lat: 41.9, lon: 12.5 },
  { rank: 10, code: "CAN", iso2: "ca", gdp: 2319899772426, lat: 45.4, lon: -75.7 },
  { rank: 11, code: "BRA", iso2: "br", gdp: 2279920092492, lat: -15.8, lon: -47.9 },
  { rank: 12, code: "ESP", iso2: "es", gdp: 1906453309986, lat: 40.4, lon: -3.7 },
  { rank: 13, code: "KOR", iso2: "kr", gdp: 1872374961553, lat: 37.6, lon: 127.0 },
  { rank: 14, code: "MEX", iso2: "mx", gdp: 1832641364776, lat: 19.4, lon: -99.1 },
  { rank: 15, code: "AUS", iso2: "au", gdp: 1798518933689, lat: -35.3, lon: 149.1 },
];

/** Top-20 GDP tape entries, same dataset/year as the globe labels. */
export const GDP_TAPE: { rank: number; code: string; name: string; iso2: string; gdp: number }[] = [
  { rank: 1, code: "USA", name: "United States", iso2: "us", gdp: 30769700000000 },
  { rank: 2, code: "CHN", name: "China", iso2: "cn", gdp: 19498039388043 },
  { rank: 3, code: "DEU", name: "Germany", iso2: "de", gdp: 5050922925047 },
  { rank: 4, code: "JPN", name: "Japan", iso2: "jp", gdp: 4435162999977 },
  { rank: 5, code: "GBR", name: "United Kingdom", iso2: "gb", gdp: 4002587541846 },
  { rank: 6, code: "IND", name: "India", iso2: "in", gdp: 3956067115772 },
  { rank: 7, code: "FRA", name: "France", iso2: "fr", gdp: 3366315927447 },
  { rank: 8, code: "RUS", name: "Russia", iso2: "ru", gdp: 2561310169359 },
  { rank: 9, code: "ITA", name: "Italy", iso2: "it", gdp: 2551556954100 },
  { rank: 10, code: "CAN", name: "Canada", iso2: "ca", gdp: 2319899772426 },
  { rank: 11, code: "BRA", name: "Brazil", iso2: "br", gdp: 2279920092492 },
  { rank: 12, code: "ESP", name: "Spain", iso2: "es", gdp: 1906453309986 },
  { rank: 13, code: "KOR", name: "South Korea", iso2: "kr", gdp: 1872374961553 },
  { rank: 14, code: "MEX", name: "Mexico", iso2: "mx", gdp: 1832641364776 },
  { rank: 15, code: "AUS", name: "Australia", iso2: "au", gdp: 1798518933689 },
  { rank: 16, code: "TUR", name: "Türkiye", iso2: "tr", gdp: 1597293229287 },
  { rank: 17, code: "IDN", name: "Indonesia", iso2: "id", gdp: 1445642584164 },
  { rank: 18, code: "NLD", name: "Netherlands", iso2: "nl", gdp: 1332767651100 },
  { rank: 19, code: "SAU", name: "Saudi Arabia", iso2: "sa", gdp: 1276942933333 },
  { rank: 20, code: "CHE", name: "Switzerland", iso2: "ch", gdp: 1043529899251 },
];
