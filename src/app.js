import {
  createMap,
  focusMapOnLayer,
  resetMapView,
} from "./modules/map.js";

import { createProvinceLayer } from "./modules/province-layer.js";

import { createTouristMarkersManager } from "./modules/tourist-markers.js";

import { initializeFilters } from "./modules/filters.js";

import { createInformationPanel } from "./modules/information-panel.js";

import { renderEcosystemLegend } from "./modules/legend.js";

export async function initializeApplication() {
  const elements = getElements();

  elements.provinceHighlightButton.disabled = true;

  elements.provinceHighlightButton.setAttribute(
    "aria-pressed",
    "false",
  );

  renderEcosystemLegend(elements.ecosystemLegend);

  const map = createMap("map");

  const touristMarkers = createTouristMarkersManager(map);

  let selectedProvince = null;
  let provinceLayerManager = null;
  let informationPanel = null;

  function clearProvinceSelection({
    closePanel = true,
  } = {}) {
    if (closePanel) {
      informationPanel?.close({
        notify: false,
      });
    }

    provinceLayerManager?.clearSelection();
    touristMarkers.clear();

    resetMapView(map);

    selectedProvince = null;

    elements.provinceHighlightButton.textContent =
      "◉ Ocultar provincia";

    elements.provinceHighlightButton.disabled = true;

    elements.provinceHighlightButton.setAttribute(
      "aria-pressed",
      "false",
    );

    elements.mapStatus.textContent =
      "Selecciona una provincia para visualizar su información.";
  }

  informationPanel = createInformationPanel(
    elements.informationPanel,
    {
      onClose() {
        clearProvinceSelection({
          closePanel: false,
        });
      },
    },
  );

  const filterManager = initializeFilters({
    tourismContainer: elements.tourismFilters,
    clearButton: elements.clearFiltersButton,

    onFiltersChanged(filters) {
      provinceLayerManager?.applyFilters(filters);

      if (selectedProvince) {
        touristMarkers.showProvinceSites(
          selectedProvince,
          filters.tourismTypes,
        );
      }
    },
  });

  try {
    provinceLayerManager = await createProvinceLayer({
      map,
      geoJsonUrl: "/data/provincias-ecuador.geojson",

      onProvinceSelected({
        name,
        data,
        layer,
      }) {
        selectedProvince = data;

        focusMapOnLayer(map, layer);
        informationPanel.showProvince(data);

        elements.provinceHighlightButton.disabled = false;

        elements.provinceHighlightButton.textContent =
          "◉ Ocultar provincia";

        elements.provinceHighlightButton.setAttribute(
          "aria-pressed",
          "false",
        );

        if (data) {
          touristMarkers.showProvinceSites(
            data,
            filterManager.getFilters().tourismTypes,
          );

          elements.mapStatus.textContent =
            `${data.name}: ${data.ecosystemIds.length} ecosistemas ` +
            `y ${data.highlightedPlaces.length} sitios destacados.`;
        } else {
          touristMarkers.clear();

          elements.mapStatus.textContent =
            `${name}: información en proceso de investigación.`;
        }
      },
    });

    provinceLayerManager.applyFilters(
      filterManager.getFilters(),
    );
  } catch (error) {
    console.error(error);

    elements.mapStatus.textContent =
      "No se pudo cargar el GeoJSON de las provincias.";

    elements.mapStatus.classList.add("is-error");
  }

  elements.placesButton.addEventListener("click", () => {
    const visible = touristMarkers.toggle();

    elements.placesButton.textContent = visible
      ? "⌖ Ocultar sitios"
      : "⌖ Mostrar sitios";
  });

  elements.provinceHighlightButton.addEventListener(
    "click",
    () => {
      if (
        !selectedProvince ||
        !provinceLayerManager?.hasSelection()
      ) {
        elements.mapStatus.textContent =
          "Primero selecciona una provincia.";

        return;
      }

      const visible =
        provinceLayerManager.toggleSelectionHighlight();

      elements.provinceHighlightButton.textContent = visible
        ? "◉ Ocultar provincia"
        : "○ Mostrar provincia";

      elements.provinceHighlightButton.setAttribute(
        "aria-pressed",
        String(!visible),
      );

      elements.mapStatus.textContent = visible
        ? `${selectedProvince.name}: resaltado activado.`
        : `${selectedProvince.name}: resaltado oculto para visualizar mejor el mapa.`;
    },
  );

  elements.layersButton.addEventListener("click", () => {
    elements.mapStatus.textContent =
      "Utiliza el control inferior derecho para cambiar el mapa base.";
  });

  elements.routesButton.addEventListener("click", () => {
    elements.mapStatus.textContent =
      "El módulo de rutas turísticas se implementará en la siguiente etapa.";
  });

  elements.printButton.addEventListener("click", () => {
    window.print();
  });

  elements.mobileMenuButton.addEventListener("click", () => {
    elements.filtersSidebar.classList.toggle("is-open");
  });

  map.on("click", () => {
    elements.filtersSidebar.classList.remove("is-open");
  });

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    clearProvinceSelection();
  });
}

function getElements() {
  const elements = {
    tourismFilters: document.querySelector(
      "#tourism-filters",
    ),

    ecosystemLegend: document.querySelector(
      "#ecosystem-legend",
    ),

    clearFiltersButton: document.querySelector(
      "#clear-filters-button",
    ),

    informationPanel: document.querySelector(
      "#information-panel",
    ),

    filtersSidebar: document.querySelector(
      "#filters-sidebar",
    ),

    mobileMenuButton: document.querySelector(
      "#mobile-menu-button",
    ),

    mapStatus: document.querySelector(
      "#map-status",
    ),

    layersButton: document.querySelector(
      "#layers-button",
    ),

    placesButton: document.querySelector(
      "#places-button",
    ),

    provinceHighlightButton: document.querySelector(
      "#province-highlight-button",
    ),

    routesButton: document.querySelector(
      "#routes-button",
    ),

    printButton: document.querySelector(
      "#print-button",
    ),
  };

  for (const [name, element] of Object.entries(elements)) {
    if (!element) {
      throw new Error(
        `No se encontró el elemento: ${name}`,
      );
    }
  }

  return elements;
}