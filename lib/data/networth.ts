/**
 * Wealth tiers by country — real published counts, one source per tier.
 * Shares of the global tier total are derived (count / global total).
 * Definitions differ per source and are never blended into one series:
 *  - HNWI: net worth >= US$1m (UBS Global Wealth Report 2026, end-2025)
 *  - UHNWI: net worth >= US$30m (Altrata World Ultra Wealth Report 2026, YE 2025)
 *  - Centimillionaire: liquid investable assets >= US$100m (Henley & Partners 2025, Dec 2024)
 *  - Billionaire: net worth >= US$1bn (Forbes World's Billionaires 2026, 1 Mar 2026)
 *  - Decabillionaire: > US$10bn, 278 in 2025 (Altrata Billionaire Census 2026)
 *  - Centibillionaire: >= US$100bn, 20 (Forbes 2026); Trillionaire: 1 (Forbes, Jun 2026)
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
    id: "decabillionaire",
    name: "Decabillionaire",
    threshold: "US$10 billion+",
    count: 278,
    detail:
      "278 billionaires held more than US$10 billion in 2025 — about 7% of the global billionaire population, up from 192 in 2021 (Altrata Billionaire Census 2026).",
  },
  {
    id: "centibillionaire",
    name: "Centibillionaire",
    threshold: "US$100 billion+",
    count: 20,
    detail:
      "A record 20 people on Forbes' 2026 list, worth US$3.8 trillion combined — more than the bottom 2,082 billionaires together.",
  },
  {
    id: "trillionaire",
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
  { name: "Decabillionaire", minimum: "US$10 billion", count: "278" },
  { name: "Centibillionaire", minimum: "US$100 billion", count: "20" },
  { name: "Trillionaire", minimum: "US$1 trillion", count: "1" },
];

/** Billionaires by religion — publicly verified cases only (self-description
 *  or reliable biographical reporting). Worth/photo: Forbes 2026 where listed. */
export type ReligionGroup = "Jews" | "Islam" | "Christian" | "Hinduism";
export const VERIFIED_RELIGION: { group: ReligionGroup; name: string; photo: string; country: string; iso2: string; worth: number | null; basis: string; sourceUrl: string }[] = [
 {
  "group": "Jews",
  "name": "Larry Page",
  "photo": "//specials-images.forbesimg.com/imageserve/5c76bcaaa7ea43100043c836/416x416.jpg?background=000000&cropX1=227&cropX2=2022&cropY1=22&cropY2=1817",
  "country": "United States",
  "iso2": "us",
  "worth": 257.0,
  "basis": "Jewish mother; secular household",
  "sourceUrl": "https://en.wikipedia.org/wiki/Larry_Page"
 },
 {
  "group": "Jews",
  "name": "Sergey Brin",
  "photo": "//specials-images.forbesimg.com/imageserve/5c7d7c254bbe6f78090d831f/416x416.jpg?background=000000&cropX1=475&cropX2=2887&cropY1=168&cropY2=2582",
  "country": "United States",
  "iso2": "us",
  "worth": 237.0,
  "basis": "Born to a Russian Jewish family",
  "sourceUrl": "https://en.wikipedia.org/wiki/Sergey_Brin"
 },
 {
  "group": "Jews",
  "name": "Mark Zuckerberg",
  "photo": "//specials-images.forbesimg.com/imageserve/5c76b7d331358e35dd2773a9/416x416.jpg?background=000000&cropX1=0&cropX2=4401&cropY1=0&cropY2=4401",
  "country": "United States",
  "iso2": "us",
  "worth": 222.0,
  "basis": "Raised Reform Jewish; bar mitzvah at 13",
  "sourceUrl": "https://www.ncregister.com/blog/facebooks-mark-zuckerberg-now-thinks-religion-is-very-important"
 },
 {
  "group": "Jews",
  "name": "Larry Ellison",
  "photo": "//specials-images.forbesimg.com/imageserve/5e8b62cfc095010007bffea0/416x416.jpg?background=000000&cropX1=0&cropX2=4529&cropY1=652&cropY2=5184",
  "country": "United States",
  "iso2": "us",
  "worth": 190.0,
  "basis": "Jewish mother; raised in a Reform Jewish home",
  "sourceUrl": "https://www.ebsco.com/research-starters/biography/larry-ellison/"
 },
 {
  "group": "Jews",
  "name": "Michael Bloomberg",
  "photo": "//specials-images.forbesimg.com/imageserve/5c76b4104bbe6f24ad99c35d/416x416.jpg?background=000000&cropX1=165&cropX2=5613&cropY1=321&cropY2=5769",
  "country": "United States",
  "iso2": "us",
  "worth": 109.0,
  "basis": "“I believe in Judaism, I was raised a Jew” (CFR)",
  "sourceUrl": "https://www.cfr.org/articles/meet-michael-bloomberg-democratic-presidential-candidate"
 },
 {
  "group": "Jews",
  "name": "Miriam Adelson",
  "photo": "https://specials-images.forbesimg.com/imageserve/6488d2e2af4e79d11875c367/416x416.jpg?background=000000&cropX1=741&cropX2=1624&cropY1=351&cropY2=1233",
  "country": "Israel",
  "iso2": "il",
  "worth": 37.5,
  "basis": "Describes herself as a proud Jew, traditional in observance",
  "sourceUrl": "https://www.hadassahmagazine.org/2014/10/22/miriam-adelson/"
 },
 {
  "group": "Jews",
  "name": "Bill Ackman",
  "photo": "//specials-images.forbesimg.com/imageserve/5e88e40d9d77ca0007ba9dcd/416x416.jpg?background=000000&cropX1=1451&cropX2=3824&cropY1=404&cropY2=2775",
  "country": "United States",
  "iso2": "us",
  "worth": 9.1,
  "basis": "Raised in a Jewish family",
  "sourceUrl": "https://www.thecityceleb.com/biography/entrepreneur/bill-ackman-biography-net-worth-wife-age-books-children-religion-portfolio-height/"
 },
 {
  "group": "Islam",
  "name": "Aliko Dangote",
  "photo": "https://specials-images.forbesimg.com/imageserve/5c33a1554bbe6f7020fb2fd2/416x416.jpg?background=000000&cropX1=865&cropX2=2774&cropY1=206&cropY2=2115",
  "country": "Nigeria",
  "iso2": "ng",
  "worth": 28.5,
  "basis": "Practicing Muslim (Britannica)",
  "sourceUrl": "https://www.britannica.com/biography/Aliko-Dangote"
 },
 {
  "group": "Islam",
  "name": "Prince Alwaleed bin Talal",
  "photo": "//specials-images.forbesimg.com/imageserve/5e779508d8e1ae0007b72f3e/416x416.jpg?background=000000&cropX1=950&cropX2=4271&cropY1=14&cropY2=3334",
  "country": "Saudi Arabia",
  "iso2": "sa",
  "worth": 19.9,
  "basis": "Muslim entrepreneur (public reporting)",
  "sourceUrl": "https://www.halaltimes.com/top-10-muslim-entrepreneurs-in-the-world-inspiring-success-stories/"
 },
 {
  "group": "Islam",
  "name": "Shahid Khan",
  "photo": "https://specials-images.forbesimg.com/imageserve/6aabfc3c2225a67ec9023537/416x416.jpg?background=000000&cropX1=857&cropX2=3153&cropY1=143&cropY2=2437",
  "country": "United States",
  "iso2": "us",
  "worth": 15.0,
  "basis": "Born to a Punjabi Muslim family; cultural Muslim",
  "sourceUrl": "https://en.wikipedia.org/wiki/Shahid_Khan"
 },
 {
  "group": "Islam",
  "name": "Hamdi Ulukaya",
  "photo": "//specials-images.forbesimg.com/imageserve/5e77e12210380d0006fbc828/416x416.jpg?background=000000&cropX1=303&cropX2=2947&cropY1=23&cropY2=2667",
  "country": "Turkey",
  "iso2": "tr",
  "worth": 13.5,
  "basis": "Muslim entrepreneur (public reporting)",
  "sourceUrl": "https://www.halaltimes.com/top-10-muslim-entrepreneurs-in-the-world-inspiring-success-stories/"
 },
 {
  "group": "Islam",
  "name": "Azim Premji",
  "photo": "https://specials-images.forbesimg.com/imageserve/67047aef73a93397265261ff/416x416.jpg?background=000000&cropX1=202&cropX2=3328&cropY1=10&cropY2=3134",
  "country": "India",
  "iso2": "in",
  "worth": 8.7,
  "basis": "Khoja Ismaili Muslim family; The 500 Most Influential Muslims",
  "sourceUrl": "https://en.wikipedia.org/wiki/Azim_Premji"
 },
 {
  "group": "Islam",
  "name": "Syed Mokhtar Albukhary",
  "photo": "//specials-images.forbesimg.com/imageserve/5e5fd978e1e617000758d5f3/416x416.jpg?background=000000&cropX1=304&cropX2=1210&cropY1=208&cropY2=1114",
  "country": "Malaysia",
  "iso2": "my",
  "worth": 3.7,
  "basis": "Albukhary Foundation founded on Islamic values",
  "sourceUrl": "https://en.wikipedia.org/wiki/Syed_Mokhtar_Albukhary"
 },
 {
  "group": "Christian",
  "name": "Bernard Arnault",
  "photo": "//specials-images.forbesimg.com/imageserve/5dc05518ca425400079c659f/416x416.jpg?background=000000&cropX1=0&cropX2=4000&cropY1=1209&cropY2=5212",
  "country": "France",
  "iso2": "fr",
  "worth": 171.0,
  "basis": "Roman Catholic",
  "sourceUrl": "https://en.wikipedia.org/wiki/Bernard_Arnault"
 },
 {
  "group": "Christian",
  "name": "Amancio Ortega",
  "photo": "//specials-images.forbesimg.com/imageserve/5c76b94131358e35dd27748e/416x416.jpg?background=000000&cropX1=179&cropX2=2232&cropY1=216&cropY2=2269",
  "country": "Spain",
  "iso2": "es",
  "worth": 148.0,
  "basis": "Roman Catholic",
  "sourceUrl": "https://en.wikipedia.org/wiki/Amancio_Ortega"
 },
 {
  "group": "Christian",
  "name": "Carlos Slim",
  "photo": "//specials-images.forbesimg.com/imageserve/5c76ba144bbe6f24ad99c613/416x416.jpg?background=000000&cropX1=0&cropX2=3005&cropY1=389&cropY2=3395",
  "country": "Mexico",
  "iso2": "mx",
  "worth": 125.0,
  "basis": "Born to Lebanese Maronite Catholic parents",
  "sourceUrl": "https://aztecreports.com/carlos-slim-helu-mexicos-richest-tycoon-is-a-study-in-business-acumen/1044/"
 },
 {
  "group": "Christian",
  "name": "Peter Thiel",
  "photo": "//specials-images.forbesimg.com/imageserve/5a836fff31358e4955ad6549/416x416.jpg?background=000000&cropX1=234&cropX2=790&cropY1=7&cropY2=563",
  "country": "United States",
  "iso2": "us",
  "worth": 28.4,
  "basis": "Self-described Christian (heterodox Protestant)",
  "sourceUrl": "https://whatreligionisinfo.com/peter-thiel-religion/"
 },
 {
  "group": "Christian",
  "name": "Nassef Sawiris",
  "photo": "https://specials-images.forbesimg.com/imageserve/6009d55aa6075e42a1124d7e/416x416.jpg?background=000000&cropX1=526&cropX2=1546&cropY1=29&cropY2=1049",
  "country": "Egypt",
  "iso2": "eg",
  "worth": 9.6,
  "basis": "Born into a Coptic Christian family",
  "sourceUrl": "https://en.wikipedia.org/wiki/Nassef_Sawiris"
 },
 {
  "group": "Christian",
  "name": "David Green",
  "photo": "",
  "country": "United States",
  "iso2": "us",
  "worth": null,
  "basis": "Evangelical; Hobby Lobby run on biblical principles",
  "sourceUrl": "https://religionnews.com/2026/08/11/the-hobby-lobby-billionaires-and-the-dangers-of-faith-backed-by-vast-wealth/"
 },
 {
  "group": "Hinduism",
  "name": "Mukesh Ambani",
  "photo": "//specials-images.forbesimg.com/imageserve/5c7d7829a7ea434b351ba0b6/416x416.jpg?background=000000&cropX1=206&cropX2=2043&cropY1=250&cropY2=2089",
  "country": "India",
  "iso2": "in",
  "worth": 99.7,
  "basis": "Gujarati Hindu family; temple worship and pilgrimage",
  "sourceUrl": "https://www.ebsco.com/research-starters/biography/mukesh-ambani/"
 },
 {
  "group": "Hinduism",
  "name": "Savitri Jindal",
  "photo": "//specials-images.forbesimg.com/imageserve/55f77874e4b0ffa7afe4940e/416x416.jpg?background=000000&cropX1=90&cropX2=676&cropY1=53&cropY2=640",
  "country": "India",
  "iso2": "in",
  "worth": 39.1,
  "basis": "Born into a Hindu family",
  "sourceUrl": "https://www.businessoutreach.in/indias-titans-of-success/"
 },
 {
  "group": "Hinduism",
  "name": "Lakshmi Mittal",
  "photo": "https://specials-images.forbesimg.com/imageserve/6abbd414daffc98555d7deb1/416x416.jpg?background=000000&cropX1=223&cropX2=1091&cropY1=32&cropY2=901",
  "country": "India",
  "iso2": "in",
  "worth": 31.0,
  "basis": "Follows Hinduism; Marwari community",
  "sourceUrl": "https://www.sportsdunia.com/cricket-entertainment/lakshmi-mittal"
 },
 {
  "group": "Hinduism",
  "name": "Shiv Nadar",
  "photo": "https://specials-images.forbesimg.com/imageserve/68e696c624e6cebf6aa2b00a/416x416.jpg?background=000000&cropX1=693&cropX2=1633&cropY1=144&cropY2=1083",
  "country": "India",
  "iso2": "in",
  "worth": 30.9,
  "basis": "Born into a Tamil Hindu family",
  "sourceUrl": "https://www.businessoutreach.in/indias-titans-of-success/"
 },
 {
  "group": "Hinduism",
  "name": "Kumar Mangalam Birla",
  "photo": "https://specials-images.forbesimg.com/imageserve/6abbd4dced554e226061ee34/416x416.jpg?background=000000&cropX1=326&cropX2=1250&cropY1=32&cropY2=957",
  "country": "India",
  "iso2": "in",
  "worth": 21.1,
  "basis": "Hindu (Aditya Birla Group profile)",
  "sourceUrl": "https://en.reingex.com/Group-Birla-India.shtml"
 },
 {
  "group": "Hinduism",
  "name": "Radhakishan Damani",
  "photo": "",
  "country": "India",
  "iso2": "in",
  "worth": 15.7,
  "basis": "Marwari Hindu family",
  "sourceUrl": "https://en.wikipedia.org/wiki/Radhakishan_Damani"
 },
{
 "group": "Jews",
 "name": "Michael Dell",
 "photo": "https://specials-images.forbesimg.com/imageserve/615c93f9da61f2ff5b9ecf9b/416x416.jpg?background=000000&cropX1=0&cropX2=1678&cropY1=118&cropY2=1797",
 "country": "United States",
 "iso2": "us",
 "worth": 141,
 "basis": "Jewish heritage (Forbes Israel Jewish Billionaires 2026)",
 "sourceUrl": "https://forbes.co.il/e/rankings/2026-jewish-billionaires/"
},
{
 "group": "Jews",
 "name": "Steve Ballmer",
 "photo": "//specials-images.forbesimg.com/imageserve/59d50c47a7ea436b47b36d66/416x416.jpg?background=000000&cropX1=553&cropX2=2940&cropY1=322&cropY2=2708",
 "country": "United States",
 "iso2": "us",
 "worth": 126,
 "basis": "Jewish heritage (Forbes Israel Jewish Billionaires 2026)",
 "sourceUrl": "https://forbes.co.il/e/rankings/2026-jewish-billionaires/"
},
{
 "group": "Jews",
 "name": "Françoise Bettencourt Meyers",
 "photo": "",
 "country": "France",
 "iso2": "fr",
 "worth": 100,
 "basis": "Raised Catholic; converted to Judaism, children raised Jewish",
 "sourceUrl": "https://en.wikipedia.org/wiki/Fran%C3%A7oise_Bettencourt_Meyers"
},
{
 "group": "Jews",
 "name": "Len Blavatnik",
 "photo": "",
 "country": "United States",
 "iso2": "us",
 "worth": 29.9,
 "basis": "Jewish heritage (Forbes Israel Jewish Billionaires 2026)",
 "sourceUrl": "https://forbes.co.il/e/rankings/2026-jewish-billionaires/"
},
{
 "group": "Jews",
 "name": "Jan Koum",
 "photo": "",
 "country": "United States",
 "iso2": "us",
 "worth": 17.1,
 "basis": "Jewish heritage (Forbes Israel Jewish Billionaires 2026)",
 "sourceUrl": "https://forbes.co.il/e/rankings/2026-jewish-billionaires/"
},
{
 "group": "Islam",
 "name": "Hussain Sajwani",
 "photo": "https://specials-images.forbesimg.com/imageserve/603d60e6d1100129fa70b050/416x416.jpg?background=000000&cropX1=382&cropX2=1181&cropY1=216&cropY2=1015",
 "country": "UAE",
 "iso2": "ae",
 "worth": 15.3,
 "basis": "Muslim (biographical profile)",
 "sourceUrl": "https://www.thecityceleb.com/biography/entrepreneur/businessman/hussain-sajwani-biography-wife-religion-age-parents-net-worth-height-children-ethnicity/"
},
{
 "group": "Islam",
 "name": "Mohammed Al Amoudi",
 "photo": "",
 "country": "Saudi Arabia",
 "iso2": "sa",
 "worth": null,
 "basis": "Self-described Muslim faith, adheres to Zakat",
 "sourceUrl": "https://1stafrika.com/2014/02/22/sheikh-mohammed-al-amoudi-on-philanthropy/"
},
{
 "group": "Islam",
 "name": "Murat Ülker",
 "photo": "",
 "country": "Turkey",
 "iso2": "tr",
 "worth": 5.3,
 "basis": "Listed among wealthiest Muslims in Turkey",
 "sourceUrl": "https://www.islamiqate.com/410/who-are-the-most-wealthiest-muslims-in-turkey"
},
{
 "group": "Islam",
 "name": "Chairul Tanjung",
 "photo": "https://specials-images.forbesimg.com/imageserve/656f867568dbeddfe3ae0624/416x416.jpg?background=000000&cropX1=210&cropX2=1019&cropY1=242&cropY2=1052",
 "country": "Indonesia",
 "iso2": "id",
 "worth": 4.9,
 "basis": "Agama: Islam (biographical profile)",
 "sourceUrl": "https://indopop.id/profil-chairul-tanjung-bos-trans7-yang-disorot-di-tengah-konflik-dengan-ponpes-lirboyo?page=all"
},
{
 "group": "Islam",
 "name": "Ferit Şahenk",
 "photo": "",
 "country": "Turkey",
 "iso2": "tr",
 "worth": 3.2,
 "basis": "Listed among wealthiest Muslims in Turkey",
 "sourceUrl": "https://www.islamiqate.com/410/who-are-the-most-wealthiest-muslims-in-turkey"
},
{
 "group": "Christian",
 "name": "Rob Walton",
 "photo": "//specials-images.forbesimg.com/imageserve/59d50a9e4bbe6f37dd9ff712/416x416.jpg?background=000000&cropX1=244&cropX2=1841&cropY1=60&cropY2=1658",
 "country": "United States",
 "iso2": "us",
 "worth": 146,
 "basis": "Presbyterian family; parents active in First Presbyterian Church, Bentonville",
 "sourceUrl": "https://en.wikipedia.org/wiki/Sam_Walton"
},
{
 "group": "Christian",
 "name": "Jim Walton",
 "photo": "//specials-images.forbesimg.com/imageserve/5c7ef2fea7ea434b351bca5a/416x416.jpg?background=000000&cropX1=49&cropX2=934&cropY1=65&cropY2=951",
 "country": "United States",
 "iso2": "us",
 "worth": 143,
 "basis": "Presbyterian family; parents active in First Presbyterian Church, Bentonville",
 "sourceUrl": "https://en.wikipedia.org/wiki/Sam_Walton"
},
{
 "group": "Christian",
 "name": "Alice Walton",
 "photo": "//specials-images.forbesimg.com/imageserve/5c7ef270a7ea434b351bca52/416x416.jpg?background=000000&cropX1=232&cropX2=998&cropY1=222&cropY2=988",
 "country": "United States",
 "iso2": "us",
 "worth": 134,
 "basis": "Presbyterian family; parents active in First Presbyterian Church, Bentonville",
 "sourceUrl": "https://en.wikipedia.org/wiki/Sam_Walton"
},
{
 "group": "Christian",
 "name": "Giovanni Ferrero",
 "photo": "https://specials-images.forbesimg.com/imageserve/5b11bc5ca7ea436b547f29cb/416x416.jpg?background=000000&cropX1=622&cropX2=1844&cropY1=361&cropY2=1582",
 "country": "Italy",
 "iso2": "it",
 "worth": 48.8,
 "basis": "Catholic family; father Michele Ferrero a devout Catholic",
 "sourceUrl": "https://www.ncregister.com/cna/ferrero-rocher-the-chocolate-inspired-by-our-lady-of-lourdes"
},
{
 "group": "Christian",
 "name": "Ken Langone",
 "photo": "",
 "country": "United States",
 "iso2": "us",
 "worth": 10.3,
 "basis": "Devout Catholic; St. Patrick's Cathedral board",
 "sourceUrl": "https://en.wikipedia.org/wiki/Ken_Langone"
},
{
 "group": "Hinduism",
 "name": "Hinduja family",
 "photo": "",
 "country": "India",
 "iso2": "in",
 "worth": 21.2,
 "basis": "Sindhi Hindu family; daily Hindu temple prayer",
 "sourceUrl": "https://www.asian-voice.com/News/UK/Community-mourns-the-demise-of-Srichand-Hinduja"
},
{
 "group": "Hinduism",
 "name": "Bajaj family",
 "photo": "",
 "country": "India",
 "iso2": "in",
 "worth": 19.8,
 "basis": "Marwari Hindu family; Laxmi Narayan Mandir, Wardha",
 "sourceUrl": "https://www.bhil.in/about-bajaj.html"
},
{
 "group": "Hinduism",
 "name": "Uday Kotak",
 "photo": "https://specials-images.forbesimg.com/imageserve/652572b911abb7271c0656fe/416x416.jpg?background=000000&cropX1=1401&cropX2=3921&cropY1=88&cropY2=2607",
 "country": "India",
 "iso2": "in",
 "worth": 14.0,
 "basis": "Gujarati Hindu Lohana family",
 "sourceUrl": "https://en.wikipedia.org/wiki/Uday_Kotak"
},
{
 "group": "Hinduism",
 "name": "Anil Agarwal",
 "photo": "",
 "country": "India",
 "iso2": "in",
 "worth": 6.4,
 "basis": "Devotee of the Hindu god Krishna",
 "sourceUrl": "https://business.mapsofindia.com/business-leaders/anil-agarwal.html"
},
{
 "group": "Hinduism",
 "name": "N. R. Narayana Murthy",
 "photo": "",
 "country": "India",
 "iso2": "in",
 "worth": 3.95,
 "basis": "Deshastha Madhva Brahmin; daily puja",
 "sourceUrl": "https://shobanarayan.com/silkroad-magazine-nr-narayana-murthy-profile/"
}
];
