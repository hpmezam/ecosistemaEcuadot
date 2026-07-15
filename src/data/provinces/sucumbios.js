import { sucumbiosPlaces } from "../places/sucumbios.js";

export const sucumbios = {
  id: "sucumbios",
  name: "Sucumbíos",
  code: "21",

  region: "Amazonía",
  capital: "Nueva Loja",

  area: "18.084,42 km²",
  population: "155.662 habitantes (Censo 2022)",

  description:
    "Sucumbíos está ubicada en el extremo nororiental del Ecuador, junto " +
    "a las fronteras con Colombia y Perú. Su territorio se extiende desde " +
    "los páramos y bosques montanos de las estribaciones orientales de los " +
    "Andes hasta las extensas llanuras de la cuenca amazónica. La provincia " +
    "reúne grandes ríos, lagunas, humedales, bosques inundables, bosques de " +
    "tierra firme, cascadas y áreas protegidas de extraordinaria diversidad " +
    "biológica. También conserva territorios y expresiones culturales de " +
    "nacionalidades indígenas como la cofán, siona, secoya, kichwa y shuar, " +
    "cuyos conocimientos tradicionales están estrechamente relacionados con " +
    "los ríos y el bosque amazónico.",

  ecosystemIds: [
    "amazon-rainforest",
    "cloud-forest",
    "mountain-forest",
    "paramo",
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
    "montanismo",
  ],

  highlightedPlaces: [
    "Nueva Loja",
    "Parque Ecológico Nueva Loja",
    "Laguna Julio Marín",
    "Río Aguarico",
    "Reserva de Producción de Fauna Cuyabeno",
    "Laguna Grande de Cuyabeno",
    "Puente del Río Cuyabeno",
    "Comunidad Siona Puerto Bolívar",
    "Comunidad Cofán Zábalo",
    "Río Cuyabeno",
    "Puerto El Carmen de Putumayo",
    "Río Putumayo",
    "Cascales",
    "Comunidad Cofán Chandía Na'en",
    "Lumbaquí",
    "Volcán El Reventador",
    "Reserva Ecológica Cofán Bermejo",
    "La Bonita",
    "Cascada La Sofía",
    "Shushufindi",
    "Reserva Biológica Limoncocha",
    "Laguna de Limoncocha",
    "Comunidad Shuar Yamanunka",
    "Laguna de Pañacocha",
    "Río San Miguel",
  ],

  fact:
    "Sucumbíos reúne en una sola provincia ecosistemas altoandinos y " +
    "amazónicos. En su territorio se encuentran la Reserva de Producción " +
    "de Fauna Cuyabeno, la Reserva Biológica Limoncocha, la Reserva " +
    "Ecológica Cofán Bermejo y sectores vinculados con el volcán El " +
    "Reventador y la cordillera Oriental.",

  quickFacts: [
    "Sucumbíos está ubicada en el extremo nororiental del Ecuador.",
    "Su capital provincial es Nueva Loja, conocida también como Lago Agrio.",
    "La provincia registró 155.662 habitantes en el Censo 2022.",
    "Su superficie aproximada es de 18.084,42 km².",
    "Está formada por siete cantones.",
    "Sus cantones son Lago Agrio, Cascales, Cuyabeno, Gonzalo Pizarro, Putumayo, Shushufindi y Sucumbíos.",
    "La provincia fue creada el 13 de febrero de 1989.",
    "Limita internacionalmente con Colombia y Perú.",
    "El río Aguarico constituye uno de sus principales ejes hidrográficos.",
    "El río Putumayo forma parte de la frontera entre Ecuador y Colombia.",
    "La Reserva de Producción de Fauna Cuyabeno protege lagunas, ríos, bosques y humedales amazónicos.",
    "Laguna Grande es uno de los lugares más conocidos de la Reserva de Cuyabeno.",
    "Cuyabeno es reconocido por sus recorridos en canoa y observación de fauna.",
    "En sus ecosistemas habitan delfines de río, caimanes, monos, anacondas y numerosas aves.",
    "La Reserva Biológica Limoncocha protege una laguna y extensos humedales amazónicos.",
    "La provincia incluye territorios ancestrales cofán, siona, secoya, kichwa y shuar.",
    "Las comunidades indígenas conservan conocimientos sobre plantas medicinales y manejo del bosque.",
    "El volcán El Reventador se encuentra en la zona andino-amazónica occidental.",
    "La Reserva Ecológica Cofán Bermejo protege bosques montanos y nacimientos de agua.",
    "La Bonita está ubicada en una zona de bosques montanos y clima más templado.",
    "Nueva Loja es el principal centro urbano, administrativo y comercial de la provincia.",
    "Shushufindi es uno de los cantones con mayor actividad productiva de Sucumbíos.",
    "Puerto El Carmen es una población fronteriza situada junto al río Putumayo.",
    "La gastronomía tradicional incluye maito, pescado de río, yuca, plátano y chicha de yuca.",
    "El turismo provincial incluye navegación, senderismo, observación de aves y turismo comunitario.",
    "Sucumbíos conecta ambientes de páramo, bosque nublado y selva amazónica baja.",
  ],

  images: [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFEfQS0aFCOfOcZVTrxm1kkpmdriqJiT3lk4Z8pQV_DA&s=10",
      alt: "Bosque inundable de la Reserva de Cuyabeno",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9-RYV3GLF4Hnmycnv0aHM2ekO57b05jGQMSGUJkiaJQ&s=10",
      alt: "Laguna Grande de Cuyabeno al atardecer",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo2mTz6Vth7Wb2ff9d7vS3huv1GYR6szFre8nZx1-K1g&s=10",
      alt: "Río Aguarico en la provincia de Sucumbíos",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7GTqGS0cujvDhqNhIE4kVdsq9XggM0N_iiONDFSHY6g&s=10",
      alt: "Laguna de la Reserva Biológica Limoncocha",
    },
  ],

  touristSites: sucumbiosPlaces,
};