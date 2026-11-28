// People page (#/people): who Indonesians are, how long they live,
// what they learn, and how connected they are. Indicator tabs swap
// the whole section; the age donut switches between 2020 and 2024.

function renderPeople() {
  var tab = nusaGet("peopleTab");
  var ageYear = nusaGet("ageYear");
  var pop = TRENDS.series.population;

  var h = "";
  h += '<section class="block"><h1>The people</h1>';
  h += "<p>283.5 million people, median age 31.1, living longer and more connected every year. Four lenses on the same population:</p>";
  h += '<div class="tabs" role="tablist" aria-label="Indicator">';
  ["population", "health", "education", "connectivity"].forEach(function (t) {
    h += '<button role="tab" data-tab="' + t + '"' + (t === tab ? ' class="on" aria-selected="true"' : "") + ">" + t.charAt(0).toUpperCase() + t.slice(1) + "</button>";
  });
  h += "</div></section>";

  if (tab === "population") {
    h += '<section class="block"><h2>Population, 2015–2024</h2>';
    h += "<p>Growth has slowed from 1.1% a year to about 0.8%, but the base is so large that the country still adds more than two million people a year.</p>";
    h += lineChart({ label: pop.label, unit: pop.unit, values: pop.values, years: TRENDS.years }, { markYear: 2024 });
    h += '<p class="src">Source: ' + esc(pop.src) + " · " + pop.year + ". BPS's mid-year count for 2024 is 281.60m — a different method.</p>";
    h += "<p><strong>Age structure, " + ageYear + ".</strong> A young country getting older: the share under 15 falls while the share over 65 rises.</p>";
    h += '<div class="donut-wrap">' + donutChart(TRENDS.age[ageYear], { label: "Age structure " + ageYear, centre: ageYear, centreSub: "age shares" }) + "</div>";
    h += '<div class="toggle" role="group" aria-label="Donut year">';
    h += '<button data-ageyear="2020"' + (ageYear === 2020 ? ' class="on" aria-pressed="true"' : "") + ">2020</button>";
    h += '<button data-ageyear="2024"' + (ageYear === 2024 ? ' class="on" aria-pressed="true"' : "") + ">2024</button>";
    h += "</div>";
    h += '<p class="src">Source: ' + esc(TRENDS.ageSrc) + ". The 15–64 share is derived (100 minus the other two) and labelled as such.</p></section>";
  }

  if (tab === "health") {
    h += '<section class="block"><h2>How long people live</h2>';
    h += "<p>Life expectancy at birth, 2024. Women outlive men by 4.2 years — one of the wider gaps in Southeast Asia.</p>";
    h += vbarChart([
      { name: "Women", value: TRENDS.life.women, display: TRENDS.life.women.toFixed(1) + " yrs" },
      { name: "Men", value: TRENDS.life.men, display: TRENDS.life.men.toFixed(1) + " yrs" }
    ], { label: "Life expectancy, 2024", height: 240 });
    h += '<p class="src">Source: ' + esc(TRENDS.life.src) + " · " + TRENDS.life.year + ". Overall: " + TRENDS.life.total.toFixed(1) + " years. " + esc(TRENDS.life.note) + "</p>";
    h += "<p>Other health facts on file: fertility is 2.1 births per woman (World Bank, 2023) — replacement level, reached. The median age is 31.1 years (UN, 2024).</p></section>";
  }

  if (tab === "education") {
    h += '<section class="block"><h2>Schooling</h2>';
    h += "<p>Nearly every child is in primary school; the gap opens later. Tertiary enrolment is still under half of the age group.</p>";
    h += barChart([
      { name: "Primary enrolment", value: 100.0, display: "100.0%" },
      { name: "Secondary enrolment", value: 98.8, display: "98.8%" },
      { name: "Tertiary enrolment", value: 44.9, display: "44.9%" }
    ], { label: "Gross enrolment ratios" });
    h += '<p class="src">Source: World Bank WDI. Primary and secondary are 2024; tertiary is 2023, the latest published.</p>';
    h += "<p><strong>Adult literacy is 96%</strong> — but that figure is from <strong>2020</strong>, the latest the World Bank publishes. It is shown here with its year, not presented as current.</p>";
    h += '<p class="src">Source: World Bank WDI, 2020.</p></section>';
  }

  if (tab === "connectivity") {
    h += '<section class="block"><h2>Connected</h2>';
    h += "<p>Almost three in four Indonesians are online, and there are more mobile subscriptions than people.</p>";
    h += barChart([
      { name: "Internet users", value: 72.8, display: "72.8%" },
      { name: "Mobile subscriptions (per 100)", value: 122.5, display: "122.5" },
      { name: "Urban population", value: 58.8, display: "58.8%" }
    ], { label: "Connectivity, 2024" });
    h += '<p class="src">Source: World Bank WDI, 2024. Mobile subscriptions exceed 100 per 100 people because many hold two SIMs.</p>';
    h += "<p>Connectivity is the quiet revolution behind the numbers: a country that was mostly offline a decade ago now shops, banks and learns on phones.</p></section>";
  }

  var view = document.getElementById("view");
  view.innerHTML = h;
  view.querySelectorAll("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () {
      nusaSet("peopleTab", b.getAttribute("data-tab"));
      renderPeople();
    });
  });
  view.querySelectorAll("[data-ageyear]").forEach(function (b) {
    b.addEventListener("click", function () {
      nusaSet("ageYear", parseInt(b.getAttribute("data-ageyear"), 10));
      renderPeople();
    });
  });
}
