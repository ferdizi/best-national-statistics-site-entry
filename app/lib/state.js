// Tiny shared state for NusaAngka — one job: hold the choices the
// visitor has made (year, province, metric) so every page reads them
// from the same place. No framework, no storage, no network.

var NUSA_STATE = {
  year: 2024,
  province: "West Java",
  metric: "poverty",
  compare: false,
  currency: "usd",
  kpiMode: "absolute",
  peopleTab: "population",
  ageYear: 2024,
  provinceSort: "pop",
  provinceQuery: "",
  sourceFilter: "All"
};

function nusaSet(key, value) {
  NUSA_STATE[key] = value;
}

function nusaGet(key) {
  return NUSA_STATE[key];
}
