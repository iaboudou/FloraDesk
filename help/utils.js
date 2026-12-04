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
export function showAddModal(e) {
  const modal = document.querySelector("#plant-modal");
  if (e.target.closest("#add-plant-btn")) {
    modal.dataset.mode = "add";
    modal.showModal();
  }
}

export function showUpdateModal(e) {
  const modal = document.querySelector("#plant-modal");
  if (e.target.closest(".edit-plant-btn")) {
    modal.dataset.mode = "update";
    modal.showModal();
  }
  setInfotoModal(e);
}

function setInfotoModal(e) {
  const id = e.target.closest(".plant-card")?.dataset?.id;
  const plants = JSON.parse(localStorage.getItem("plants")) || [];
  const plant = plants.find((p) => p.id === id);

  if (!plant) return;

  document.querySelector("#plant-modal").dataset.id = id;

  const form = document.querySelector(".plant-form");

  form.querySelector("#plant-name").value = plant.name;
  form.querySelector("#scientific-name").value = plant.scientificName;
  form.querySelector("#category").value = plant.category;
  form.querySelector("#exposition").value = plant.exposition;
  form.querySelector("#watering").value = plant.watering;
  form.querySelector("#quantity").value = plant.quantity;
  form.querySelector("#price").value = plant.price;
  form.querySelector("#image").value = plant.image;
}
//
export function cancelModal(e) {
  if (!e.target.closest(".cancel-btn")) return;
  document.querySelector("#plant-modal").close();
  clearModal();
}

export function newPlantFromForm() {
  const form = document.querySelector(".plant-form");

  const newPlant = {
    id: crypto.randomUUID(),
    name: form.querySelector("#plant-name").value.trim(),
    scientificName: form.querySelector("#scientific-name").value.trim(),
    category: form.querySelector("#category").value,
    exposition: form.querySelector("#exposition").value,
    watering: form.querySelector("#watering").value,
    quantity: Number(form.querySelector("#quantity").value),
    price: Number(form.querySelector("#price").value),
    image: form.querySelector("#image").value.trim(),
  };
  return newPlant;
}

export function validFormPlant(plant) {
  if (
    !plant.name &&
    !plant.scientificName &&
    !plant.category &&
    !plant.exposition &&
    !plant.watering &&
    !plant.quantity &&
    !plant.price &&
    !plant.image
  ) {
    return "All fields are required";
  }
  if (plant.name.length < 2) return "Name must contain at least 2 characters.";
  if (!plant.scientificName) return "Scientific name is required.";
  if (!plant.category) return "Please select a category.";
  if (!plant.exposition) return "Please select an exposure.";
  if (!plant.watering) return "Please select a watering frequency.";
  if (typeof plant.quantity !== "number" || plant.quantity < 0)
    return "Quantity cannot be negative.";
  if (typeof plant.price !== "number" || plant.price <= 0)
    return "Price must be greater than 0.";
  if (plant.image && !/^https?:\/\/.+/.test(plant.image))
    return "Please enter a valid image URL.";
  return true;
}

// push new plant to the localstorage
export function addnewPlantToDB(newPlant) {
  const plants = JSON.parse(localStorage.getItem("plants")) || [];
  plants.unshift(newPlant);
  localStorage.setItem("plants", JSON.stringify(plants));
}

export function updatenewPlantToDB(newPlant) {
  const plants = JSON.parse(localStorage.getItem("plants")) || [];
  const index = plants.findIndex((p) => p.id === newPlant.id);
  if (index === -1) return;

  plants[index] = newPlant;
  localStorage.setItem("plants", JSON.stringify(plants));
}

export function clearModal() {
  document.querySelector(".plant-form").reset();
  const error = document.querySelector(".modal-add-update-error");
  error.textContent = "";
  error.hidden = true;
  document.querySelector("#plant-modal").close();
}

export function showErrorInputFormAddInventory(message) {
  const error = document.querySelector(".modal-add-update-error");
  error.textContent = message;
  error.hidden = false;
}

export function cancelRemoveInventory(e) {
  if (!e.target.closest(".cancel-delete-btn")) return;
  e.preventDefault();
  document.querySelector("#delete-confirm-modal").close();
}

export function showInvetoryDeleteModal(e) {
  const modal = document.querySelector("#delete-confirm-modal");
  const btn = e.target.closest(".delete-plant-btn");

  if (!btn) return;

  const id = btn.closest(".plant-card").dataset.id;

  modal.dataset.id = id;
  modal.showModal();
}

export function datafilterByCategory(cat) {
  const plants = JSON.parse(localStorage.getItem("plants")) || [];
  return cat === "all" || !cat
    ? plants
    : plants.filter((p) => p.category === cat);
}
