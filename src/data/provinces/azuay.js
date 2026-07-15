import { azuayPlaces } from "../places/azuay.js";

export const azuay = {
  id: "azuay",
  name: "Azuay",
  code: "01",

  region: "Sierra",
  capital: "Cuenca",

  area: "8.309,58 km²",
  population: "801.609 habitantes (Censo 2022)",

  description:
    "Azuay está ubicada en el sur de la región interandina del Ecuador. " +
    "Su territorio incluye valles, montañas, páramos, lagunas, humedales, " +
    "bosques montanos y zonas de matorral interandino. La provincia combina " +
    "un importante patrimonio histórico y arquitectónico con áreas naturales, " +
    "tradiciones artesanales, gastronomía y comunidades rurales.",

  ecosystemIds: [
    "paramo",
    "wetlands",
    "mountain-forest",
    "cloud-forest",
    "inter-andean-scrub",
  ],

  tourismTypeIds: [
    "turismo-cultural",
    "ecoturismo",
    "turismo-comunitario",
    "turismo-aventura",
    "turismo-cientifico",
    "observacion-aves",
    "senderismo",
    "montanismo",
  ],

  highlightedPlaces: [
    "Centro Histórico de Cuenca",
    "Parque Nacional Cajas",
    "Mirador de Turi",
    "Museo y Parque Arqueológico Pumapungo",
    "Gualaceo",
    "Chordeleg",
    "Cascada El Chorro de Girón",
    "Laguna de Llaviucu",
    "Laguna La Toreadora",
    "Paute",
  ],

  fact:
    "El Centro Histórico de Santa Ana de los Ríos de Cuenca fue inscrito " +
    "en la Lista del Patrimonio Mundial de la UNESCO en 1999. Su trazado " +
    "urbano conserva características del modelo de planificación colonial " +
    "y una arquitectura desarrollada durante diferentes periodos históricos.",

  quickFacts: [
    "Azuay está localizada en el sur de la Sierra ecuatoriana.",
    "Su capital es Santa Ana de los Ríos de Cuenca.",
    "La provincia registró 801.609 habitantes en el Censo 2022.",
    "Cuenca es reconocida como Patrimonio Mundial por la UNESCO.",
    "El Parque Nacional Cajas conserva páramos, humedales y lagunas altoandinas.",
    "Chordeleg es reconocida por su tradición artesanal y su joyería en filigrana.",
    "Gualaceo destaca por sus artesanías, mercados y gastronomía.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSECLQ5KBjDp53uGot42eek_gPsWlS0UEOCDGCsUSe4zA&s=10",
      alt: "Centro Histórico de Cuenca",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYhHjgUpc39VgZzYC-77PaZqa8mT3DPyIgOaSrq0nKFA&s=10",
      alt: "Lagunas y páramos del Parque Nacional Cajas",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp4PX3HpM1RmHqVusXQgfPkxeL7Tvq5V1IPSn_unwHZg&s=10",
      alt: "Artesanías tradicionales de Chordeleg",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYrOcBdbQFXuUR8B79uVFMt7tyTupll60QpzlIIIfGPQ&s=10",
      alt: "Cascada El Chorro de Girón",
    },
  ],

  touristSites: azuayPlaces,
};