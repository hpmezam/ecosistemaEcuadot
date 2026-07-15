import L from "leaflet";

import {
  findProvinceByName,
} from "../data/provinces/index.js";

const DEFAULT_STYLE = {
  color: "#ffffff",
  weight: 1.3,
  opacity: 1,
  fillColor: "#5f9f62",
  fillOpacity: 0.55,
};

const HOVER_STYLE = {
  color: "#ffffff",
  weight: 3,
  opacity: 1,
  fillOpacity: 0.75,
};

const SELECTED_STYLE = {
  color: "#ffe000",
  weight: 4,
  opacity: 1,
  fillColor: "#d89e27",
  fillOpacity: 0.78,
};

const HIDDEN_STYLE = {
  color: "#ffffff",
  weight: 1,
  opacity: 0.15,
  fillColor: "#5f9f62",
  fillOpacity: 0.05,
};

export async function createProvinceLayer({
  map,
  geoJsonUrl,
  onProvinceSelected,
}) {
  const response = await fetch(geoJsonUrl);

  if (!response.ok) {
    throw new Error(
      `No se pudo cargar el archivo GeoJSON: ${response.status}`,
    );
  }

  const geoJsonData = await response.json();

  let selectedLayer = null;
  let hoveredLayer = null;
  let selectionHighlightVisible = true;

  let currentFilters = {
    regions: [],
    tourismTypes: [],
  };

  const provincesLayer = L.geoJSON(geoJsonData, {
    style(feature) {
      return getProvinceStyle(feature);
    },

    onEachFeature(feature, layer) {
      const provinceName = getFeatureProvinceName(feature);
      const provinceData = findProvinceByName(provinceName);

      layer.bindTooltip(provinceName, {
        sticky: true,
        direction: "top",
        className: "province-tooltip",
      });

      layer.on({
        mouseover(event) {
          const targetLayer = event.target;

          if (
            hoveredLayer &&
            hoveredLayer !== targetLayer &&
            hoveredLayer !== selectedLayer
          ) {
            applyLayerState(hoveredLayer);
          }

          hoveredLayer = targetLayer;

          /*
           * Si la provincia seleccionada tiene el resaltado visible,
           * conserva el estilo amarillo.
           *
           * Si el usuario ocultó el resaltado, se permite aplicar
           * temporalmente el estilo hover.
           */
          if (
            targetLayer === selectedLayer &&
            selectionHighlightVisible
          ) {
            applySelectedStyle(targetLayer);
            return;
          }

          if (!isLayerVisible(targetLayer)) {
            applyHiddenStyle(targetLayer);
            return;
          }

          applyHoverStyle(targetLayer);
        },

        mouseout(event) {
          const targetLayer = event.target;

          if (hoveredLayer === targetLayer) {
            hoveredLayer = null;
          }

          applyLayerState(targetLayer);
        },

        click() {
          /*
           * Restauramos la provincia anteriormente seleccionada.
           */
          if (
            selectedLayer &&
            selectedLayer !== layer
          ) {
            applyLayerState(selectedLayer, {
              ignoreSelection: true,
            });
          }

          selectedLayer = layer;
          hoveredLayer = layer;

          /*
           * Cada nueva selección vuelve a activar el resaltado.
           */
          selectionHighlightVisible = true;

          applySelectedStyle(selectedLayer);

          onProvinceSelected({
            name: provinceName,
            data: provinceData,
            layer,
          });
        },
      });
    },
  });

  provincesLayer.addTo(map);

  function isLayerVisible(layer) {
    const provinceName = getFeatureProvinceName(
      layer.feature,
    );

    const provinceData = findProvinceByName(
      provinceName,
    );

    if (!provinceData) {
      return true;
    }

    const selectedRegions =
      currentFilters.regions ?? [];

    return selectedRegions.includes(
      provinceData.region,
    );
  }

  function applyLayerState(
    layer,
    {
      ignoreSelection = false,
    } = {},
  ) {
    if (!layer) {
      return;
    }

    /*
     * Solo conserva el estilo amarillo cuando:
     * - la capa es la seleccionada;
     * - no se está ignorando la selección;
     * - el resaltado está activado.
     */
    if (
      !ignoreSelection &&
      layer === selectedLayer &&
      selectionHighlightVisible
    ) {
      applySelectedStyle(layer);
      return;
    }

    if (isLayerVisible(layer)) {
      applyDefaultStyle(layer);
      return;
    }

    applyHiddenStyle(layer);
  }

  function applyDefaultStyle(layer) {
    layer.setStyle({
      ...DEFAULT_STYLE,
    });
  }

  function applyHoverStyle(layer) {
    layer.setStyle({
      ...DEFAULT_STYLE,
      ...HOVER_STYLE,
    });

    layer.bringToFront();
  }

  function applySelectedStyle(layer) {
    layer.setStyle({
      ...DEFAULT_STYLE,
      ...SELECTED_STYLE,
    });

    layer.bringToFront();
  }

  function applyHiddenStyle(layer) {
    layer.setStyle({
      ...HIDDEN_STYLE,
    });
  }

  function updateSelectedLayerStyle() {
    if (!selectedLayer) {
      return;
    }

    applyLayerState(selectedLayer);
  }

  return {
    layer: provincesLayer,

    clearSelection() {
      const previousSelectedLayer = selectedLayer;

      selectedLayer = null;
      hoveredLayer = null;
      selectionHighlightVisible = true;

      if (previousSelectedLayer) {
        applyLayerState(previousSelectedLayer);
      }

      provincesLayer.eachLayer((layer) => {
        applyLayerState(layer);
      });
    },

    toggleSelectionHighlight() {
      if (!selectedLayer) {
        return false;
      }

      selectionHighlightVisible =
        !selectionHighlightVisible;

      updateSelectedLayerStyle();

      return selectionHighlightVisible;
    },

    setSelectionHighlightVisible(visible) {
      selectionHighlightVisible =
        Boolean(visible);

      updateSelectedLayerStyle();

      return selectionHighlightVisible;
    },

    isSelectionHighlightVisible() {
      return selectionHighlightVisible;
    },

    hasSelection() {
      return Boolean(selectedLayer);
    },

    applyFilters(filters) {
      currentFilters = {
        regions: filters.regions ?? [],
        tourismTypes: filters.tourismTypes ?? [],
      };

      hoveredLayer = null;

      provincesLayer.eachLayer((layer) => {
        applyLayerState(layer);
      });
    },
  };
}

function getProvinceStyle() {
  return {
    ...DEFAULT_STYLE,
  };
}

function getFeatureProvinceName(feature) {
  const properties = feature?.properties ?? {};

  return (
    properties.provincia ||
    properties.PROVINCIA ||
    properties.nombre ||
    properties.NOMBRE ||
    properties.name ||
    properties.NAME_1 ||
    "Provincia sin nombre"
  );
}