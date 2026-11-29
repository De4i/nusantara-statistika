import { overviewView, populationView, economyView, provincesView, healthView, aboutView, bindProvinces } from "./views.js";

const routes = {
  "/": overviewView,
  "/population": populationView,
  "/economy": economyView,
  "/provinces": provincesView,
  "/health-education": healthView,
  "/about-sources": aboutView,
};

function render() {
  const root = document.getElementById("view");
  const hash = window.location.hash.replace(/^#/, "") || "/";
  const view = routes[hash] || overviewView;
  const key = hash === "/" ? "overview" : hash.slice(1).split("/")[0];
  root.innerHTML = view();
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const nav = a.dataset.nav;
    const active = (key === "overview" && nav === "overview") || (key === "population" && nav === "population") || (key === "economy" && nav === "economy") || (key === "provinces" && nav === "provinces") || (key === "health-education" && nav === "health");
    a.classList.toggle("active", Boolean(active));
  });
  if (key === "provinces") bindProvinces(root);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
render();
