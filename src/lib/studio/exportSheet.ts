import type { StudioConfig, StudioMetrics } from "./types";

type ExportSheetOptions = {
  snapshotDataUrl: string;
  config: StudioConfig;
  metrics: StudioMetrics;
  templateLabel: string;
  locale: "tr" | "en";
};

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Renders an architectural title-block concept sheet (Antetli Ön Konsept Paftası)
 * combining the live 3D snapshot and live structural metadata.
 */
export async function downloadConceptSheet({
  snapshotDataUrl,
  config,
  metrics,
  templateLabel,
  locale,
}: ExportSheetOptions): Promise<void> {
  const width = 1600;
  const height = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Paper background matching site palette
  ctx.fillStyle = "#F1F1EE";
  ctx.fillRect(0, 0, width, height);

  // Outer architectural frame
  ctx.strokeStyle = "#202427";
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, width - 56, height - 56);
  ctx.strokeStyle = "#C4C3BD";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(38, 38, width - 76, height - 76);

  // 3D Render Area
  const img = await loadImage(snapshotDataUrl);
  const frameX = 56;
  const frameY = 56;
  const frameW = width - 112;
  const frameH = 740;

  ctx.save();
  ctx.beginPath();
  ctx.rect(frameX, frameY, frameW, frameH);
  ctx.clip();
  const scale = Math.max(frameW / img.width, frameH / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, frameX + (frameW - dw) / 2, frameY + (frameH - dh) / 2, dw, dh);
  ctx.restore();

  ctx.strokeStyle = "#80878C";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(frameX, frameY, frameW, frameH);

  // Title Block (Antet)
  const boxY = 820;
  const boxH = 204;
  ctx.fillStyle = "#E2E1DC";
  ctx.fillRect(frameX, boxY, frameW, boxH);
  ctx.strokeStyle = "#202427";
  ctx.lineWidth = 2;
  ctx.strokeRect(frameX, boxY, frameW, boxH);

  // Left Brand Block
  ctx.fillStyle = "#202427";
  ctx.fillRect(frameX, boxY, 440, boxH);

  ctx.fillStyle = "#7FB89A";
  ctx.font = "600 18px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(
    locale === "tr" ? "3D ÖN KONSEPT PAFTASI" : "3D PRELIMINARY CONCEPT SHEET",
    frameX + 32,
    boxY + 46,
  );

  ctx.fillStyle = "#E9E9E5";
  ctx.font = "700 38px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("Yüksel Teknik Proje", frameX + 32, boxY + 98);

  ctx.fillStyle = "#A3AAAE";
  ctx.font = "400 18px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(templateLabel, frameX + 32, boxY + 138);
  const dateStr = new Date().toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB");
  ctx.fillText(`${locale === "tr" ? "Tarih" : "Date"}: ${dateStr}`, frameX + 32, boxY + 170);

  // Technical cells
  const cells = [
    {
      label: locale === "tr" ? "YAPI ÖLÇÜLERİ" : "DIMENSIONS",
      value: `${config.width} × ${config.length} m`,
      sub: `${locale === "tr" ? "Saçak" : "Eave"} ${config.eaveHeight} m · ${locale === "tr" ? "Mahya" : "Ridge"} ${metrics.ridgeHeight} m`,
    },
    {
      label: locale === "tr" ? "TABAN / ÇATI ALANI" : "FOOTPRINT / ROOF",
      value: `${metrics.footprintArea} m²`,
      sub: `${locale === "tr" ? "Çatı" : "Roof"}: ${metrics.roofArea} m²`,
    },
    {
      label: locale === "tr" ? "TAŞIYICI SİSTEM" : "STRUCTURAL AXES",
      value: `${metrics.frameCount} ${locale === "tr" ? "aks" : "axes"}`,
      sub: `${metrics.baySpacing} m ${locale === "tr" ? "aks aralığı" : "bay spacing"} · ${metrics.footingCount} ${locale === "tr" ? "temel" : "footings"}`,
    },
    {
      label: locale === "tr" ? "TAHMİNİ ÇELİK" : "INDICATIVE STEEL",
      value: `~${metrics.estimatedSteelTons} t`,
      sub: locale === "tr" ? "Ön fikir amaçlıdır" : "Conceptual estimate",
    },
  ];

  const colW = (frameW - 440) / 4;
  cells.forEach((cell, i) => {
    const cx = frameX + 440 + i * colW;
    if (i > 0) {
      ctx.strokeStyle = "#C4C3BD";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, boxY);
      ctx.lineTo(cx, boxY + boxH - 42);
      ctx.stroke();
    }
    ctx.fillStyle = "#586066";
    ctx.font = "600 14px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(cell.label, cx + 24, boxY + 46);

    ctx.fillStyle = "#1C1F22";
    ctx.font = "700 32px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(cell.value, cx + 24, boxY + 98);

    ctx.fillStyle = "#3D444A";
    ctx.font = "400 16px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(cell.sub, cx + 24, boxY + 132);
  });

  // Bottom disclaimer bar
  ctx.strokeStyle = "#C4C3BD";
  ctx.beginPath();
  ctx.moveTo(frameX + 440, boxY + boxH - 42);
  ctx.lineTo(frameX + frameW, boxY + boxH - 42);
  ctx.stroke();

  ctx.fillStyle = "#586066";
  ctx.font = "400 15px ui-sans-serif, system-ui, sans-serif";
  const disclaimer =
    locale === "tr"
      ? "Bu pafta ön fikir ve konsept görselleştirme amaçlıdır; kesin kesitler, metraj ve uygulama detayları statik proje hesabıyla belirlenir."
      : "This sheet is for preliminary concept visualization only; final sections, quantities and construction details require structural engineering design.";
  ctx.fillText(disclaimer, frameX + 464, boxY + boxH - 16);

  // Trigger download
  const link = document.createElement("a");
  link.download = `yuksel-teknik-proje-${config.templateId}-${config.width}x${config.length}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
