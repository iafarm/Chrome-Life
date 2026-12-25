import { createInitialState } from "./state.js";
import { renderApp } from "./ui.js";

const root = document.querySelector("#app");
const state = createInitialState();

/**
 * `selectedLocationId` is temporary UI preview state for Task 1. It is not
 * protagonist travel; `state.currentLocationId` remains unchanged until the
 * travel task is implemented and reviewed.
 */
const uiState = {
  selectedLocationId: state.currentLocationId,
};

function render() {
  renderApp(root, state, uiState);
}

root.addEventListener("click", (event) => {
  const button = event.target.closest("[data-location-id]");

  if (!button) {
    return;
  }

  uiState.selectedLocationId = button.dataset.locationId;
  render();
});

render();
