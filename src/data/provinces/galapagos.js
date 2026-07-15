import { galapagosPlaces } from "../places/galapagos.js";

export const galapagos = {
  id: "galapagos",
  name: "Galápagos",
  code: "20",

  region: "Insular",
  capital: "Puerto Baquerizo Moreno",

  area: "8.233,11 km²",
  population: "28.583 habitantes (Censo 2022)",

  description:
    "Galápagos es una provincia insular del Ecuador situada en el océano " +
    "Pacífico, aproximadamente a 1.000 kilómetros del territorio continental. " +
    "El archipiélago está formado por islas, islotes y rocas de origen " +
    "volcánico, rodeados por ecosistemas marinos de gran diversidad. " +
    "Su aislamiento geográfico favoreció la evolución de numerosas especies " +
    "endémicas. La mayor parte de su superficie terrestre forma parte del " +
    "Parque Nacional Galápagos y sus aguas están protegidas por reservas marinas.",

  ecosystemIds: [
    "insular",
    "marine-coastal",
    "mangrove",
    "wetlands",
    "dry-forest",
  ],

  tourismTypeIds: [
    "ecoturismo",
    "turismo-cientifico",
    "turismo-aventura",
    "turismo-cultural",
    "turismo-comunitario",
    "turismo-playa",
    "observacion-aves",
    "senderismo",
    "montanismo",
  ],

  highlightedPlaces: [
    "Tortuga Bay",
    "Estación Científica Charles Darwin",
    "Reserva de Tortugas El Chato",
    "Los Gemelos",
    "Las Grietas",
    "León Dormido",
    "Cerro Tijeretas",
    "La Lobería de San Cristóbal",
    "Laguna El Junco",
    "Centro de Interpretación de San Cristóbal",
    "Volcán Sierra Negra",
    "Minas de Azufre",
    "Los Túneles de Cabo Rosa",
    "Concha de Perla",
    "Islote Las Tintoreras",
    "Muro de las Lágrimas",
    "Bahía de Correos de Floreana",
    "Corona del Diablo",
  ],

  fact:
    "Galápagos fue uno de los primeros sitios inscritos en la Lista del " +
    "Patrimonio Mundial de la UNESCO, en 1978. El archipiélago y su reserva " +
    "marina son considerados un laboratorio natural de la evolución por " +
    "su origen volcánico, aislamiento y alto nivel de endemismo.",

  quickFacts: [
    "Galápagos constituye la región Insular del Ecuador.",
    "Su capital es Puerto Baquerizo Moreno, en la isla San Cristóbal.",
    "La provincia registró 28.583 habitantes en el Censo 2022.",
    "Su superficie terrestre censal aproximada es de 8.233,11 km².",
    "El archipiélago se encuentra aproximadamente a 1.000 km del continente.",
    "El Parque Nacional Galápagos protege cerca del 97 % de su superficie terrestre.",
    "Santa Cruz, San Cristóbal, Isabela y Floreana son las islas pobladas.",
    "Las islas tienen origen volcánico y continúan mostrando actividad geológica.",
    "Galápagos posee numerosas especies endémicas terrestres y marinas.",
    "La UNESCO inscribió a Galápagos como Patrimonio Natural Mundial en 1978.",
    "La conservación condiciona y regula las actividades turísticas del archipiélago.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj5-TsnNfRM8RXT1nBVmvYz1NizJUVHqr_CKfyHdZ9FQ&s=10",
      alt: "Playa Tortuga Bay en la isla Santa Cruz",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiuBXpgUZ5EjZL58akcj0umsl0iF8jgxjdYF9nNjYIOg&s=10",
      alt: "Formación rocosa León Dormido",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREzREGlfWFCY6kEV-I5FT2NvKf9sRq3vpfrMfDeyxXCg&s=10",
      alt: "Caldera del volcán Sierra Negra en la isla Isabela",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeqN2sTNCrOApSBOsPFunUl99UJmbpMCgXDKoEr4gzOA&s=10",
      alt: "Tortuga gigante de Galápagos",
    },
  ],

  touristSites: galapagosPlaces,
};