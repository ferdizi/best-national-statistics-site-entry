// Number formatting for NusaAngka — one job: turn raw figures into
// readable strings, Indonesian-style grouping, no dependencies.

function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function fmtMillions(n) {
  return (Math.round(n * 100) / 100).toFixed(2) + "m";
}

function fmtMoney(n, unit) {
  if (unit === "$bn") return "$" + fmtInt(n) + "bn";
  if (unit === "$tn") return "$" + n.toFixed(2) + "tn";
  if (unit === "Rp tn") return "Rp" + fmtInt(n) + "tn";
  return "$" + fmtInt(n);
}

function fmtPct(n, digits) {
  var d = (digits === undefined) ? 2 : digits;
  return (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d) + "%";
}

function fmtSigned(n, digits) {
  var d = (digits === undefined) ? 2 : digits;
  var v = (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
  return (n > 0 ? "+" : "") + v;
}

function fmtChange(from, to) {
  var diff = to - from;
  var pct = (diff / Math.abs(from)) * 100;
  var sign = diff >= 0 ? "+" : "";
  return sign + fmtInt(diff) + " (" + sign + pct.toFixed(1) + "%)";
}

function fmtChangePct(from, to) {
  var diff = to - from;
  var sign = diff >= 0 ? "+" : "";
  return sign + diff.toFixed(2) + " pp";
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
