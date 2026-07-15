import { pichinchaPlaces } from "../places/pichincha.js";

export const pichincha = {
  id: "pichincha",
  name: "Pichincha",
  code: "17",

  region: "Sierra",
  capital: "Quito",

  area: "9.494 km²",
  population: "3,2 millones aprox.",

  description:
    "Provincia ubicada en el norte de la Sierra ecuatoriana. " +
    "Presenta paisajes que van desde valles interandinos hasta " +
    "bosques montanos, bosques nublados y ecosistemas de páramo.",

  ecosystemIds: [
    "paramo",
    "mountain-forest",
    "cloud-forest",
    "inter-andean-scrub",
  ],

  tourismTypeIds: [
    "turismo-cultural",
    "ecoturismo",
    "senderismo",
    "montanismo",
    "observacion-aves",
    "turismo-aventura",
  ],

  highlightedPlaces: [
    "Centro Histórico de Quito",
    "Ciudad Mitad del Mundo",
    "Mindo",
    "Reserva Geobotánica Pululahua",
    "Reserva de Producción de Fauna Cayambe-Coca",
    "Volcán Rucu Pichincha",
  ],

  fact:
    "Pichincha reúne destinos culturales y naturales. " +
    "Desde Quito se puede acceder a volcanes, reservas, " +
    "bosques nublados y áreas de gran diversidad biológica.",

  images: [
   {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfGCpy4yfiEDx4WrjuJntwNC0myaCzR3vsfPAS-5Z18Q&s=10",
        alt: "Centro Histórico de Quito",
      },
      {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEJuZcrM79qb1fqEIkpAgnJgc78lXfEFpLLIuHNX99oA&s=10",
        alt: "Bosque nublado de Mindo",
      },
      {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjIwsle-z_QEV9VxYaaEe1L6vSSgN0PRlrIDm2-2VEUw&s=10",
        alt: "Reserva Geobotánica Pululahua",
      },
      {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTRnIKvMx3k-L8FLZRt5Yb8tfI2wtZk99TZLj4InemyQ&s=10",
        alt: "Volcán Rucu Pichincha",
      },
  ],

  touristSites: pichinchaPlaces,
};