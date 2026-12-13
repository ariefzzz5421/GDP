/**
 * Wealth tiers by country — real published counts, one source per tier.
 * Shares of the global tier total are derived (count / global total).
 * Definitions differ per source and are never blended into one series:
 *  - HNWI: net worth >= US$1m (UBS Global Wealth Report 2026, end-2025)
 *  - UHNWI: net worth >= US$30m (Altrata World Ultra Wealth Report 2026, YE 2025)
 *  - Centimillionaire: liquid investable assets >= US$100m (Henley & Partners 2025, Dec 2024)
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
  shareBase?: number;
  countries: { name: string; iso2: string; count: number }[];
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
      { name: "United States", iso2: "us", count: 23_627_000 },
      { name: "China (mainland)", iso2: "cn", count: 5_305_000 },
      { name: "Japan", iso2: "jp", count: 2_902_000 },
      { name: "Germany", iso2: "de", count: 2_648_000 },
      { name: "United Kingdom", iso2: "gb", count: 2_428_000 },
      { name: "France", iso2: "fr", count: 2_388_000 },
      { name: "Canada", iso2: "ca", count: 2_098_000 },
      { name: "Australia", iso2: "au", count: 1_634_000 },
      { name: "South Korea", iso2: "kr", count: 1_317_000 },
      { name: "Netherlands", iso2: "nl", count: 1_294_000 },
      { name: "Italy", iso2: "it", count: 1_235_000 },
      { name: "Spain", iso2: "es", count: 1_077_000 },
      { name: "Switzerland", iso2: "ch", count: 944_000 },
      { name: "India", iso2: "in", count: 944_000 },
      { name: "Taiwan", iso2: "tw", count: 772_000 },
      { name: "Hong Kong", iso2: "hk", count: 628_000 },
      { name: "Belgium", iso2: "be", count: 556_000 },
      { name: "Sweden", iso2: "se", count: 507_000 },
      { name: "Russia", iso2: "ru", count: 447_000 },
      { name: "Brazil", iso2: "br", count: 386_000 },
      { name: "Saudi Arabia", iso2: "sa", count: 348_000 },
      { name: "Mexico", iso2: "mx", count: 333_000 },
      { name: "Singapore", iso2: "sg", count: 244_000 },
      { name: "Israel", iso2: "il", count: 195_000 },
      { name: "Ireland", iso2: "ie", count: 192_000 },
      { name: "UAE", iso2: "ae", count: 183_000 },
      { name: "Portugal", iso2: "pt", count: 181_000 },
      { name: "Poland", iso2: "pl", count: 101_000 },
      { name: "South Africa", iso2: "za", count: 97_000 },
      { name: "Türkiye", iso2: "tr", count: 93_000 },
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
    shareBase: 713_626,
    note: "Global total: Altrata (556,850). Country ranking: Knight Frank Wealth Report 2026 model (world 713,626) — a different model, so country counts run higher than Altrata; percentages use the Knight Frank world total.",
    countries: [
      { name: "United States", iso2: "us", count: 251_352 },
      { name: "China", iso2: "cn", count: 121_677 },
      { name: "Germany", iso2: "de", count: 38_215 },
      { name: "United Kingdom", iso2: "gb", count: 28_876 },
      { name: "France", iso2: "fr", count: 21_518 },
      { name: "India", iso2: "in", count: 19_877 },
      { name: "Japan", iso2: "jp", count: 18_914 },
      { name: "Switzerland", iso2: "ch", count: 17_692 },
      { name: "Australia", iso2: "au", count: 16_460 },
      { name: "Italy", iso2: "it", count: 15_433 },
      { name: "Canada", iso2: "ca", count: 12_920 },
      { name: "Spain", iso2: "es", count: 9_186 },
      { name: "Russia", iso2: "ru", count: 8_399 },
      { name: "Taiwan", iso2: "tw", count: 7_640 },
      { name: "South Korea", iso2: "kr", count: 7_310 },
      { name: "Singapore", iso2: "sg", count: 7_171 },
      { name: "Sweden", iso2: "se", count: 6_845 },
      { name: "Hong Kong", iso2: "hk", count: 6_788 },
      { name: "Brazil", iso2: "br", count: 5_808 },
      { name: "Israel", iso2: "il", count: 5_462 },
      { name: "Netherlands", iso2: "nl", count: 5_077 },
      { name: "UAE", iso2: "ae", count: 4_851 },
      { name: "Denmark", iso2: "dk", count: 4_657 },
      { name: "Saudi Arabia", iso2: "sa", count: 4_388 },
      { name: "Turkey", iso2: "tr", count: 4_208 },
      { name: "Austria", iso2: "at", count: 4_188 },
      { name: "Mexico", iso2: "mx", count: 3_860 },
      { name: "Indonesia", iso2: "id", count: 3_833 },
      { name: "Poland", iso2: "pl", count: 3_017 },
      { name: "Thailand", iso2: "th", count: 2_853 },
    ],
  },
  {
    id: "centimillionaire",
    name: "Centimillionaire",
    threshold: "US$100 million+",
    globalCount: 30_450,
    source: "Henley & Partners USA Wealth Report 2025 (New World Wealth)",
    sourceUrl: "https://www.henleyglobal.com/newsroom/press-releases/usa-wealth-report-2025",
    asOf: "December 2024",
    note: "Liquid investable assets of US$100 million or more, by country of residence — a stricter, liquid-wealth basis than net worth, so this count sits below net-worth-based estimates for the same threshold. Henley publishes a top 10 only — no official top 30 exists for this tier.",
    countries: [
      { name: "United States", iso2: "us", count: 10_835 },
      { name: "China", iso2: "cn", count: 2_258 },
      { name: "Germany", iso2: "de", count: 1_043 },
      { name: "United Kingdom", iso2: "gb", count: 730 },
      { name: "Japan", iso2: "jp", count: 724 },
      { name: "Switzerland", iso2: "ch", count: 657 },
      { name: "France", iso2: "fr", count: 635 },
      { name: "Australia", iso2: "au", count: 510 },
      { name: "Canada", iso2: "ca", count: 505 },
      { name: "Italy", iso2: "it", count: 460 },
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
      { name: "United States", iso2: "us", count: 989 },
      { name: "China (mainland)", iso2: "cn", count: 539 },
      { name: "India", iso2: "in", count: 229 },
      { name: "Germany", iso2: "de", count: 212 },
      { name: "Russia", iso2: "ru", count: 147 },
      { name: "Italy", iso2: "it", count: 89 },
      { name: "Canada", iso2: "ca", count: 82 },
      { name: "Hong Kong", iso2: "hk", count: 71 },
      { name: "Brazil", iso2: "br", count: 70 },
      { name: "Taiwan", iso2: "tw", count: 66 },
      { name: "United Kingdom", iso2: "gb", count: 56 },
      { name: "Singapore", iso2: "sg", count: 55 },
      { name: "France", iso2: "fr", count: 51 },
      { name: "Sweden", iso2: "se", count: 50 },
      { name: "South Korea", iso2: "kr", count: 49 },
      { name: "Australia", iso2: "au", count: 47 },
      { name: "Switzerland", iso2: "ch", count: 45 },
      { name: "Israel", iso2: "il", count: 42 },
      { name: "Japan", iso2: "jp", count: 41 },
      { name: "Spain", iso2: "es", count: 34 },
      { name: "Indonesia", iso2: "id", count: 33 },
      { name: "Turkey", iso2: "tr", count: 32 },
      { name: "Thailand", iso2: "th", count: 25 },
      { name: "Mexico", iso2: "mx", count: 22 },
      { name: "Malaysia", iso2: "my", count: 19 },
      { name: "Norway", iso2: "no", count: 17 },
      { name: "Greece", iso2: "gr", count: 16 },
      { name: "Philippines", iso2: "ph", count: 15 },
      { name: "Saudi Arabia", iso2: "sa", count: 15 },
      { name: "Netherlands", iso2: "nl", count: 13 },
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

/** The full named wealth ladder, minimum wealth per level. Counts only where a
 *  primary publisher reports them on this page; "—" = no official global count. */
export const WEALTH_LADDER = [
  { name: "Millionaire / HNWI", minimum: "US$1 million", count: "57,500,000" },
  { name: "Decamillionaire", minimum: "US$10 million", count: "—" },
  { name: "UHNWI", minimum: "US$30 million", count: "556,850" },
  { name: "Centimillionaire", minimum: "US$100 million", count: "30,450" },
  { name: "Billionaire", minimum: "US$1 billion", count: "3,428" },
  { name: "Decabillionaire", minimum: "US$10 billion", count: "—" },
  { name: "Centibillionaire", minimum: "US$100 billion", count: "20" },
  { name: "Trillionaire", minimum: "US$1 trillion", count: "1" },
];

/** Billionaires whose religion is publicly verified — self-description or
 *  reliable biographical reporting only. Not a ranking, not complete:
 *  no primary publisher breaks billionaires down by faith. */
export const VERIFIED_RELIGION = [
  { name: "Aliko Dangote", photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Al_Shabani_at_the_acquisition_of_Dangote_Cement_by_ICD_in_2014_%28cropped%29.jpg/330px-Al_Shabani_at_the_acquisition_of_Dangote_Cement_by_ICD_in_2014_%28cropped%29.jpg", country: "Nigeria", iso2: "ng", religion: "Islam", basis: "Practicing Muslim (Britannica)", sourceUrl: "https://www.britannica.com/biography/Aliko-Dangote" },
  { name: "Azim Premji", photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Azim_H._Premji_World_Economic_Forum_2013.jpg/330px-Azim_H._Premji_World_Economic_Forum_2013.jpg", country: "India", iso2: "in", religion: "Islam (Shia Nizari Ismaili)", basis: "Born into a Khoja Ismaili Muslim family; listed in The 500 Most Influential Muslims", sourceUrl: "https://en.wikipedia.org/wiki/Azim_Premji" },
  { name: "Mukesh Ambani", photo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Mukesh_Ambani.jpg", country: "India", iso2: "in", religion: "Hinduism", basis: "Gujarati Hindu family; documented temple worship and pilgrimage", sourceUrl: "https://www.ebsco.com/research-starters/biography/mukesh-ambani/" },
  { name: "Li Ka-shing", photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Li_Ka_Shing.jpg/330px-Li_Ka_Shing.jpg", country: "Hong Kong", iso2: "hk", religion: "Buddhism", basis: "Follower of Buddhism; funded Tsz Shan Monastery", sourceUrl: "https://en.wikipedia.org/wiki/Li_Ka-Shing" },
  { name: "Michael Bloomberg", photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Michael_Bloomberg_by_Gage_Skidmore.jpg/330px-Michael_Bloomberg_by_Gage_Skidmore.jpg", country: "United States", iso2: "us", religion: "Judaism", basis: "\u201cI believe in Judaism, I was raised a Jew\u201d (CFR profile)", sourceUrl: "https://www.cfr.org/articles/meet-michael-bloomberg-democratic-presidential-candidate" },
  { name: "Miriam Adelson", photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Miriam_Adelson_2023.jpg/330px-Miriam_Adelson_2023.jpg", country: "Israel / United States", iso2: "il", religion: "Judaism", basis: "Describes herself as a proud Jew, traditional in observance", sourceUrl: "https://www.hadassahmagazine.org/2014/10/22/miriam-adelson/" },
  { name: "David Green", country: "United States", iso2: "us", religion: "Christianity (Evangelical)", basis: "Hobby Lobby founder; business run on biblical principles, Museum of the Bible funder", sourceUrl: "https://religionnews.com/2026/08/11/the-hobby-lobby-billionaires-and-the-dangers-of-faith-backed-by-vast-wealth/" },
  { name: "Nassef Sawiris", country: "Egypt", iso2: "eg", religion: "Christianity (Coptic)", basis: "Born into a Coptic Christian family", sourceUrl: "https://en.wikipedia.org/wiki/Nassef_Sawiris" },
];
