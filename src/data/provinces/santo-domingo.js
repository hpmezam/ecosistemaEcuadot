import { santoDomingoPlaces } from "../places/santo-domingo.js";

export const santoDomingo = {
  id: "santo-domingo",
  name: "Santo Domingo de los Tsáchilas",
  code: "23",

  region: "Costa",
  capital: "Santo Domingo",

  area: "3.770,08 km²",
  population: "492.969 habitantes (Censo 2022)",

  description:
    "Santo Domingo de los Tsáchilas está ubicada en el centro norte del " +
    "Ecuador, en una zona de transición entre la región Costa y las " +
    "estribaciones occidentales de los Andes. Su territorio reúne bosques " +
    "húmedos tropicales, bosques montanos, ríos, cascadas, valles agrícolas " +
    "y una elevada diversidad de flora y fauna. La provincia ocupa una " +
    "posición estratégica en la conexión vial entre la Sierra y la Costa. " +
    "También constituye el territorio ancestral de la nacionalidad tsáchila, " +
    "que conserva su idioma tsa'fiki, medicina tradicional, gastronomía, " +
    "música, danza, pintura corporal y conocimientos relacionados con el bosque.",

  ecosystemIds: [
    "tropical-rainforest",
    "cloud-forest",
    "mountain-forest",
    "wetlands",
    "rivers",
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
    "Santo Domingo",
    "Parque Zaracay",
    "Catedral El Buen Pastor",
    "Cerro Bombolí",
    "Santuario de la Virgen del Cisne de Bombolí",
    "Jardín Botánico Padre Julio Marrero",
    "Parque de la Juventud y la Familia",
    "Monumento al Colono",
    "Comunidad Tsáchila Chigüilpe",
    "Comunidad Tsáchila Mushily",
    "Comunidad Tsáchila Congoma Grande",
    "Comunidad Tsáchila Otongo Mapalí",
    "San Gabriel del Baba",
    "Río Baba",
    "Valle Hermoso",
    "Río Blanco",
    "Alluriquín",
    "Río Toachi",
    "Cascadas de Alluriquín",
    "Cascadas Las Rocas",
    "El Esfuerzo",
    "Cascadas de Polanco",
    "Bosque Protector La Perla",
    "La Concordia",
    "Reserva Ecológica Bombolí",
    "Bosque Protector Toachi Pilatón",
  ],

  fact:
    "La provincia recibe su nombre de la nacionalidad tsáchila, cuyo término " +
    "puede interpretarse como verdadera gente. Sus comunidades conservan " +
    "el idioma tsa'fiki y celebran el Kasama, festividad que representa " +
    "el inicio de un nuevo año o nuevo amanecer.",

  quickFacts: [
    "Santo Domingo de los Tsáchilas está ubicada entre la Costa y las estribaciones occidentales de los Andes.",
    "Su capital provincial es Santo Domingo.",
    "La provincia registró 492.969 habitantes en el Censo 2022.",
    "Su superficie aproximada es de 3.770,08 km².",
    "Está formada por dos cantones.",
    "Sus cantones son Santo Domingo y La Concordia.",
    "La provincia fue creada el 6 de noviembre de 2007.",
    "Santo Domingo es uno de los principales centros comerciales y de transporte del Ecuador.",
    "La provincia conecta importantes rutas entre Quito, Esmeraldas, Manabí, Los Ríos y Guayas.",
    "La nacionalidad tsáchila constituye uno de los principales referentes culturales de la provincia.",
    "El idioma tradicional de la nacionalidad tsáchila es el tsa'fiki.",
    "El achiote se utiliza tradicionalmente en la pintura y cuidado del cabello de los hombres tsáchilas.",
    "El Kasama representa para los tsáchilas el inicio de un nuevo año.",
    "La medicina ancestral tsáchila utiliza plantas y conocimientos transmitidos entre generaciones.",
    "El Cerro Bombolí conserva remanentes de bosque húmedo cerca de la ciudad.",
    "El río Toachi es utilizado en diferentes sectores para actividades de aventura.",
    "Alluriquín es conocida por sus ríos, cascadas, paisajes y producción de dulces.",
    "El Esfuerzo posee cascadas, senderos y espacios de turismo rural.",
    "San Gabriel del Baba es conocido por sus balnearios y paisajes fluviales.",
    "Valle Hermoso reúne ríos, fincas, bosques y actividades de turismo rural.",
    "El Bosque Protector La Perla conserva bosque húmedo tropical en el cantón La Concordia.",
    "La provincia posee condiciones favorables para observación de aves y fotografía de naturaleza.",
    "Entre las actividades de aventura se encuentran rafting, kayak, tubing, canyoning y senderismo.",
    "La gastronomía tsáchila incluye preparaciones con plátano, yuca, pescado, carne y productos del bosque.",
    "El pandado es una preparación tradicional asociada con la cultura tsáchila.",
    "La provincia tiene una importante producción agrícola, ganadera y comercial.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlZsbLTl9f2GJtTexHiT2l4kAVQ6ItUGGz5S69KFrK9g&s=10",
      alt: "Integrantes de la nacionalidad tsáchila",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWqNTiu7fRbNhMTc3Qq93ZHTBPaT-6WMbLrhvKm-H_JQ&s=10",
      alt: "Paisaje natural del Cerro Bombolí",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2bDV39GAq6pvmWADa0d4DdrI_YARAGIljttRbcazlRA&s=10",
      alt: "Río Toachi en Santo Domingo de los Tsáchilas",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5rHzRL5A7X45EGzvgHmxhkF-4iGcfwMLuNJZmEpAv_w&s=10",
      alt: "Bosque Protector La Perla",
    },
  ],

  touristSites: santoDomingoPlaces,
};