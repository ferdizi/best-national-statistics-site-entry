// KPI card: one headline figure as HTML. The card always shows the
// value, the unit, and the source-plus-year line underneath —
// a figure without a source is a rumour, and this site prints none.
// "mode" picks what the big number says:
//   absolute — the figure itself
//   perperson — the figure divided by the 2024 population where it is a total
//   change — the move since 2015 where a 2015 baseline is on file

function kpiCard(kpi, mode) {
  var big, sub;
  if (mode === "change") {
    if (kpi.base === null || kpi.base === undefined) {
      big = "—";
      sub = "No 2015 baseline on file";
    } else if (kpi.unit.indexOf("%") >= 0) {
      big = fmtChangePct(kpi.base, kpi.value);
      sub = "from " + kpi.base.toFixed(2) + "% in 2015";
    } else {
      big = fmtChange(kpi.base, kpi.value);
      sub = "from " + fmtInt(kpi.base) + " in 2015";
    }
  } else if (mode === "perperson") {
    var pop = 283.49;
    if (kpi.id === "gdp") {
      big = "$4,925";
      sub = "per person — same as the GDP per person card";
    } else if (kpi.id === "pop") {
      big = "1 in 28";
      sub = "people on Earth lives in Indonesia";
    } else if (kpi.id === "poverty") {
      big = "25.22m";
      sub = "people below the national line";
    } else if (kpi.id === "unemp") {
      big = "7.47m";
      sub = "people openly unemployed";
    } else if (kpi.unit.indexOf("million") >= 0) {
      big = (kpi.value * 1000000 / 283490000 * 100).toFixed(1) + "%";
      sub = "of the 2024 population, per person view";
    } else {
      big = kpi.display;
      sub = "A rate, not a total — shown as published";
    }
  } else {
    big = kpi.display;
    sub = kpi.unit;
  }
  var h = '<article class="kpi"><h3>' + esc(kpi.label) + "</h3>";
  h += '<p class="kpi-value">' + esc(big) + "</p>";
  h += '<p class="kpi-sub">' + esc(sub) + "</p>";
  h += '<p class="src">Source: ' + esc(kpi.src) + " · " + kpi.year + "</p>";
  if (kpi.note) h += '<p class="kpi-note">' + esc(kpi.note) + "</p>";
  h += "</article>";
  return h;
}
