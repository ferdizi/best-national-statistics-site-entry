// Donut chart: turns age-structure shares into an SVG ring with a
// centre label and a legend. Shares must add to ~100.

function donutChart(parts, opts) {
  var o = opts || {};
  var size = o.size || 220, thick = o.thick || 34;
  var cx = size / 2, cy = size / 2, r = (size - thick) / 2 - 4;
  var colors = ["#0B3D3A", "#F2A516", "#C4572E"];
  var s = "";
  s += '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(o.label || "donut chart") + '" class="donut">';
  var start = -Math.PI / 2;
  parts.forEach(function (p, i) {
    var frac = p.share / 100;
    var end = start + frac * Math.PI * 2;
    var large = frac > 0.5 ? 1 : 0;
    var x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    var x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
    s += '<path d="M ' + x1.toFixed(1) + " " + y1.toFixed(1) + " A " + r + " " + r + " 0 " + large + " 1 " + x2.toFixed(1) + " " + y2.toFixed(1) + '" fill="none" stroke="' + colors[i % colors.length] + '" stroke-width="' + thick + '"/>';
    start = end;
  });
  s += '<text x="' + cx + '" y="' + (cy - 2) + '" class="donut-big" text-anchor="middle">' + esc(o.centre || "") + "</text>";
  s += '<text x="' + cx + '" y="' + (cy + 18) + '" class="donut-small" text-anchor="middle">' + esc(o.centreSub || "") + "</text>";
  s += "</svg>";
  s += '<ul class="legend">';
  parts.forEach(function (p, i) {
    s += '<li><span class="swatch" style="background:' + colors[i % colors.length] + '"></span>' + esc(p.name) + " — <strong>" + p.share.toFixed(1) + "%</strong></li>";
  });
  s += "</ul>";
  return s;
}
