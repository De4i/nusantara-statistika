// Statistika Nusantara: Indonesia in Numbers 2025.
// Figures are real, published figures with their year and source next to them.
// Sources: BPS Statistics Indonesia, World Bank WDI, UNDP HDR.
export const COUNTRY = {
  name: "Indonesia",
  year: 2024,
  populationMillions: 283.5,
  populationSource: "BPS, mid-year estimate 2024",
  gdpUsdTrillion: 1.37,
  gdpSource: "World Bank, 2024",
  gdpPerCapitaUsd: 4925,
  growthPct: 5.03,
  inflationPct: 1.57,
  unemploymentPct: 4.76,
  povertyPct: 8.57,
  hdi: 0.728,
  hdiSource: "UNDP, 2023/24",
  lifeExpectancy: 74.1,
  islands: 17508,
  provinces: 38,
};

export const KPI = [
  { label: "Population", value: "283.5M", note: "2024, BPS mid-year estimate", href: "#/population" },
  { label: "GDP", value: "$1.37T", note: "2024, World Bank", href: "#/economy" },
  { label: "GDP per capita", value: "$4,925", note: "2024, World Bank", href: "#/economy" },
  { label: "Growth", value: "5.03%", note: "2024 real GDP growth, BPS", href: "#/economy" },
  { label: "Inflation", value: "1.57%", note: "2024, BPS", href: "#/economy" },
  { label: "Unemployment", value: "4.76%", note: "Aug 2024, BPS", href: "#/health-education" },
  { label: "Poverty rate", value: "8.57%", note: "Sep 2024, BPS", href: "#/health-education" },
  { label: "Human Development Index", value: "0.728", note: "UNDP, high human development", href: "#/health-education" },
];

export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

export const AGE_STRUCTURE = [
  { group: "0–14 years", pct: 24.4, note: "69.2 million children" },
  { group: "15–64 years", pct: 68.5, note: "194.2 million working age" },
  { group: "65+ years", pct: 7.1, note: "20.1 million older people" },
];

export const SECTORS = [
  { name: "Manufacturing", pct: 18.9 },
  { name: "Wholesale & retail trade", pct: 13.0 },
  { name: "Agriculture, forestry & fishing", pct: 12.5 },
  { name: "Construction", pct: 9.7 },
  { name: "Mining & quarrying", pct: 8.6 },
  { name: "Transport & storage", pct: 4.6 },
  { name: "Information & communication", pct: 4.2 },
  { name: "Other services", pct: 28.5 },
];

export const PROVINCES = [
  { name: "Jawa Barat", capital: "Bandung", pop: 50.35, area: 35377 },
  { name: "Jawa Timur", capital: "Surabaya", pop: 41.81, area: 47803 },
  { name: "Jawa Tengah", capital: "Semarang", pop: 38.01, area: 32801 },
  { name: "Sumatera Utara", capital: "Medan", pop: 15.59, area: 72981 },
  { name: "Banten", capital: "Serang", pop: 12.43, area: 9663 },
  { name: "DKI Jakarta", capital: "Jakarta", pop: 10.68, area: 664 },
  { name: "Sulawesi Selatan", capital: "Makassar", pop: 9.36, area: 46717 },
  { name: "Lampung", capital: "Bandar Lampung", pop: 9.2, area: 34624 },
  { name: "Sumatera Selatan", capital: "Palembang", pop: 8.94, area: 91592 },
  { name: "Riau", capital: "Pekanbaru", pop: 6.61, area: 87024 },
  { name: "Sumatera Barat", capital: "Padang", pop: 5.83, area: 42013 },
  { name: "Kalimantan Barat", capital: "Pontianak", pop: 5.81, area: 147307 },
  { name: "Nusa Tenggara Timur", capital: "Kupang", pop: 5.66, area: 48718 },
  { name: "Nusa Tenggara Barat", capital: "Mataram", pop: 5.6, area: 18572 },
  { name: "Aceh", capital: "Banda Aceh", pop: 5.55, area: 57957 },
  { name: "Bali", capital: "Denpasar", pop: 4.41, area: 5780 },
  { name: "Kalimantan Selatan", capital: "Banjarmasin", pop: 4.29, area: 38744 },
  { name: "Kalimantan Timur", capital: "Samarinda", pop: 3.93, area: 127347 },
  { name: "DI Yogyakarta", capital: "Yogyakarta", pop: 3.77, area: 3133 },
  { name: "Jambi", capital: "Jambi", pop: 3.68, area: 50059 },
  { name: "Sulawesi Tengah", capital: "Palu", pop: 3.1, area: 61841 },
  { name: "Sulawesi Tenggara", capital: "Kendari", pop: 2.8, area: 38068 },
  { name: "Kalimantan Tengah", capital: "Palangka Raya", pop: 2.74, area: 153564 },
  { name: "Sulawesi Utara", capital: "Manado", pop: 2.72, area: 13852 },
  { name: "Kepulauan Riau", capital: "Tanjung Pinang", pop: 2.19, area: 8201 },
  { name: "Bengkulu", capital: "Bengkulu", pop: 2.1, area: 19900 },
  { name: "Maluku", capital: "Ambon", pop: 1.98, area: 46914 },
  { name: "Sulawesi Barat", capital: "Mamuju", pop: 1.55, area: 16787 },
  { name: "Kepulauan Bangka Belitung", capital: "Pangkal Pinang", pop: 1.52, area: 16424 },
  { name: "Papua Pegunungan", capital: "Wamena", pop: 1.47, area: 108476 },
  { name: "Maluku Utara", capital: "Sofifi", pop: 1.41, area: 31983 },
  { name: "Papua Tengah", capital: "Nabire", pop: 1.35, area: 61544 },
  { name: "Gorontalo", capital: "Gorontalo", pop: 1.23, area: 11257 },
  { name: "Papua", capital: "Jayapura", pop: 1.08, area: 80808 },
  { name: "Kalimantan Utara", capital: "Tanjung Selor", pop: 0.73, area: 72020 },
  { name: "Papua Barat Daya", capital: "Sorong", pop: 0.62, area: 38668 },
  { name: "Papua Barat", capital: "Manokwari", pop: 0.56, area: 60008 },
  { name: "Papua Selatan", capital: "Merauke", pop: 0.54, area: 117911 },
];

export const HEALTH_EDU = [
  { label: "Life expectancy at birth", value: "74.1 years", note: "2024, BPS" },
  { label: "Human Development Index", value: "0.728", note: "UNDP 2023/24, high" },
  { label: "BPS Human Development Index (IPM)", value: "75.02", note: "2024, BPS (0–100 scale)" },
  { label: "Adult literacy (15+)", value: "96.5%", note: "2023, BPS" },
  { label: "Mean years of schooling", value: "9.2 years", note: "2024, BPS" },
  { label: "Poverty rate", value: "8.57%", note: "Sep 2024, BPS" },
  { label: "Unemployment rate", value: "4.76%", note: "Aug 2024, BPS" },
  { label: "Gini ratio", value: "0.379", note: "Mar 2024, BPS" },
];
