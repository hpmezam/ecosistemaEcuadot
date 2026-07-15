import { azuay } from "./azuay.js";
import { bolivar } from "./bolivar.js";
import { canar } from "./canar.js";
import { carchi } from "./carchi.js";
import { chimborazo } from "./chimborazo.js";
import { cotopaxi } from "./cotopaxi.js";
import { elOro } from "./el-oro.js";
import { esmeraldas } from "./esmeraldas.js";
import { galapagos } from "./galapagos.js";
import { guayas } from "./guayas.js";
import { imbabura } from "./imbabura.js";
import { loja } from "./loja.js";
import { losRios } from "./los-rios.js";
import { manabi } from "./manabi.js";
import { moronaSantiago } from "./morona-santiago.js";
import { napo } from "./napo.js";
import { orellana } from "./orellana.js";
import { pastaza } from "./pastaza.js";
import { pichincha } from "./pichincha.js";
import { santaElena } from "./santa-elena.js";
import { santoDomingo } from "./santo-domingo.js";
import { sucumbios } from "./sucumbios.js";
import { tungurahua } from "./tungurahua.js";
import { zamoraChinchipe } from "./zamora-chinchipe.js";

export const PROVINCES = {
  azuay,
  bolivar,
  canar,
  carchi,
  chimborazo,
  cotopaxi,
  "el-oro": elOro,
  esmeraldas,
  galapagos,
  guayas,
  imbabura,
  loja,
  "los-rios": losRios,
  manabi,
  "morona-santiago": moronaSantiago,
  napo,
  orellana,
  pastaza,
  pichincha,
  "santa-elena": santaElena,
  "santo-domingo": santoDomingo,
  sucumbios,
  tungurahua,
  "zamora-chinchipe": zamoraChinchipe,
};

export const PROVINCE_LIST = Object.values(PROVINCES);

export function normalizeProvinceName(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

export function normalizeProvinceId(value = "") {
  return normalizeProvinceName(value).replace(/\s+/g, "-");
}

export function findProvinceByName(provinceName) {
  const normalizedName = normalizeProvinceName(provinceName);

  return (
    PROVINCE_LIST.find(
      (province) =>
        normalizeProvinceName(province.name) === normalizedName,
    ) ?? null
  );
}

export function findProvinceById(provinceId) {
  const normalizedId = normalizeProvinceId(provinceId);

  return (
    PROVINCE_LIST.find(
      (province) =>
        normalizeProvinceId(province.id) === normalizedId,
    ) ?? null
  );
}

export function findProvinceByCode(provinceCode) {
  const normalizedCode = String(provinceCode)
    .trim()
    .padStart(2, "0");

  return (
    PROVINCE_LIST.find(
      (province) => province.code === normalizedCode,
    ) ?? null
  );
}

export function findProvincesByRegion(region) {
  const normalizedRegion = normalizeProvinceName(region);

  return PROVINCE_LIST.filter(
    (province) =>
      normalizeProvinceName(province.region) === normalizedRegion,
  );
}

export function findProvincesByEcosystem(ecosystemId) {
  const normalizedEcosystemId =
    normalizeProvinceId(ecosystemId);

  return PROVINCE_LIST.filter((province) =>
    province.ecosystemIds.some(
      (currentEcosystemId) =>
        normalizeProvinceId(currentEcosystemId) ===
        normalizedEcosystemId,
    ),
  );
}

export function findProvincesByTourismType(tourismTypeId) {
  const normalizedTourismTypeId =
    normalizeProvinceId(tourismTypeId);

  return PROVINCE_LIST.filter((province) =>
    province.tourismTypeIds.some(
      (currentTourismTypeId) =>
        normalizeProvinceId(currentTourismTypeId) ===
        normalizedTourismTypeId,
    ),
  );
}