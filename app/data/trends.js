// Ten-year series, 2015-2024. Each series is an array of [year, value]
// pairs so a chart can plot it without knowing the start year.
// Sources are named per series; the 2020 break is the COVID year.

var TRENDS = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  series: {
    population: {
      label: "Population", unit: "million people", src: "World Bank WDI SP.POP.TOTL", year: 2024,
      values: [261.80, 264.63, 267.35, 269.95, 272.49, 274.81, 276.76, 278.83, 281.19, 283.49],
      blurb: "Twenty-two million more people in a decade — about one new Jakarta every four years."
    },
    gdpUsd: {
      label: "GDP, nominal", unit: "US$ billion", src: "World Bank WDI NY.GDP.MKTP.CD", year: 2024,
      values: [860.9, 931.9, 1015.6, 1042.3, 1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1406.3],
      blurb: "The economy passed $1 trillion in 2017, dipped with COVID in 2020, and has grown every year since."
    },
    gdpGrowth: {
      label: "Real GDP growth", unit: "% per year", src: "BPS", year: 2024,
      values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
      blurb: "Five straight years near 5% — then the only contraction in the series, −2.07% in 2020."
    },
    poverty: {
      label: "Poverty rate, March", unit: "% of people", src: "BPS Susenas, March", year: 2024,
      values: [11.22, 10.86, 10.64, 9.82, 9.22, 9.78, 10.14, 9.54, 9.36, 9.03],
      blurb: "Fell every year until COVID pushed it back above 10% in 2021; single digits again since 2022."
    },
    inflation: {
      label: "Inflation, CPI annual average", unit: "% per year", src: "World Bank WDI FP.CPI.TOTL.ZG", year: 2024,
      values: [6.4, 3.5, 3.8, 3.2, 3.0, 1.9, 1.6, 4.2, 3.7, 2.2],
      blurb: "Halved after 2015, bottomed at 1.6% in the COVID year, then spiked with global prices in 2022."
    },
    gdpPerCapita: {
      label: "GDP per person", unit: "US$ per person", src: "World Bank WDI", year: 2024,
      values: [3331.7, 3562.8, 3837.6, 3893.9, 4135.2, 3871.9, 4293.3, 4725.6, 4859.8, 4932.9],
      blurb: "Up by almost half in a decade. The headline rounds to $4,925 in the current WDI release."
    }
  },
  // Rupiah per US dollar, annual average (World Bank WDI official rate).
  // The Economy page converts the US$ GDP series with these, and says so.
  fx: [13389, 13308, 13381, 14237, 14148, 14582, 14308, 14850, 15237, 15855],
  fxSrc: "World Bank WDI, official exchange rate (annual average)",
  // What the economy is made of, 2024 (World Bank value-added shares).
  sectors: [
    { name: "Services", share: 43.8, src: "World Bank", year: 2024 },
    { name: "Industry", share: 39.3, src: "World Bank", year: 2024 },
    { name: "Agriculture, forestry & fishing", share: 12.6, src: "World Bank", year: 2024 },
    { name: "Net taxes & other", share: 4.3, src: "Derived (residual)", year: 2024 }
  ],
  manufacturingNote: "Manufacturing alone is about 19.2% of GDP (BPS, 2024) — the largest single sector inside industry.",
  // Age structure, two verified snapshots (UN / World Bank WDI).
  age: {
    2020: [ { name: "0–14 years", share: 25.8 }, { name: "15–64 years", share: 67.6 }, { name: "65+ years", share: 6.6 } ],
    2024: [ { name: "0–14 years", share: 24.6 }, { name: "15–64 years", share: 68.1 }, { name: "65+ years", share: 7.3 } ]
  },
  ageSrc: "UN World Population Prospects via World Bank WDI",
  life: {
    total: 71.3, women: 73.4, men: 69.2,
    src: "World Bank WDI", year: 2024,
    note: "Women outlive men by 4.2 years."
  }
};
