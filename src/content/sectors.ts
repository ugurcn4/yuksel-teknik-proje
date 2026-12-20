import type { Localized } from "@/i18n/config";
import type { PhotoKey } from "@/content/media";

/** Temporary data. Mirrors the planned Sanity `sector` schema. */
export type SectorKey = "infrastructure" | "residential" | "industrial" | "commercial";

export type Sector = {
  key: SectorKey;
  name: Localized;
  work: Localized;
  photo: PhotoKey;
};

export const sectors: Sector[] = [
  {
    key: "infrastructure",
    name: { tr: "Altyapı ve enerji", en: "Infrastructure and energy" },
    work: {
      tr: "Yüksek gerilim trafo merkezleri, şalt sahaları, zemin iyileştirme ve saha altyapısı",
      en: "High-voltage substations, switchyards, ground improvement and site infrastructure",
    },
    photo: "saltSahasi1",
  },
  {
    key: "residential",
    name: { tr: "Konut", en: "Residential" },
    work: {
      tr: "Konut blokları, karma kullanımlı yapılar, toplu konut",
      en: "Apartment blocks, mixed-use buildings, housing estates",
    },
    photo: "residentialCorner",
  },
  {
    key: "industrial",
    name: { tr: "Endüstriyel tesisler", en: "Industrial facilities" },
    work: {
      tr: "Fabrikalar, depolama tesisleri, enerji ve proses yapıları",
      en: "Factories, storage facilities, energy and process structures",
    },
    photo: "factoryComplex",
  },
  {
    key: "commercial",
    name: { tr: "Ticari ve kamu yapıları", en: "Commercial and public buildings" },
    work: {
      tr: "Ofisler, alışveriş yapıları, eğitim ve sağlık binaları",
      en: "Offices, retail buildings, education and healthcare buildings",
    },
    photo: "officeTower",
  },
];

export function sectorName(key: SectorKey): Localized {
  return sectors.find((s) => s.key === key)!.name;
}
