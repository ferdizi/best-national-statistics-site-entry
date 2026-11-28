// Router for NusaAngka — one job: read the hash, mark the active nav
// link, and hand the page to its renderer. All data and all charts
// live in their own files; this file only orchestrates.

var NUSA_ROUTES = {
  "": renderOverview,
  "/": renderOverview,
  "/economy": renderEconomy,
  "/people": renderPeople,
  "/provinces": renderProvinces,
  "/trends": renderTrends,
  "/sources": renderSources
};

function nusaRoute() {
  var hash = location.hash || "#/";
  var path = hash.slice(1);
  var render = NUSA_ROUTES[path] || renderOverview;
  document.querySelectorAll("nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    var apath = href.slice(1);
    if (apath === path || (apath === "/" && (path === "" || path === "/"))) {
      a.classList.add("on");
      a.setAttribute("aria-current", "page");
    } else {
      a.classList.remove("on");
      a.removeAttribute("aria-current");
    }
  });
  render();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", nusaRoute);
document.addEventListener("DOMContentLoaded", nusaRoute);
