/**
 * Top 30 economies by 2025 nominal GDP (World Bank WDI, see explorer
 * dataset) and their currencies, paired against USD. Rates live in
 * public/data/currency.json (Frankfurter / ECB reference rates, weekly
 * samples since 2016; refresh via scripts/fetch-currency.mjs).
 * RUB, SAR and ARS are not published by the ECB feed — shown as
 * unavailable, never invented.
 */
export type CurrencyCountry = {
  rank: number;
  code: string; // ISO3
  name: string;
  iso2: string;
  currency: string; // ISO 4217
  currencyName: string;
};

export const TOP30_CURRENCIES: CurrencyCountry[] = [
  { rank: 1, code: "USA", name: "United States", iso2: "us", currency: "USD", currencyName: "US dollar" },
  { rank: 2, code: "CHN", name: "China", iso2: "cn", currency: "CNY", currencyName: "Chinese yuan" },
  { rank: 3, code: "DEU", name: "Germany", iso2: "de", currency: "EUR", currencyName: "Euro" },
  { rank: 4, code: "JPN", name: "Japan", iso2: "jp", currency: "JPY", currencyName: "Japanese yen" },
  { rank: 5, code: "GBR", name: "United Kingdom", iso2: "gb", currency: "GBP", currencyName: "Pound sterling" },
  { rank: 6, code: "IND", name: "India", iso2: "in", currency: "INR", currencyName: "Indian rupee" },
  { rank: 7, code: "FRA", name: "France", iso2: "fr", currency: "EUR", currencyName: "Euro" },
  { rank: 8, code: "RUS", name: "Russia", iso2: "ru", currency: "RUB", currencyName: "Russian ruble" },
  { rank: 9, code: "ITA", name: "Italy", iso2: "it", currency: "EUR", currencyName: "Euro" },
  { rank: 10, code: "CAN", name: "Canada", iso2: "ca", currency: "CAD", currencyName: "Canadian dollar" },
  { rank: 11, code: "BRA", name: "Brazil", iso2: "br", currency: "BRL", currencyName: "Brazilian real" },
  { rank: 12, code: "ESP", name: "Spain", iso2: "es", currency: "EUR", currencyName: "Euro" },
  { rank: 13, code: "KOR", name: "South Korea", iso2: "kr", currency: "KRW", currencyName: "South Korean won" },
  { rank: 14, code: "MEX", name: "Mexico", iso2: "mx", currency: "MXN", currencyName: "Mexican peso" },
  { rank: 15, code: "AUS", name: "Australia", iso2: "au", currency: "AUD", currencyName: "Australian dollar" },
  { rank: 16, code: "TUR", name: "Türkiye", iso2: "tr", currency: "TRY", currencyName: "Turkish lira" },
  { rank: 17, code: "IDN", name: "Indonesia", iso2: "id", currency: "IDR", currencyName: "Indonesian rupiah" },
  { rank: 18, code: "NLD", name: "Netherlands", iso2: "nl", currency: "EUR", currencyName: "Euro" },
  { rank: 19, code: "SAU", name: "Saudi Arabia", iso2: "sa", currency: "SAR", currencyName: "Saudi riyal" },
  { rank: 20, code: "CHE", name: "Switzerland", iso2: "ch", currency: "CHF", currencyName: "Swiss franc" },
  { rank: 21, code: "POL", name: "Poland", iso2: "pl", currency: "PLN", currencyName: "Polish złoty" },
  { rank: 22, code: "BEL", name: "Belgium", iso2: "be", currency: "EUR", currencyName: "Euro" },
  { rank: 23, code: "IRL", name: "Ireland", iso2: "ie", currency: "EUR", currencyName: "Euro" },
  { rank: 24, code: "ARG", name: "Argentina", iso2: "ar", currency: "ARS", currencyName: "Argentine peso" },
  { rank: 25, code: "SWE", name: "Sweden", iso2: "se", currency: "SEK", currencyName: "Swedish krona" },
  { rank: 26, code: "ISR", name: "Israel", iso2: "il", currency: "ILS", currencyName: "Israeli shekel" },
  { rank: 27, code: "SGP", name: "Singapore", iso2: "sg", currency: "SGD", currencyName: "Singapore dollar" },
  { rank: 28, code: "AUT", name: "Austria", iso2: "at", currency: "EUR", currencyName: "Euro" },
  { rank: 29, code: "THA", name: "Thailand", iso2: "th", currency: "THB", currencyName: "Thai baht" },
  { rank: 30, code: "NOR", name: "Norway", iso2: "no", currency: "NOK", currencyName: "Norwegian krone" },
];
