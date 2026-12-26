export type ProjectTemplateId =
  | "steel-warehouse"
  | "steel-workshop"
  | "village-house"
  | "canopy-shed";

export type RoofType = "gable" | "monopitch" | "flat";

export type CladdingMaterial =
  | "sandwich-panel"
  | "corrugated-steel"
  | "concrete"
  | "stone"
  | "wood";

export type WallSide = "front" | "back" | "left" | "right";

export type OpeningKind = "sectional-door" | "door" | "window" | "strip-window";

export type StudioViewMode = "3d" | "2d" | "split";

export type StudioTheme = "blueprint" | "paper";

export type CameraPreset = "iso" | "front" | "side" | "top" | "interior";

export type StructureOpening = {
  id: string;
  side: WallSide;
  kind: OpeningKind;
  /** Offset along wall from center in meters (positive = right/back). */
  offset: number;
  width: number;
  height: number;
  sillHeight: number;
};

export type StudioConfig = {
  templateId: ProjectTemplateId;
  /** Width along X axis in meters (span of portal frame). */
  width: number;
  /** Length along Z axis in meters (building depth). */
  length: number;
  /** Eave height in meters. */
  eaveHeight: number;
  /** Roof slope in degrees (0 for flat). */
  roofSlope: number;
  /** Number of structural bays along length (frames = bayCount + 1). */
  bayCount: number;
  roofType: RoofType;
  wallCladding: CladdingMaterial;
  roofColor: string;
  wallColor: string;
  frameColor: string;
  /** 0 = pure steel skeleton (x-ray), 1 = full exterior cladding. */
  claddingOpacity: number;
  /** Sun azimuth/elevation progression (0..100). */
  sunProgress: number;
  /** Structural extras. */
  showDimensions: boolean;
  hasTrussRoof: boolean;
  hasSkylight: boolean;
  hasMezzanine: boolean;
  hasCraneBeam: boolean;
  hasCanopy: boolean;
  openings: StructureOpening[];
};

export type StudioMetrics = {
  footprintArea: number;
  roofArea: number;
  netWallArea: number;
  perimeter: number;
  ridgeHeight: number;
  frameCount: number;
  baySpacing: number;
  columnCount: number;
  footingCount: number;
  estimatedSteelTons: number;
  openingCount: number;
};

export type MaterialSwatch = {
  id: string;
  hex: string;
  label: { tr: string; en: string };
};
