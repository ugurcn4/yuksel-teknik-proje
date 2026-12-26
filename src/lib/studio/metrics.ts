import type { StudioConfig, StudioMetrics } from "./types";

export function getRidgeHeight(config: StudioConfig): number {
  if (config.roofType === "flat") return config.eaveHeight + 0.35;
  const slopeRad = (config.roofSlope * Math.PI) / 180;
  if (config.roofType === "monopitch") {
    return config.eaveHeight + Math.tan(slopeRad) * config.width;
  }
  return config.eaveHeight + Math.tan(slopeRad) * (config.width / 2);
}

export function calculateStudioMetrics(config: StudioConfig): StudioMetrics {
  const overhangX = config.hasCanopy ? 0.55 : 0.45;
  const overhangZ = config.hasCanopy ? 2.4 : 0.45;

  const footprintArea = config.width * config.length;
  const perimeter = 2 * (config.width + config.length);
  const ridgeHeight = getRidgeHeight(config);
  const slopeRad = config.roofType === "flat" ? 0 : (config.roofSlope * Math.PI) / 180;
  const slopeFactor = config.roofType === "flat" ? 1 : 1 / Math.cos(slopeRad);
  const roofArea = (config.width + overhangX * 2) * (config.length + overhangZ) * slopeFactor;

  const frameCount = Math.max(2, config.bayCount + 1);
  const baySpacing = config.length / config.bayCount;
  const columnCount = frameCount * 2 + (config.width >= 16 && config.templateId === "steel-warehouse" ? 0 : 0);
  const footingCount = columnCount + (config.hasCanopy ? 2 : 0);

  const openingArea = config.openings.reduce((sum, op) => sum + op.width * op.height, 0);
  const grossWallArea =
    config.claddingOpacity <= 0.02
      ? 0
      : 2 * config.length * config.eaveHeight +
        2 * config.width * ((config.eaveHeight + ridgeHeight) / 2);
  const netWallArea = Math.max(0, grossWallArea - openingArea);

  // Indicative conceptual steel tonnage (kg/m²) based on typical light-to-heavy industrial spans.
  const baseKgPerM2 =
    config.templateId === "canopy-shed"
      ? 24
      : config.templateId === "village-house"
        ? 30
        : 36 + Math.max(0, config.width - 12) * 1.15;
  const heightFactor = 1 + Math.max(0, config.eaveHeight - 5) * 0.045;
  const trussFactor = config.hasTrussRoof ? 1.08 : 1;
  const craneFactor = config.hasCraneBeam ? 1.18 : 1;
  const mezzFactor = config.hasMezzanine ? 1.16 : 1;
  const estimatedSteelTons =
    (footprintArea * baseKgPerM2 * heightFactor * trussFactor * craneFactor * mezzFactor) / 1000;

  return {
    footprintArea: round1(footprintArea),
    roofArea: round1(roofArea),
    netWallArea: round1(netWallArea),
    perimeter: round1(perimeter),
    ridgeHeight: round1(ridgeHeight),
    frameCount,
    baySpacing: round1(baySpacing),
    columnCount,
    footingCount,
    estimatedSteelTons: round1(estimatedSteelTons),
    openingCount: config.openings.length,
  };
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function buildInquiryMessage(
  config: StudioConfig,
  metrics: StudioMetrics,
  templateLabel: string,
  locale: "tr" | "en",
): string {
  const roofLabels = {
    tr: { gable: "Beşik Çatı", monopitch: "Tek Eğim", flat: "Düz / Teras" },
    en: { gable: "Gable Roof", monopitch: "Mono-pitch", flat: "Flat Roof" },
  };
  const claddingLabels = {
    tr: {
      "sandwich-panel": "Sandviç Panel",
      "corrugated-steel": "Trapez Sac",
      concrete: "Betonarme",
      stone: "Doğal Taş",
      wood: "Ahşap Kaplama",
    },
    en: {
      "sandwich-panel": "Sandwich Panel",
      "corrugated-steel": "Corrugated Steel",
      concrete: "Concrete",
      stone: "Natural Stone",
      wood: "Timber",
    },
  };

  if (locale === "en") {
    const extras = [
      config.hasTrussRoof ? "Truss roof" : null,
      config.hasMezzanine ? "Mezzanine" : null,
      config.hasCraneBeam ? "Crane beam" : null,
      config.hasSkylight ? "Skylight" : null,
      config.hasCanopy ? "Canopy" : null,
    ].filter(Boolean);

    return [
      "Hello, I prepared a 3D concept draft on Yüksel Teknik Proje:",
      `• Type: ${templateLabel}`,
      `• Dimensions: ${config.width} × ${config.length} m (Eave ${config.eaveHeight} m, Ridge ${metrics.ridgeHeight} m)`,
      `• Area: ${metrics.footprintArea} m² footprint / ${metrics.roofArea} m² roof`,
      `• Structure: ${metrics.frameCount} axes (${metrics.baySpacing} m spacing), ${roofLabels.en[config.roofType]}, ${claddingLabels.en[config.wallCladding]}`,
      `• Indicative Steel: ~${metrics.estimatedSteelTons} t`,
      extras.length ? `• Extras: ${extras.join(", ")}` : null,
      "Could we discuss feasibility and a preliminary quote?",
    ]
      .filter(Boolean)
      .join("\n");
  }

  const extras = [
    config.hasTrussRoof ? "Makaslı çatı" : null,
    config.hasMezzanine ? "Asma kat" : null,
    config.hasCraneBeam ? "Vinç kirişi" : null,
    config.hasSkylight ? "Çatı ışıklığı" : null,
    config.hasCanopy ? "Sundurma / veranda" : null,
  ].filter(Boolean);

  return [
    "Merhaba, Yüksel Teknik Proje 3D stüdyosunda bir ön konsept taslağı hazırladım:",
    `• Tip: ${templateLabel}`,
    `• Ölçüler: ${config.width} × ${config.length} m (Saçak ${config.eaveHeight} m, Mahya ${metrics.ridgeHeight} m)`,
    `• Alan: ${metrics.footprintArea} m² taban / ${metrics.roofArea} m² çatı`,
    `• Taşıyıcı: ${metrics.frameCount} aks (${metrics.baySpacing} m aralık), ${roofLabels.tr[config.roofType]}, ${claddingLabels.tr[config.wallCladding]}`,
    `• Yaklaşık çelik tahmini: ~${metrics.estimatedSteelTons} ton`,
    extras.length ? `• Ek donatılar: ${extras.join(", ")}` : null,
    "Ön değerlendirme ve teklif hakkında görüşebilir miyiz?",
  ]
    .filter(Boolean)
    .join("\n");
}
