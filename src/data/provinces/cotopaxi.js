import { cotopaxiPlaces } from "../places/cotopaxi.js";

export const cotopaxi = {
  id: "cotopaxi",
  name: "Cotopaxi",
  code: "05",

  region: "Sierra",
  capital: "Latacunga",

  area: "6.187,71 km²",
  population: "470.210 habitantes (Censo 2022)",

  description:
    "Cotopaxi está ubicada en la zona central de la región interandina " +
    "del Ecuador. Su territorio comprende volcanes, páramos, humedales, " +
    "lagunas de origen volcánico, valles agrícolas, matorrales interandinos, " +
    "bosques montanos y sectores subtropicales en las estribaciones " +
    "occidentales. La provincia combina paisajes de alta montaña con " +
    "comunidades indígenas, mercados tradicionales, artesanías, fiestas " +
    "populares y actividades de turismo de naturaleza y aventura.",

  ecosystemIds: [
    "paramo",
    "wetlands",
    "mountain-forest",
    "cloud-forest",
    "inter-andean-scrub",
    "glacial",
  ],

  tourismTypeIds: [
    "turismo-cultural",
    "turismo-comunitario",
    "ecoturismo",
    "turismo-aventura",
    "turismo-cientifico",
    "observacion-aves",
    "senderismo",
    "montanismo",
  ],

  highlightedPlaces: [
    "Parque Nacional Cotopaxi",
    "Volcán Cotopaxi",
    "Refugio José Rivas",
    "Laguna de Limpiopungo",
    "Laguna del Quilotoa",
    "Mirador de Shalalá",
    "Cañón del río Toachi",
    "Centro Histórico de Latacunga",
    "Parque Vicente León",
    "Fiesta de la Mama Negra",
    "Pujilí",
    "Cerro Sinchahuasín",
    "Comunidades y galerías de Tigua",
    "Mercado de Saquisilí",
    "Reserva Ecológica Los Ilinizas",
    "Iliniza Norte e Iliniza Sur",
    "Pangua",
  ],

  fact:
    "El Cotopaxi alcanza aproximadamente 5.897 metros sobre el nivel " +
    "del mar y es uno de los volcanes activos más altos y reconocibles " +
    "del mundo. En la misma provincia se encuentra Quilotoa, una caldera " +
    "volcánica ocupada por una laguna de tonalidades variables.",

  quickFacts: [
    "Cotopaxi está ubicada en la zona central de la Sierra ecuatoriana.",
    "Su capital provincial es Latacunga.",
    "La provincia registró 470.210 habitantes en el Censo 2022.",
    "Su superficie aproximada es de 6.187,71 km².",
    "El volcán Cotopaxi alcanza aproximadamente 5.897 metros de altitud.",
    "Quilotoa es una laguna formada dentro de una caldera volcánica.",
    "La Fiesta de la Mama Negra es una de sus principales expresiones culturales.",
    "Tigua es reconocida por sus pinturas comunitarias de temática andina.",
    "La provincia incluye páramos, humedales, bosques montanos y zonas glaciares.",
    "Pujilí, Saquisilí y Zumbahua conservan mercados y tradiciones comunitarias.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9T7Jmg6a0_k_CpDektHmFkTIo9uQrPwM9qgn54LaI9Q&s=10",
      alt: "Volcán Cotopaxi y paisaje de páramo",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrRIIRzv2r8Vw2PC7P8pEziqHphdJ3_xoxgxYn8seVJA&s=10",
      alt: "Laguna del Quilotoa",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTotvOZwnYQEaXY9LHuENLs_StqXJoWfWAxakyAR2XD1Q&s=10",
      alt: "Laguna de Limpiopungo en el Parque Nacional Cotopaxi",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl3wCl4qBp8PTXmH4Tqs9cTBRohJIezfu5mbnoDWYYPg&s=10",
      alt: "Celebración tradicional de la Mama Negra",
    },
  ],

  touristSites: cotopaxiPlaces,
};