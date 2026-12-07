import {
  toggleSideBar,
  renderDashboard,
  renderInventory,
  weatherSearchButton,
  closeOpensidebar,
  saveNewPlantAdded,
  saveDeleteInventoryElement,
  renderInventoryAfterChngeCategory,
  searchInventory,
  rendertheCardsSorted,
} from "./help/dom.js";

import {
  cancelModal,
  showAddModal,
  showUpdateModal,
  showInvetoryDeleteModal,
  cancelRemoveInventory,
} from "./help/utils.js";

// ---------------------------> immediatly render the page
(async () => {
  switch (localStorage.getItem("page")) {
    case "Inventory":
      renderInventory("refrech-inventory");
      break;
    default:
      await renderDashboard("refrech-dashboard");


      let container = document.querySelectorAll(".plant-card")
      console.log("container", container)


      let a = Array.from(container).filter(e => e.price > 10)

      let newe = a.map(e => e.name)

  }
})();

// ---------------------------> click events
document.addEventListener("click", async (e) => {
  toggleSideBar(e);

  await renderDashboard(e);
  await renderInventory(e);

  closeOpensidebar(e);

  showAddModal(e);
  showUpdateModal(e);

  cancelModal(e);
  cancelRemoveInventory(e);

  showInvetoryDeleteModal(e);
  saveDeleteInventoryElement(e);
});

// ---------------------------> submit event
document.addEventListener("submit", async (e) => {
  e.preventDefault();
  await weatherSearchButton(e);

  saveNewPlantAdded(e);
});

// ----------------------------------- change event
document.addEventListener("change", (e) => {
  renderInventoryAfterChngeCategory(e);

  rendertheCardsSorted(e)
});

//

document.addEventListener("input", (e) => {
  searchInventory(e);
});

