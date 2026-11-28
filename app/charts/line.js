// Line chart: turns a year→value series into an SVG string.
// Axes, gridlines, dots, value labels on the ends, and an optional
// annotation on one year (used for the 2020 COVID dip).

function lineChart(series, opts) {
  var o = opts || {};
  var w = o.width || 640, h = o.height || 260;
  var padL = 52, padR = 14, padT = 18, padB = 30;
  var vals = series.values, years = series.years;
  var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
  if (min > 0) min = Math.min(min, 0);
  var span = (max - min) || 1;
  min -= span * 0.08; max += span * 0.08; span = max - min;
  function x(i) { return padL + (i * (w - padL - padR)) / (vals.length - 1); }
  function y(v) { return padT + (1 - (v - min) / span) * (h - padT - padB); }
  var s = "";
  s += '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(series.label) + ' line chart" class="chart">';
  var grid = 4;
  for (var g = 0; g <= grid; g++) {
    var gv = min + (span * g) / grid, gy = y(gv);
    s += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" class="grid"/>';
    s += '<text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" class="axis" text-anchor="end">' + fmtAxis(gv, series.unit) + "</text>";
  }
  var pts = vals.map(function (v, i) { return x(i).toFixed(1) + "," + y(v).toFixed(1); }).join(" ");
  s += '<polyline points="' + pts + '" class="line"/>';
  vals.forEach(function (v, i) {
    var cx = x(i), cy = y(v);
    s += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="3.5" class="dot"/>';
    if (i === 0 || i === vals.length - 1 || (o.markYear && years[i] === o.markYear)) {
      var anchor = i === 0 ? "start" : (i === vals.length - 1 ? "end" : "middle");
      var lx = i === 0 ? cx + 6 : (i === vals.length - 1 ? cx - 6 : cx);
      s += '<text x="' + lx.toFixed(1) + '" y="' + (cy - 9).toFixed(1) + '" class="vlabel" text-anchor="' + anchor + '">' + fmtPoint(v, series.unit) + "</text>";
    }
    if (i % 2 === 0 || i === vals.length - 1) {
      s += '<text x="' + cx.toFixed(1) + '" y="' + (h - 8) + '" class="axis" text-anchor="middle">' + years[i] + "</text>";
    }
  });
  if (o.annotateYear) {
    var ai = years.indexOf(o.annotateYear);
    if (ai >= 0) {
      s += '<text x="' + x(ai).toFixed(1) + '" y="' + (padT + 2) + '" class="anno" text-anchor="middle">' + esc(o.annotateYear) + "</text>";
    }
  }
  if (o.markerYear !== undefined && o.markerYear !== null) {
    var mi = years.indexOf(o.markerYear);
    if (mi >= 0) {
      s += '<line x1="' + x(mi).toFixed(1) + '" y1="' + padT + '" x2="' + x(mi).toFixed(1) + '" y2="' + (h - padB) + '" class="marker"/>';
    }
  }
  s += "</svg>";
  return s;
}

function fmtAxis(v, unit) {
  if (unit && unit.indexOf("%") >= 0) return v.toFixed(1) + "%";
  if (Math.abs(v) >= 1000) return fmtInt(v);
  if (Math.abs(v) >= 100) return Math.round(v).toString();
  return v.toFixed(1);
}

function fmtPoint(v, unit) {
  if (unit && unit.indexOf("%") >= 0) return v.toFixed(2) + "%";
  if (unit && unit.indexOf("million") >= 0) return v.toFixed(2) + "m";
  if (Math.abs(v) >= 1000) return fmtInt(v);
  return v.toFixed(1);
}
