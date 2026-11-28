// All 38 provinces. Fields per row:
//   n = English name, id = Indonesian name, cap = capital, reg = island group,
//   pop = people, py = year of the population figure,
//   grdp = GRDP 2025 in Rp billion (BPS via Wikipedia's province table),
//   pc = GRDP per person 2024 in Rp million (BPS) — only where published,
//   pov = poverty rate %, povy = its year, un = open unemployment % (Aug 2024).
// Population is BPS mid-2024, except the six Papua provinces, which are
// BPS mid-2025: the 2022 split means no separate 2024 release exists for them.

var PROVINCES = [
  { n: "West Java", id: "Jawa Barat", cap: "Bandung", reg: "Java", pop: 50345200, py: 2024, grdp: 3038668, pc: 56.08, pov: 7.46, povy: 2024, un: 6.75 },
  { n: "East Java", id: "Jawa Timur", cap: "Surabaya", reg: "Java", pop: 41814500, py: 2024, grdp: 3403167, pc: 75.77, pov: 9.79, povy: 2024, un: null },
  { n: "Central Java", id: "Jawa Tengah", cap: "Semarang", reg: "Java", pop: 37892300, py: 2024, grdp: 1943188, pc: 47.97, pov: 10.47, povy: 2024, un: null },
  { n: "North Sumatra", id: "Sumatera Utara", cap: "Medan", reg: "Sumatra", pop: 15588500, py: 2024, grdp: 1236194, pc: 73.58, pov: null, povy: null, un: null },
  { n: "Banten", id: "Banten", cap: "Serang", reg: "Java", pop: 12431400, py: 2024, grdp: 936204, pc: 70.28, pov: 5.84, povy: 2024, un: null },
  { n: "Jakarta", id: "DKI Jakarta", cap: "Central Jakarta", reg: "Java", pop: 10684900, py: 2024, grdp: 3926153, pc: 344.38, pov: 4.30, povy: 2024, un: null },
  { n: "South Sulawesi", id: "Sulawesi Selatan", cap: "Makassar", reg: "Sulawesi", pop: 9463400, py: 2024, grdp: 753077, pc: 73.57, pov: null, povy: null, un: null },
  { n: "Lampung", id: "Lampung", cap: "Bandar Lampung", reg: "Sumatra", pop: 9419600, py: 2024, grdp: 523847, pc: null, pov: null, povy: null, un: null },
  { n: "South Sumatra", id: "Sumatera Selatan", cap: "Palembang", reg: "Sumatra", pop: 8837300, py: 2024, grdp: 720205, pc: null, pov: null, povy: null, un: null },
  { n: "Riau", id: "Riau", cap: "Pekanbaru", reg: "Sumatra", pop: 6728100, py: 2024, grdp: 1201384, pc: null, pov: null, povy: null, un: null },
  { n: "West Sumatra", id: "Sumatera Barat", cap: "Padang", reg: "Sumatra", pop: 5836200, py: 2024, grdp: 352189, pc: null, pov: null, povy: null, un: null },
  { n: "West Kalimantan", id: "Kalimantan Barat", cap: "Pontianak", reg: "Kalimantan", pop: 5695500, py: 2024, grdp: 328570, pc: null, pov: null, povy: null, un: null },
  { n: "East Nusa Tenggara", id: "Nusa Tenggara Timur", cap: "Kupang", reg: "Lesser Sunda", pop: 5656000, py: 2024, grdp: 148373, pc: null, pov: 18.60, povy: 2025, un: null },
  { n: "West Nusa Tenggara", id: "Nusa Tenggara Barat", cap: "Mataram", reg: "Lesser Sunda", pop: 5646000, py: 2024, grdp: 192952, pc: null, pov: null, povy: null, un: null },
  { n: "Aceh", id: "Aceh", cap: "Banda Aceh", reg: "Sumatra", pop: 5554800, py: 2024, grdp: 257502, pc: null, pov: 12.33, povy: 2025, un: null },
  { n: "Bali", id: "Bali", cap: "Denpasar", reg: "Lesser Sunda", pop: 4433300, py: 2024, grdp: 324149, pc: 67.32, pov: 4.0, povy: 2024, un: null },
  { n: "South Kalimantan", id: "Kalimantan Selatan", cap: "Banjarbaru", reg: "Kalimantan", pop: 4273400, py: 2024, grdp: 305127, pc: null, pov: null, povy: null, un: null },
  { n: "East Kalimantan", id: "Kalimantan Timur", cap: "Samarinda", reg: "Kalimantan", pop: 4045900, py: 2024, grdp: 889073, pc: null, pov: null, povy: null, un: null },
  { n: "Yogyakarta", id: "DI Yogyakarta", cap: "Yogyakarta", reg: "Java", pop: 3759500, py: 2024, grdp: 208134, pc: null, pov: 10.83, povy: 2024, un: null },
  { n: "Jambi", id: "Jambi", cap: "Jambi", reg: "Sumatra", pop: 3724300, py: 2024, grdp: 349663, pc: null, pov: null, povy: null, un: null },
  { n: "Central Sulawesi", id: "Sulawesi Tengah", cap: "Palu", reg: "Sulawesi", pop: 3121800, py: 2024, grdp: 415477, pc: null, pov: null, povy: null, un: null },
  { n: "Central Kalimantan", id: "Kalimantan Tengah", cap: "Palangka Raya", reg: "Kalimantan", pop: 2809700, py: 2024, grdp: 241056, pc: null, pov: null, povy: null, un: null },
  { n: "Southeast Sulawesi", id: "Sulawesi Tenggara", cap: "Kendari", reg: "Sulawesi", pop: 2793100, py: 2024, grdp: 204334, pc: null, pov: null, povy: null, un: null },
  { n: "North Sulawesi", id: "Sulawesi Utara", cap: "Manado", reg: "Sulawesi", pop: 2701800, py: 2024, grdp: 204747, pc: null, pov: 7.25, povy: 2024, un: null },
  { n: "Riau Islands", id: "Kepulauan Riau", cap: "Tanjung Pinang", reg: "Sumatra", pop: 2183300, py: 2024, grdp: 381730, pc: null, pov: null, povy: null, un: null },
  { n: "Bengkulu", id: "Bengkulu", cap: "Bengkulu", reg: "Sumatra", pop: 2112200, py: 2024, grdp: 111829, pc: null, pov: null, povy: null, un: null },
  { n: "Maluku", id: "Maluku", cap: "Ambon", reg: "Maluku", pop: 1945600, py: 2024, grdp: 66313, pc: null, pov: 15.38, povy: 2025, un: null },
  { n: "Bangka Belitung", id: "Kepulauan Bangka Belitung", cap: "Pangkal Pinang", reg: "Sumatra", pop: 1531500, py: 2024, grdp: 116812, pc: null, pov: null, povy: null, un: null },
  { n: "West Sulawesi", id: "Sulawesi Barat", cap: "Mamuju", reg: "Sulawesi", pop: 1503200, py: 2024, grdp: 71162, pc: null, pov: null, povy: null, un: null },
  { n: "Central Papua", id: "Papua Tengah", cap: "Nabire", reg: "Western New Guinea", pop: 1492300, py: 2025, grdp: 160519, pc: null, pov: 28.90, povy: 2025, un: null },
  { n: "Highland Papua", id: "Papua Pegunungan", cap: "Jayawijaya", reg: "Western New Guinea", pop: 1484900, py: 2025, grdp: 28378, pc: null, pov: 30.03, povy: 2025, un: null },
  { n: "North Maluku", id: "Maluku Utara", cap: "Sofifi", reg: "Maluku", pop: 1355600, py: 2024, grdp: 133620, pc: null, pov: null, povy: null, un: null },
  { n: "Gorontalo", id: "Gorontalo", cap: "Gorontalo", reg: "Sulawesi", pop: 1227800, py: 2024, grdp: 58978, pc: null, pov: 14.57, povy: 2024, un: null },
  { n: "Papua", id: "Papua", cap: "Jayapura", reg: "Western New Guinea", pop: 1073600, py: 2025, grdp: 90513, pc: null, pov: 19.16, povy: 2025, un: null },
  { n: "North Kalimantan", id: "Kalimantan Utara", cap: "Tanjung Selor", reg: "Kalimantan", pop: 739800, py: 2024, grdp: 156026, pc: null, pov: null, povy: null, un: null },
  { n: "Southwest Papua", id: "Papua Barat Daya", cap: "Sorong", reg: "Western New Guinea", pop: 636400, py: 2025, grdp: 39220, pc: null, pov: 17.95, povy: 2025, un: null },
  { n: "West Papua", id: "Papua Barat", cap: "Manokwari", reg: "Western New Guinea", pop: 587600, py: 2025, grdp: 81808, pc: null, pov: 20.66, povy: 2025, un: null },
  { n: "South Papua", id: "Papua Selatan", cap: "Merauke", reg: "Western New Guinea", pop: 549700, py: 2025, grdp: 35688, pc: null, pov: 19.71, povy: 2025, un: null }
];

var PROVINCE_SOURCES = {
  population: "BPS mid-year estimates (via BPS / Wikidata, 2024); Papua provinces BPS mid-2025",
  grdp: "BPS, GRDP of Provinces by Industry 2021–2025 (2025 totals, current prices)",
  grdpPc: "BPS, GRDP per capita at current prices by province, 2024",
  poverty: "BPS, poverty rate by province (March; year shown per row)"
};
