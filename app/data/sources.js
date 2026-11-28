// The source register behind the Sources page. Each row says what the
// publisher is, what it covers on this site, and the year of the figures.
// "group" drives the filter buttons (BPS / World Bank / IMF / Other).

var SOURCES = [
  { name: "BPS — Statistics Indonesia", group: "BPS",
    covers: "GDP growth, poverty (March), unemployment, Gini, GRDP and GRDP per capita by province, province populations",
    year: 2024, note: "The national statistics office. Poverty is measured in March each year; unemployment in February and August." },
  { name: "World Bank — World Development Indicators", group: "World Bank",
    covers: "Population, GDP nominal and PPP, GDP per person, inflation (CPI annual average), life expectancy, internet users, mobile subscriptions, urban share, enrolment, literacy, exchange rate",
    year: 2024, note: "Indicator codes on the Sources page, e.g. SP.POP.TOTL for population." },
  { name: "IMF — International Financial Statistics", group: "IMF",
    covers: "Underlying exchange-rate data behind the World Bank official rate series",
    year: 2024, note: "The rupiah-per-dollar averages are the WDI official rate, sourced from the IMF." },
  { name: "UN — World Population Prospects 2024", group: "Other",
    covers: "Age structure (0–14 / 15–64 / 65+), median age 31.1 years",
    year: 2024, note: "Carried into the World Bank indicators; the 2020 snapshot is from the same series." },
  { name: "BPS — GRDP of Provinces by Industry 2021–2025", group: "BPS",
    covers: "GRDP totals for all 38 provinces (2025) and GRDP per capita (2024)",
    year: 2025, note: "Publication 07100.26001. 2024 figures are preliminary, 2025 very preliminary — BPS's own labels." },
  { name: "BPS — province population estimates", group: "BPS",
    covers: "Mid-year population of every province; the six Papua provinces are the mid-2025 release",
    year: 2024, note: "The 2022 Papua split created four new provinces, so their first separate counts come later." },
  { name: "Kemenkeu — Indonesian Treasury Review", group: "Other",
    covers: "Manufacturing share of GDP (≈19.2%, 2024) and the five largest sectors",
    year: 2024, note: "Ministry of Finance journal, citing BPS sector data." },
  { name: "Wikipedia — List of Indonesian provinces by GDP", group: "Other",
    covers: "The compiled 2025 GRDP table, itself sourced from BPS",
    year: 2025, note: "Used only as the compiled table; every number traces to the BPS publication above." }
];

var METHOD_NOTES = [
  "Population has two honest answers: the World Bank counts 283.49 million people in 2024, BPS's mid-year count is 281.60 million. Different methods, different totals — this site shows both and labels each.",
  "Unemployment has two honest answers too: BPS open unemployment is 4.91% (August 2024); the World Bank/ILO modelled rate is 3.3%. This site uses the BPS figure and says so wherever it appears.",
  "Inflation is the World Bank's annual average CPI change (2.2% in 2024). BPS's December year-on-year figure for the same year was 1.57% — a different measure of the same prices.",
  "GDP per person: the World Bank headline is $4,925; BPS's own rupiah figure converts to about $4,960. The gap is a vintage and method difference, not an error.",
  "Literacy (96%) is from 2020 — the latest the World Bank publishes. It is never presented as a 2024 figure.",
  "Jakarta's population is the BPS mid-2024 figure, 10.68 million. Some older tables list 11.14 million; that is a 2023 city estimate.",
  "Rupiah GDP values are converted from the US$ series at each year's average official exchange rate (World Bank). BPS's own current-price total for 2024 is Rp22,139 trillion.",
  "Poverty rates by province mix March 2024 (Java, Bali, North Sulawesi, Gorontalo) and March 2025 (Papua provinces, Maluku, Aceh, East Nusa Tenggara). Each row carries its year.",
  "The 15–64 age share is derived: 100 minus the 0–14 and 65+ shares, and labelled derived wherever it appears."
];

var UNVERIFIED = [
  "Province-level unemployment for 37 of 38 provinces — only West Java (6.75%, August 2024) was verified in time.",
  "Province poverty rates for 20 provinces — shown as a dash, not guessed.",
  "GRDP per person for 30 provinces — the BPS per-capita table was verified for the eight profiled provinces only.",
  "Any 2025 national headline — 2025 WDI values exist for some series but are patchy, so 2024 is the site's current year throughout."
];
