// Overview page (#/): the whole country in sixty seconds.
// Hero strip, the 12-KPI grid with its metric toggle, the decade chart
// with a year slider, and the top-five provinces bar.

function renderOverview() {
  var mode = nusaGet("kpiMode");
  var year = nusaGet("year");
  var growth = TRENDS.series.gdpGrowth;
  var gi = TRENDS.years.indexOf(year);
  var top5 = PROVINCES.slice(0, 5).map(function (p) {
    return { name: p.n, value: p.pop, display: fmtMillions(p.pop / 1000000), clickable: true };
  });

  var h = "";
  h += '<section class="hero"><p class="eyebrow">NusaAngka — Indonesia in Numbers</p>';
  h += "<h1>One archipelago, counted.</h1>";
  h += "<p class=\"lede\">Every figure on this site has a source and a year. Start with the country at a glance, then dig into the economy, the people, and all 38 provinces.</p>";
  h += '<p class="hero-strip"><span><strong>283.5m</strong> people · World Bank, 2024</span><span><strong>$1,396bn</strong> GDP · World Bank, 2024</span><span><strong>38</strong> provinces · BPS, 2024</span></p></section>';

  h += '<section class="block"><div class="block-head"><h2>Indonesia today</h2>';
  h += '<div class="toggle" role="group" aria-label="KPI view">';
  h += '<button data-kpi-mode="absolute"' + (mode === "absolute" ? ' class="on" aria-pressed="true"' : "") + ">Absolute</button>";
  h += '<button data-kpi-mode="perperson"' + (mode === "perperson" ? ' class="on" aria-pressed="true"' : "") + ">Per person</button>";
  h += '<button data-kpi-mode="change"' + (mode === "change" ? ' class="on" aria-pressed="true"' : "") + ">Change since 2015</button>";
  h += "</div></div>";
  h += '<div class="kpi-grid">';
  NATIONAL.kpis.forEach(function (k) { h += kpiCard(k, mode); });
  h += "</div>";
  h += '<p class="src">All twelve cards: World Bank WDI and BPS, 2024 unless the card says otherwise. Literacy is 2020 — the latest published.</p></section>';

  h += '<section class="block"><h2>The decade in one chart</h2>';
  h += "<p>Real GDP growth, 2015–2024. Five steady years near 5%, then the COVID contraction of 2020 — the only negative year in the series.</p>";
  h += lineChart({ label: growth.label, unit: growth.unit, values: growth.values, years: TRENDS.years }, { markYear: 2020, markerYear: year });
  h += '<p class="src">Source: ' + esc(growth.src) + " · " + growth.year + "</p>";
  h += '<label class="slider-row">Year: <input type="range" id="yearSlider" min="2015" max="2024" step="1" value="' + year + '" aria-label="Choose a year"> <strong id="yearReadout">In ' + year + ": growth " + growth.values[gi].toFixed(2) + "%</strong></label></section>";

  h += '<section class="block"><h2>Where people live</h2>';
  h += "<p>The five largest provinces hold more than half the country. Java alone holds about 56% of Indonesians on about 7% of the land. Click a bar to open that province.</p>";
  h += barChart(top5, { label: "Largest provinces by population" });
  h += '<p class="src">Source: BPS mid-year estimates, 2024. West Java alone (50.3m) is larger than most countries.</p></section>';

  h += '<section class="block howto"><h2>How to read this site</h2>';
  h += "<p><strong>Every figure carries its source and year.</strong> Where two honest sources disagree — the World Bank counts 283.49m people, BPS counts 281.60m — we show both and explain why. Figures that are stale (literacy, 2020) or derived (the 15–64 age share) are labelled, never hidden.</p>";
  h += '<p><a href="#/sources">See the full source register →</a></p></section>';

  var view = document.getElementById("view");
  view.innerHTML = h;

  view.querySelectorAll("[data-kpi-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      nusaSet("kpiMode", b.getAttribute("data-kpi-mode"));
      renderOverview();
    });
  });
  var slider = document.getElementById("yearSlider");
  slider.addEventListener("input", function () {
    var y = parseInt(slider.value, 10);
    var i = TRENDS.years.indexOf(y);
    document.getElementById("yearReadout").textContent = "In " + y + ": growth " + growth.values[i].toFixed(2) + "%";
  });
  slider.addEventListener("change", function () {
    nusaSet("year", parseInt(slider.value, 10));
    renderOverview();
  });
  view.querySelectorAll(".barrow[data-name]").forEach(function (g) {
    g.addEventListener("click", function () {
      nusaSet("province", g.getAttribute("data-name"));
      location.hash = "#/provinces";
    });
  });
}
