import { moronaSantiagoPlaces } from "../places/morona-santiago.js";

export const moronaSantiago = {
  id: "morona-santiago",
  name: "Morona Santiago",
  code: "14",

  region: "Amazonía",
  capital: "Macas",

  area: "24.004,41 km²",
  population: "192.508 habitantes (Censo 2022)",

  description:
    "Morona Santiago está ubicada en el centro-sur de la Amazonía " +
    "ecuatoriana. Su territorio se extiende desde las cumbres, páramos " +
    "y bosques montanos de la cordillera oriental hasta amplias zonas " +
    "de bosque húmedo tropical, ríos y cordilleras subandinas. La provincia " +
    "posee una elevada biodiversidad y una importante presencia de pueblos " +
    "y nacionalidades indígenas, especialmente Shuar y Achuar.",

  ecosystemIds: [
    "amazonian-rainforest",
    "mountain-forest",
    "cloud-forest",
    "paramo",
    "wetlands",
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
    "Centro urbano de Macas",
    "Santuario Nacional Purísima de Macas",
    "Museo Municipal de Macas",
    "Mirador El Quilamo",
    "Río Upano",
    "Balneario del río Jimbitono",
    "Cascada Yantsa",
    "Laguna Kakáram",
    "Parque Nacional Sangay",
    "Volcán Sangay",
    "Cordillera del Kutukú",
    "Logroño de los Caballeros",
    "Cascadas Kintia Panki",
    "Sucúa",
    "Gualaquiza",
    "Palora",
    "Santiago de Méndez",
    "Limón Indanza",
    "Experiencias comunitarias Shuar y Achuar",
  ],

  fact:
    "Morona Santiago es una de las provincias más extensas del Ecuador. " +
    "Su relieve conecta los Andes orientales con la llanura amazónica, " +
    "por lo que dentro de su territorio existen volcanes, páramos, " +
    "bosques nublados, cordilleras subandinas, selva tropical y grandes ríos.",

  quickFacts: [
    "Morona Santiago está ubicada en el centro-sur de la Amazonía ecuatoriana.",
    "Su capital provincial es Macas.",
    "Registró 192.508 habitantes en el Censo 2022.",
    "Su superficie aproximada es de 24.004,41 km².",
    "Es la segunda provincia más extensa del Ecuador.",
    "Está conformada por 12 cantones.",
    "Los pueblos Shuar y Achuar forman una parte esencial de su identidad cultural.",
    "El Parque Nacional Sangay se extiende sobre parte del territorio provincial.",
    "El volcán Sangay alcanza aproximadamente 5.230 metros de altitud.",
    "La cordillera del Kutukú posee bosques y formaciones geológicas subandinas.",
    "El río Upano es uno de los principales elementos naturales del entorno de Macas.",
    "Gualaquiza fue reconocida como Pueblo Mágico por su patrimonio natural y cultural.",
    "La gastronomía incluye productos amazónicos y preparaciones como el ayampaco.",
    "La artesanía Shuar emplea semillas, fibras vegetales, mullos y otros materiales naturales.",
    "La provincia contiene bosques amazónicos, bosques montanos, páramos y humedales.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlCoyrGOsnO1vH0vcJe4NDChC3GoM4XZwUC7uTrmvYjQ&s=10",
      alt: "Paisaje urbano y natural de Macas",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKhbvjAGvxYtlkqs-XXzK4VFvykFqtSIQXAfnxL632Ig&s=10",
      alt: "Río Upano y bosque amazónico",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWgcVpI2E1a0FGIr-lD34hLqE2BYEPEyXF67ZYGMN6HQ&s=10",
      alt: "Volcán Sangay y paisaje del parque nacional",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpvvtJWCmBoPkp0vrfsmlZGrCGp86zi8K_9Dy5YtaFCA&s=10",
      alt: "Manifestación cultural y artesanal del pueblo Shuar",
    },
  ],

  touristSites: moronaSantiagoPlaces,
};