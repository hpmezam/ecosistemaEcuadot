import { esmeraldasPlaces } from "../places/esmeraldas.js";

export const esmeraldas = {
  id: "esmeraldas",
  name: "Esmeraldas",
  code: "08",

  region: "Costa",
  capital: "Esmeraldas",

  area: "14.893 km²",
  population: "Aproximadamente 554.000 habitantes",

  description:
    "Provincia ubicada en el noroccidente del Ecuador, en la región Costa. " +
    "Su territorio combina playas, estuarios, manglares, humedales y bosques " +
    "húmedos pertenecientes al Chocó ecuatorial. También posee una fuerte " +
    "identidad afroecuatoriana expresada en su música, danza, gastronomía " +
    "y tradiciones comunitarias.",

  ecosystemIds: [
    "choco-forest",
    "mangrove",
    "wetlands",
    "marine-coastal",
    "mountain-forest",
  ],

  tourismTypeIds: [
    "turismo-playa",
    "ecoturismo",
    "turismo-cultural",
    "turismo-comunitario",
    "turismo-aventura",
    "turismo-cientifico",
    "observacion-aves",
    "senderismo",
  ],

  highlightedPlaces: [
    "Playa de Atacames",
    "Playa de Mompiche",
    "Playa de Same",
    "Playa Las Palmas",
    "Reserva Ecológica Manglares Cayapas-Mataje",
    "Reserva Ecológica Mache-Chindul",
    "Isla Portete",
    "San Lorenzo",
  ],

  fact:
    "La música de marimba, junto con sus cantos y bailes tradicionales, " +
    "forma parte de la identidad de las comunidades afrodescendientes de " +
    "Esmeraldas y fue inscrita por la UNESCO en la Lista Representativa " +
    "del Patrimonio Cultural Inmaterial de la Humanidad en 2015.",

  quickFacts: [
    "Es una provincia costera fronteriza con Colombia.",
    "Su capital es la ciudad de Esmeraldas.",
    "Posee ecosistemas del Chocó ecuatorial.",
    "Conserva extensas áreas de manglar en el norte de la provincia.",
    "La marimba es una de sus expresiones culturales más representativas.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAdMulgmieKAcnBtNBCDBwfUwLdAU1SSQ5w7xsCsVsrg&s=10",
      alt: "Playa de Atacames",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu8R-90jxQWD6iZ9cPxn6ActCX17ewgizFTgVva8j9Iw&s=10",
      alt: "Playa de Mompiche",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNyAEe-EZgjovLNTrNBJVSI1JzRyCh4oiZzDQGq7Yhsw&s=10",
      alt: "Manglares de la Reserva Cayapas-Mataje",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzS6nzpLOxBGAoXGpV7MI7D47CgvqwMLKXHzeWT8rneg&s=10",
      alt: "Manifestación cultural de la marimba esmeraldeña",
    },
  ],

  touristSites: esmeraldasPlaces,
};