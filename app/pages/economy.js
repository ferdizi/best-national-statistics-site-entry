// Economy page (#/economy): GDP, prices, what the country makes,
// and the rupiah in your pocket. Year buttons re-render every chart
// and the year-in-review paragraph; the currency toggle converts the
// GDP chart between dollars and rupiah at each year's average rate.

function renderEconomy() {
  var year = nusaGet("year");
  var cur = nusaGet("currency");
  var yi = TRENDS.years.indexOf(year);
  var gdp = TRENDS.series.gdpUsd;
  var cpi = TRENDS.series.inflation;
  var pc = TRENDS.series.gdpPerCapita;

  var gdpVals = gdp.values;
  var gdpUnit = gdp.unit, gdpLabel = gdp.label;
  if (cur === "idr") {
    gdpVals = gdp.values.map(function (v, i) {
      return Math.round(v * TRENDS.fx[i] / 1000);
    });
    gdpUnit = "Rp trillion";
    gdpLabel = "GDP, nominal (converted)";
  }
  var pcVals = pc.values;

  var h = "";
  h += '<section class="block"><h1>The economy</h1>';
  h += "<p>Indonesia is the world's 16th-largest economy in nominal terms and the 7th-largest by purchasing power. Growth has run near 5% a year for a decade, with one COVID-shaped hole in it.</p>";
  h += '<div class="year-pick" role="group" aria-label="Choose a year">';
  TRENDS.years.forEach(function (y) {
    h += '<button data-year="' + y + '"' + (y === year ? ' class="on" aria-pressed="true"' : "") + ">" + y + "</button>";
  });
  h += "</div>";
  h += '<p class="year-review"><strong>' + year + ' in review: </strong>' + yearReview(year) + "</p></section>";

  h += '<section class="block"><div class="block-head"><h2>Gross domestic product</h2>';
  h += '<div class="toggle" role="group" aria-label="Currency">';
  h += '<button data-cur="usd"' + (cur === "usd" ? ' class="on" aria-pressed="true"' : "") + ">US$</button>";
  h += '<button data-cur="idr"' + (cur === "idr" ? ' class="on" aria-pressed="true"' : "") + ">Rp trillion</button>";
  h += "</div></div>";
  h += lineChart({ label: gdpLabel, unit: gdpUnit, values: gdpVals, years: TRENDS.years }, { markYear: 2020, markerYear: year });
  if (cur === "idr") {
    h += '<p class="src">Source: World Bank WDI, converted at each year\u2019s average official rate (' + esc(TRENDS.fxSrc) + "). BPS's own current-price total for 2024 is Rp22,139 trillion.</p>";
  } else {
    h += '<p class="src">Source: ' + esc(gdp.src) + " · " + gdp.year + ". The 2024 headline rounds to $1,396bn in the current release; the series shows $1,406bn — a vintage gap, not an error.</p>";
  }
  h += "<p>In " + year + ", nominal GDP was <strong>" + (cur === "idr" ? "Rp" + fmtInt(gdpVals[yi]) + " trillion" : "$" + fmtInt(gdpVals[yi]) + " billion") + "</strong>, growing <strong>" + TRENDS.series.gdpGrowth.values[yi].toFixed(2) + "%</strong> in real terms.</p></section>";

  h += '<section class="block"><h2>Prices</h2>';
  h += "<p>Inflation, consumer prices, annual average. The 6.4% of 2015 is ancient history: since 2016 the rate has stayed between 1.6% and 4.2%.</p>";
  h += lineChart({ label: cpi.label, unit: cpi.unit, values: cpi.values, years: TRENDS.years }, { markYear: 2022, markerYear: year });
  h += '<p class="src">Source: ' + esc(cpi.src) + " · " + cpi.year + ". BPS's December year-on-year figure for 2024 was 1.57% — a different measure.</p></section>";

  h += '<section class="block"><h2>What Indonesia makes</h2>';
  h += "<p>Shares of GDP, 2024. Services lead, industry is close behind, and farming — still the employer of about a quarter of workers — is a shrinking slice of output.</p>";
  h += barChart(TRENDS.sectors.map(function (s) {
    return { name: s.name, value: s.share, display: s.share.toFixed(1) + "%" };
  }), { label: "Shares of GDP, 2024" });
  h += '<p class="src">Source: World Bank, 2024. The 4.3% residual is net taxes and rounding. ' + esc(TRENDS.manufacturingNote) + "</p></section>";

  h += '<section class="block"><h2>The rupiah in your pocket</h2>';
  h += "<p>GDP per person, 2015–2024. Up by almost half in a decade — and still about a twelfth of an American's, which is why the growth rate matters more than the level.</p>";
  h += vbarChart(pcVals.map(function (v, i) {
    return { name: String(TRENDS.years[i]), value: v, display: "$" + fmtInt(v) };
  }), { label: "GDP per person, US$", height: 240 });
  h += '<p class="src">Source: ' + esc(pc.src) + " · " + pc.year + ". In " + year + " it was <strong>$" + fmtInt(pcVals[yi]) + "</strong> per person (Rp78.62m by BPS's own count).</p></section>";

  var view = document.getElementById("view");
  view.innerHTML = h;
  view.querySelectorAll("[data-year]").forEach(function (b) {
    b.addEventListener("click", function () {
      nusaSet("year", parseInt(b.getAttribute("data-year"), 10));
      renderEconomy();
    });
  });
  view.querySelectorAll("[data-cur]").forEach(function (b) {
    b.addEventListener("click", function () {
      nusaSet("currency", b.getAttribute("data-cur"));
      renderEconomy();
    });
  });
}

function yearReview(year) {
  var i = TRENDS.years.indexOf(year);
  var g = TRENDS.series.gdpGrowth.values[i];
  var p = TRENDS.series.poverty.values[i];
  var c = TRENDS.series.inflation.values[i];
  var pop = TRENDS.series.population.values[i];
  if (year === 2020) {
    return "the COVID year. Growth fell to −2.07%, the only contraction in the decade; poverty jumped back to 9.78% and inflation sank to 1.9% as demand froze.";
  }
  if (year === 2022) {
    return "the rebound year. Growth hit 5.31%, the decade's best; inflation spiked to 4.2% on global energy prices, and poverty resumed falling to 9.54%.";
  }
  return "growth of " + g.toFixed(2) + "%, inflation of " + c.toFixed(1) + "%, poverty at " + p.toFixed(2) + "% (March), and a population of " + pop.toFixed(2) + " million.";
}
