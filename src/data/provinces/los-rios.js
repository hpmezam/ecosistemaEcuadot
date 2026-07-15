import { losRiosPlaces } from "../places/los-rios.js";

export const losRios = {
  id: "los-rios",
  name: "Los Ríos",
  code: "12",

  region: "Costa",
  capital: "Babahoyo",

  area: "7.238,25 km²",
  population: "898.652 habitantes (Censo 2022)",

  description:
    "Los Ríos está ubicada en la región Costa del Ecuador y forma parte " +
    "de la extensa cuenca hidrográfica del río Guayas. Su territorio está " +
    "atravesado por numerosos ríos, esteros, lagunas y zonas inundables. " +
    "La provincia presenta humedales, remanentes de bosque tropical, " +
    "bosques estacionales, áreas agrícolas y sectores de transición hacia " +
    "las estribaciones occidentales de los Andes. Su identidad está " +
    "estrechamente relacionada con la cultura montuvia, la navegación " +
    "fluvial y la producción de cacao, banano, arroz, maíz y otros cultivos.",

  ecosystemIds: [
    "wetlands",
    "dry-forest",
    "mountain-forest",
    "cloud-forest",
  ],

  tourismTypeIds: [
    "turismo-cultural",
    "turismo-comunitario",
    "ecoturismo",
    "turismo-aventura",
    "turismo-cientifico",
    "observacion-aves",
    "senderismo",
  ],

  highlightedPlaces: [
    "Malecón de Babahoyo",
    "Río Babahoyo",
    "Casa de Olmedo",
    "Cerro Cacharí",
    "Humedal Abras de Mantequilla",
    "Vinces",
    "Malecón de Vinces",
    "Estación Biológica y Bosque Jauneche",
    "Quevedo",
    "Río Quevedo",
    "Montalvo",
    "Ventanas",
    "Valencia",
    "Buena Fe",
    "Mocache",
    "Baba",
    "Rodeos y cabalgatas montuvias",
    "Puebloviejo",
    "Palenque",
    "Quinsaloma",
  ],

  fact:
    "Los Ríos recibe su nombre por la extensa red fluvial que atraviesa " +
    "su territorio. Los ríos, esteros, lagunas y humedales han influido " +
    "en la agricultura, el transporte, la alimentación, los asentamientos " +
    "humanos y las tradiciones de la provincia.",

  quickFacts: [
    "Los Ríos está ubicada en la región Costa del Ecuador.",
    "Su capital provincial es Babahoyo.",
    "La provincia registró 898.652 habitantes en el Censo 2022.",
    "Su superficie aproximada es de 7.238,25 km².",
    "Está conformada por 13 cantones.",
    "Los ríos Babahoyo, Quevedo, Vinces y Catarama forman parte de su red hidrográfica.",
    "Abras de Mantequilla es uno de sus principales sistemas de humedales.",
    "Babahoyo y Quevedo son sus mayores centros urbanos y comerciales.",
    "La provincia posee una fuerte tradición agrícola y montuvia.",
    "El cacao, banano, arroz, maíz y palma forman parte de su economía rural.",
    "Vinces posee una historia vinculada con el cacao y la navegación fluvial.",
    "Jauneche conserva remanentes de bosque tropical de interés científico.",
    "Los rodeos y cabalgatas son expresiones culturales representativas.",
    "La gastronomía incluye preparaciones con verde, yuca, pescado de río y productos agrícolas.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJYHb17KyKwOAaYgq_Q1P0sfqpkrx-fdyZcBsLKf3hnQ&s=10",
      alt: "Río y paisaje urbano de Babahoyo",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk2-7XGv4GUL5QOgQBbyFDw7PE1R9gxYYden41L1CNkA&s=10",
      alt: "Humedal Abras de Mantequilla",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDYpwNJOBWgleqveVjanLRyKlylNOFtp0Wd1Q8whLUHQ&s=10",
      alt: "Paisaje fluvial y urbano de Vinces",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh4Kr8hFD-xMHoZp4k0yWfc6pkOmJUMc66lntXYaczZw&s=10",
      alt: "Manifestación de la cultura montuvia de Los Ríos",
    },
  ],

  touristSites: losRiosPlaces,
};