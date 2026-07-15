import { canarPlaces } from "../places/canar.js";

export const canar = {
  id: "canar",
  name: "Cañar",
  code: "03",

  region: "Sierra",
  capital: "Azogues",

  area: "3.908 km²",
  population: "227.578 habitantes (Censo 2022)",

  description:
    "Cañar está ubicada en el sur de la región interandina del Ecuador. " +
    "Su territorio comprende valles agrícolas, montañas, páramos, " +
    "humedales altoandinos, bosques montanos y sectores de transición " +
    "hacia las estribaciones orientales y occidentales. La provincia " +
    "posee un destacado patrimonio cañari e inca, comunidades rurales, " +
    "sitios arqueológicos, caminos ancestrales y tradiciones religiosas.",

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
    "Complejo Arqueológico Ingapirca",
    "Complejo Arqueológico de Cojitambo",
    "Centro Histórico de Azogues",
    "Santuario de la Virgen de la Nube",
    "Santuario de la Virgen del Rocío",
    "Laguna de Culebrillas",
    "Baños del Inca de Coyoctor",
    "Tramo Achupallas–Ingapirca del Qhapaq Ñan",
    "Aguas Termales de Guapán",
    "Bosques Andinos de Dudas y Mazar",
  ],

  fact:
    "Ingapirca conserva el conjunto arquitectónico inca mejor preservado " +
    "del Ecuador, aunque el sitio también evidencia la presencia y la " +
    "continuidad cultural del pueblo cañari. Parte del patrimonio provincial " +
    "se relaciona además con el Qhapaq Ñan o Sistema Vial Andino.",

  quickFacts: [
    "Cañar está ubicada en el sur de la Sierra ecuatoriana.",
    "Su capital provincial es Azogues.",
    "La provincia tiene siete cantones.",
    "Registró 227.578 habitantes en el Censo 2022.",
    "Ingapirca es uno de los sitios arqueológicos más importantes del Ecuador.",
    "El pueblo cañari constituye una parte fundamental de su identidad cultural.",
    "El Qhapaq Ñan atraviesa sectores arqueológicos y comunitarios de la provincia.",
    "Sus paisajes incluyen páramos, lagunas, bosques montanos y valles agrícolas.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfzsEP-xwPtcSuuGdXyqKzJ1jtGaTjsIYW7wZF1E2IXw&s=10",
      alt: "Complejo Arqueológico Ingapirca",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9LITzQbnr_Hl_ViR-TY8kKgzEDuQnpWuGFKSAZfZlwA&s=10",
      alt: "Cerro y Complejo Arqueológico de Cojitambo",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5mJNoYTVEaKJGUT1tNadXTOXX2VtBn3ugQxNktJA7pg&s=10",
      alt: "Laguna de Culebrillas y paisaje de páramo",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrgOS0r6rOZYXDh1XtkgLbUuv86Etv5yX8UZeXXFHG4g&s=10",
      alt: "Santuario de la Virgen del Rocío en Biblián",
    },
  ],

  touristSites: canarPlaces,
};