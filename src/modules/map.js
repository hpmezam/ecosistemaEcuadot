import L from "leaflet";

const ECUADOR_CENTER = [-1.45, -78.25];
const ECUADOR_DEFAULT_ZOOM = 7;

export function createMap(containerId) {
  const map = L.map(containerId, {
    center: ECUADOR_CENTER,
    zoom: ECUADOR_DEFAULT_ZOOM,
    minZoom: 5,
    maxZoom: 18,
    zoomControl: false,
    attributionControl: true,
  });

  L.control
    .zoom({
      position: "bottomright",
    })
    .addTo(map);

  const baseLayers = createBaseLayers();

  baseLayers.topographic.addTo(map);

  L.control
    .layers(
      {
        Topográfico: baseLayers.topographic,
        Claro: baseLayers.light,
        Satelital: baseLayers.satellite,
      },
      {},
      {
        position: "bottomright",
        collapsed: true,
      },
    )
    .addTo(map);

  setTimeout(() => {
    map.invalidateSize();
  }, 100);

  return map;
}

function createBaseLayers() {
  const topographic = L.tileLayer(
    "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 17,
      attribution:
        '&copy; OpenStreetMap contributors, &copy; OpenTopoMap',
    },
  );

  const light = L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    },
  );

  const satellite = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/" +
      "World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri",
    },
  );

  return {
    topographic,
    light,
    satellite,
  };
}

export function focusMapOnLayer(map, layer) {
  if (!map || !layer) {
    return;
  }

  const bounds = layer.getBounds();

  if (bounds.isValid()) {
    map.fitBounds(bounds, {
      padding: [35, 35],
      maxZoom: 10,
    });
  }
}

export function resetMapView(map) {
  map.setView(ECUADOR_CENTER, ECUADOR_DEFAULT_ZOOM);
}