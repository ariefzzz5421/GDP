/**
 * Long-term GDP projections, sourced — estimates, not facts.
 *
 * PwC, "The World in 2050" (Feb 2017), Table 1: GDP at PPP, constant
 * 2016 US$ billions. 2016 = IMF estimate, 2030/2050 = PwC projection.
 * Goldman Sachs Global Economics Paper, "The Path to 2075" (Dec 2022):
 * real GDP in 2021 US$ trillions. Different basis — never blended.
 */
export type ProjectionRow = {
  code: string;
  name: string;
  iso2: string;
  y2016?: number; // US$ bn, PPP constant 2016
  y2030?: number;
  y2050: number;
};

export const PWC_2050: ProjectionRow[] = [
  { code: "CHN", name: "China", iso2: "cn", y2016: 21269, y2030: 38008, y2050: 58499 },
  { code: "USA", name: "United States", iso2: "us", y2016: 18562, y2030: 23475, y2050: 34102 },
  { code: "IND", name: "India", iso2: "in", y2016: 8721, y2030: 19511, y2050: 44128 },
  { code: "JPN", name: "Japan", iso2: "jp", y2016: 4932, y2030: 5606, y2050: 6779 },
  { code: "DEU", name: "Germany", iso2: "de", y2016: 3979, y2030: 4707, y2050: 6138 },
  { code: "RUS", name: "Russia", iso2: "ru", y2016: 3745, y2030: 4736, y2050: 7131 },
  { code: "BRA", name: "Brazil", iso2: "br", y2016: 3135, y2030: 4439, y2050: 7540 },
  { code: "IDN", name: "Indonesia", iso2: "id", y2016: 3028, y2030: 5424, y2050: 10502 },
  { code: "GBR", name: "United Kingdom", iso2: "gb", y2016: 2788, y2030: 3638, y2050: 5369 },
  { code: "FRA", name: "France", iso2: "fr", y2016: 2737, y2030: 3377, y2050: 4705 },
  { code: "MEX", name: "Mexico", iso2: "mx", y2016: 2307, y2030: 3661, y2050: 6863 },
  { code: "TUR", name: "Türkiye", iso2: "tr", y2050: 5184 },
  { code: "SAU", name: "Saudi Arabia", iso2: "sa", y2050: 4694 },
  { code: "NGA", name: "Nigeria", iso2: "ng", y2050: 4348 },
  { code: "EGY", name: "Egypt", iso2: "eg", y2050: 4333 },
  { code: "PAK", name: "Pakistan", iso2: "pk", y2050: 4236 },
  { code: "IRN", name: "Iran", iso2: "ir", y2050: 3900 },
  { code: "KOR", name: "South Korea", iso2: "kr", y2050: 3539 },
  { code: "PHL", name: "Philippines", iso2: "ph", y2050: 3334 },
  { code: "VNM", name: "Vietnam", iso2: "vn", y2050: 3176 },
];

/** Goldman Sachs (Dec 2022), real GDP, 2021 US$ trillions. */
export const GOLDMAN_2050 = [
  { rank: 1, name: "China", iso2: "cn", value: 41.9 },
  { rank: 2, name: "United States", iso2: "us", value: 37.2 },
  { rank: 3, name: "India", iso2: "in", value: 22.2 },
  { rank: 4, name: "Indonesia", iso2: "id", value: 6.3 },
  { rank: 5, name: "Germany", iso2: "de", value: 6.2 },
];
export const GOLDMAN_2075 = [
  { rank: 1, name: "China", iso2: "cn", value: 57.0 },
  { rank: 2, name: "India", iso2: "in", value: 52.5 },
  { rank: 3, name: "United States", iso2: "us", value: 51.5 },
];

/**
 * Benzell et al., "The Future of Global Economic Power" (Dec 2023),
 * Global Gaidar Model baseline (univariate productivity catch-up):
 * share of 2100 world GDP, %. Calibrated to 2017 UN demographics +
 * IMF PPP data. Regions, not only countries — labelled as such.
 * Table 11. Estimates under strong assumptions, not facts.
 */
export const GAIDAR_2100 = [
  { rank: 1, name: "China", iso2: "cn", share: 27.0 },
  { rank: 2, name: "India", iso2: "in", share: 16.2 },
  { rank: 3, name: "United States", iso2: "us", share: 12.3 },
  { rank: 4, name: "Western Europe (EU + Israel)", iso2: null, share: 11.9 },
  { rank: 5, name: "Middle East & North Africa", iso2: null, share: 8.3 },
  { rank: 6, name: "South Asia–Pacific (incl. Indonesia)", iso2: null, share: 7.4 },
  { rank: 7, name: "Sub-Saharan Africa", iso2: null, share: 3.7 },
  { rank: 8, name: "Japan · Korea · Singapore · Hong Kong", iso2: null, share: 3.5 },
  { rank: 9, name: "Canada · Australia · New Zealand", iso2: null, share: 1.9 },
  { rank: 10, name: "United Kingdom", iso2: "gb", share: 1.6 },
];
