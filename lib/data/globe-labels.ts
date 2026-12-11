/**
 * Top-30 GDP labels for the hero globe. GDP, growth and population are taken verbatim from
 * public/data/modern.json (World Bank · World Development Indicators, 2025;
 * GDP current US$, population SP.POP.TOTL) — regenerate
 * from that file when the dataset refreshes; do not hand-edit numbers.
 * Coordinates are capital-city lat/lon, used only to place markers.
 */
export const GLOBE_LABEL_YEAR = 2025;
export type GlobeLabel = { rank: number; code: string; name: string; iso2: string; gdp: number; growth: number; population: number; lat: number; lon: number };
export const GLOBE_LABELS: GlobeLabel[] = [
  { rank: 1, code: "USA", name: "United States", iso2: "us", gdp: 30769700000000, growth: 2.16, population: 341784857, lat: 38.9, lon: -77.0 },
  { rank: 2, code: "CHN", name: "China", iso2: "cn", gdp: 19498039388043, growth: 4.96, population: 1406585000, lat: 39.9, lon: 116.4 },
  { rank: 3, code: "DEU", name: "Germany", iso2: "de", gdp: 5050922925047, growth: 0.24, population: 83491249, lat: 52.5, lon: 13.4 },
  { rank: 4, code: "JPN", name: "Japan", iso2: "jp", gdp: 4435162999977, growth: 1.19, population: 123366734, lat: 35.7, lon: 139.7 },
  { rank: 5, code: "GBR", name: "United Kingdom", iso2: "gb", gdp: 4002587541846, growth: 1.39, population: 69487000, lat: 51.5, lon: -0.1 },
  { rank: 6, code: "IND", name: "India", iso2: "in", gdp: 3956067115772, growth: 7.57, population: 1463865525, lat: 28.6, lon: 77.2 },
  { rank: 7, code: "FRA", name: "France", iso2: "fr", gdp: 3366315927447, growth: 0.84, population: 68720337, lat: 48.9, lon: 2.35 },
  { rank: 8, code: "RUS", name: "Russia", iso2: "ru", gdp: 2561310169359, growth: 1.0, population: 143513328, lat: 55.8, lon: 37.6 },
  { rank: 9, code: "ITA", name: "Italy", iso2: "it", gdp: 2551556954100, growth: 0.54, population: 58915656, lat: 41.9, lon: 12.5 },
  { rank: 10, code: "CAN", name: "Canada", iso2: "ca", gdp: 2319899772426, growth: 1.74, population: 41651653, lat: 45.4, lon: -75.7 },
  { rank: 11, code: "BRA", name: "Brazil", iso2: "br", gdp: 2279920092492, growth: 2.29, population: 212812405, lat: -15.8, lon: -47.9 },
  { rank: 12, code: "ESP", name: "Spain", iso2: "es", gdp: 1906453309986, growth: 2.82, population: 49355143, lat: 40.4, lon: -3.7 },
  { rank: 13, code: "KOR", name: "South Korea", iso2: "kr", gdp: 1872374961553, growth: 1.01, population: 51684564, lat: 37.6, lon: 127.0 },
  { rank: 14, code: "MEX", name: "Mexico", iso2: "mx", gdp: 1832641364776, growth: 0.56, population: 131946900, lat: 19.4, lon: -99.1 },
  { rank: 15, code: "AUS", name: "Australia", iso2: "au", gdp: 1798518933689, growth: 1.35, population: 27614411, lat: -35.3, lon: 149.1 },
  { rank: 16, code: "TUR", name: "Türkiye", iso2: "tr", gdp: 1597293229287, growth: 3.6, population: 85878556, lat: 39.9, lon: 32.9 },
  { rank: 17, code: "IDN", name: "Indonesia", iso2: "id", gdp: 1445642584163, growth: 5.11, population: 285721236, lat: -6.2, lon: 106.8 },
  { rank: 18, code: "NLD", name: "Netherlands", iso2: "nl", gdp: 1332767651100, growth: 1.78, population: 18087633, lat: 52.4, lon: 4.9 },
  { rank: 19, code: "SAU", name: "Saudi Arabia", iso2: "sa", gdp: 1276942933333, growth: 4.5, population: 36973555, lat: 24.7, lon: 46.7 },
  { rank: 20, code: "CHE", name: "Switzerland", iso2: "ch", gdp: 1043529899250, growth: 1.3, population: 9092436, lat: 46.9, lon: 7.4 },
  { rank: 21, code: "POL", name: "Poland", iso2: "pl", gdp: 1035491784197, growth: 3.57, population: 36435861, lat: 52.2, lon: 21.0 },
  { rank: 22, code: "BEL", name: "Belgium", iso2: "be", gdp: 725466462859, growth: 0.98, population: 11941781, lat: 50.8, lon: 4.4 },
  { rank: 23, code: "IRL", name: "Ireland", iso2: "ie", gdp: 721701359046, growth: 12.34, population: 5484367, lat: 53.3, lon: -6.3 },
  { rank: 24, code: "ARG", name: "Argentina", iso2: "ar", gdp: 683097891618, growth: 4.37, population: 45851378, lat: -34.6, lon: -58.4 },
  { rank: 25, code: "SWE", name: "Sweden", iso2: "se", gdp: 668998664082, growth: 1.54, population: 10596620, lat: 59.3, lon: 18.1 },
  { rank: 26, code: "ISR", name: "Israel", iso2: "il", gdp: 610777842873, growth: 2.93, population: 10122800, lat: 31.8, lon: 35.2 },
  { rank: 27, code: "SGP", name: "Singapore", iso2: "sg", gdp: 603869516998, growth: 5.03, population: 6111175, lat: 1.35, lon: 103.8 },
  { rank: 28, code: "AUT", name: "Austria", iso2: "at", gdp: 579470021095, growth: 0.62, population: 9208163, lat: 48.2, lon: 16.4 },
  { rank: 29, code: "THA", name: "Thailand", iso2: "th", gdp: 577009981112, growth: 2.44, population: 71619863, lat: 13.8, lon: 100.5 },
  { rank: 30, code: "NOR", name: "Norway", iso2: "no", gdp: 530755719438, growth: 1.09, population: 5610870, lat: 59.9, lon: 10.7 },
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
