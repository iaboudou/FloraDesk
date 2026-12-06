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
  let fetchedWeather = await requestWeather("nador").catch(() => null);
  const template = document.querySelector("#dashboard-template");
  if (!template) return;
  const appContent = document.querySelector("#app-content");
  appContent.appendChild(template.content.cloneNode(true));
  if (fetchedWeather) renderfetchedWeathertoDom(fetchedWeather);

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
      throw new Error("can't fetch weather data");
      
    } else {
      renderfetchedWeathertoDom(fetchedWeather);
    }
  }
}

function renderKpis(kpis) {
  document.querySelector("#total-references").textContent =
    kpis.total_references;
  document.querySelector("#total-quantity").textContent = kpis.total_quantity;
  document.querySelector("#total-value").textContent = `${kpis.total_value.toFixed(2)} DH`;
}

export function renderPlantsQuantities() {
  let a = document.querySelector(".plants-in-critical-stock");
  a.innerHTML = "";
  let count = 0;
  const plants = JSON.parse(localStorage.getItem("plants")) || [];
  plants.forEach((p) => {
    if (p.quantity <= 5) {
      count++;
      let div = htmlCriticalQuantity();
      div.querySelector(".critical-plante-name").textContent = p.name;
      div.querySelector(".critical-plante-quantity").textContent = p.quantity;
      a.append(div);
    }
  });

  document.querySelector(".plants-critical-stock-count").textContent = count;
}

// render la page inventory ------------------------------------------------
export async function renderInventory(e) {
  if (e != "refrech-inventory" && !e.target.closest(".id-inventory")) return;
  clearPage();
  savePageToLocalStorage("Inventory");
  updateSideBar("Inventory");
  const inventoryTemplate = document.querySelector("#inventory-template");
  const appContent = document.querySelector("#app-content");
  appContent.innerHTML = "";
  appContent.appendChild(inventoryTemplate.content.cloneNode(true));

  await renderInventoriesToDOM();
}

export function closeOpensidebar(e) {
  if (!e.target.closest("#app-content")) return;
  if (sideBarIsOpen) {
    closesidebar();
  }
}

export async function renderInventoriesToDOM(filteredPlants) {
  const plants =
    filteredPlants ||
    datafilterByCategory(
      document.querySelector("#category-filter").value || "all",
    );
  const container = document.querySelector("#plants-container");
  container.innerHTML = "";

  plants.forEach((p) => {
    let el = document
      .querySelector("#inventory-element-template")
      .content.cloneNode(true);
    el.querySelector(".plant-card").dataset.id = p.id;

    let img = el.querySelector(".plant-image");
    img.src = p.image;
    img.onerror = () => {
      img.src =
        "https://images.vexels.com/media/users/3/131782/isolated/preview/4833130cb7d9b85e4134262733da8b6d-plant-icon.png";
    };
    el.querySelector(".plant-image").alt = p.name;
    el.querySelector(".plant-name").textContent = p.name;
    el.querySelector(".plant-scientific-name").textContent = p.scientificName;
    el.querySelector(".plant-category").textContent = p.category;
    el.querySelector(".plant-exposition").textContent = p.exposition;
    el.querySelector(".plant-watering").textContent = p.watering;
    el.querySelector(".plant-quantity").textContent = `Quantity: ${p.quantity}`;
    el.querySelector(".plant-price").textContent = `${p.price} DH`;
    const badge = el.querySelector(".stock-badge");

    if (p.quantity <= 5) {
      badge.textContent = "Critical stock";
      badge.style.background = "#fee2e2";
      badge.style.color = "#b91c1c";
    } else {
      badge.remove();
    }
    container.append(el);
  });
}

// save new plant added or updated
export async function saveNewPlantAdded(e) {
  let form = e.target.closest(".plant-form");
  if (!form) return;
  const newPlant = newPlantFromForm();

  const validate = validFormPlant(newPlant);
  if (typeof validate === "string") {
    showErrorInputFormAddInventory(validate);
    return;
  }
  const modal = document.querySelector("#plant-modal");
  if (modal.dataset.mode === "update") {
    newPlant.id = modal.dataset.id;
    updatenewPlantToDB(newPlant);
  } else {
    addnewPlantToDB(newPlant);
  }
  clearModal();
  await renderInventoriesToDOM();

  console.log(newPlant);
}

export async function saveDeleteInventoryElement(e) {
  if (!e.target.closest(".confirm-delete-btn")) return;
  e.preventDefault();

  const modal = document.querySelector("#delete-confirm-modal");
  const id = modal.dataset.id;
  const plants = JSON.parse(localStorage.getItem("plants")) || [];
  if (!plants.some((p) => p.id === id)) return;
  const updatedPlants = plants.filter((p) => p.id !== id);
  localStorage.setItem("plants", JSON.stringify(updatedPlants));
  modal.close();
  await renderInventoriesToDOM();
}

export function renderInventoryAfterChngeCategory(e) {
  if (!e.target.matches("#category-filter")) return;

  const category = e.target.value || "all";
  const search = (document.querySelector("#plant-search").value || "")
    .toLowerCase()
    .trim();
  const plants = JSON.parse(localStorage.getItem("plants")) || [];

  const filteredPlants = plants.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (p.name.toLowerCase().includes(search) ||
        p.scientificName.toLowerCase().includes(search)),
  );

  renderInventoriesToDOM(filteredPlants);
}

export function searchInventory(e) {
  if (!e.target.matches("#plant-search")) return;

  const search = e.target.value.toLowerCase().trim();
  const category = document.querySelector("#category-filter").value || "all";
  const plants = JSON.parse(localStorage.getItem("plants")) || [];

  const filteredPlants = plants.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (p.name.toLowerCase().includes(search) ||
        p.scientificName.toLowerCase().includes(search)),
  );

  renderInventoriesToDOM(filteredPlants);
}

export function rendertheCardsSorted(e) {
  if (!e.target.matches("#sort")) return;

  const plants = JSON.parse(localStorage.getItem("plants")) || [];

  switch (e.target.value) {
    case "by-name":
      plants.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "by-price":
      plants.sort((a, b) => a.price - b.price);
      break;
    case "by-quantity":
      plants.sort((a, b) => a.quantity - b.quantity);
      break;
  }

  renderInventoriesToDOM(plants);
}