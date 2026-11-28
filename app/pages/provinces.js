// Provinces page (#/provinces): all 38 provinces, comparable.
// A searchable, sortable table; a detail card for the selected
// province; a GRDP bar chart; and the Java-versus-the-rest strip.

function renderProvinces() {
  var sel = nusaGet("province");
  var sort = nusaGet("provinceSort");
  var q = nusaGet("provinceQuery");
  var chosen = PROVINCES.find(function (p) { return p.n === sel; }) || PROVINCES[0];

  var rows = PROVINCES.filter(function (p) {
    if (!q) return true;
    var hay = (p.n + " " + p.id + " " + p.cap + " " + p.reg).toLowerCase();
    return hay.indexOf(q.toLowerCase()) >= 0;
  });
  rows = rows.slice();
  if (sort === "pop") rows.sort(function (a, b) { return b.pop - a.pop; });
  if (sort === "grdp") rows.sort(function (a, b) { return b.grdp - a.grdp; });
  if (sort === "pov") rows.sort(function (a, b) { return (b.pov === null ? -1 : b.pov) - (a.pov === null ? -1 : a.pov); });
  if (sort === "name") rows.sort(function (a, b) { return a.n < b.n ? -1 : 1; });

  var topGrdp = PROVINCES.slice().sort(function (a, b) { return b.grdp - a.grdp; }).slice(0, 8).map(function (p) {
    return { name: p.n, value: p.grdp, display: "Rp" + fmtInt(p.grdp) + "bn", clickable: true };
  });

  var h = "";
  h += '<section class="block"><h1>Thirty-eight provinces</h1>';
  h += "<p>From West Java's 50 million people to South Papua's 550 thousand. Java holds about 56% of Indonesians on about 7% of the land; the rest of the archipelago shares the other 44%.</p>";
  h += '<p class="java-strip"><span class="java-bit" style="width:56%">Java — 56% of people</span><span class="rest-bit" style="width:44%">Rest of Indonesia — 44%</span></p>';
  h += '<p class="src">Source: BPS mid-year estimates, 2024. Java total 156.9m (mid-2024).</p></section>';

  h += '<section class="block"><h2>Richest regions</h2>';
  h += "<p>GRDP — gross regional domestic product — 2025, current prices. Jakarta alone produces about a sixth of national GDP. Click a bar to open that province.</p>";
  h += barChart(topGrdp, { label: "Largest GRDP, 2025" });
  h += '<p class="src">Source: ' + esc(PROVINCE_SOURCES.grdp) + ".</p></section>";

  h += '<section class="block"><div class="block-head"><h2>Province detail</h2>';
  h += '<label class="select-label">Province: <select id="provSelect" aria-label="Choose a province">';
  PROVINCES.forEach(function (p) {
    h += '<option value="' + esc(p.n) + '"' + (p.n === chosen.n ? " selected" : "") + ">" + esc(p.n) + " (" + esc(p.id) + ")</option>";
  });
  h += "</select></label></div>";
  h += '<article class="detail"><h3>' + esc(chosen.n) + ' <span class="id-name">' + esc(chosen.id) + "</span></h3>";
  h += '<dl class="facts">';
  h += "<dt>Capital</dt><dd>" + esc(chosen.cap) + "</dd>";
  h += "<dt>Region</dt><dd>" + esc(chosen.reg) + "</dd>";
  h += "<dt>Population</dt><dd>" + fmtInt(chosen.pop) + " (" + chosen.py + ")</dd>";
  h += "<dt>GRDP, 2025</dt><dd>Rp" + fmtInt(chosen.grdp) + " billion</dd>";
  h += "<dt>GRDP per person, 2024</dt><dd>" + (chosen.pc === null ? "Not verified — see BPS GRDP per capita table" : "Rp" + chosen.pc.toFixed(2) + " million") + "</dd>";
  h += "<dt>Poverty rate</dt><dd>" + (chosen.pov === null ? "Not verified — see BPS poverty table" : chosen.pov.toFixed(2) + "% (March " + chosen.povy + ")") + "</dd>";
  h += "<dt>Open unemployment</dt><dd>" + (chosen.un === null ? "Not verified — see BPS Sakernas" : chosen.un.toFixed(2) + "% (August 2024)") + "</dd>";
  h += "</dl>";
  h += '<p class="src">Sources: ' + esc(PROVINCE_SOURCES.population) + "; " + esc(PROVINCE_SOURCES.grdp) + "; " + esc(PROVINCE_SOURCES.grdpPc) + "; " + esc(PROVINCE_SOURCES.poverty) + ".</p></article></section>";

  h += '<section class="block"><div class="block-head"><h2>All provinces</h2>';
  h += '<div class="toggle" role="group" aria-label="Sort provinces">';
  h += '<button data-sort="pop"' + (sort === "pop" ? ' class="on" aria-pressed="true"' : "") + ">Population</button>";
  h += '<button data-sort="grdp"' + (sort === "grdp" ? ' class="on" aria-pressed="true"' : "") + ">GRDP</button>";
  h += '<button data-sort="pov"' + (sort === "pov" ? ' class="on" aria-pressed="true"' : "") + ">Poverty</button>";
  h += '<button data-sort="name"' + (sort === "name" ? ' class="on" aria-pressed="true"' : "") + ">Name</button>";
  h += "</div></div>";
  h += '<input type="search" id="provSearch" placeholder="Search a province, capital or island group…" value="' + esc(q) + '" aria-label="Search provinces">';
  h += '<p class="count">' + rows.length + " of 38 provinces shown</p>";
  h += '<div class="table-wrap"><table><thead><tr><th>Province</th><th>Capital</th><th>Population</th><th>GRDP 2025</th><th>Poverty</th></tr></thead><tbody>';
  rows.forEach(function (p) {
    h += '<tr data-prov="' + esc(p.n) + '"' + (p.n === chosen.n ? ' class="picked"' : "") + ">";
    h += "<td><strong>" + esc(p.n) + '</strong> <span class="id-name">' + esc(p.id) + "</span></td>";
    h += "<td>" + esc(p.cap) + "</td>";
    h += "<td>" + fmtInt(p.pop) + " <span class=\"yr\">(" + p.py + ")</span></td>";
    h += "<td>Rp" + fmtInt(p.grdp) + "bn</td>";
    h += "<td>" + (p.pov === null ? "—" : p.pov.toFixed(2) + "% <span class=\"yr\">(" + p.povy + ")</span>") + "</td></tr>";
  });
  h += "</tbody></table></div>";
  h += '<p class="src">Sources: ' + esc(PROVINCE_SOURCES.population) + "; " + esc(PROVINCE_SOURCES.grdp) + "; " + esc(PROVINCE_SOURCES.poverty) + '. A dash means the figure was not verified in time — never guessed.</p></section>';

  var view = document.getElementById("view");
  view.innerHTML = h;

  document.getElementById("provSelect").addEventListener("change", function (e) {
    nusaSet("province", e.target.value);
    renderProvinces();
  });
  view.querySelectorAll("[data-sort]").forEach(function (b) {
    b.addEventListener("click", function () {
      nusaSet("provinceSort", b.getAttribute("data-sort"));
      renderProvinces();
    });
  });
  var search = document.getElementById("provSearch");
  search.addEventListener("input", function () {
    nusaSet("provinceQuery", search.value);
    renderProvinces();
    var again = document.getElementById("provSearch");
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  view.querySelectorAll("tr[data-prov]").forEach(function (tr) {
    tr.addEventListener("click", function () {
      nusaSet("province", tr.getAttribute("data-prov"));
      renderProvinces();
    });
  });
  view.querySelectorAll(".barrow[data-name]").forEach(function (g) {
    g.addEventListener("click", function () {
      nusaSet("province", g.getAttribute("data-name"));
      renderProvinces();
    });
  });
}
