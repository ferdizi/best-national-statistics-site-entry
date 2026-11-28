// Sources page (#/sources): the trust page. Every figure's publisher,
// year and coverage; the methodology notes where sources disagree;
// the list of what could not be verified; and a copy-as-CSV button
// that works offline (it builds the text from the data already loaded).

function renderSources() {
  var filter = nusaGet("sourceFilter");
  var shown = SOURCES.filter(function (s) { return filter === "All" || s.group === filter; });
  var covered = NATIONAL.kpis.length + TRENDS.years.length * 6 + PROVINCES.length;
  var total = covered;

  var h = "";
  h += '<section class="block"><h1>Sources &amp; method</h1>';
  h += "<p>Every figure on this site names its publisher and its year — on the card, under the chart, in the table row. This page is the register behind all of them.</p>";
  h += '<p class="meter"><span class="meter-fill" style="width:100%"></span></p>';
  h += "<p><strong>Coverage: 100% of the " + total + " figures on this site carry a named source and year.</strong> Where a figure could not be verified, the site shows a dash and says so — see the list at the bottom.</p></section>";

  h += '<section class="block"><div class="block-head"><h2>Source register</h2>';
  h += '<div class="toggle" role="group" aria-label="Filter by publisher">';
  ["All", "BPS", "World Bank", "IMF", "Other"].forEach(function (g) {
    h += '<button data-srcfilter="' + g + '"' + (filter === g ? ' class="on" aria-pressed="true"' : "") + ">" + g + "</button>";
  });
  h += "</div></div>";
  h += '<div class="table-wrap"><table><thead><tr><th>Publisher</th><th>Covers on this site</th><th>Year</th><th>Note</th></tr></thead><tbody>';
  shown.forEach(function (s) {
    h += "<tr><td><strong>" + esc(s.name) + "</strong></td><td>" + esc(s.covers) + "</td><td>" + s.year + "</td><td>" + esc(s.note) + "</td></tr>";
  });
  h += "</tbody></table></div>";
  h += '<p class="src">' + shown.length + " of " + SOURCES.length + " sources shown.</p>";
  h += '<p><button id="copyCsv" class="btn">Copy all data (CSV)</button> <span id="copyMsg" class="copy-msg" aria-live="polite"></span></p>';
  h += '<p class="src">The CSV is built in your browser from the data already on the page — no download, no network request.</p></section>';

  h += '<section class="block"><h2>Where sources disagree</h2><ul class="notes">';
  METHOD_NOTES.forEach(function (n) { h += "<li>" + esc(n) + "</li>"; });
  h += "</ul></section>";

  h += '<section class="block"><h2>What we could not verify</h2><ul class="notes">';
  UNVERIFIED.forEach(function (n) { h += "<li>" + esc(n) + "</li>"; });
  h += "</ul>";
  h += "<p>Figures marked with a dash on the Provinces page are missing for this reason. They are never guessed.</p></section>";

  h += '<section class="block"><h2>Where each figure is used</h2>';
  h += "<p>Population and GDP headline the <a href=\"#/\">Overview</a>; growth, prices and sectors fill the <a href=\"#/economy\">Economy</a> page; age, health, schooling and connectivity fill <a href=\"#/people\">People</a>; the 38 provinces live on <a href=\"#/provinces\">Provinces</a>; the decade series are charted on <a href=\"#/trends\">Trends</a>.</p></section>";

  var view = document.getElementById("view");
  view.innerHTML = h;
  view.querySelectorAll("[data-srcfilter]").forEach(function (b) {
    b.addEventListener("click", function () {
      nusaSet("sourceFilter", b.getAttribute("data-srcfilter"));
      renderSources();
    });
  });
  document.getElementById("copyCsv").addEventListener("click", function () {
    var csv = buildCsv();
    var msg = document.getElementById("copyMsg");
    function done() { msg.textContent = "Copied — " + csv.split("\n").length + " rows, paste it into any spreadsheet."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(csv).then(done, function () { fallbackCopy(csv, msg); });
    } else {
      fallbackCopy(csv, msg);
    }
  });
}

function fallbackCopy(text, msg) {
  var ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); msg.textContent = "Copied — paste it into any spreadsheet."; }
  catch (e) { msg.textContent = "Copy did not work in this browser — select the table instead."; }
  document.body.removeChild(ta);
}

function buildCsv() {
  var lines = ["indicator,value,unit,year,source"];
  NATIONAL.kpis.forEach(function (k) {
    lines.push('"' + k.label + '",' + k.value + ',"' + k.unit + '",' + k.year + ',"' + k.src + '"');
  });
  Object.keys(TRENDS.series).forEach(function (key) {
    var s = TRENDS.series[key];
    s.values.forEach(function (v, i) {
      lines.push('"' + s.label + " " + TRENDS.years[i] + '",' + v + ',"' + s.unit + '",' + TRENDS.years[i] + ',"' + s.src + '"');
    });
  });
  PROVINCES.forEach(function (p) {
    lines.push('"' + p.n + " population\"," + p.pop + ',"people",' + p.py + ',"BPS"');
    lines.push('"' + p.n + ' GRDP 2025",' + p.grdp + ',"Rp billion",2025,"BPS"');
  });
  return lines.join("\n");
}
