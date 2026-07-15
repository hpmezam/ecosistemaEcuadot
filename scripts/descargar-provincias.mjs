import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SERVICE_URL =
  "https://services7.arcgis.com/iFGeGXTAJXnjq0YN/" +
  "arcgis/rest/services/Provincias_del_Ecuador/" +
  "FeatureServer/0/query";

const OUTPUT_DIRECTORY = path.resolve("public/data");

const OUTPUT_FILE = path.join(
  OUTPUT_DIRECTORY,
  "provincias-ecuador.geojson",
);

const EXPECTED_PROVINCES = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22",
  "23",
  "24",
];

async function downloadProvinces() {
  const queryParameters = new URLSearchParams({
    where: "1=1",
    outFields:
      "OBJECTID,DPA_PROVIN,DPA_DESPRO,DPA_VALOR,DPA_ANIO," +
      "REN_CODIGO,REN_REGION,AREA_KM2,TOTPOP",
    returnGeometry: "true",
    outSR: "4326",
    f: "geojson",
  });

  const requestUrl =
    `${SERVICE_URL}?${queryParameters.toString()}`;

  console.log("Descargando provincias del Ecuador...");
  console.log(requestUrl);

  const response = await fetch(requestUrl);

  if (!response.ok) {
    throw new Error(
      `No se pudo descargar el GeoJSON. HTTP ${response.status}`,
    );
  }

  const originalGeoJson = await response.json();

  validateOriginalGeoJson(originalGeoJson);

  console.log("");
  console.log(
    `Registros recibidos desde ArcGIS: ` +
      `${originalGeoJson.features.length}`,
  );

  printOriginalRecords(originalGeoJson.features);

  const normalizedGeoJson =
    normalizeAndFilterGeoJson(originalGeoJson);

  validateFinalGeoJson(normalizedGeoJson);

  await mkdir(OUTPUT_DIRECTORY, {
    recursive: true,
  });

  await writeFile(
    OUTPUT_FILE,
    JSON.stringify(normalizedGeoJson, null, 2),
    "utf8",
  );

  console.log("");
  console.log("Descarga completada correctamente.");
  console.log(
    `Provincias guardadas: ` +
      `${normalizedGeoJson.features.length}`,
  );
  console.log(`Archivo creado: ${OUTPUT_FILE}`);

  printProvinceNames(normalizedGeoJson);
}

function normalizeAndFilterGeoJson(geoJson) {
  const normalizedFeatures = geoJson.features
    .map(normalizeFeature)
    .filter((feature) => isValidProvince(feature));

  const uniqueFeatures =
    removeDuplicateProvinces(normalizedFeatures);

  uniqueFeatures.sort((firstFeature, secondFeature) => {
    return firstFeature.properties.codigo.localeCompare(
      secondFeature.properties.codigo,
      "es",
      {
        numeric: true,
      },
    );
  });

  return {
    type: "FeatureCollection",

    metadata: {
      title: "Provincias del Ecuador",
      source:
        "INEC — División Político Administrativa, " +
        "publicada mediante ArcGIS FeatureServer",
      spatialReference: "EPSG:4326",
      generatedAt: new Date().toISOString(),
      totalProvinces: uniqueFeatures.length,
    },

    features: uniqueFeatures,
  };
}

function normalizeFeature(feature) {
  const properties = feature.properties ?? {};

  const provinceCode = normalizeProvinceCode(
    properties.DPA_PROVIN,
  );

  const provinceName = normalizeProvinceName(
    properties.DPA_DESPRO ??
      properties.PROVINCIA ??
      properties.provincia ??
      "",
  );

  return {
    type: "Feature",

    properties: {
      provincia: provinceName,
      codigo: provinceCode,

      region:
        properties.REN_REGION ??
        properties.REGION ??
        null,

      codigoRegion:
        properties.REN_CODIGO ??
        null,

      areaKm2:
        properties.AREA_KM2 ??
        null,

      poblacion:
        properties.TOTPOP ??
        null,

      anio:
        properties.DPA_ANIO ??
        null,

      objectId:
        properties.OBJECTID ??
        null,
    },

    geometry: feature.geometry,
  };
}

function normalizeProvinceCode(value) {
  if (value === null || value === undefined) {
    return "";
  }

  const numericCode = String(value)
    .trim()
    .replace(/\D/g, "");

  if (!numericCode) {
    return "";
  }

  return numericCode.padStart(2, "0");
}

function isValidProvince(feature) {
  const code = feature.properties.codigo;
  const name = feature.properties.provincia;
  const geometry = feature.geometry;

  if (!EXPECTED_PROVINCES.includes(code)) {
    console.warn(
      `Registro excluido: código="${code}", nombre="${name}"`,
    );

    return false;
  }

  if (!name) {
    console.warn(
      `Registro excluido por nombre vacío. Código: ${code}`,
    );

    return false;
  }

  if (!geometry) {
    console.warn(
      `Registro excluido por no tener geometría: ${name}`,
    );

    return false;
  }

  return true;
}

function removeDuplicateProvinces(features) {
  const featuresByCode = new Map();

  for (const feature of features) {
    const code = feature.properties.codigo;

    if (!featuresByCode.has(code)) {
      featuresByCode.set(code, feature);
      continue;
    }

    const currentFeature = featuresByCode.get(code);

    const currentArea = getGeometryAreaScore(
      currentFeature.geometry,
    );

    const newArea = getGeometryAreaScore(feature.geometry);

    console.warn(
      `Provincia duplicada detectada: ` +
        `${feature.properties.provincia} (${code}).`,
    );

    /*
     * Si existen dos geometrías con el mismo código,
     * se conserva la que tiene más coordenadas.
     */
    if (newArea > currentArea) {
      featuresByCode.set(code, feature);
    }
  }

  return Array.from(featuresByCode.values());
}

function getGeometryAreaScore(geometry) {
  if (!geometry?.coordinates) {
    return 0;
  }

  return countCoordinates(geometry.coordinates);
}

function countCoordinates(coordinates) {
  if (!Array.isArray(coordinates)) {
    return 0;
  }

  if (
    coordinates.length >= 2 &&
    typeof coordinates[0] === "number" &&
    typeof coordinates[1] === "number"
  ) {
    return 1;
  }

  return coordinates.reduce(
    (total, item) => total + countCoordinates(item),
    0,
  );
}

function normalizeProvinceName(name) {
  const normalizedName = String(name)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  const corrections = {
    azuay: "Azuay",
    bolivar: "Bolívar",
    cañar: "Cañar",
    canar: "Cañar",
    carchi: "Carchi",
    chimborazo: "Chimborazo",
    cotopaxi: "Cotopaxi",
    "el oro": "El Oro",
    esmeraldas: "Esmeraldas",
    galapagos: "Galápagos",
    galápagos: "Galápagos",
    guayas: "Guayas",
    imbabura: "Imbabura",
    loja: "Loja",
    "los rios": "Los Ríos",
    "los ríos": "Los Ríos",
    manabi: "Manabí",
    manabí: "Manabí",
    "morona santiago": "Morona Santiago",
    napo: "Napo",
    orellana: "Orellana",
    pastaza: "Pastaza",
    pichincha: "Pichincha",
    "santa elena": "Santa Elena",

    "santo domingo de los tsachilas":
      "Santo Domingo de los Tsáchilas",

    "santo domingo de los tsáchilas":
      "Santo Domingo de los Tsáchilas",

    sucumbios: "Sucumbíos",
    sucumbíos: "Sucumbíos",
    tungurahua: "Tungurahua",
    "zamora chinchipe": "Zamora Chinchipe",
  };

  return (
    corrections[normalizedName] ??
    toTitleCase(normalizedName)
  );
}

function toTitleCase(value) {
  return value.replace(/\b\p{L}/gu, (letter) =>
    letter.toUpperCase(),
  );
}

function validateOriginalGeoJson(geoJson) {
  if (!geoJson || typeof geoJson !== "object") {
    throw new Error(
      "La respuesta obtenida está vacía.",
    );
  }

  if (geoJson.type !== "FeatureCollection") {
    throw new Error(
      'La respuesta no tiene type: "FeatureCollection".',
    );
  }

  if (!Array.isArray(geoJson.features)) {
    throw new Error(
      'La respuesta no contiene el arreglo "features".',
    );
  }

  if (geoJson.features.length === 0) {
    throw new Error(
      "La respuesta no contiene registros.",
    );
  }
}

function validateFinalGeoJson(geoJson) {
  if (geoJson.features.length !== 24) {
    const receivedCodes = geoJson.features.map(
      (feature) => feature.properties.codigo,
    );

    const missingCodes = EXPECTED_PROVINCES.filter(
      (code) => !receivedCodes.includes(code),
    );

    throw new Error(
      `Después de filtrar se esperaban 24 provincias, ` +
        `pero quedaron ${geoJson.features.length}. ` +
        `Códigos faltantes: ${missingCodes.join(", ") || "ninguno"}.`,
    );
  }

  for (const feature of geoJson.features) {
    if (feature.type !== "Feature") {
      throw new Error(
        "Existe un elemento GeoJSON inválido.",
      );
    }

    if (!feature.geometry) {
      throw new Error(
        `La provincia ${feature.properties.provincia} ` +
          `no contiene geometría.`,
      );
    }

    const allowedGeometryTypes = [
      "Polygon",
      "MultiPolygon",
    ];

    if (
      !allowedGeometryTypes.includes(
        feature.geometry.type,
      )
    ) {
      throw new Error(
        `Geometría no admitida para ` +
          `${feature.properties.provincia}: ` +
          `${feature.geometry.type}`,
      );
    }
  }

  validateExpectedCodes(geoJson.features);
}

function validateExpectedCodes(features) {
  const receivedCodes = features.map(
    (feature) => feature.properties.codigo,
  );

  const missingCodes = EXPECTED_PROVINCES.filter(
    (code) => !receivedCodes.includes(code),
  );

  const unexpectedCodes = receivedCodes.filter(
    (code) => !EXPECTED_PROVINCES.includes(code),
  );

  if (missingCodes.length > 0) {
    throw new Error(
      `Faltan códigos provinciales: ${missingCodes.join(", ")}`,
    );
  }

  if (unexpectedCodes.length > 0) {
    throw new Error(
      `Existen códigos inesperados: ` +
        `${unexpectedCodes.join(", ")}`,
    );
  }
}

function printOriginalRecords(features) {
  console.log("");
  console.log("Registros originales recibidos:");

  features.forEach((feature, index) => {
    const properties = feature.properties ?? {};

    console.log(
      `${String(index + 1).padStart(2, "0")}. ` +
        `código=${properties.DPA_PROVIN ?? "sin código"} | ` +
        `nombre=${properties.DPA_DESPRO ?? "sin nombre"} | ` +
        `OBJECTID=${properties.OBJECTID ?? "sin id"}`,
    );
  });
}

function printProvinceNames(geoJson) {
  console.log("");
  console.log("Provincias incluidas:");

  geoJson.features.forEach((feature, index) => {
    const { codigo, provincia } = feature.properties;

    console.log(
      `${String(index + 1).padStart(2, "0")}. ` +
        `${codigo} — ${provincia}`,
    );
  });
}

downloadProvinces().catch((error) => {
  console.error("");
  console.error("Error al descargar las provincias:");
  console.error(error);

  process.exitCode = 1;
});