import { pastazaPlaces } from "../places/pastaza.js";

export const pastaza = {
  id: "pastaza",
  name: "Pastaza",
  code: "16",

  region: "Amazonía",
  capital: "Puyo",

  area: "29.647,01 km²",
  population: "111.915 habitantes (Censo 2022)",

  description:
    "Pastaza está ubicada en el centro de la región amazónica del " +
    "Ecuador. Es la provincia más extensa del país y su territorio reúne " +
    "bosques húmedos tropicales, bosques montanos, grandes ríos, cascadas, " +
    "miradores, humedales y extensas zonas de selva con una notable " +
    "diversidad biológica. La provincia conserva una importante riqueza " +
    "cultural representada por pueblos y nacionalidades indígenas como " +
    "los kichwa, shuar, achuar, waorani, zápara, shiwiar y andwa. " +
    "Sus comunidades mantienen conocimientos ancestrales, artesanías, " +
    "gastronomía, medicina tradicional y formas de relación sostenible " +
    "con el bosque amazónico.",

  ecosystemIds: [
    "amazon-rainforest",
    "cloud-forest",
    "mountain-forest",
    "wetlands",
    "rivers",
    "flooded-forest",
    "terra-firme-forest",
  ],

  tourismTypeIds: [
    "ecoturismo",
    "turismo-comunitario",
    "turismo-cultural",
    "turismo-aventura",
    "turismo-cientifico",
    "observacion-aves",
    "senderismo",
  ],

  highlightedPlaces: [
    "Puyo",
    "Malecón Boayaku Puyu",
    "Parque Etnobotánico Omaere",
    "Paseo Turístico del Río Puyo",
    "Parque Acuático Morete Puyu",
    "Jardín Botánico Las Orquídeas",
    "Zoorefugio Tarqui",
    "Comunidad Kichwa Kotococha",
    "Comunidad Kichwa Indichuris",
    "Cascada Hola Vida",
    "Cascada Las Lajas",
    "Cascada Kilo",
    "Mera",
    "Mirador Mira Mera",
    "Shell",
    "Río Pindo Grande",
    "Parque Nacional Llanganates",
    "Santa Clara",
    "Cascada de Llandia",
    "Río Piatúa",
    "Arajuno",
    "Comunidad Shuar Shuar Washints",
    "Canelos",
    "Sarayaku",
    "Parque Nacional Yasuní",
    "Río Pastaza",
    "Río Bobonaza",
    "Río Curaray",
  ],

  fact:
    "Pastaza reúne una de las mayores diversidades culturales de la " +
    "Amazonía ecuatoriana. En su territorio habitan siete nacionalidades " +
    "indígenas y se conservan extensas áreas de bosque conectadas con los " +
    "parques nacionales Llanganates y Yasuní.",

  quickFacts: [
    "Pastaza está ubicada en el centro de la Amazonía ecuatoriana.",
    "Su capital provincial es Puyo.",
    "La provincia registró 111.915 habitantes en el Censo 2022.",
    "Su superficie aproximada es de 29.647,01 km².",
    "Es la provincia territorialmente más extensa del Ecuador.",
    "Está formada por cuatro cantones.",
    "Sus cantones son Pastaza, Mera, Santa Clara y Arajuno.",
    "Puyo es el principal centro urbano, administrativo y comercial de la provincia.",
    "El río Pastaza forma parte de la gran cuenca hidrográfica del Amazonas.",
    "Los ríos Bobonaza, Curaray, Puyo, Pindo y Piatúa atraviesan diferentes sectores de la provincia.",
    "Pastaza conserva bosques húmedos tropicales, bosques montanos y humedales amazónicos.",
    "En la provincia habitan siete nacionalidades indígenas.",
    "Entre ellas se encuentran las nacionalidades kichwa, shuar, achuar, waorani, zápara, shiwiar y andwa.",
    "Las artesanías amazónicas se elaboran con madera, fibras, semillas, cerámica y otros materiales naturales.",
    "Las figuras talladas y pintadas en madera de balsa son representativas de Pastaza.",
    "La gastronomía tradicional incluye maito, pescado de río, yuca, plátano y chicha de yuca.",
    "Mera es conocida por sus paisajes, miradores, ríos y cercanía con bosques montanos.",
    "Shell posee importancia histórica por su desarrollo relacionado con la aviación amazónica.",
    "El río Piatúa es reconocido por sus aguas transparentes y paisajes naturales.",
    "El Parque Nacional Llanganates protege ecosistemas andinos y amazónicos.",
    "Parte del Parque Nacional Yasuní se encuentra dentro del territorio de Pastaza.",
    "La provincia ofrece turismo comunitario, observación de aves, senderismo y deportes de río.",
    "Las comunidades amazónicas conservan conocimientos de medicina tradicional y uso de plantas.",
    "Pastaza constituye un corredor natural entre los Andes y la Amazonía baja.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4i5mvqdC8VM48qpBapMxcFMN3V7tntPR_NcJv6vW9og&s=10",
      alt: "Ciudad de Puyo y paisaje amazónico",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQsuV2Ji_T3wQAyEw33WDGofXmeqVOcgceYIV06fHShw&s=10",
      alt: "Cascada Hola Vida rodeada de bosque amazónico",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDRb-C-SGLRNWk9_V30mE7EPX-E8LxIiZ_G2VAOv2sEQ&s=10",
      alt: "Aguas transparentes del río Piatúa",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtjm3cyws_EZ0Vwf9JIPbf6p_MDdZlGpaUa3ne0RsLmg&s=10",
      alt: "Comunidad indígena de la provincia de Pastaza",
    },
  ],

  touristSites: pastazaPlaces,
};