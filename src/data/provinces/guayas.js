import { guayasPlaces } from "../places/guayas.js";

export const guayas = {
  id: "guayas",
  name: "Guayas",
  code: "09",

  region: "Costa",
  capital: "Guayaquil",

  area: "15.899,59 km²",
  population: "4.391.923 habitantes (Censo 2022)",

  description:
    "Guayas está ubicada en la región Costa del Ecuador y ocupa una parte " +
    "fundamental de la cuenca baja del río Guayas y del golfo de Guayaquil. " +
    "Su territorio incluye ciudades, ríos, esteros, islas, playas, manglares, " +
    "humedales, bosques secos, zonas agrícolas y estribaciones con bosques " +
    "más húmedos hacia el este. La provincia combina turismo urbano, cultural, " +
    "comunitario, gastronómico, rural, de playa, científico, ecológico y de aventura.",

  ecosystemIds: [
    "marine-coastal",
    "mangrove",
    "wetlands",
    "dry-forest",
    "mountain-forest",
    "cloud-forest",
  ],

  tourismTypeIds: [
    "turismo-playa",
    "turismo-cultural",
    "turismo-comunitario",
    "ecoturismo",
    "turismo-aventura",
    "turismo-cientifico",
    "observacion-aves",
    "senderismo",
  ],

  highlightedPlaces: [
    "Malecón 2000",
    "Barrio Las Peñas",
    "Cerro Santa Ana",
    "Parque Seminario",
    "Parque Histórico Guayaquil",
    "Bosque Protector Cerro Blanco",
    "Área Nacional de Recreación Isla Santay",
    "Playa General Villamil",
    "Playa Varadero",
    "Puerto El Morro",
    "Isla Puná",
    "Reserva Ecológica Manglares Churute",
    "Laguna El Canclón",
    "Cerro de Hayas",
    "General Antonio Elizalde — Bucay",
    "Cascadas de Piedra Blanca",
    "Hacienda La Danesa",
    "Daule",
    "Samborondón",
    "Nobol",
    "Milagro",
  ],

  fact:
    "Guayas es la provincia más poblada del Ecuador y concentra una " +
    "importante diversidad territorial. En ella se encuentran la ciudad " +
    "de Guayaquil, grandes ríos y esteros, manglares del golfo, bosques " +
    "secos, humedales, zonas agrícolas y destinos de montaña y aventura.",

  quickFacts: [
    "Guayas está ubicada en la región Costa del Ecuador.",
    "Su capital provincial es Guayaquil.",
    "Registró 4.391.923 habitantes en el Censo 2022.",
    "Es la provincia más poblada del país.",
    "Su superficie censal aproximada es de 15.899,59 km².",
    "Está formada por 25 cantones.",
    "Guayaquil se encuentra junto al río Guayas.",
    "Playas es uno de sus principales destinos costeros.",
    "Manglares Churute protege manglares, lagunas y otros ecosistemas.",
    "Cerro Blanco conserva bosque seco tropical cerca de Guayaquil.",
    "Isla Santay combina humedales, manglares y turismo comunitario.",
    "Bucay ofrece cascadas, bosques y actividades de aventura.",
    "La cultura montubia forma parte de la identidad rural provincial.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLJSka80AhYequLMJ0gDRfKOC1gYy-eNRoYYYM7HNA_A&s=10",
      alt: "Malecón y paisaje urbano de Guayaquil",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuSiIXw5jR1jbDinw5cqoKVN579RbOlw9Q4sPYiLIT2g&s=10",
      alt: "Playa General Villamil",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzAdAAHpsH1Fg9e10op0Jom6B16Qln08ijqwkwS2Cv3Q&s=10",
      alt: "Manglares de la Reserva Ecológica Manglares Churute",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfQP6mKZSmlgotfm96HB3njUH-5LDy633QiQoikB_DXw&s=10",
      alt: "Bosques y cascadas de Bucay",
    },
  ],

  touristSites: guayasPlaces,
};