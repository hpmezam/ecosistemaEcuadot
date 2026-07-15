import { lojaPlaces } from "../places/loja.js";

export const loja = {
  id: "loja",
  name: "Loja",
  code: "11",

  region: "Sierra",
  capital: "Loja",

  area: "11.065,59 km²",
  population: "485.421 habitantes (Censo 2022)",

  description:
    "Loja está ubicada en el sur del Ecuador y limita con Perú. Su extenso " +
    "territorio comprende valles interandinos, montañas, páramos, humedales, " +
    "bosques montanos, bosques nublados y amplias zonas de bosque seco " +
    "tumbesino. La provincia combina patrimonio natural con una identidad " +
    "cultural vinculada con la música, las artes, la religión, la producción " +
    "de café, las comunidades rurales y la cultura indígena Saraguro.",

  ecosystemIds: [
    "paramo",
    "wetlands",
    "mountain-forest",
    "cloud-forest",
    "inter-andean-scrub",
    "dry-forest",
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
    "Centro Histórico de Loja",
    "Puerta de la Ciudad",
    "Plaza de San Sebastián",
    "Parque Recreacional Jipiro",
    "Parque Eólico Villonaco",
    "Parque Nacional Podocarpus",
    "Vilcabamba",
    "Cerro Mandango",
    "Santuario Nacional de El Cisne",
    "Saraguro",
    "Cerro de Arcos",
    "Bosque de Guayacanes de Mangahurco",
    "Reserva Natural La Ceiba",
    "Bosque Petrificado de Puyango",
    "Parque Nacional Yacurí",
    "Laguna Negra de Yacurí",
    "Catacocha",
    "Cerro Ahuaca",
    "Macará",
    "Cascadas y paisajes naturales de Celica",
  ],

  fact:
    "Loja es la provincia más extensa de la Sierra ecuatoriana. Su territorio " +
    "se extiende desde páramos y bosques nublados hasta bosques secos " +
    "tumbesinos cercanos a la frontera con Perú, lo que produce una notable " +
    "diversidad de paisajes, especies y modalidades turísticas.",

  quickFacts: [
    "Loja está ubicada en el extremo sur de la Sierra ecuatoriana.",
    "Su capital provincial es la ciudad de Loja.",
    "Registró 485.421 habitantes en el Censo 2022.",
    "Su superficie aproximada es de 11.065,59 km².",
    "Es la provincia más extensa de la región Sierra.",
    "Está conformada por 16 cantones.",
    "La ciudad de Loja es reconocida por su actividad artística y musical.",
    "Vilcabamba es conocida como el Valle de la Longevidad.",
    "El Parque Nacional Podocarpus protege bosques montanos, páramos y gran diversidad de aves.",
    "El Parque Nacional Yacurí conserva lagunas y humedales altoandinos.",
    "Saraguro mantiene tradiciones del pueblo kichwa Saraguro.",
    "El Cisne constituye uno de los principales destinos religiosos del sur del país.",
    "Zapotillo conserva bosques secos y la floración estacional del guayacán.",
    "Puyango posee troncos petrificados y elementos de interés paleontológico.",
    "La producción de café constituye una parte importante de la identidad provincial.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaakAhMhaIF3GqWJd3oMkNRE9JFDkUjtJnAXCo4xDoMA&s=10",
      alt: "Centro urbano e histórico de Loja",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSszIVr4n9A1cL4KAKBt_pbcDmtY-l-ibV2tfqEjkjbA&s=10",
      alt: "Bosques y montañas del Parque Nacional Podocarpus",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsboZCo2uwgFSAgQqHgpOc_dAFgn5rdEr5ZN7rZotutg&s=10",
      alt: "Valle de Vilcabamba",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3bVzmtMGMWGPiITEtCyEAcOvUWQIk-NWbjItOgatGsw&s=10",
      alt: "Floración de guayacanes en Mangahurco",
    },
  ],

  touristSites: lojaPlaces,
};