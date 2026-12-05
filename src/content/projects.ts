import type { Localized } from "@/i18n/config";
import type { PhotoKey } from "@/content/media";
import type { SectorKey } from "@/content/sectors";

/** Temporary data. Mirrors the planned Sanity `project` schema; replace with CMS queries. */
export type Project = {
  slug: string;
  title: Localized;
  sector: SectorKey;
  scope: Localized;
  client: Localized;
  location: Localized;
  status: Localized;
  photo: PhotoKey;
  /** Aspect ratio used in the project index grid. */
  frame: "wide" | "portrait" | "landscape";
};

const placeholder = { tr: "Yer tutucu", en: "Placeholder" } satisfies Localized;
const sample = { tr: "Örnek proje", en: "Sample project" } satisfies Localized;

export const flagshipProject: Project = {
  slug: "motorway-viaduct",
  title: { tr: "Otoyol viyadüğü (örnek)", en: "Motorway viaduct (sample)" },
  sector: "infrastructure",
  scope: { tr: "Tasarım ve yapım", en: "Design and construction" },
  client: placeholder,
  location: placeholder,
  status: sample,
  photo: "viaductPiers",
  frame: "wide",
};

export const featuredProjects: Project[] = [
  {
    slug: "motorway-interchange",
    title: { tr: "Çok katlı otoyol kavşağı (örnek)", en: "Multi-level motorway interchange (sample)" },
    sector: "infrastructure",
    scope: { tr: "Köprülü kavşak ve bağlantı yolları", en: "Grade-separated junction and link roads" },
    client: placeholder,
    location: placeholder,
    status: sample,
    photo: "interchangeAerial",
    frame: "wide",
  },
  {
    slug: "residential-block",
    title: { tr: "Kademeli balkonlu konut bloğu (örnek)", en: "Residential block with stepped balconies (sample)" },
    sector: "residential",
    scope: { tr: "Betonarme taşıyıcı sistem ve cephe", en: "Reinforced concrete structure and facade" },
    client: placeholder,
    location: placeholder,
    status: sample,
    photo: "residentialBalconies",
    frame: "portrait",
  },
  {
    slug: "process-plant",
    title: { tr: "Proses tesisi altyapısı (örnek)", en: "Process plant infrastructure (sample)" },
    sector: "industrial",
    scope: { tr: "Temeller, boru köprüleri ve saha yolları", en: "Foundations, pipe racks and site roads" },
    client: placeholder,
    location: placeholder,
    status: sample,
    photo: "industrialAerial",
    frame: "landscape",
  },
  {
    slug: "office-building",
    title: { tr: "Ofis ve ticaret yapısı (örnek)", en: "Office and retail building (sample)" },
    sector: "commercial",
    scope: { tr: "Yapım ve cephe uygulaması", en: "Construction and facade installation" },
    client: placeholder,
    location: placeholder,
    status: sample,
    photo: "commercialFacade",
    frame: "portrait",
  },
  {
    slug: "dam-powerhouse",
    title: { tr: "Baraj ve santral yapıları (örnek)", en: "Dam and powerhouse structures (sample)" },
    sector: "infrastructure",
    scope: { tr: "Dolusavak ve santral binası", en: "Spillway and powerhouse building" },
    client: placeholder,
    location: placeholder,
    status: sample,
    photo: "damReservoir",
    frame: "wide",
  },
];
