export const ECOSYSTEMS = {
  amazonianRainforest: {
    id: "amazonian-rainforest",
    name: "Bosque Húmedo Tropical Amazónico",
    color: "#287d3c",
  },

  chocoForest: {
    id: "choco-forest",
    name: "Bosque Húmedo del Chocó",
    color: "#599b3c",
  },

  dryForest: {
    id: "dry-forest",
    name: "Bosque Seco Tropical",
    color: "#bf9930",
  },

  mountainForest: {
    id: "mountain-forest",
    name: "Bosque Montano",
    color: "#b7643c",
  },

  cloudForest: {
    id: "cloud-forest",
    name: "Bosque Nublado",
    color: "#7557a3",
  },

  paramo: {
    id: "paramo",
    name: "Páramo",
    color: "#8d719d",
  },

  interAndeanScrub: {
    id: "inter-andean-scrub",
    name: "Matorral Interandino",
    color: "#b49b80",
  },

  mangrove: {
    id: "mangrove",
    name: "Manglar",
    color: "#e9bf20",
  },

  wetlands: {
    id: "wetlands",
    name: "Humedales",
    color: "#6f64cd",
  },

  marineCoastal: {
    id: "marine-coastal",
    name: "Ecosistemas Marino-Costeros",
    color: "#397abc",
  },

  insular: {
    id: "insular",
    name: "Ecosistemas Insulares de Galápagos",
    color: "#5899ba",
  },

  glacial: {
    id: "glacial",
    name: "Zonas Glaciares y Nivales",
    color: "#9fd3e5",
  },
};

export const ECOSYSTEM_LIST = Object.values(ECOSYSTEMS);

export function findEcosystemById(ecosystemId) {
  return ECOSYSTEM_LIST.find(
    (ecosystem) => ecosystem.id === ecosystemId,
  );
}