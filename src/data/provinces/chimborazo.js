import { chimborazoPlaces } from "../places/chimborazo.js";

export const chimborazo = {
  id: "chimborazo",
  name: "Chimborazo",
  code: "06",

  region: "Sierra",
  capital: "Riobamba",

  area: "6.500,66 km²",
  population: "471.933 habitantes (Censo 2022)",

  description:
    "Chimborazo está ubicada en el centro de la región interandina del " +
    "Ecuador. Su territorio comprende volcanes, nevados, páramos, " +
    "humedales, lagunas altoandinas, valles agrícolas, matorrales " +
    "interandinos, bosques montanos y sectores orientales vinculados " +
    "con el Parque Nacional Sangay. La provincia posee una importante " +
    "presencia de comunidades indígenas Puruhá y un amplio patrimonio " +
    "cultural, religioso, arqueológico, ferroviario y comunitario.",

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
    "Volcán Chimborazo",
    "Reserva de Producción de Fauna Chimborazo",
    "Centro Histórico de Riobamba",
    "Estación del Ferrocarril de Riobamba",
    "Laguna de Colta",
    "Iglesia de Balbanera",
    "Guamote",
    "Alausí",
    "Nariz del Diablo",
    "Guano",
    "Lagunas de Atillo",
    "Parque Nacional Sangay",
    "Volcán El Altar",
    "Cerro Puñay",
    "Centro Turístico y Cultural Pucará Tambo",
  ],

  fact:
    "Debido a la forma de la Tierra, la cumbre del Chimborazo es uno " +
    "de los puntos de la superficie terrestre más alejados del centro " +
    "del planeta. El volcán constituye además la elevación más alta " +
    "del Ecuador y uno de sus principales símbolos naturales.",

  quickFacts: [
    "Chimborazo está ubicada en el centro de la Sierra ecuatoriana.",
    "Su capital es Riobamba.",
    "La provincia registró 471.933 habitantes en el Censo 2022.",
    "Su territorio provincial tiene aproximadamente 6.500,66 km².",
    "El Chimborazo es la montaña más alta del Ecuador.",
    "Parte del Parque Nacional Sangay se encuentra en la provincia.",
    "La cultura Puruhá constituye un componente central de su identidad.",
    "La provincia posee diez cantones.",
    "Guamote y Colta conservan importantes tradiciones comunitarias.",
    "Alausí mantiene un fuerte vínculo histórico con el ferrocarril ecuatoriano.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgN2GjTDzX7lRJXiGt5j53x_hlBam2Z9_Q5WaFt8PYEg&s=10",
      alt: "Volcán Chimborazo y paisaje de páramo",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdGxd6cuA3Tm3FJgNlF_2SR4dt-AEKUr79_u3zmTOalw&s=10",
      alt: "Centro histórico de Riobamba",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxPKXyO34Lc7092OJJBsA9I0IrMM-XA1SARHRdP24pSw&s=10",
      alt: "Laguna de Colta y paisaje andino",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVSNb6Wh53_82Hj3itZ9UNln1fgrDti9dPaYP46pFeNg&s=10",
      alt: "Lagunas de Atillo en el Parque Nacional Sangay",
    },
  ],

  touristSites: chimborazoPlaces,
};