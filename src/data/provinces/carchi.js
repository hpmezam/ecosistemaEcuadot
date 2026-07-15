import { carchiPlaces } from "../places/carchi.js";

export const carchi = {
  id: "carchi",
  name: "Carchi",
  code: "04",

  region: "Sierra",
  capital: "Tulcán",

  area: "3.783,19 km²",
  population: "172.828 habitantes (Censo 2022)",

  description:
    "Carchi se encuentra en el extremo norte de la región Sierra " +
    "del Ecuador y limita con Colombia. Su territorio comprende " +
    "páramos, humedales altoandinos, bosques montanos, valles " +
    "interandinos y bosques húmedos en las estribaciones occidentales. " +
    "La provincia se distingue por sus paisajes de frailejones, " +
    "lagunas, volcanes, comunidades rurales y patrimonio cultural.",

  ecosystemIds: [
    "paramo",
    "wetlands",
    "mountain-forest",
    "cloud-forest",
    "inter-andean-scrub",
    "choco-forest",
  ],

  tourismTypeIds: [
    "ecoturismo",
    "turismo-cultural",
    "turismo-comunitario",
    "turismo-aventura",
    "turismo-cientifico",
    "observacion-aves",
    "senderismo",
    "montanismo",
  ],

  highlightedPlaces: [
    "Cementerio Municipal José María Azael Franco",
    "Reserva Ecológica El Ángel",
    "Lagunas de El Voladero",
    "Bosque de Polylepis",
    "Santuario de la Gruta de la Paz",
    "Volcán Chiles",
    "Aguas Termales de Aguas Hediondas",
    "Ciudad de San Gabriel",
    "Laguna del Salado",
    "Territorio y Reserva Awá",
  ],

  fact:
    "La Reserva Ecológica El Ángel protege uno de los paisajes de " +
    "frailejones más representativos del Ecuador. Sus páramos y " +
    "humedales funcionan como zonas de almacenamiento y regulación " +
    "del agua para poblaciones y actividades productivas de Carchi.",

  quickFacts: [
    "Carchi es la provincia más septentrional de la Sierra ecuatoriana.",
    "Su capital es Tulcán, ciudad situada cerca de la frontera con Colombia.",
    "Según el Censo 2022, la provincia tiene 172.828 habitantes.",
    "La Reserva Ecológica El Ángel protege páramos, humedales y frailejones.",
    "El volcán Chiles forma parte del paisaje fronterizo entre Ecuador y Colombia.",
    "El Cementerio de Tulcán es reconocido por sus esculturas ornamentales en ciprés.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT90eYbbKaejYQ1v1hBhYJNVSUs2FulD8lvZ_P1MsPNiQ&s=10",
      alt: "Esculturas de ciprés del Cementerio de Tulcán",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS58QOILqHljcN7OvMIU3oUWW2Q9AO2G4_YTFjg-H8gwg&s=10",
      alt: "Frailejones de la Reserva Ecológica El Ángel",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvl2_pr7mKNeNxhY-kA5HKk4ariHPVIGkfmxxikxgduw&s=10",
      alt: "Lagunas de El Voladero",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_BRxcBhsm5qaWsasFzoAqJBZ5jOfnRzdbnFza1UQ2TA&s=10",
      alt: "Santuario de la Gruta de la Paz",
    },
  ],

  touristSites: carchiPlaces,
};