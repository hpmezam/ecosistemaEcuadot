import { napoPlaces } from "../places/napo.js";

export const napo = {
  id: "napo",
  name: "Napo",
  code: "15",

  region: "Amazonía",
  capital: "Tena",

  area: "12.542,22 km²",
  population: "131.675 habitantes (Censo 2022)",

  description:
    "Napo está ubicada en el centro norte de la región amazónica del " +
    "Ecuador. Su territorio se extiende desde los páramos y bosques " +
    "montanos de la cordillera Oriental de los Andes hasta los bosques " +
    "húmedos tropicales de la cuenca amazónica. La provincia reúne ríos, " +
    "cascadas, cavernas, aguas termales, volcanes, áreas protegidas y una " +
    "extraordinaria diversidad biológica. También conserva una importante " +
    "presencia de comunidades kichwa amazónicas, cuyos conocimientos, " +
    "gastronomía, artesanías y formas de relación con la selva forman parte " +
    "fundamental de la identidad provincial.",

  ecosystemIds: [
    "amazon-rainforest",
    "cloud-forest",
    "mountain-forest",
    "paramo",
    "wetlands",
    "rivers",
  ],

  tourismTypeIds: [
    "ecoturismo",
    "turismo-aventura",
    "turismo-comunitario",
    "turismo-cultural",
    "turismo-cientifico",
    "observacion-aves",
    "senderismo",
    "montanismo",
  ],

  highlightedPlaces: [
    "Tena",
    "Parque Amazónico La Isla",
    "Puerto Misahuallí",
    "Río Jatunyacu",
    "Río Napo",
    "Cavernas de Jumandy",
    "Archidona",
    "Comunidad Kichwa Rukullakta",
    "Parque Nacional Sumaco Napo-Galeras",
    "Reserva Biológica Colonso Chalupas",
    "Baeza",
    "Cascada de San Rafael",
    "Cascada Mágica",
    "El Chaco",
    "Papallacta",
    "Termas de Papallacta",
    "Reserva Ecológica Antisana",
    "Laguna de Papallacta",
    "Carlos Julio Arosemena Tola",
  ],

  fact:
    "Napo conecta ecosistemas de alta montaña, páramo, bosque nublado y " +
    "selva amazónica. En su territorio se encuentran espacios protegidos " +
    "como el Parque Nacional Sumaco Napo-Galeras, la Reserva Biológica " +
    "Colonso Chalupas y sectores de la Reserva Ecológica Antisana.",

  quickFacts: [
    "Napo está ubicada en el centro norte de la Amazonía ecuatoriana.",
    "Su capital provincial es Tena.",
    "La provincia registró 131.675 habitantes en el Censo 2022.",
    "Su superficie oficial aproximada es de 12.542,22 km².",
    "Está formada por cinco cantones.",
    "Sus cantones son Tena, Archidona, Quijos, El Chaco y Carlos Julio Arosemena Tola.",
    "Tena es uno de los principales centros turísticos de la Amazonía ecuatoriana.",
    "El río Napo forma parte de la gran cuenca hidrográfica amazónica.",
    "El Jatunyacu es conocido por actividades de rafting y kayak.",
    "Puerto Misahuallí es un punto de acceso a recorridos fluviales y experiencias amazónicas.",
    "Las Cavernas de Jumandy poseen formaciones rocosas y cursos de agua subterráneos.",
    "Baeza conserva arquitectura tradicional y paisajes de bosque montano.",
    "Papallacta es reconocida por sus aguas termales y ambientes altoandinos.",
    "El Parque Nacional Sumaco Napo-Galeras protege bosques montanos y amazónicos.",
    "La Reserva Biológica Colonso Chalupas protege fuentes de agua y ecosistemas de alta biodiversidad.",
    "En la provincia habitan comunidades kichwa amazónicas.",
    "El maito, la chicha de yuca y otros alimentos amazónicos forman parte de su gastronomía tradicional.",
    "Napo posee condiciones adecuadas para observación de aves, senderismo, turismo comunitario y deportes de río.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzUN7Bd1_GCGe8zgE8PX6TXHFOW4Igr56CCUiCYErOrg&s=10",
      alt: "Puerto Misahuallí y el río Napo",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPdd6qGgrp8-OTlpcX1gAm4ArAVJZpLTTReRwCFcm7UA&s=10",
      alt: "Interior de las Cavernas de Jumandy",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXSD8OV1kMfhvCjW3eF9LSmCq7ofsA18rOtgZ5Vs42Nw&s=10",
      alt: "Río Jatunyacu en la provincia de Napo",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOWdTctZt2oy2jtH7e52m3URsmLr-Kh0rROrUYj5TCnA&s=10",
      alt: "Paisaje andino de Papallacta",
    },
  ],

  touristSites: napoPlaces,
};