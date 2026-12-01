import {
  clearPage,
  closesidebar,
  htmlCriticalQuantity,
  newPlantFromForm,
  savePageToLocalStorage,
  sideBarIsOpen,
  updateSideBar,
  validFormPlant,
  addnewPlantToDB,
  clearModal,
  showErrorInputFormAddInventory,
  updatenewPlantToDB,
  datafilterByCategory,
} from "./utils.js";
import { requestWeather, requestKpis } from "./fetch.js";

// if the target is for toggling side bar manipulate the action
export function toggleSideBar(e) {
  const headerCurrentSection = e.target.closest("#menu-toggle");
  const sideBarSectionLink = e.target.closest("[data-page]");
  if (!headerCurrentSection && !sideBarSectionLink) return;

  if (headerCurrentSection) {
    document.querySelector(".sidebar").classList.toggle("is-open");
  }
  if (sideBarSectionLink) {
    document.querySelector(".sidebar").classList.remove("is-open");
    document.querySelector(".header-current-section-label").textContent =
      sideBarSectionLink.textContent.trim();
  }
}

// when no page exist in localstorage or when clicking 'dashboard' ---------------------------------------
export async function renderDashboard(e) {
  if (e != "refrech-dashboard" && !e.target.closest(".id-dashboard")) return;
  clearPage();
  savePageToLocalStorage("Dashboard");
  updateSideBar("Dashboard");
  let fetchedWeather = await requestWeather("nador");
  const template = document.querySelector("#dashboard-template");
  if (!template) return;
  const appContent = document.querySelector("#app-content");
  appContent.appendChild(template.content.cloneNode(true));
  renderfetchedWeathertoDom(fetchedWeather);

  let kpi_s = await requestKpis();
  renderKpis(kpi_s);
  renderPlantsQuantities();
}

export function renderfetchedWeathertoDom(fetcheddata) {
  document.querySelector("#weather-city").textContent = fetcheddata.name;
  document.querySelector("#weather-temperature").textContent =
    `${fetcheddata.temperature}°C`;
  document.querySelector("#weather-wind").textContent =
    `${fetcheddata.windSpeed} km/h`;
  document.querySelector("#weather-precipitation").textContent =
    `${fetcheddata.precipitation} mm`;
  document.querySelector("#weather-advice").textContent = fetcheddata.advice;
  document.querySelector("#weather-condition").textContent =
    "Current weather conditions";
}

export async function weatherSearchButton(e) {
  let input = e.target.querySelector(".weather-search-button");
  if (!input) return;

  let city = (document.querySelector(".weather-city-input").value || "").trim();
  if (!city) {
  } else {
    let fetchedWeather = await requestWeather(city);
    if (!fetchedWeather) {
      // show not fetched ------------------
    } else {
      renderfetchedWeathertoDom(fetchedWeather);
      // show fetched ------------------
    }
  }
}
