import L from "leaflet";

import { findTourismTypeById } from "../data/modalidades.js";

export function createTouristMarkersManager(map) {
  const markerGroup = L.layerGroup().addTo(map);

  function showProvinceSites(province, selectedTourismIds = []) {
    markerGroup.clearLayers();

    if (!province?.touristSites) {
      return;
    }

    province.touristSites.forEach((site) => {
      const matchesTourismFilter =
        selectedTourismIds.length === 0 ||
        site.tourismTypeIds.some((tourismId) =>
          selectedTourismIds.includes(tourismId),
        );

      if (!matchesTourismFilter) {
        return;
      }

      const marker = L.marker(
        [site.latitude, site.longitude],
        {
          icon: createTouristMarkerIcon(),
        },
      );

      const tourismNames = site.tourismTypeIds
        .map((tourismId) => findTourismTypeById(tourismId)?.name)
        .filter(Boolean)
        .join(", ");

      marker.bindPopup(`
        <article>
          <strong>${escapeHtml(site.name)}</strong>
          <p>${escapeHtml(tourismNames)}</p>
        </article>
      `);

      marker.addTo(markerGroup);
    });
  }

  function clear() {
    markerGroup.clearLayers();
  }

  function toggle() {
    if (map.hasLayer(markerGroup)) {
      map.removeLayer(markerGroup);
      return false;
    }

    markerGroup.addTo(map);
    return true;
  }

  return {
    showProvinceSites,
    clear,
    toggle,
    markerGroup,
  };
}

function createTouristMarkerIcon() {
  return L.divIcon({
    className: "",
    html: '<div class="custom-tourist-marker">⌖</div>',
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -20],
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}