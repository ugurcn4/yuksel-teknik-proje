import type { MaterialSwatch, ProjectTemplateId, StudioConfig } from "./types";

export type TemplateMeta = {
  id: ProjectTemplateId;
  label: { tr: string; en: string };
  subtitle: { tr: string; en: string };
  badge: { tr: string; en: string };
  config: StudioConfig;
};

export const roofSwatches: MaterialSwatch[] = [
  { id: "anthracite", hex: "#2F353A", label: { tr: "Antrasit RAL 7016", en: "Anthracite RAL 7016" } },
  { id: "forest", hex: "#2B6449", label: { tr: "Orman Yeşili", en: "Forest Green" } },
  { id: "zinc", hex: "#767E85", label: { tr: "Galvaniz Gri", en: "Galvanized Grey" } },
  { id: "terracotta", hex: "#8B4A3A", label: { tr: "Kiremit Tonu", en: "Terracotta" } },
  { id: "dark-bronze", hex: "#433C35", label: { tr: "Koyu Bronz", en: "Dark Bronze" } },
];

export const wallSwatches: MaterialSwatch[] = [
  { id: "light-grey", hex: "#D5D7D6", label: { tr: "Açık Gri RAL 9002", en: "Off-White RAL 9002" } },
  { id: "concrete-tone", hex: "#B9BCB8", label: { tr: "Ham Beton", en: "Raw Concrete" } },
  { id: "warm-stone", hex: "#C8C1B4", label: { tr: "Doğal Taş", en: "Natural Stone" } },
  { id: "slate-panel", hex: "#50585E", label: { tr: "Füme Panel", en: "Slate Panel" } },
  { id: "cedar-wood", hex: "#9E7854", label: { tr: "Sıcak Ahşap", en: "Warm Timber" } },
];

export const frameSwatches: MaterialSwatch[] = [
  { id: "oxide-grey", hex: "#384148", label: { tr: "Astar Gri", en: "Primer Grey" } },
  { id: "steel-green", hex: "#2B6449", label: { tr: "Endüstriyel Yeşil", en: "Industrial Green" } },
  { id: "red-oxide", hex: "#7E352B", label: { tr: "Oksit Kırmızı", en: "Red Oxide" } },
  { id: "galv-silver", hex: "#9DA4AA", label: { tr: "Galvaniz Çelik", en: "Galvanized Steel" } },
];

export const studioTemplates: TemplateMeta[] = [
  {
    id: "steel-warehouse",
    label: { tr: "Çelik Depo / Hangar", en: "Steel Warehouse" },
    subtitle: { tr: "18×30 m · Çift eğim portal aks", en: "18×30 m · Gable portal frame" },
    badge: { tr: "Önerilen", en: "Featured" },
    config: {
      templateId: "steel-warehouse",
      width: 18,
      length: 30,
      eaveHeight: 6.5,
      roofSlope: 12,
      bayCount: 5,
      roofType: "gable",
      wallCladding: "sandwich-panel",
      roofColor: "#2F353A",
      wallColor: "#D5D7D6",
      frameColor: "#384148",
      claddingOpacity: 0.72,
      sunProgress: 38,
      showDimensions: true,
      hasTrussRoof: true,
      hasSkylight: true,
      hasMezzanine: false,
      hasCraneBeam: true,
      hasCanopy: false,
      openings: [
        { id: "wh-sd-1", side: "front", kind: "sectional-door", offset: -3.2, width: 4.5, height: 4.5, sillHeight: 0 },
        { id: "wh-sd-2", side: "front", kind: "sectional-door", offset: 3.2, width: 4.5, height: 4.5, sillHeight: 0 },
        { id: "wh-pd-1", side: "front", kind: "door", offset: 7.4, width: 1.1, height: 2.2, sillHeight: 0 },
        { id: "wh-sw-1", side: "right", kind: "strip-window", offset: -6, width: 8, height: 1.4, sillHeight: 4.2 },
        { id: "wh-sw-2", side: "right", kind: "strip-window", offset: 6, width: 8, height: 1.4, sillHeight: 4.2 },
        { id: "wh-sw-3", side: "left", kind: "strip-window", offset: -6, width: 8, height: 1.4, sillHeight: 4.2 },
        { id: "wh-sw-4", side: "left", kind: "strip-window", offset: 6, width: 8, height: 1.4, sillHeight: 4.2 },
      ],
    },
  },
  {
    id: "steel-workshop",
    label: { tr: "Atölye / Üretim Holü", en: "Workshop / Hall" },
    subtitle: { tr: "14×24 m · Asma kat + vinç kirişi", en: "14×24 m · Mezzanine + crane beam" },
    badge: { tr: "Çelik", en: "Steel" },
    config: {
      templateId: "steel-workshop",
      width: 14,
      length: 24,
      eaveHeight: 7,
      roofSlope: 10,
      bayCount: 4,
      roofType: "monopitch",
      wallCladding: "corrugated-steel",
      roofColor: "#2B6449",
      wallColor: "#50585E",
      frameColor: "#2B6449",
      claddingOpacity: 0.65,
      sunProgress: 50,
      showDimensions: true,
      hasTrussRoof: true,
      hasSkylight: true,
      hasMezzanine: true,
      hasCraneBeam: true,
      hasCanopy: true,
      openings: [
        { id: "ws-sd-1", side: "front", kind: "sectional-door", offset: 2.2, width: 4.8, height: 4.8, sillHeight: 0 },
        { id: "ws-pd-1", side: "front", kind: "door", offset: -4.2, width: 1.2, height: 2.2, sillHeight: 0 },
        { id: "ws-w-1", side: "front", kind: "window", offset: -4.2, width: 3.4, height: 1.6, sillHeight: 3.8 },
        { id: "ws-sw-1", side: "right", kind: "strip-window", offset: 0, width: 14, height: 1.5, sillHeight: 4.4 },
        { id: "ws-sw-2", side: "left", kind: "strip-window", offset: 0, width: 14, height: 1.5, sillHeight: 4.4 },
      ],
    },
  },
  {
    id: "village-house",
    label: { tr: "Köy Evi / Hafif Çelik", en: "Country House" },
    subtitle: { tr: "10×12 m · Verandalı konut taslağı", en: "10×12 m · Residence with veranda" },
    badge: { tr: "Konut", en: "Residential" },
    config: {
      templateId: "village-house",
      width: 10,
      length: 12,
      eaveHeight: 3.2,
      roofSlope: 22,
      bayCount: 3,
      roofType: "gable",
      wallCladding: "stone",
      roofColor: "#8B4A3A",
      wallColor: "#C8C1B4",
      frameColor: "#433C35",
      claddingOpacity: 1,
      sunProgress: 32,
      showDimensions: true,
      hasTrussRoof: false,
      hasSkylight: false,
      hasMezzanine: false,
      hasCraneBeam: false,
      hasCanopy: true,
      openings: [
        { id: "vh-d-1", side: "front", kind: "door", offset: 0, width: 1.2, height: 2.2, sillHeight: 0 },
        { id: "vh-w-1", side: "front", kind: "window", offset: -2.8, width: 1.8, height: 1.4, sillHeight: 0.85 },
        { id: "vh-w-2", side: "front", kind: "window", offset: 2.8, width: 1.8, height: 1.4, sillHeight: 0.85 },
        { id: "vh-w-3", side: "right", kind: "window", offset: -2.2, width: 1.6, height: 1.4, sillHeight: 0.85 },
        { id: "vh-w-4", side: "right", kind: "window", offset: 2.2, width: 1.6, height: 1.4, sillHeight: 0.85 },
        { id: "vh-w-5", side: "back", kind: "window", offset: 0, width: 2.2, height: 1.4, sillHeight: 0.85 },
      ],
    },
  },
  {
    id: "canopy-shed",
    label: { tr: "Çatı / Sundurma", en: "Canopy / Shed" },
    subtitle: { tr: "10×18 m · Açık çelik makaslı gölgelik", en: "10×18 m · Open steel truss canopy" },
    badge: { tr: "Açık", en: "Open" },
    config: {
      templateId: "canopy-shed",
      width: 10,
      length: 18,
      eaveHeight: 4.5,
      roofSlope: 11,
      bayCount: 4,
      roofType: "gable",
      wallCladding: "corrugated-steel",
      roofColor: "#2F353A",
      wallColor: "#D5D7D6",
      frameColor: "#7E352B",
      claddingOpacity: 0,
      sunProgress: 44,
      showDimensions: true,
      hasTrussRoof: true,
      hasSkylight: true,
      hasMezzanine: false,
      hasCraneBeam: false,
      hasCanopy: false,
      openings: [],
    },
  },
];

export function getTemplateConfig(id: ProjectTemplateId): StudioConfig {
  const found = studioTemplates.find((tpl) => tpl.id === id) ?? studioTemplates[0];
  return structuredClone(found.config);
}
