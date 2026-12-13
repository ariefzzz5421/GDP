/**
 * Wealth tiers by country — real published counts, one source per tier.
 * Shares of the global tier total are derived (count / global total).
 * Definitions differ per source and are never blended into one series:
 *  - HNWI: net worth >= US$1m (UBS Global Wealth Report 2026, end-2025)
 *  - UHNWI: net worth >= US$30m (Altrata World Ultra Wealth Report 2026, YE 2025)
 *  - Billionaire: net worth >= US$1bn (Forbes World's Billionaires 2026, 1 Mar 2026)
 *  - Beyond: centibillionaires >= US$100bn (Forbes 2026)
 */
export type WealthTier = {
  id: string;
  name: string;
  threshold: string;
  globalCount: number;
  globalWealth?: string;
  source: string;
  sourceUrl: string;
  asOf: string;
  note: string;
  countries: { name: string; count: number }[];
};

export const WEALTH_TIERS: WealthTier[] = [
  {
    id: "hnwi",
    name: "HNWI",
    threshold: "US$1 million+",
    globalCount: 57_500_000,
    source: "UBS Global Wealth Report 2026",
    sourceUrl:
      "https://www.ubs.com/content/news/en/2026/06/30/gwr-2026/_jcr_content/root/contentarea/mainpar/gridcontrol/col_2/linklistnewlook/actionbutton.1600057443.file/PS9jb250ZW50L2RhbS9hc3NldHMvbmV3cy8yMDI2LzA2LzMwLzIwMjYwNjMwLW1yLWd3cjI2LWVuLnBkZg==/20260630-mr-gwr26-en.pdf",
    asOf: "End of 2025",
    note: "USD millionaires by net worth (home equity included). Canada is the previous edition's estimate — UBS 2026 does not publish a standalone Canada figure.",
    countries: [
      { name: "United States", count: 23_627_000 },
      { name: "China (mainland)", count: 5_305_000 },
      { name: "Japan", count: 2_902_000 },
      { name: "Germany", count: 2_648_000 },
      { name: "United Kingdom", count: 2_428_000 },
      { name: "France", count: 2_388_000 },
      { name: "Canada", count: 2_098_000 },
      { name: "Australia", count: 1_634_000 },
      { name: "South Korea", count: 1_317_000 },
      { name: "Netherlands", count: 1_294_000 },
    ],
  },
  {
    id: "uhnwi",
    name: "UHNWI",
    threshold: "US$30 million+",
    globalCount: 556_850,
    globalWealth: "US$63.8 trillion combined",
    source: "Altrata World Ultra Wealth Report 2026",
    sourceUrl: "https://altrata.com/articles/key-findings-world-ultra-wealth-report-2026",
    asOf: "Year-end 2025",
    note: "Ultra-high-net-worth individuals by country of residence. Three-quarters of the global UHNW population lives in these 10 countries.",
    countries: [
      { name: "United States", count: 206_880 },
      { name: "China", count: 55_490 },
      { name: "Germany", count: 28_330 },
      { name: "Japan", count: 22_435 },
      { name: "United Kingdom", count: 20_495 },
      { name: "Hong Kong", count: 18_290 },
      { name: "Canada", count: 17_590 },
      { name: "France", count: 15_540 },
      { name: "Italy", count: 12_905 },
      { name: "India", count: 11_275 },
    ],
  },
  {
    id: "billionaire",
    name: "Billionaire",
    threshold: "US$1 billion+",
    globalCount: 3_428,
    globalWealth: "US$20.1 trillion combined",
    source: "Forbes World's Billionaires 2026",
    sourceUrl:
      "https://www.forbesindia.com/amp/article/billionaires/the-worlds-billionaires-list-3428-globally-worth-20-1-trillion-as-a-group/2994157/1",
    asOf: "1 March 2026",
    note: "Counted by country of citizenship; Hong Kong and Taiwan are listed separately from mainland China. Net worths are Forbes estimates, not audited figures.",
    countries: [
      { name: "United States", count: 989 },
      { name: "China (mainland)", count: 539 },
      { name: "India", count: 229 },
      { name: "Germany", count: 212 },
      { name: "Russia", count: 147 },
      { name: "Italy", count: 89 },
      { name: "Canada", count: 82 },
      { name: "Hong Kong", count: 71 },
      { name: "Brazil", count: 70 },
      { name: "Taiwan", count: 66 },
    ],
  },
];

export const BEYOND = [
  {
    name: "Centibillionaire",
    threshold: "US$100 billion+",
    count: 20,
    detail:
      "A record 20 people on Forbes' 2026 list, worth US$3.8 trillion combined — more than the bottom 2,082 billionaires together.",
  },
  {
    name: "US$200 billion club",
    threshold: "US$200 billion+",
    count: 5,
    detail:
      "Five fortunes above US$200 billion in 2026: Elon Musk, Larry Page, Sergey Brin, Jeff Bezos and Mark Zuckerberg.",
  },
  {
    name: "Trillionaire",
    threshold: "US$1 trillion+",
    count: 1,
    detail:
      "Elon Musk became the first trillionaire on record in June 2026 (Forbes estimates). One person, one tier.",
  },
];
