import { imbaburaPlaces } from "../places/imbabura.js";

export const imbabura = {
  id: "imbabura",
  name: "Imbabura",
  code: "10",

  region: "Sierra",
  capital: "Ibarra",

  area: "4.791,32 km²",
  population: "469.879 habitantes (Censo 2022)",

  description:
    "Imbabura está ubicada en el norte de la región interandina del " +
    "Ecuador. Su territorio reúne complejos volcánicos, lagos, lagunas, " +
    "páramos, humedales, valles secos, bosques montanos y bosques nublados " +
    "en las estribaciones occidentales. La provincia posee una amplia " +
    "diversidad indígena, afroecuatoriana y mestiza, expresada mediante " +
    "artesanías, textiles, música, gastronomía, mercados, fiestas y " +
    "emprendimientos comunitarios.",

  ecosystemIds: [
    "paramo",
    "wetlands",
    "mountain-forest",
    "cloud-forest",
    "inter-andean-scrub",
    "choco-forest",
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
    "Centro Histórico de Ibarra",
    "Laguna de Yahuarcocha",
    "Volcán Imbabura",
    "San Antonio de Ibarra",
    "Plaza de los Ponchos",
    "Cascada de Peguche",
    "Lago San Pablo",
    "Lagunas de Mojanda",
    "Cerro Fuya Fuya",
    "Laguna de Cuicocha",
    "Reserva Ecológica Cotacachi-Cayapas",
    "Santa Ana de Cotacachi",
    "Valle de Intag",
    "Atuntaqui",
    "Aguas Termales de Chachimbiro",
    "Comunidad y Hacienda Zuleta",
    "Valle del Chota",
    "Laguna de Puruhanta",
    "Pimampiro",
  ],

  fact:
    "Imbabura forma parte de la Red Mundial de Geoparques de la UNESCO. " +
    "Su territorio contiene al menos trece centros volcánicos, numerosos " +
    "lagos y lagunas, cascadas, fallas geológicas y una diversidad cultural " +
    "estrechamente relacionada con el paisaje.",

  quickFacts: [
    "Imbabura está ubicada en el norte de la Sierra ecuatoriana.",
    "Su capital provincial es Ibarra.",
    "La provincia registró 469.879 habitantes en el Censo 2022.",
    "Su superficie oficial aproximada es de 4.791,32 km².",
    "Está formada por seis cantones.",
    "Es reconocida como Geoparque Mundial de la UNESCO.",
    "La provincia reúne complejos volcánicos como Imbabura, Mojanda y Cotacachi–Cuicocha.",
    "Cuicocha es una laguna ubicada dentro de una caldera volcánica.",
    "Otavalo es reconocido internacionalmente por su mercado artesanal.",
    "Cotacachi destaca por la producción artesanal de artículos de cuero.",
    "Atuntaqui posee una importante tradición textil.",
    "El Valle del Chota conserva expresiones culturales afroecuatorianas.",
    "Intag posee bosques nublados, ríos, cascadas y proyectos comunitarios.",
    "Yahuarcocha, San Pablo, Cuicocha, Mojanda y Puruhanta forman parte de su patrimonio lacustre.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI6wysUAi3fuWgJemwqnOaLPqrM02yDVx18xN2rNpQIg&s=10",
      alt: "Laguna de Cuicocha y sus islotes",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhl2xfjR127yQNjNuMrZvJIJBcD2sgNn8KltGPKGrcSA&s=10",
      alt: "Artesanías de la Plaza de los Ponchos de Otavalo",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTafNehU8WwgR51K80mvq3G3WWF2lJoAUP3dp2DH04pcg&s=10",
      alt: "Laguna de Yahuarcocha en Ibarra",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3oUL_V8zr3KmhuzApQKY5FxWT9ELbchYbhSvjfBQ9kA&s=10",
      alt: "Cascada de Peguche",
    },
  ],

  touristSites: imbaburaPlaces,
};