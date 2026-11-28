// Headline figures for NusaAngka. Every entry names its value, its unit,
// the year it belongs to, and the publisher that published it.
// "base" is the 2015 value of the same series where one is on file;
// "note" carries the traps (two population bases, two unemployment
// definitions, the inflation measure) so no page can show a bare number.

var NATIONAL = {
  country: "Indonesia",
  currentYear: 2024,
  kpis: [
    { id: "pop", label: "Population", value: 283.49, unit: "million people", display: "283.5m",
      base: 261.80, src: "World Bank WDI", year: 2024,
      note: "BPS mid-year count is 281.60m — a different method, shown on the People page." },
    { id: "gdp", label: "GDP, nominal", value: 1396.3, unit: "US$ billion", display: "$1,396bn",
      base: 860.9, src: "World Bank WDI", year: 2024,
      note: "BPS current-price figure: Rp22,138.96 trillion." },
    { id: "gdpppp", label: "GDP, PPP", value: 4.67, unit: "US$ trillion", display: "$4.67tn",
      base: null, src: "World Bank WDI", year: 2024,
      note: "Purchasing-power parity, for size comparisons across countries." },
    { id: "gdppc", label: "GDP per person", value: 4925, unit: "US$ per person", display: "$4,925",
      base: 3331.7, src: "World Bank WDI", year: 2024,
      note: "BPS reports Rp78.62m (≈$4,960) — a small method gap, see Economy." },
    { id: "growth", label: "Real GDP growth", value: 5.03, unit: "% per year", display: "5.03%",
      base: 4.88, src: "BPS", year: 2024,
      note: "World Bank rounds the same year to 5.0%." },
    { id: "cpi", label: "Inflation (CPI, annual avg)", value: 2.2, unit: "% per year", display: "2.2%",
      base: 6.4, src: "World Bank WDI", year: 2024,
      note: "Annual average. BPS December year-on-year was 1.57% — a different measure." },
    { id: "poverty", label: "Poverty rate (national line)", value: 9.03, unit: "% of people", display: "9.03%",
      base: 11.22, src: "BPS, March", year: 2024,
      note: "25.22 million people. Urban 7.1%, rural 11.8%." },
    { id: "unemp", label: "Open unemployment (BPS)", value: 4.91, unit: "% of labour force", display: "4.91%",
      base: null, src: "BPS Sakernas, Aug", year: 2024,
      note: "7.47m people. The ILO-modelled rate is 3.3% — a different definition." },
    { id: "life", label: "Life expectancy at birth", value: 71.3, unit: "years", display: "71.3 yrs",
      base: null, src: "World Bank WDI", year: 2024,
      note: "Women 73.4 years, men 69.2 years." },
    { id: "net", label: "Internet users", value: 72.8, unit: "% of people", display: "72.8%",
      base: null, src: "World Bank WDI", year: 2024,
      note: "Share of the population using the internet." },
    { id: "mobile", label: "Mobile subscriptions", value: 122.5, unit: "per 100 people", display: "122.5",
      base: null, src: "World Bank WDI", year: 2024,
      note: "More subscriptions than people — many hold two SIMs." },
    { id: "urban", label: "Urban population", value: 58.8, unit: "% of people", display: "58.8%",
      base: null, src: "World Bank WDI", year: 2024,
      note: "Median age 31.1 years (UN WPP, 2024)." }
  ],
  facts: [
    { label: "World population rank", value: "4th", src: "World Bank", year: 2024 },
    { label: "World GDP rank (nominal)", value: "16th", src: "World Bank", year: 2024 },
    { label: "Land area", value: "1,904,569 km² (14th)", src: "BPS / Wikipedia", year: 2024 },
    { label: "Provinces", value: "38", src: "BPS", year: 2024 },
    { label: "Islands", value: "17,000+", src: "Commonly cited", year: null },
    { label: "Fertility rate", value: "2.1 births per woman", src: "World Bank WDI", year: 2023 },
    { label: "Gini ratio", value: "0.379", src: "BPS", year: 2024 },
    { label: "Extreme poverty", value: "0.83%", src: "BPS, March", year: 2024 },
    { label: "Adult literacy", value: "96% — 2020, latest available", src: "World Bank WDI", year: 2020 },
    { label: "Labour force participation", value: "67.0%", src: "BPS", year: 2024 },
    { label: "Primary school enrolment", value: "100.0%", src: "World Bank WDI", year: 2024 },
    { label: "Secondary school enrolment", value: "98.8%", src: "World Bank WDI", year: 2024 },
    { label: "Tertiary enrolment", value: "44.9%", src: "World Bank WDI", year: 2023 },
    { label: "Java's share of people", value: "≈56% on ≈7% of the land", src: "BPS mid-2024", year: 2024 }
  ]
};
