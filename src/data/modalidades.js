export const TOURISM_TYPES = [
  {
    id: "ecoturismo",
    name: "Ecoturismo",
    icon: "🌿",
  },
  {
    id: "turismo-comunitario",
    name: "Turismo comunitario",
    icon: "👥",
  },
  {
    id: "turismo-aventura",
    name: "Turismo de aventura",
    icon: "🚵",
  },
  {
    id: "turismo-cultural",
    name: "Turismo cultural",
    icon: "🏛️",
  },
  {
    id: "turismo-cientifico",
    name: "Turismo científico",
    icon: "🔬",
  },
  {
    id: "observacion-aves",
    name: "Observación de aves",
    icon: "🦜",
  },
  {
    id: "senderismo",
    name: "Senderismo",
    icon: "🥾",
  },
  {
    id: "montanismo",
    name: "Montañismo",
    icon: "🏔️",
  },
  {
    id: "turismo-playa",
    name: "Turismo de playa",
    icon: "🏖️",
  },
];

export function findTourismTypeById(tourismId) {
  return TOURISM_TYPES.find(
    (tourismType) => tourismType.id === tourismId,
  );
}