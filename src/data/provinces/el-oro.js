import { elOroPlaces } from "../places/el-oro.js";

export const elOro = {
  id: "el-oro",
  name: "El Oro",
  code: "07",

  region: "Costa",
  capital: "Machala",

  area: "5.870,02 km²",
  population: "714.592 habitantes (Censo 2022)",

  description:
    "El Oro está ubicada en el suroccidente del Ecuador. Su territorio " +
    "se extiende desde playas, islas, estuarios y manglares hasta bosques " +
    "secos, humedales, zonas agrícolas, bosques montanos y bosques nublados " +
    "en las estribaciones occidentales. La provincia combina actividades " +
    "turísticas costeras, comunitarias, culturales, científicas y de " +
    "naturaleza con una fuerte identidad agrícola, portuaria, minera, " +
    "artesanal y gastronómica.",

  ecosystemIds: [
    "marine-coastal",
    "mangrove",
    "wetlands",
    "dry-forest",
    "mountain-forest",
    "cloud-forest",
    "inter-andean-scrub",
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
    "Isla Jambelí",
    "Archipiélago de Jambelí",
    "Puerto Bolívar",
    "Centro urbano de Machala",
    "Centro histórico de Zaruma",
    "Mina El Sexmo",
    "Cerro El Calvario",
    "Reserva Buenaventura",
    "Piñas",
    "Bosque Petrificado de Puyango",
    "Reserva Ecológica Arenillas",
    "Humedal La Tembladera",
    "Santa Rosa",
    "Portovelo",
  ],

  fact:
    "El Oro presenta una notable transición geográfica: en distancias " +
    "relativamente cortas es posible pasar desde playas, islas y manglares " +
    "hasta bosques secos y bosques nublados de montaña. Esta diversidad " +
    "favorece modalidades turísticas que incluyen playa, observación de " +
    "aves, geoturismo, turismo cultural y turismo comunitario.",

  quickFacts: [
    "El Oro se encuentra en el suroccidente del Ecuador.",
    "Su capital provincial es Machala.",
    "La provincia registró 714.592 habitantes en el Censo 2022.",
    "Su superficie censal aproximada es de 5.870,02 km².",
    "Está formada por 14 cantones.",
    "Jambelí reúne playas, estuarios, manglares y biodiversidad marina.",
    "Zaruma destaca por su arquitectura tradicional y su historia minera.",
    "Buenaventura conserva bosques nublados y gran diversidad de aves.",
    "Arenillas protege ecosistemas de bosque seco tropical.",
    "El Bosque Petrificado de Puyango posee importancia paleontológica y geológica.",
    "Machala mantiene una fuerte relación con la producción y comercialización de banano.",
    "Zaruma y Piñas también son reconocidas por su producción de café de altura.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpntqBLMCXJHmahHvjM-Hay41QobK6PiEdY50NkvsEcQ&s=10",
      alt: "Playa y paisaje costero de la isla Jambelí",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEIing5SaLyi0a_aYUU4Fg122HELvyh6cSqSQie-TREQ&s=10",
      alt: "Arquitectura y paisaje urbano de Zaruma",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJBwnfJnNT5ESA3keg5bckoW7AzN-3YRVBSeEYvmFG8Q&s=10",
      alt: "Bosque nublado de la Reserva Buenaventura",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZA75dwdEQEVeX1NepTJjCiTJiKBiFS2LBjgZ5QlkyQg&s=10",
      alt: "Bosque Petrificado de Puyango",
    },
  ],

  touristSites: elOroPlaces,
};