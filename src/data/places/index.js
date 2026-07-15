import { azuayPlaces } from "./azuay.js";
import { bolivarPlaces } from "./bolivar.js";
import { canarPlaces } from "./canar.js";
import { carchiPlaces } from "./carchi.js";
import { chimborazoPlaces } from "./chimborazo.js";
import { cotopaxiPlaces } from "./cotopaxi.js";
import { elOroPlaces } from "./el-oro.js";
import { esmeraldasPlaces } from "./esmeraldas.js";
import { galapagosPlaces } from "./galapagos.js";
import { guayasPlaces } from "./guayas.js";
import { imbaburaPlaces } from "./imbabura.js";
import { lojaPlaces } from "./loja.js";
import { losRiosPlaces } from "./los-rios.js";
import { manabiPlaces } from "./manabi.js";
import { moronaSantiagoPlaces } from "./morona-santiago.js";
import { napoPlaces } from "./napo.js";
import { orellanaPlaces } from "./orellana.js";
import { pastazaPlaces } from "./pastaza.js";
import { pichinchaPlaces } from "./pichincha.js";
import { santaElenaPlaces } from "./santa-elena.js";
import { santoDomingoPlaces } from "./santo-domingo.js";
import { sucumbiosPlaces } from "./sucumbios.js";
import { tungurahuaPlaces } from "./tungurahua.js";
import { zamoraChinchipePlaces } from "./zamora-chinchipe.js";

export {
  azuayPlaces,
  bolivarPlaces,
  canarPlaces,
  carchiPlaces,
  chimborazoPlaces,
  cotopaxiPlaces,
  elOroPlaces,
  esmeraldasPlaces,
  galapagosPlaces,
  guayasPlaces,
  imbaburaPlaces,
  lojaPlaces,
  losRiosPlaces,
  manabiPlaces,
  moronaSantiagoPlaces,
  napoPlaces,
  orellanaPlaces,
  pastazaPlaces,
  pichinchaPlaces,
  santaElenaPlaces,
  santoDomingoPlaces,
  sucumbiosPlaces,
  tungurahuaPlaces,
  zamoraChinchipePlaces,
};

export const PLACES = {
  azuay: azuayPlaces,
  bolivar: bolivarPlaces,
  canar: canarPlaces,
  carchi: carchiPlaces,
  chimborazo: chimborazoPlaces,
  cotopaxi: cotopaxiPlaces,
  "el-oro": elOroPlaces,
  esmeraldas: esmeraldasPlaces,
  galapagos: galapagosPlaces,
  guayas: guayasPlaces,
  imbabura: imbaburaPlaces,
  loja: lojaPlaces,
  "los-rios": losRiosPlaces,
  manabi: manabiPlaces,
  "morona-santiago": moronaSantiagoPlaces,
  napo: napoPlaces,
  orellana: orellanaPlaces,
  pastaza: pastazaPlaces,
  pichincha: pichinchaPlaces,
  "santa-elena": santaElenaPlaces,
  "santo-domingo": santoDomingoPlaces,
  sucumbios: sucumbiosPlaces,
  tungurahua: tungurahuaPlaces,
  "zamora-chinchipe": zamoraChinchipePlaces,
};

export const PLACE_LIST = Object.values(PLACES).flat();

export function findPlacesByProvince(provinceId) {
  const normalizedProvinceId = normalizeIdentifier(provinceId);

  return PLACES[normalizedProvinceId] ?? [];
}

export function findPlaceById(placeId) {
  const normalizedPlaceId = normalizeIdentifier(placeId);

  return (
    PLACE_LIST.find(
      (place) =>
        normalizeIdentifier(place.id) === normalizedPlaceId,
    ) ?? null
  );
}

export function findPlacesByTourismType(tourismTypeId) {
  const normalizedTourismTypeId =
    normalizeIdentifier(tourismTypeId);

  return PLACE_LIST.filter((place) =>
    place.tourismTypeIds.some(
      (currentTourismTypeId) =>
        normalizeIdentifier(currentTourismTypeId) ===
        normalizedTourismTypeId,
    ),
  );
}

function normalizeIdentifier(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}