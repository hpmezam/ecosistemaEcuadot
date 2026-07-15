import { bolivarPlaces } from "../places/bolivar.js";

export const bolivar = {
  id: "bolivar",
  name: "Bolívar",
  code: "02",

  region: "Sierra",
  capital: "Guaranda",

  area: "3.945,38 km²",
  population: "199.078 habitantes (Censo 2022)",

  description:
    "Bolívar se encuentra en la zona central del Ecuador, principalmente " +
    "en la región interandina y en las estribaciones occidentales de la " +
    "cordillera de los Andes. Su territorio presenta páramos, humedales, " +
    "valles interandinos, bosques montanos y zonas de transición hacia " +
    "ambientes subtropicales. La provincia se distingue por sus paisajes " +
    "rurales, comunidades agrícolas, celebraciones tradicionales y " +
    "emprendimientos de economía comunitaria.",

  ecosystemIds: [
    "paramo",
    "wetlands",
    "mountain-forest",
    "cloud-forest",
    "inter-andean-scrub",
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
    "Centro Histórico de Guaranda",
    "Salinas de Guaranda",
    "Lagunas Las Cochas",
    "Cruz del Arenal",
    "Reserva de Producción de Fauna Chimborazo",
    "Cascada de Ishpingo",
    "Bosque de Peña Blanca",
    "Balzapamba",
    "Santuario de Lourdes",
    "Carnaval de Guaranda",
  ],

  fact:
    "El Carnaval de Guaranda es conocido como la Fiesta Mayor de la " +
    "ciudad y constituye una de las celebraciones tradicionales más " +
    "representativas del Ecuador. Durante esta festividad se desarrollan " +
    "comparsas, música, bailes, gastronomía y encuentros comunitarios.",

  quickFacts: [
    "Bolívar está ubicada en la zona central del Ecuador.",
    "Su capital provincial es Guaranda.",
    "La provincia registró 199.078 habitantes en el Censo 2022.",
    "Una proporción importante de su población vive en zonas rurales.",
    "Su territorio se extiende desde páramos hasta zonas subtropicales.",
    "Salinas de Guaranda es reconocida por sus emprendimientos comunitarios.",
    "El Carnaval de Guaranda es una de sus expresiones culturales más conocidas.",
    "Parte de la Reserva de Producción de Fauna Chimborazo se vincula con la provincia.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-qb4kpqgmyRA3MYjbZkyfV4YbsaOG_RL2yH-2qvxHWQ&s=10",
      alt: "Vista urbana de Guaranda",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm48WA-vaUU-JzcqTQ4IWgIV-VxqmdtnEpabUzrb-UPw&s=10",
      alt: "Paisaje y comunidad de Salinas de Guaranda",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUlhBrpq4c3G0YHkt1EjSd0wRp-leCleDlQCa7RnO-OA&s=10",
      alt: "Lagunas Las Cochas",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfETS0_HZeLLIuT9DQW62AktyPU8tWeFCJOmQhtWVbzQ&s=10",
      alt: "Celebración del Carnaval de Guaranda",
    },
  ],

  touristSites: bolivarPlaces,
};