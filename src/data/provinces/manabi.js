import { manabiPlaces } from "../places/manabi.js";

export const manabi = {
  id: "manabi",
  name: "Manabí",
  code: "13",

  region: "Costa",
  capital: "Portoviejo",

  area: "19.516,6 km²",
  population: "1.592.840 habitantes (Censo 2022)",

  description:
    "Manabí está ubicada en la región Costa del Ecuador y posee una " +
    "extensa franja litoral frente al océano Pacífico. Su territorio " +
    "comprende playas, bahías, acantilados, estuarios, manglares, " +
    "humedales, bosques secos, bosques húmedos, montañas, ríos y zonas " +
    "agrícolas. La provincia mantiene una fuerte identidad pesquera, " +
    "montuvia, artesanal, arqueológica y gastronómica.",

  ecosystemIds: [
    "marine-coastal",
    "mangrove",
    "wetlands",
    "dry-forest",
    "mountain-forest",
    "cloud-forest",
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
    "montanismo",
  ],

  highlightedPlaces: [
    "Centro urbano de Portoviejo",
    "Cerro Jaboncillo",
    "Playa de Crucita",
    "Manta",
    "Playa El Murciélago",
    "Playa de San Lorenzo",
    "Montecristi",
    "Cerro Montecristi",
    "Puerto López",
    "Parque Nacional Machalilla",
    "Playa Los Frailes",
    "Isla de la Plata",
    "Comunidad Agua Blanca",
    "Ayampe",
    "Bahía de Caráquez",
    "Refugio de Vida Silvestre Isla Corazón y Fragatas",
    "Humedal La Segua",
    "Playa de Canoa",
    "Jama",
    "Pedernales",
    "Cojimíes",
    "Jipijapa",
    "Cascadas y bosques de Manabí interior",
  ],

  fact:
    "Manabí posee aproximadamente 350 kilómetros de costa. En una misma " +
    "provincia se encuentran playas, estuarios, manglares, bosques secos, " +
    "bosques húmedos, montañas y áreas marinas protegidas, lo que permite " +
    "desarrollar numerosas modalidades de turismo.",

  quickFacts: [
    "Manabí está ubicada en la región Costa del Ecuador.",
    "Su capital provincial es Portoviejo.",
    "Registró 1.592.840 habitantes en el Censo 2022.",
    "Es la tercera provincia más poblada del Ecuador.",
    "Su superficie censal aproximada es de 19.516,6 km².",
    "Está conformada por 22 cantones.",
    "Posee aproximadamente 350 kilómetros de playas.",
    "Manta es uno de los principales puertos y centros urbanos del país.",
    "Puerto López es un punto de acceso al Parque Nacional Machalilla.",
    "Los Frailes es una playa protegida rodeada por bosque seco.",
    "La Isla de la Plata alberga aves marinas y ecosistemas submarinos.",
    "La Segua es un humedal de importancia internacional.",
    "La cultura montuvia forma parte esencial de la identidad provincial.",
    "Montecristi es reconocido por la elaboración de sombreros de paja toquilla.",
    "Jipijapa mantiene una importante tradición cafetalera.",
    "La gastronomía manabita utiliza productos como maní, plátano, yuca, pescado y mariscos.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtfpOywC-vIlRXZbzsx82voWBpiX7JqI1xCFrSFmQKzQ&s=10",
      alt: "Paisaje del Parque Nacional Machalilla",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAqD-KVhdzS_ZMNjWdJ-_jZLEHVM9nZ9iJ0_4l6IllzQ&s=10",
      alt: "Playa Los Frailes",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU9iUvDRSJYi3pyb0PU-4sPufw1C4_RPt3lFuaw0sL5g&s=10",
      alt: "Paisaje urbano y artesanal de Montecristi",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtP-E8nw08opv5OEmNv1sDMN1D-6CW0kQXEm5YKL21tA&s=10",
      alt: "Manglares del Refugio Isla Corazón y Fragatas",
    },
  ],

  touristSites: manabiPlaces,
};