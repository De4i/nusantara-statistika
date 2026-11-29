import { COUNTRY, KPI, GDP_GROWTH, AGE_STRUCTURE, SECTORS, PROVINCES, HEALTH_EDU } from "./data.js";

function kpiCards() {
  return `<div class="kpis">${KPI.map((k) => `<a class="kpi" href="${k.href}"><span>${k.label}</span><b>${k.value}</b><small>${k.note}</small></a>`).join("")}</div>`;
}
function growthBars() {
  const max = 6;
  return GDP_GROWTH.map((g) => {
    const w = Math.max(4, Math.abs(g.value) / max * 100);
    const cls = g.value < 0 ? "bar-fill neg" : "bar-fill";
    return `<div class="bar-row"><span>${g.year}</span><div class="bar-track"><div class="${cls}" style="width:${w}%"></div></div><strong>${g.value.toFixed(2)}%</strong></div>`;
  }).join("");
}
function sectorBars() {
  return SECTORS.map((s) => `<div class="bar-row"><span>${s.name}</span><div class="bar-track"><div class="bar-fill amber" style="width:${s.pct * 3}%"></div></div><strong>${s.pct.toFixed(1)}%</strong></div>`).join("");
}
function ageBars() {
  return AGE_STRUCTURE.map((a) => `<div class="bar-row"><span>${a.group}</span><div class="bar-track"><div class="bar-fill" style="width:${a.pct}%"></div></div><strong>${a.pct}%</strong></div><p class="source">${a.note}</p>`).join("");
}
function provinceRows(list) {
  return list.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.pop.toFixed(2)}</td><td>${p.area.toLocaleString("en-US")}</td><td>${Math.round(p.pop * 1000000 / p.area).toLocaleString("en-US")}</td></tr>`).join("");
}
let provSort = "pop-desc";
let provQuery = "";
export function overviewView() {
  return `
  <p class="eyebrow">BPS · World Bank · UNDP — figures for 2024</p>
  <h1>Indonesia in numbers</h1>
  <p class="lede">One country, 17,508 islands, 38 provinces and 283.5 million people. This explorer puts the figures a visitor actually looks up — population, the economy, every province, health and schooling — on one page, each with its source and year.</p>
  ${kpiCards()}
  <div class="grid2">
    <section class="card"><h2>Real GDP growth</h2>${growthBars()}<p class="source">Annual real GDP growth, %. Source: BPS. The 2020 dip is the Covid-19 recession; growth has held above 5% since 2022.</p><p><a class="btn primary" href="#/economy">See the economy →</a></p></section>
    <section class="card"><h2>Who lives here</h2>${ageBars()}<p class="source">Age structure, 2024, BPS. Two in three Indonesians are of working age (15–64).</p><p><a class="btn primary" href="#/population">See population →</a></p></section>
  </div>
  <section class="card" style="margin-top:18px"><h2>The biggest provinces</h2>
  <table><thead><tr><th>Province</th><th>Capital</th><th>Population (M)</th><th>Area (km²)</th></tr></thead><tbody>
  ${PROVINCES.slice(0, 6).map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.pop.toFixed(2)}</td><td>${p.area.toLocaleString("en-US")}</td></tr>`).join("")}
  </tbody></table><p style="margin-top:12px"><a class="btn primary" href="#/provinces">Explore all 38 provinces →</a></p></section>
  <div class="callout"><strong>How to use this site:</strong> every figure shows its source and year. Search and sort the province table, compare sectors of the economy, and check health and schooling on the Health &amp; Education page.</div>`;
}
export function populationView() {
  return `
  <p class="eyebrow">Population — BPS 2024</p>
  <h1>283.5 million people</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. More than half of its people live on Java, an island that holds about 7% of the land.</p>
  <div class="grid2">
    <section class="card"><h2>Age structure</h2>${ageBars()}<p class="source">Share of population by age group, 2024, BPS.</p></section>
    <section class="card"><h2>Where people live</h2><p><span class="big">56%</span></p><p>of Indonesians live on Java, the most densely settled large island on earth. Sumatra holds about 22%, Kalimantan 6%, Sulawesi 7%, and Papua, Maluku and Bali–Nusa Tenggara share the rest.</p><p class="source">BPS population distribution, 2024.</p></section>
  </div>
  <h2>Five largest provinces</h2>
  <table><thead><tr><th>Province</th><th>Capital</th><th>Population (M)</th></tr></thead><tbody>
  ${PROVINCES.slice(0, 5).map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.pop.toFixed(2)}</td></tr>`).join("")}
  </tbody></table>
  <p style="margin-top:14px"><a class="btn primary" href="#/provinces">Full province table →</a></p>`;
}
export function economyView() {
  return `
  <p class="eyebrow">Economy — BPS &amp; World Bank 2024</p>
  <h1>A $1.37 trillion economy</h1>
  <p class="lede">Indonesia is Southeast Asia's largest economy and the world's 16th largest by nominal GDP. GDP per capita is $4,925, and real growth was 5.03% in 2024.</p>
  ${kpiCards()}
  <div class="grid2">
    <section class="card"><h2>Real GDP growth, 2019–2024</h2>${growthBars()}<p class="source">Annual real GDP growth, %. Source: BPS.</p></section>
    <section class="card"><h2>What the economy makes</h2>${sectorBars()}<p class="source">Share of GDP by sector, 2024, BPS. Manufacturing is the largest single sector at 18.9%.</p></section>
  </div>
  <div class="callout"><strong>Read this with the numbers:</strong> inflation was 1.57% in 2024, the lowest in years, while unemployment fell to 4.76% in August 2024. The poverty rate was 8.57% in September 2024 — down from 9.03% a year earlier.</div>`;
}
export function provincesView() {
  let list = [...PROVINCES];
  if (provQuery) { const q = provQuery.toLowerCase(); list = list.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)); }
  if (provSort === "pop-desc") list.sort((a, b) => b.pop - a.pop);
  if (provSort === "pop-asc") list.sort((a, b) => a.pop - b.pop);
  if (provSort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (provSort === "density") list.sort((a, b) => (b.pop * 1000000 / b.area) - (a.pop * 1000000 / a.area));
  return `
  <p class="eyebrow">Provinces — BPS 2024 · 38 provinces</p>
  <h1>All 38 provinces</h1>
  <p class="lede">Search by province or capital, then sort by population, name or density. Population is the BPS mid-year estimate for 2024, in millions.</p>
  <div class="controls">
    <input id="prov-search" type="search" placeholder="Search a province or capital…" value="${provQuery.replaceAll('"', "")}" aria-label="Search provinces">
    <button data-sort="pop-desc" class="${provSort === "pop-desc" ? "on" : ""}">Largest first</button>
    <button data-sort="pop-asc" class="${provSort === "pop-asc" ? "on" : ""}">Smallest first</button>
    <button data-sort="name" class="${provSort === "name" ? "on" : ""}">A–Z</button>
    <button data-sort="density" class="${provSort === "density" ? "on" : ""}">Densest first</button>
  </div>
  <p class="source">${list.length} of 38 provinces shown · total population ${COUNTRY.populationMillions} million</p>
  <table><thead><tr><th>Province</th><th>Capital</th><th>Population (M)</th><th>Area (km²)</th><th>Density /km²</th></tr></thead><tbody>${provinceRows(list)}</tbody></table>
  <p class="source">Source: BPS, mid-year population estimates 2024; areas from BPS provincial profiles.</p>`;
}
export function healthView() {
  return `
  <p class="eyebrow">Health &amp; education — BPS &amp; UNDP</p>
  <h1>Health, schooling and living standards</h1>
  <p class="lede">Life expectancy is 74.1 years, adult literacy is 96.5%, and the Human Development Index is 0.728 — high human development on the UNDP scale.</p>
  <div class="kpis">${HEALTH_EDU.map((h) => `<div class="kpi"><span>${h.label}</span><b>${h.value}</b><small>${h.note}</small></div>`).join("")}</div>
  <div class="callout"><strong>What improved:</strong> the poverty rate fell to 8.57% in September 2024, and the BPS Human Development Index (IPM) reached 75.02 in 2024. Unemployment was 4.76% in August 2024.</div>
  <p><a class="btn primary" href="#/economy">Back to the economy →</a></p>`;
}
export function aboutView() {
  return `
  <p class="eyebrow">About this site</p>
  <h1>About &amp; sources</h1>
  <p class="lede">Statistika Nusantara is an independent statistics explorer built for the make.fun national statistics site bounty. It is not affiliated with BPS Statistics Indonesia, the World Bank or UNDP.</p>
  <h2>Sources</h2>
  <ul>
    <li><strong>BPS Statistics Indonesia</strong> — population estimates, GDP growth, inflation, unemployment, poverty, Gini ratio, life expectancy, schooling and provincial figures (bps.go.id).</li>
    <li><strong>World Bank</strong> — GDP in current US dollars and GDP per capita, World Development Indicators 2024.</li>
    <li><strong>UNDP</strong> — Human Development Index 0.728, Human Development Report 2023/24.</li>
  </ul>
  <h2>Method</h2>
  <p>Every figure on this site is shown with its year and source. Province populations are BPS mid-year estimates for 2024. The site is static files only: it makes no network request, works offline, and runs on a desktop and on a phone.</p>`;
}
export function bindProvinces(root) {
  const input = root.querySelector("#prov-search");
  if (input) input.addEventListener("input", (e) => { provQuery = e.target.value; const pos = e.target.selectionStart; renderInto(root); const again = root.querySelector("#prov-search"); if (again) { again.focus(); again.setSelectionRange(pos, pos); } });
  root.querySelectorAll("[data-sort]").forEach((b) => b.addEventListener("click", () => { provSort = b.dataset.sort; renderInto(root); }));
}
function renderInto(root) {
  root.innerHTML = provincesView();
  bindProvinces(root);
}
