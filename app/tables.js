// tables.js — tabel yang bisa diurutkan dengan klik pada tajuk kolom.
// Satu pekerjaan: membangun <table> dari kolom + baris, dengan
// pengurutan naik/turun yang hidup di memori halaman.

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// columns: [{ key, label, numeric, format(value, row) }]
// rows: array objek. Mengembalikan string HTML tabel.
export function sortableTable(id, columns, rows) {
  const head = columns
    .map((c, i) => {
      const cls = c.numeric ? ' class="num"' : "";
      return `<th${cls}><button type="button" data-table="${id}" data-col="${i}" aria-sort="none">${esc(c.label)} <span class="sortmark" aria-hidden="true">↕</span></button></th>`;
    })
    .join("");
  const body = rows
    .map((r) => {
      const cells = columns
        .map((c) => {
          const v = r[c.key];
          const shown = c.format ? c.format(v, r) : esc(v);
          return `<td${c.numeric ? ' class="num"' : ""}>${shown}</td>`;
        })
        .join("");
      return `<tr>${cells}</tr>`;
    })
    .join("");
  return `<table class="data" id="${id}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

// Pasang pengurutan pada semua tabel .data di dalam root.
// state disimpan per tabel: { col, dir }.
export function wireSorting(root) {
  const states = new Map();
  root.querySelectorAll("table.data").forEach((table) => {
    const original = Array.from(table.tBodies[0].rows);
    table.querySelectorAll("thead button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const col = Number(btn.dataset.col);
        const prev = states.get(table.id) || { col: -1, dir: 1 };
        const dir = prev.col === col ? -prev.dir : 1;
        states.set(table.id, { col, dir });
        const numeric = btn.closest("th").classList.contains("num");
        const sorted = [...original].sort((ra, rb) => {
          const va = cellValue(ra.cells[col]);
          const vb = cellValue(rb.cells[col]);
          if (numeric) return (va - vb) * dir;
          return String(va).localeCompare(String(vb), "id") * dir;
        });
        const tbody = table.tBodies[0];
        sorted.forEach((row) => tbody.appendChild(row));
        table.querySelectorAll("thead button").forEach((b) => {
          b.setAttribute("aria-sort", "none");
          b.querySelector(".sortmark").textContent = "↕";
        });
        btn.setAttribute("aria-sort", dir === 1 ? "ascending" : "descending");
        btn.querySelector(".sortmark").textContent = dir === 1 ? "↑" : "↓";
      });
    });
  });
}

function cellValue(cell) {
  const raw = cell.dataset.sort !== undefined ? cell.dataset.sort : cell.textContent;
  const stripped = String(raw).replace(/[^\d.,-]/g, "");
  if (stripped === "" || stripped === "-" || stripped === "," || stripped === ".") {
    return String(raw).trim();
  }
  const n = Number(stripped.replace(/\./g, "").replace(",", "."));
  return Number.isNaN(n) ? String(raw).trim() : n;
}

// Saring baris tabel berdasarkan teks (input pencarian).
export function wireFilter(input, table) {
  if (!input || !table) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    Array.from(table.tBodies[0].rows).forEach((row) => {
      const hit = row.textContent.toLowerCase().includes(q);
      row.style.display = hit ? "" : "none";
      if (hit) shown++;
    });
    const empty = table.parentElement.querySelector(".empty-note");
    if (empty) empty.hidden = shown > 0;
  });
}
