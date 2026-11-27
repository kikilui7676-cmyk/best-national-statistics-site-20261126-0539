// charts.js — grafik SVG buatan sendiri, tanpa pustaka luar.
// Tiga pembangun: garis (lineChart), batang tegak (barChart),
// dan batang mendatar (hbarChart). Semua deterministik: angka yang
// sama selalu menghasilkan SVG yang sama.

function el(tag, attrs, text) {
  const a = Object.entries(attrs || {})
    .map(([k, v]) => ` ${k}="${v}"`)
    .join("");
  const body = text === undefined ? "" : text;
  return `<${tag}${a}>${body}</${tag}>`;
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * p;
}

function niceMin(v) {
  if (v >= 0) return 0;
  const p = Math.pow(10, Math.floor(Math.log10(-v)));
  const n = -v / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return -step * p;
}

function fmt(v, digits) {
  const d = digits === undefined ? 2 : digits;
  return Number(v).toLocaleString("id-ID", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
}

function axes(w, h, pad, yMin, yMax, yTicks) {
  let s = "";
  for (let i = 0; i <= yTicks; i++) {
    const v = yMin + ((yMax - yMin) * i) / yTicks;
    const y = pad.t + ((h - pad.t - pad.b) * (yTicks - i)) / yTicks;
    s += el("line", {
      x1: pad.l, y1: y.toFixed(1), x2: w - pad.r, y2: y.toFixed(1),
      stroke: "#e3e8ee", "stroke-width": 1,
    });
    s += el("text", {
      x: pad.l - 8, y: (y + 4).toFixed(1), "text-anchor": "end",
      "font-size": 11, fill: "#5b6b7c",
    }, esc(fmt(v, Math.abs(v) < 10 ? 2 : 0)));
  }
  return s;
}

// Grafik garis: labels (sumbu x), values (sumbu y), unit untuk tooltip judul.
export function lineChart(labels, values, opts) {
  const o = opts || {};
  const w = o.width || 640;
  const h = o.height || 260;
  const pad = { t: 18, r: 16, b: 30, l: 52 };
  const yMax = niceMax(Math.max(...values) * 1.08);
  const yMin = niceMin(Math.min(...values) * 1.08);
  const n = values.length;
  const x = (i) => pad.l + ((w - pad.l - pad.r) * i) / (n - 1);
  const y = (v) => pad.t + ((h - pad.t - pad.b) * (yMax - v)) / (yMax - yMin);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.label || "Grafik garis")}">`;
  s += axes(w, h, pad, yMin, yMax, 4);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  s += el("polyline", {
    points: pts, fill: "none", stroke: o.color || "#0e6b7a",
    "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round",
  });
  values.forEach((v, i) => {
    s += el("circle", { cx: x(i).toFixed(1), cy: y(v).toFixed(1), r: 4, fill: "#ffffff", stroke: o.color || "#0e6b7a", "stroke-width": 2 });
    s += el("text", {
      x: x(i).toFixed(1), y: (y(v) - 10).toFixed(1), "text-anchor": "middle",
      "font-size": 11, "font-weight": 600, fill: "#12324a",
    }, esc(fmt(v, o.digits === undefined ? 2 : o.digits)));
    s += el("text", {
      x: x(i).toFixed(1), y: h - 8, "text-anchor": "middle",
      "font-size": 11, fill: "#5b6b7c",
    }, esc(labels[i]));
  });
  s += "</svg>";
  return s;
}

// Grafik batang tegak.
export function barChart(labels, values, opts) {
  const o = opts || {};
  const w = o.width || 640;
  const h = o.height || 260;
  const pad = { t: 26, r: 12, b: 30, l: 52 };
  const yMax = niceMax(Math.max(...values) * 1.12);
  const yMin = Math.min(0, niceMin(Math.min(...values)));
  const n = values.length;
  const slot = (w - pad.l - pad.r) / n;
  const bw = Math.min(46, slot * 0.62);
  const x = (i) => pad.l + slot * i + (slot - bw) / 2;
  const y = (v) => pad.t + ((h - pad.t - pad.b) * (yMax - v)) / (yMax - yMin);
  const y0 = y(0);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.label || "Grafik batang")}">`;
  s += axes(w, h, pad, yMin, yMax, 4);
  values.forEach((v, i) => {
    const top = y(Math.max(v, 0));
    const bot = v < 0 ? y0 : y(v);
    const height = Math.max(1, Math.abs(y0 - y(v)));
    const color = v < 0 ? "#c0392b" : o.color || "#0e6b7a";
    s += el("rect", {
      x: x(i).toFixed(1), y: (v < 0 ? y0 : top).toFixed(1),
      width: bw.toFixed(1), height: height.toFixed(1), rx: 3, fill: color,
    });
    s += el("text", {
      x: (x(i) + bw / 2).toFixed(1), y: ((v < 0 ? y0 + height + 14 : top - 6)).toFixed(1),
      "text-anchor": "middle", "font-size": 11, "font-weight": 600, fill: "#12324a",
    }, esc(fmt(v, o.digits === undefined ? 2 : o.digits)));
    s += el("text", {
      x: (x(i) + bw / 2).toFixed(1), y: h - 8, "text-anchor": "middle",
      "font-size": 11, fill: "#5b6b7c",
    }, esc(labels[i]));
  });
  s += "</svg>";
  return s;
}

// Grafik batang mendatar dengan label nama di kiri.
export function hbarChart(rows, opts) {
  const o = opts || {};
  const w = o.width || 640;
  const rowH = o.rowHeight || 34;
  const pad = { t: 8, r: 64, b: 8, l: o.labelWidth || 210 };
  const h = pad.t + pad.b + rows.length * rowH;
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.05);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.label || "Grafik batang mendatar")}">`;
  rows.forEach((r, i) => {
    const y = pad.t + i * rowH;
    const bw = ((w - pad.l - pad.r) * r.value) / max;
    s += el("text", {
      x: pad.l - 10, y: y + 19, "text-anchor": "end",
      "font-size": 12, fill: "#12324a",
    }, esc(r.name));
    s += el("rect", {
      x: pad.l, y: y + 5, width: Math.max(1, bw).toFixed(1), height: 18,
      rx: 3, fill: o.color || "#0e6b7a",
    });
    s += el("text", {
      x: (pad.l + Math.max(1, bw) + 8).toFixed(1), y: y + 19,
      "font-size": 12, "font-weight": 600, fill: "#12324a",
    }, esc(fmt(r.value, o.digits === undefined ? 1 : o.digits) + (o.suffix || "")));
  });
  s += "</svg>";
  return s;
}

// Grafik batang berkelompok (dua deret): ekspor vs impor.
export function groupedBarChart(labels, a, b, opts) {
  const o = opts || {};
  const w = o.width || 640;
  const h = o.height || 280;
  const pad = { t: 26, r: 12, b: 30, l: 52 };
  const yMax = niceMax(Math.max(...a, ...b) * 1.12);
  const n = labels.length;
  const slot = (w - pad.l - pad.r) / n;
  const bw = Math.min(30, slot * 0.3);
  const y = (v) => pad.t + ((h - pad.t - pad.b) * (yMax - v)) / yMax;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.label || "Grafik batang berkelompok")}">`;
  s += axes(w, h, pad, 0, yMax, 4);
  labels.forEach((lab, i) => {
    const cx = pad.l + slot * i + slot / 2;
    s += el("rect", { x: (cx - bw - 2).toFixed(1), y: y(a[i]).toFixed(1), width: bw, height: (y(0) - y(a[i])).toFixed(1), rx: 3, fill: o.colorA || "#0e6b7a" });
    s += el("rect", { x: (cx + 2).toFixed(1), y: y(b[i]).toFixed(1), width: bw, height: (y(0) - y(b[i])).toFixed(1), rx: 3, fill: o.colorB || "#e8a13a" });
    s += el("text", { x: cx.toFixed(1), y: h - 8, "text-anchor": "middle", "font-size": 11, fill: "#5b6b7c" }, esc(lab));
  });
  s += el("text", { x: pad.l, y: 12, "font-size": 11, fill: "#0e6b7a", "font-weight": 600 }, "■ " + esc(o.labelA || "A"));
  s += el("text", { x: pad.l + 110, y: 12, "font-size": 11, fill: "#e8a13a", "font-weight": 600 }, "■ " + esc(o.labelB || "B"));
  s += "</svg>";
  return s;
}
