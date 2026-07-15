import { TOURISM_TYPES } from "../data/modalidades.js";

export function initializeFilters({
  tourismContainer,
  clearButton,
  onFiltersChanged,
}) {
  renderTourismFilters(tourismContainer);

  const regionInputs = Array.from(
    document.querySelectorAll('input[name="region"]'),
  );

  const tourismInputs = Array.from(
    document.querySelectorAll('input[name="tourism"]'),
  );

  function readFilters() {
    return {
      regions: regionInputs
        .filter((input) => input.checked)
        .map((input) => input.value),

      tourismTypes: tourismInputs
        .filter((input) => input.checked)
        .map((input) => input.value),
    };
  }

  function notifyChanges() {
    onFiltersChanged(readFilters());
  }

  [...regionInputs, ...tourismInputs].forEach((input) => {
    input.addEventListener("change", notifyChanges);
  });

  clearButton.addEventListener("click", () => {
    regionInputs.forEach((input) => {
      input.checked = true;
    });

    tourismInputs.forEach((input) => {
      input.checked = true;
    });

    notifyChanges();
  });

  return {
    getFilters: readFilters,
  };
}

function renderTourismFilters(container) {
  container.innerHTML = TOURISM_TYPES.map(
    (tourismType) => `
      <label class="filter-option">
        <input
          type="checkbox"
          name="tourism"
          value="${tourismType.id}"
          checked
        />

        <span>
          ${tourismType.icon}
          ${tourismType.name}
        </span>
      </label>
    `,
  ).join("");
}