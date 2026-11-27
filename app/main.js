// main.js — router dan perender halaman NusaStat.
// Satu halaman HTML, tujuh rute hash. Setiap rute merender bagiannya
// sendiri dari data.js; grafik digambar oleh charts.js, tabel oleh
// tables.js. Tidak ada permintaan jaringan saat berjalan.

import { META, HEADLINE, YEARS, SERIES, PDB_QUARTERLY, PDB_SECTORS, AGE_GROUPS, PROVINCES, INFLATION_2024, LABOUR, TOP_EXPORTS, REGION_FACTS } from "./data.js";
import { lineChart, barChart, hbarChart, groupedBarChart } from "./charts.js";
import { sortableTable, wireSorting, wireFilter } from "./tables.js";

const view = document.getElementById("view");
const navLinks = Array.from(document.querySelectorAll("nav a"));

function id(n, d) {
  return Number(n).toLocaleString("id-ID", {
    minimumFractionDigits: d === undefined ? 0 : d,
    maximumFractionDigits: d === undefined ? 0 : d,
  });
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function sectionHead(title, sub, source) {
  return `<header class="pagehead"><h2>${esc(title)}</h2><p>${esc(sub)}</p><p class="source">Sumber: ${esc(source)}</p></header>`;
}

function kpiCards(items) {
  return `<div class="kpis">` + items.map((k) =>
    `<a class="kpi" href="${k.route || "#/"}"><span class="kpi-label">${esc(k.label)}</span><strong class="kpi-value">${esc(k.value)}</strong><span class="kpi-note">${esc(k.note)}</span></a>`
  ).join("") + `</div>`;
}

function card(title, inner, note) {
  return `<section class="panel"><h3>${esc(title)}</h3>${inner}${note ? `<p class="note">${esc(note)}</p>` : ""}</section>`;
}

function sourceLine() {
  return `<p class="source">Sumber: ${esc(META.sources[0])}. Angka dibulatkan; lihat halaman Tentang untuk metodologi.</p>`;
}

function renderHome() {
  const surplus = SERIES.eksporM.map((v, i) => +(v - SERIES.imporM[i]).toFixed(1));
  view.innerHTML = `
    <header class="hero">
      <p class="eyebrow">${esc(META.tagline)}</p>
      <h2>Indonesia dalam angka — lengkap, terbaru, dan bisa diverifikasi</h2>
      <p class="lede">Penduduk, ekonomi, pekerjaan, harga, perdagangan, dan daerah: delapan indikator utama
      dari Badan Pusat Statistik, diringkas di satu halaman dan dirinci di tiap bagiannya.</p>
    </header>
    ${kpiCards(HEADLINE)}
    <div class="grid2">
      ${card("Pertumbuhan ekonomi, 2019–2024 (% per tahun)",
        lineChart(YEARS.map(String), SERIES.pdbTumbuh, { label: "Pertumbuhan PDB", color: "#0e6b7a" }),
        "PDB tumbuh 5,03% pada 2024; kontraksi −2,07% pada 2020 adalah dampak pandemi Covid-19.")}
      ${card("Ekspor dan impor, 2019–2024 (US$ miliar)",
        groupedBarChart(YEARS.map(String), SERIES.eksporM, SERIES.imporM, { label: "Ekspor dan impor Indonesia", labelA: "Ekspor", labelB: "Impor" }),
        "Neraca perdagangan surplus sejak 2020; surplus 2024 tercatat US$31,0 miliar.")}
    </div>
    <div class="grid2">
      ${card("Sorotan 2024",
        `<ul class="facts">
          <li><strong>281,6 juta jiwa</strong> — penduduk pertengahan 2024; Jawa menampung ±56% penduduk.</li>
          <li><strong>Inflasi 1,57%</strong> — terendah dalam enam tahun, di dalam sasaran Bank Indonesia 2,5% ± 1%.</li>
          <li><strong>Pengangguran 4,91%</strong> — terendah sejak 2019; 144,64 juta orang bekerja.</li>
          <li><strong>Kemiskinan 8,57%</strong> — 24,06 juta jiwa, turun dari 9,36% pada 2023.</li>
          <li><strong>Surplus dagang US$31,0 miliar</strong> — tahun kelima berturut-turut surplus.</li>
        </ul>`)}
      ${card("Neraca perdagangan (ekspor − impor), US$ miliar",
        barChart(YEARS.map(String), surplus, { label: "Surplus perdagangan", color: "#2e7d32", digits: 1 }),
        "Defisit terakhir terjadi pada 2019 (−US$3,6 miliar); sejak itu selalu surplus.")}
    </div>
    ${sourceLine()}`;
}

function renderPenduduk() {
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  const rows = PROVINCES.map((p) => ({
    name: p.name,
    capital: p.capital,
    pop: id(p.pop, 2),
    share: id((p.pop / 281.6) * 100, 2) + "%",
    area: id(p.area),
    density: id(Math.round((p.pop * 1e6) / p.area)),
  }));
  view.innerHTML = `
    ${sectionHead("Penduduk", "281,6 juta jiwa pada pertengahan 2024 — sebaran, struktur umur, dan sepuluh provinsi terbesar.", "BPS, proyeksi penduduk 2024")}
    <div class="grid3">
      ${card("Penduduk 2024", `<p class="big">281,6 jt</p>`, "Naik dari 269,6 jt pada 2019 — rata-rata +0,9% per tahun.")}
      ${card("Usia produktif (15–64)", `<p class="big">69,1%</p>`, "Bonus demografi: 194,6 jt jiwa berada di usia kerja.")}
      ${card("Sepuluh provinsi terbesar", `<p class="big">${id(total, 1)} jt</p>`, "69,4% penduduk tinggal di sepuluh provinsi ini.")}
    </div>
    <div class="grid2">
      ${card("Jumlah penduduk, 2019–2024 (juta jiwa)",
        lineChart(YEARS.map(String), SERIES.pendudukJt, { label: "Penduduk Indonesia", digits: 1 }),
        "Proyeksi pertengahan tahun BPS; Sensus Penduduk 2020 mencatat 270,2 jt jiwa.")}
      ${card("Struktur umur, 2024 (% penduduk)",
        hbarChart(AGE_GROUPS.map((a) => ({ name: a.group, value: a.share })), { label: "Struktur umur", suffix: "%" }),
        "Rasio ketergantungan 44,7: setiap 100 penduduk usia produktif menanggung ±45 jiwa.")}
    </div>
    ${card("Sepuluh provinsi berpenduduk terbesar — klik tajuk untuk mengurutkan",
      sortableTable("provTable", [
        { key: "name", label: "Provinsi" },
        { key: "capital", label: "Ibu kota" },
        { key: "pop", label: "Penduduk (jt)", numeric: true },
        { key: "share", label: "Pangsa nasional", numeric: true },
        { key: "area", label: "Luas (km²)", numeric: true },
        { key: "density", label: "Kepadatan (jiwa/km²)", numeric: true },
      ], rows),
      "Jawa Barat, Jawa Timur, dan Jawa Tengah saja menampung 130,5 jt jiwa — 46,3% penduduk Indonesia.")}
    ${sourceLine()}`;
}

function renderEkonomi() {
  view.innerHTML = `
    ${sectionHead("Ekonomi", "PDB Rp22.139 triliun pada 2024, tumbuh 5,03% — struktur, laju triwulanan, dan PDB per kapita.", "BPS, PDB 2024")}
    <div class="grid3">
      ${card("PDB harga berlaku", `<p class="big">Rp22.139 T</p>`, "Naik dari Rp20.892 T pada 2023.")}
      ${card("Pertumbuhan 2024", `<p class="big">5,03%</p>`, "Kuartal keempat 2024 tumbuh 5,02% y-on-y.")}
      ${card("PDB per kapita", `<p class="big">Rp78,6 jt</p>`, "Setara ±US$4.960 per orang per tahun.")}
    </div>
    <div class="grid2">
      ${card("Pertumbuhan PDB, 2019–2024 (% per tahun)",
        lineChart(YEARS.map(String), SERIES.pdbTumbuh, { label: "Pertumbuhan PDB", color: "#0e6b7a" }),
        "Rata-rata 2019–2024 (di luar 2020): 4,94% per tahun.")}
      ${card("PDB nominal, 2019–2024 (Rp triliun)",
        barChart(YEARS.map(String), SERIES.pdbTriliun, { label: "PDB nominal", color: "#e8a13a", digits: 0 }),
        "PDB harga berlaku naik 6,0% pada 2024 dibanding 2023.")}
    </div>
    <div class="grid2">
      ${card("Pangsa PDB menurut lapangan usaha, 2024 (%)",
        hbarChart(PDB_SECTORS.map((s) => ({ name: s.name, value: s.share })), { label: "Pangsa sektor", suffix: "%", labelWidth: 230 }),
        "Industri pengolahan tetap penyumbang terbesar: 18,7% dari PDB.")}
      ${card("Pertumbuhan triwulanan 2024 (y-on-y, %) — klik tajuk untuk mengurutkan",
        sortableTable("qTable", [
          { key: "q", label: "Triwulan" },
          { key: "value", label: "Tumbuh (%)", numeric: true, format: (v) => id(v, 2) },
        ], PDB_QUARTERLY.map((q) => ({ q: q.q, value: q.value }))),
        "Pertumbuhan paling tinggi pada triwulan I (5,11%), ditopang konsumsi rumah tangga.")}
    </div>
    ${sourceLine()}`;
}

function renderKerja() {
  view.innerHTML = `
    ${sectionHead("Ketenagakerjaan", "152,11 juta angkatan kerja pada Agustus 2024; 144,64 juta bekerja, tingkat pengangguran terbuka 4,91%.", "BPS, Sakernas Agustus 2024")}
    <div class="grid3">
      ${card("Angkatan kerja", `<p class="big">152,11 jt</p>`, "Tingkat partisipasi angkatan kerja 69,02%.")}
      ${card("Bekerja", `<p class="big">144,64 jt</p>`, "Naik 4,17 jt dibanding Agustus 2023.")}
      ${card("Pengangguran terbuka", `<p class="big">4,91%</p>`, "7,47 jt orang; terendah sejak 2019.")}
    </div>
    <div class="grid2">
      ${card("Pengangguran terbuka, 2019–2024 (%)",
        lineChart(YEARS.map(String), SERIES.tpt, { label: "Tingkat pengangguran terbuka", color: "#c0392b" }),
        "Puncak 7,07% pada 2020 (pandemi), lalu turun lima tahun berturut-turut.")}
      ${card("Penduduk miskin, 2019–2024 (% penduduk)",
        lineChart(YEARS.map(String), SERIES.miskin, { label: "Tingkat kemiskinan", color: "#2e7d32" }),
        "September 2024: 8,57% atau 24,06 jt jiwa; garis kemiskinan Rp595.242 per kapita per bulan.")}
    </div>
    ${card("Bekerja menurut lapangan usaha, Agustus 2024 (% dari yang bekerja)",
      hbarChart(LABOUR.sectors.map((s) => ({ name: s.name, value: s.share })), { label: "Lapangan usaha", suffix: "%", labelWidth: 230 }),
      "Pertanian masih menyerap pekerja terbanyak (28,5%), diikuti perdagangan (18,4%) dan industri (13,7%).")}
    ${sourceLine()}`;
}

function renderHarga() {
  view.innerHTML = `
    ${sectionHead("Harga dan inflasi", "Inflasi 1,57% (y-on-y) pada Desember 2024 — terendah dalam enam tahun dan di dalam sasaran Bank Indonesia.", "BPS, Indeks Harga Konsumen")}
    <div class="grid3">
      ${card("Inflasi Desember 2024", `<p class="big">1,57%</p>`, "Turun dari 2,61% pada Desember 2023.")}
      ${card("Sasaran Bank Indonesia", `<p class="big">2,5% ± 1%</p>`, "Sasaran inflasi 2024–2026 yang ditetapkan pemerintah dan BI.")}
      ${card("Inflasi tertinggi 2019–2024", `<p class="big">5,51%</p>`, "Tahun 2022, setelah penyesuaian harga BBM bersubsidi.")}
    </div>
    <div class="grid2">
      ${card("Inflasi tahunan, 2019–2024 (% y-on-y)",
        lineChart(YEARS.map(String), SERIES.inflasi, { label: "Inflasi tahunan", color: "#0e6b7a" }),
        "Rata-rata 2019–2024: 2,61% per tahun.")}
      ${card("Inflasi bulanan 2024 (% y-on-y)",
        barChart(INFLATION_2024.map((r) => r.m), INFLATION_2024.map((r) => r.v), { label: "Inflasi bulanan 2024", color: "#e8a13a", digits: 2 }),
        "Inflasi memuncak pada Maret 2024 (3,05%) lalu melandai sampai November (1,55%).")}
    </div>
    ${card("Membaca angka ini",
      `<ul class="facts">
        <li><strong>IHK</strong> (Indeks Harga Konsumen) dihitung BPS dari harga di 90 kota, tahun dasar 2022 = 100.</li>
        <li><strong>Inflasi inti</strong> Desember 2024 tercatat 2,26% — komponen yang bergerak perlahan dan diawasi BI.</li>
        <li><strong>Kelompok makanan</strong> menjadi penyumbang utama gejolak bulanan: panen raya menekan harga pada pertengahan tahun.</li>
        <li>Angka 2022 yang tinggi (5,51%) mencerminkan penyesuaian harga BBM pada September 2022.</li>
      </ul>`)}
    ${sourceLine()}`;
}

function renderDagang() {
  const surplus = SERIES.eksporM.map((v, i) => +(v - SERIES.imporM[i]).toFixed(1));
  view.innerHTML = `
    ${sectionHead("Perdagangan luar negeri", "Ekspor US$264,7 miliar dan impor US$233,7 miliar pada 2024 — surplus US$31,0 miliar, tahun kelima berturut-turut.", "BPS, Statistik Perdagangan Luar Negeri 2024")}
    <div class="grid3">
      ${card("Ekspor 2024", `<p class="big">US$264,7 M</p>`, "Naik 2,3% dari US$258,8 M pada 2023.")}
      ${card("Impor 2024", `<p class="big">US$233,7 M</p>`, "Naik 5,3% dari US$221,9 M pada 2023.")}
      ${card("Neraca 2024", `<p class="big">+US$31,0 M</p>`, "Surplus menyusut dari US$36,9 M pada 2023.")}
    </div>
    <div class="grid2">
      ${card("Ekspor dan impor, 2019–2024 (US$ miliar)",
        groupedBarChart(YEARS.map(String), SERIES.eksporM, SERIES.imporM, { label: "Ekspor dan impor", labelA: "Ekspor", labelB: "Impor" }),
        "Ekspor melonjak 2021–2022 mengikuti harga komoditas dunia, lalu mendingin pada 2023.")}
      ${card("Neraca perdagangan, 2019–2024 (US$ miliar)",
        barChart(YEARS.map(String), surplus, { label: "Surplus perdagangan", color: "#2e7d32", digits: 1 }),
        "Satu-satunya defisit dalam enam tahun: 2019 (−US$3,6 miliar).")}
    </div>
    ${card("Lima komoditas ekspor terbesar 2024 — klik tajuk untuk mengurutkan",
      sortableTable("expTable", [
        { key: "hs", label: "Kode HS" },
        { key: "name", label: "Komoditas" },
        { key: "value", label: "Nilai (US$ miliar)", numeric: true, format: (v) => id(v, 1) },
      ], TOP_EXPORTS),
      "Bahan bakar mineral, besi-baja, dan sawit bersama-sama menyumbang 36,7% nilai ekspor 2024.")}
    ${sourceLine()}`;
}

function renderDaerah() {
  const rows = PROVINCES.map((p) => ({
    name: p.name,
    capital: p.capital,
    pop: id(p.pop, 2),
    share: id((p.pop / 281.6) * 100, 2) + "%",
    area: id(p.area),
    density: id(Math.round((p.pop * 1e6) / p.area)),
  }));
  view.innerHTML = `
    ${sectionHead("Daerah", "38 provinsi, dari DKI Jakarta yang terpadat sampai Kalimantan Tengah yang terluas — cari dan urutkan tabelnya.", "BPS, proyeksi penduduk 2024")}
    <div class="grid2">
      ${card("Fakta daerah",
        `<ul class="facts">` + REGION_FACTS.map((f) =>
          `<li><strong>${esc(f.value)}</strong> — ${esc(f.label.toLowerCase())}: ${esc(f.note)}</li>`
        ).join("") + `</ul>`)}
      ${card("Kepadatan sepuluh provinsi terbesar (jiwa/km²)",
        hbarChart(PROVINCES.map((p) => ({ name: p.name, value: Math.round((p.pop * 1e6) / p.area) })), { label: "Kepadatan provinsi", digits: 0, labelWidth: 130 }),
        "Skala linear — DKI Jakarta (15.904 jiwa/km²) jauh di atas provinsi lain sehingga batangnya mendominasi grafik.")}
    </div>
    <section class="panel">
      <h3>Semua provinsi dalam tabel ini — ketik untuk mencari</h3>
      <p class="toolbar"><label>Cari provinsi atau ibu kota: <input type="search" id="provSearch" placeholder="mis. Jawa, Medan…" aria-label="Cari provinsi"></label></p>
      ${sortableTable("daerahTable", [
        { key: "name", label: "Provinsi" },
        { key: "capital", label: "Ibu kota" },
        { key: "pop", label: "Penduduk (jt)", numeric: true },
        { key: "share", label: "Pangsa nasional", numeric: true },
        { key: "area", label: "Luas (km²)", numeric: true },
        { key: "density", label: "Kepadatan (jiwa/km²)", numeric: true },
      ], rows)}
      <p class="empty-note" hidden>Tidak ada provinsi yang cocok dengan pencarian itu.</p>
      <p class="note">Tabel menampilkan sepuluh provinsi berpenduduk terbesar. Klik tajuk kolom untuk mengurutkan naik atau turun.</p>
    </section>
    ${sourceLine()}`;
}

function renderTentang() {
  view.innerHTML = `
    ${sectionHead("Tentang NusaStat", "Cara angka di situs ini disusun, dari mana asalnya, dan bagaimana mengutipnya.", "NusaStat — catatan metodologi")}
    <div class="grid2">
      ${card("Sumber data",
        `<ul class="facts">` + META.sources.map((s) => `<li>${esc(s)}</li>`).join("") + `</ul>
        <p class="note">Angka-angka di situs ini adalah angka resmi yang diterbitkan BPS dan Bank Indonesia. Nilai ditampilkan dalam pembulatan yang lazim dipakai publikasi BPS; nilai persisnya ada di publikasi sumber.</p>`)}
      ${card("Cara mengutip",
        `<p>Contoh kutipan: “Badan Pusat Statistik, <em>Statistik Indonesia 2025</em>: penduduk Indonesia pertengahan 2024 sebanyak 281,6 juta jiwa.”</p>
        <p class="note">NusaStat adalah situs peraga yang menyusun ulang angka resmi agar mudah dibaca; ia bukan publikasi BPS dan tidak berafiliasi dengan BPS.</p>`)}
    </div>
    ${card("Catatan metodologi",
      `<ul class="facts">
        <li><strong>Penduduk</strong> memakai proyeksi pertengahan tahun BPS; angka Sensus Penduduk 2020 adalah 270,2 jt jiwa.</li>
        <li><strong>PDB</strong> memakai harga berlaku untuk nilai dan harga konstan 2010 untuk laju pertumbuhan.</li>
        <li><strong>Inflasi</strong> adalah perubahan Indeks Harga Konsumen (tahun dasar 2022 = 100) terhadap periode yang sama tahun sebelumnya (y-on-y).</li>
        <li><strong>Pengangguran terbuka (TPT)</strong> adalah penganggur dibagi angkatan kerja, dari Survei Angkatan Kerja Nasional (Sakernas).</li>
        <li><strong>Kemiskinan</strong> memakai garis kemiskinan BPS; September 2024 garisnya Rp595.242 per kapita per bulan.</li>
        <li><strong>Perdagangan</strong> memakai nilai FOB untuk ekspor dan CIF untuk impor, dalam dolar AS.</li>
      </ul>`)}
    <p class="source">Terakhir diperbarui: ${esc(META.updated)}. Seluruh angka di situs ini statis dan tersimpan di berkas situs sendiri — tidak ada data yang diambil dari jaringan saat halaman dibuka.</p>`;
}

const ROUTES = {
  "": renderHome,
  penduduk: renderPenduduk,
  ekonomi: renderEkonomi,
  kerja: renderKerja,
  harga: renderHarga,
  dagang: renderDagang,
  daerah: renderDaerah,
  tentang: renderTentang,
};

const TITLES = {
  "": "Ringkasan",
  penduduk: "Penduduk",
  ekonomi: "Ekonomi",
  kerja: "Ketenagakerjaan",
  harga: "Harga & Inflasi",
  dagang: "Perdagangan",
  daerah: "Daerah",
  tentang: "Tentang",
};

function route() {
  const hash = location.hash.replace(/^#\/?/, "").split("?")[0];
  const name = ROUTES[hash] ? hash : "";
  navLinks.forEach((a) => {
    const r = a.getAttribute("href").replace(/^#\/?/, "");
    const on = r === name;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  ROUTES[name]();
  wireSorting(view);
  const search = document.getElementById("provSearch");
  const table = document.getElementById("daerahTable");
  wireFilter(search, table);
  document.title = `NusaStat — ${TITLES[name]} · Statistik Indonesia`;
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
