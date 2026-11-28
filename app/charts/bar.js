// Horizontal bar chart: turns labelled rows into an SVG string.
// One bar per row, value at the end, the longest bar in the accent colour.
// Clickable rows get a data-name attribute the page renderer wires up.

function barChart(rows, opts) {
  var o = opts || {};
  var w = o.width || 640, rowH = o.rowH || 34, padL = 132, padR = 118, padT = 6;
  var h = padT + rows.length * rowH + 8;
  var max = Math.max.apply(null, rows.map(function (r) { return r.value; })) || 1;
  var s = "";
  s += '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(o.label || "bar chart") + '" class="chart">';
  rows.forEach(function (r, i) {
    var y = padT + i * rowH, bw = (r.value / max) * (w - padL - padR);
    var cls = i === 0 ? "bar bar-hot" : "bar";
    var click = r.clickable ? ' data-name="' + esc(r.name) + '"' : "";
    s += '<g class="barrow"' + click + '>';
    s += '<text x="' + (padL - 8) + '" y="' + (y + 17) + '" class="barlabel" text-anchor="end">' + esc(r.name) + "</text>";
    s += '<rect x="' + padL + '" y="' + (y + 4) + '" width="' + Math.max(bw, 2).toFixed(1) + '" height="18" rx="2" class="' + cls + '"/>';
    s += '<text x="' + (padL + bw + 6).toFixed(1) + '" y="' + (y + 17) + '" class="barvalue">' + esc(r.display) + "</text>";
    s += "</g>";
  });
  s += "</svg>";
  return s;
}

// Vertical bars, used for the life-expectancy men-vs-women pair and the
// GDP-per-person series. Same idea, bars standing up.
function vbarChart(rows, opts) {
  var o = opts || {};
  var w = o.width || 640, h = o.height || 240, padB = 30, padT = 24, padL = 52, padR = 10;
  var max = Math.max.apply(null, rows.map(function (r) { return r.value; })) || 1;
  max *= 1.12;
  var slot = (w - padL - padR) / rows.length, bw = Math.min(64, slot * 0.55);
  var s = "";
  s += '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(o.label || "bar chart") + '" class="chart">';
  rows.forEach(function (r, i) {
    var bh = (r.value / max) * (h - padT - padB);
    var bx = padL + i * slot + (slot - bw) / 2;
    var by = h - padB - bh;
    s += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="2" class="' + (i === 0 ? "bar bar-hot" : "bar") + '"/>';
    s += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" class="vlabel" text-anchor="middle">' + esc(r.display) + "</text>";
    s += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (h - 8) + '" class="axis" text-anchor="middle">' + esc(r.name) + "</text>";
  });
  s += "</svg>";
  return s;
}
