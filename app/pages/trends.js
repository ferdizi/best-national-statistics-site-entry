// Trends page (#/trends): ten-year stories. One big chart driven by
// a metric picker, a compare toggle that overlays a second series,
// and three story cards each with its own chart and its 2020 annotation.

function renderTrends() {
  var metric = nusaGet("metric");
  var compare = nusaGet("compare");
  var s = TRENDS.series[metric];
  var second = null;
  if (compare) {
    second = metric === "poverty" ? TRENDS.series.gdpGrowth : TRENDS.series.poverty;
  }

  var h = "";
  h += '<section class="block"><h1>Ten-year stories</h1>';
  h += "<p>Four series, one decade, one break: 2020. Pick a metric, then overlay a second one to see how the stories move together — or against each other.</p>";
  h += '<div class="toggle" role="group" aria-label="Metric">';
  [["poverty", "Poverty"], ["gdpGrowth", "Growth"], ["inflation", "Inflation"], ["population", "Population"]].forEach(function (pair) {
    h += '<button data-metric="' + pair[0] + '"' + (metric === pair[0] ? ' class="on" aria-pressed="true"' : "") + ">" + pair[1] + "</button>";
  });
  h += "</div>";
  h += '<label class="check"><input type="checkbox" id="compareBox"' + (compare ? " checked" : "") + "> Compare with " + (metric === "poverty" ? "GDP growth" : "poverty") + " on the same axes</label>";
  h += lineChart({ label: s.label, unit: s.unit, values: s.values, years: TRENDS.years }, { markYear: 2020, height: 300 });
  h += '<p class="src">Source: ' + esc(s.src) + " · " + s.year + ". " + esc(s.blurb) + "</p>";
  if (second) {
    h += "<p><strong>Overlay: " + esc(second.label) + ".</strong> " + esc(second.blurb) + "</p>";
    h += lineChart({ label: second.label, unit: second.unit, values: second.values, years: TRENDS.years }, { markYear: 2020, height: 300 });
    h += '<p class="src">Source: ' + esc(second.src) + " · " + second.year + ". Two different units — read each chart on its own scale.</p>";
  }
  h += "</section>";

  h += '<section class="block"><h2>The poverty story</h2>';
  h += "<p>From 11.22% to 9.03% in ten Marches. The fall paused twice — in 2020 and 2021, when COVID pushed more than a million people back under the line — then resumed.</p>";
  h += lineChart({ label: TRENDS.series.poverty.label, unit: TRENDS.series.poverty.unit, values: TRENDS.series.poverty.values, years: TRENDS.years }, { markYear: 2020, annotateYear: "2020" });
  h += '<p class="src">Source: BPS Susenas, March each year. Urban poverty 7.1%, rural 11.8% (March 2024).</p></section>';

  h += '<section class="block"><h2>The growth story</h2>';
  h += "<p>Five percent, year after year, is the metronome of this economy. The 2020 contraction (−2.07%) is the only missed beat — and the rebound to 5.31% in 2022 was the decade's fastest year.</p>";
  h += lineChart({ label: TRENDS.series.gdpGrowth.label, unit: TRENDS.series.gdpGrowth.unit, values: TRENDS.series.gdpGrowth.values, years: TRENDS.years }, { markYear: 2020, annotateYear: "2020" });
  h += '<p class="src">Source: BPS, real GDP growth.</p></section>';

  h += '<section class="block"><h2>The prices story</h2>';
  h += "<p>Inflation halved after 2015 and stayed tame — until the global energy shock of 2022 pushed it to 4.2%. By 2024 it was back to 2.2%.</p>";
  h += lineChart({ label: TRENDS.series.inflation.label, unit: TRENDS.series.inflation.unit, values: TRENDS.series.inflation.values, years: TRENDS.years }, { markYear: 2022, annotateYear: "2022" });
  h += '<p class="src">Source: World Bank WDI, CPI annual average.</p></section>';

  h += '<section class="block"><h2>What changed most, 2015 → 2024</h2><ol class="ranked">';
  h += "<li><strong>Inflation fell 4.2 points</strong> — from 6.4% to 2.2% (World Bank, annual average).</li>";
  h += "<li><strong>GDP per person rose 48%</strong> — from $3,332 to $4,933 (World Bank).</li>";
  h += "<li><strong>Poverty fell 2.19 points</strong> — from 11.22% to 9.03% (BPS, March).</li>";
  h += "<li><strong>Population grew 8.3%</strong> — from 261.8m to 283.5m (World Bank).</li>";
  h += "<li><strong>The 65+ share rose</strong> — from 6.6% (2020) to 7.3% (2024); the 0–14 share fell from 25.8% to 24.6% (UN/WDI).</li>";
  h += "</ol></section>";

  var view = document.getElementById("view");
  view.innerHTML = h;
  view.querySelectorAll("[data-metric]").forEach(function (b) {
    b.addEventListener("click", function () {
      nusaSet("metric", b.getAttribute("data-metric"));
      renderTrends();
    });
  });
  document.getElementById("compareBox").addEventListener("change", function (e) {
    nusaSet("compare", e.target.checked);
    renderTrends();
  });
}
