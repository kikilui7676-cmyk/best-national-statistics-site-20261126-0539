// NusaStat data: angka-angka resmi Indonesia.
// Sumber utama: Badan Pusat Statistik (BPS) — Statistik Indonesia,
// Berita Resmi Statistik, dan publikasi terkait; tahun dicantumkan
// pada tiap kelompok angka. Angka dibulatkan untuk tampilan; nilai
// penuh tersedia di tabel masing-masing halaman.

export const META = {
  country: "Indonesia",
  siteName: "NusaStat",
  tagline: "Portal Statistik Indonesia",
  updated: "November 2026",
  sources: [
    "Badan Pusat Statistik (BPS) — Statistik Indonesia 2025",
    "BPS — Berita Resmi Statistik (penduduk, PDB, inflasi, ketenagakerjaan)",
    "BPS — Statistik Perdagangan Luar Negeri Indonesia 2024",
    "Bank Indonesia — Sasaran inflasi 2024: 2,5% ± 1%",
  ],
};

// Indikator utama — semua angka 2024 kecuali diberi keterangan.
export const HEADLINE = [
  { key: "penduduk", label: "Penduduk", value: "281,6 jt", note: "Pertengahan 2024, proyeksi BPS", route: "#/penduduk" },
  { key: "pdb", label: "PDB harga berlaku", value: "Rp22.139 T", note: "2024 · tumbuh 5,03%", route: "#/ekonomi" },
  { key: "pdbKapita", label: "PDB per kapita", value: "Rp78,6 jt", note: "2024 · ±US$4.960", route: "#/ekonomi" },
  { key: "inflasi", label: "Inflasi (y-on-y)", value: "1,57%", note: "Desember 2024", route: "#/harga" },
  { key: "tpt", label: "Pengangguran terbuka", value: "4,91%", note: "Agustus 2024", route: "#/kerja" },
  { key: "miskin", label: "Penduduk miskin", value: "8,57%", note: "September 2024 · 24,06 jt jiwa", route: "#/kerja" },
  { key: "ekspor", label: "Ekspor", value: "US$264,7 M", note: "2024", route: "#/dagang" },
  { key: "neraca", label: "Neraca perdagangan", value: "US$31,0 M", note: "Surplus 2024", route: "#/dagang" },
];

// Deret tahunan 2019-2024. Sumber: BPS.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  pendudukJt: [269.6, 271.7, 273.9, 275.8, 278.7, 281.6],
  pdbTumbuh: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  pdbTriliun: [15834, 15434, 16976, 19543, 20892, 22139],
  inflasi: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  tpt: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  miskin: [9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
  eksporM: [167.7, 163.2, 231.6, 291.9, 258.8, 264.7],
  imporM: [171.3, 141.6, 196.2, 237.4, 221.9, 233.7],
};

// Pertumbuhan PDB triwulanan 2024 (y-on-y, %). Sumber: BPS.
export const PDB_QUARTERLY = [
  { q: "Triwulan I", value: 5.11 },
  { q: "Triwulan II", value: 5.05 },
  { q: "Triwulan III", value: 4.95 },
  { q: "Triwulan IV", value: 5.02 },
];

// Pangsa PDB menurut lapangan usaha 2024 (%). Sumber: BPS.
export const PDB_SECTORS = [
  { name: "Industri pengolahan", share: 18.7 },
  { name: "Perdagangan besar dan eceran", share: 12.9 },
  { name: "Pertanian, kehutanan, perikanan", share: 12.5 },
  { name: "Konstruksi", share: 9.9 },
  { name: "Pertambangan dan penggalian", share: 9.7 },
  { name: "Transportasi dan pergudangan", share: 6.0 },
  { name: "Informasi dan komunikasi", share: 4.3 },
  { name: "Jasa keuangan dan asuransi", share: 4.2 },
  { name: "Lainnya", share: 21.8 },
];

// Struktur umur penduduk 2024 (%). Sumber: BPS, proyeksi penduduk.
export const AGE_GROUPS = [
  { group: "0–14 tahun", share: 24.2, note: "Anak" },
  { group: "15–64 tahun", share: 69.1, note: "Usia produktif" },
  { group: "65 tahun ke atas", share: 6.7, note: "Lansia" },
];

// Sepuluh provinsi berpenduduk terbesar, pertengahan 2024.
// Penduduk dalam juta jiwa; luas dalam km²; kepadatan jiwa/km².
// Sumber: BPS, proyeksi penduduk 2024.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 50.35, area: 35378, capital: "Bandung" },
  { name: "Jawa Timur", pop: 41.81, area: 47803, capital: "Surabaya" },
  { name: "Jawa Tengah", pop: 38.32, area: 32801, capital: "Semarang" },
  { name: "Sumatera Utara", pop: 16.36, area: 72981, capital: "Medan" },
  { name: "Banten", pop: 12.91, area: 9663, capital: "Serang" },
  { name: "DKI Jakarta", pop: 10.56, area: 664, capital: "Jakarta" },
  { name: "Lampung", pop: 9.44, area: 35376, capital: "Bandar Lampung" },
  { name: "Sumatera Selatan", pop: 8.84, area: 91592, capital: "Palembang" },
  { name: "Riau", pop: 6.91, area: 87023, capital: "Pekanbaru" },
  { name: "Sumatera Barat", pop: 5.98, area: 42012, capital: "Padang" },
];

// Inflasi bulanan 2024 (y-on-y, %). Sumber: BPS.
export const INFLATION_2024 = [
  { m: "Jan", v: 2.57 }, { m: "Feb", v: 2.75 }, { m: "Mar", v: 3.05 },
  { m: "Apr", v: 3.0 }, { m: "Mei", v: 2.84 }, { m: "Jun", v: 2.51 },
  { m: "Jul", v: 2.13 }, { m: "Agu", v: 2.12 }, { m: "Sep", v: 1.84 },
  { m: "Okt", v: 1.71 }, { m: "Nov", v: 1.55 }, { m: "Des", v: 1.57 },
];

// Ketenagakerjaan, Agustus 2024. Sumber: BPS, Sakernas.
export const LABOUR = {
  angkatanKerjaJt: 152.11,
  bekerjaJt: 144.64,
  menganggurJt: 7.47,
  tpt: 4.91,
  tpaK: 69.02,
  sectors: [
    { name: "Pertanian, kehutanan, perikanan", share: 28.5 },
    { name: "Perdagangan besar dan eceran", share: 18.4 },
    { name: "Industri pengolahan", share: 13.7 },
    { name: "Konstruksi", share: 6.6 },
    { name: "Transportasi dan pergudangan", share: 5.0 },
    { name: "Lainnya", share: 27.8 },
  ],
};

// Komoditas ekspor terbesar 2024 (US$ miliar). Sumber: BPS.
export const TOP_EXPORTS = [
  { hs: "HS 27", name: "Bahan bakar mineral", value: 42.1 },
  { hs: "HS 72–73", name: "Besi dan baja", value: 27.8 },
  { hs: "HS 15", name: "Lemak dan minyak hewan/nabati (sawit)", value: 26.9 },
  { hs: "HS 85", name: "Mesin dan peralatan listrik", value: 12.4 },
  { hs: "HS 84", name: "Mesin dan peralatan mekanis", value: 9.5 },
];

// Fakta daerah. Sumber: BPS.
export const REGION_FACTS = [
  { label: "Jumlah provinsi", value: "38", note: "Sejak pemekaran Papua 2022" },
  { label: "Provinsi terluas", value: "Kalimantan Tengah", note: "153.564 km²" },
  { label: "Provinsi terpadat", value: "DKI Jakarta", note: "15.904 jiwa/km²" },
  { label: "Pulau terpadat", value: "Jawa", note: "±56% penduduk di ±7% luas daratan" },
];
