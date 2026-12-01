// save the page to localstorage and update the label view
export function savePageToLocalStorage(page) {
  localStorage.setItem("page", page);
  let label = document.querySelector(".header-current-section-label");
  if (label.textContent != page) {
    label.textContent = page;
  }
}

// update is-active class in the side bar
export function updateSideBar(page) {
  document
    .querySelectorAll(".menu-navigation-nav-link.is-active")
    .forEach((el) => el.classList.remove("is-active"));
  document
    .querySelector(page === "Inventory" ? ".id-inventory" : ".id-dashboard")
    ?.classList.add("is-active");
}

export function sideBarIsOpen() {
  return document.querySelector(".sidebar").classList.contains("is-open");
}

export function closesidebar() {
  document.querySelector(".sidebar").classList.remove("is-open");
}

// clear the main section
export function clearPage() {
  document.querySelector("#app-content").innerHTML = "";
}

// return an advice depend on what is the temperature or the precipitation
export function getPlantCareAdvice(temperature, precipitation) {
  if (precipitation > 0) {
    return "Rain detected: Reduce outdoor watering.";
  }
  if (temperature >= 30) {
    return "High temperature: Monitor plant hydration.";
  }
  return "Normal weather: Maintain regular watering.";
}

//
export function htmlCriticalQuantity() {
  let el = document.createElement("div");
  el.innerHTML = `
  <div class="plant-card">
    <h3 class="critical-plante-name"></h3>
    <p class="critical-plante-quantity"></p>
  </div>`;
  return el;
}

//