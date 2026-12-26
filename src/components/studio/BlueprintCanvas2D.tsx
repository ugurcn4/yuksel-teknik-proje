"use client";

import type { StudioConfig, StudioTheme, WallSide } from "@/lib/studio/types";
import { cx } from "@/lib/cx";

type BlueprintCanvas2DProps = {
  config: StudioConfig;
  theme: StudioTheme;
  axisLabel: string;
  mezzanineLabel: string;
  craneLabel: string;
  wallLabels: Record<WallSide, string>;
  planCaption: string;
  className?: string;
};

export function BlueprintCanvas2D({
  config,
  theme,
  axisLabel,
  mezzanineLabel,
  craneLabel,
  wallLabels,
  planCaption,
  className,
}: BlueprintCanvas2DProps) {
  const isDark = theme === "blueprint";
  const W = config.width;
  const L = config.length;
  const baySpacing = L / config.bayCount;
  const frameCount = config.bayCount + 1;

  // Responsive SVG coordinate frame with generous margin for axes & dimension lines
  const pad = Math.max(W, L) * 0.24 + 3;
  const viewW = W + pad * 2;
  const viewH = L + pad * 2;
  const originX = -W / 2;
  const originZ = -L / 2;

  const colors = isDark
    ? {
        bg: "#1A1F23",
        gridMinor: "#242C32",
        gridMajor: "#303A41",
        slab: "#252D32",
        wall: "#E9E9E5",
        axis: "#7FB89A",
        dim: "#7FB89A",
        text: "#E9E9E5",
        muted: "#A3AAAE",
        door: "#7FB89A",
        window: "#88B0BE",
        crane: "#D4A024",
      }
    : {
        bg: "#ECECE7",
        gridMinor: "#DFDFDA",
        gridMajor: "#C8C7C0",
        slab: "#F6F6F3",
        wall: "#1C1F22",
        axis: "#2B6449",
        dim: "#2B6449",
        text: "#1C1F22",
        muted: "#586066",
        door: "#2B6449",
        window: "#3D6C7D",
        crane: "#9D7310",
      };

  const fs = Math.max(0.7, Math.min(1.5, Math.max(W, L) * 0.036));
  const strokeW = Math.max(0.06, Math.max(W, L) * 0.0045);

  const zPositions = Array.from({ length: frameCount }, (_, i) => originZ + i * baySpacing);
  const mezzDepth = Math.min(7, L * 0.32);

  return (
    <div
      className={cx(
        "relative flex h-full min-h-[22rem] w-full flex-col overflow-hidden",
        isDark ? "bg-basalt" : "bg-paper-2",
        className,
      )}
    >
      <svg
        viewBox={`${-viewW / 2} ${-viewH / 2} ${viewW} ${viewH}`}
        role="img"
        aria-label={planCaption}
        className="h-full w-full flex-1 select-none"
      >
        <defs>
          <pattern id={`grid-${theme}`} width="2" height="2" patternUnits="userSpaceOnUse">
            <path d="M 2 0 L 0 0 0 2" fill="none" stroke={colors.gridMinor} strokeWidth={strokeW * 0.65} />
          </pattern>
        </defs>

        <rect x={-viewW / 2} y={-viewH / 2} width={viewW} height={viewH} fill={colors.bg} />
        <rect x={-viewW / 2} y={-viewH / 2} width={viewW} height={viewH} fill={`url(#grid-${theme})`} />

        {/* Axis grid lines (A, B on X; 1..N along length Z) */}
        {[-W / 2, W / 2].map((ax, idx) => (
          <g key={`ax-x-${idx}`}>
            <line
              x1={ax}
              y1={originZ - pad * 0.62}
              x2={ax}
              y2={originZ + L + pad * 0.56}
              stroke={colors.axis}
              strokeWidth={strokeW * 0.55}
              strokeDasharray={`${fs * 0.7} ${fs * 0.45}`}
              opacity={0.7}
            />
            <circle cx={ax} cy={originZ - pad * 0.72} r={fs * 0.92} fill={colors.bg} stroke={colors.axis} strokeWidth={strokeW * 0.9} />
            <text
              x={ax}
              y={originZ - pad * 0.72 + fs * 0.34}
              textAnchor="middle"
              fontSize={fs * 0.92}
              fontWeight="700"
              fill={colors.axis}
            >
              {idx === 0 ? "A" : "B"}
            </text>
          </g>
        ))}

        {zPositions.map((az, idx) => (
          <g key={`ax-z-${idx}`}>
            <line
              x1={originX - pad * 0.62}
              y1={az}
              x2={originX + W + pad * 0.56}
              y2={az}
              stroke={colors.axis}
              strokeWidth={strokeW * 0.55}
              strokeDasharray={`${fs * 0.7} ${fs * 0.45}`}
              opacity={0.62}
            />
            <circle cx={originX - pad * 0.72} cy={az} r={fs * 0.85} fill={colors.bg} stroke={colors.axis} strokeWidth={strokeW * 0.9} />
            <text
              x={originX - pad * 0.72}
              y={az + fs * 0.32}
              textAnchor="middle"
              fontSize={fs * 0.88}
              fontWeight="700"
              fill={colors.axis}
            >
              {idx + 1}
            </text>
          </g>
        ))}

        {/* Canopy overhang */}
        {config.hasCanopy && (
          <rect
            x={-W * 0.43}
            y={L / 2}
            width={W * 0.86}
            height={2.6}
            fill="none"
            stroke={colors.muted}
            strokeWidth={strokeW * 0.9}
            strokeDasharray={`${fs * 0.45} ${fs * 0.3}`}
          />
        )}

        {/* Concrete slab fill & building wall perimeter */}
        <rect
          x={originX}
          y={originZ}
          width={W}
          height={L}
          fill={colors.slab}
          stroke={colors.wall}
          strokeWidth={config.claddingOpacity <= 0.02 ? strokeW * 1.1 : strokeW * 2.2}
          strokeDasharray={config.claddingOpacity <= 0.02 ? `${fs * 0.5} ${fs * 0.35}` : undefined}
        />

        {/* Roof ridge centerline */}
        {config.roofType === "gable" && (
          <line
            x1={0}
            y1={originZ}
            x2={0}
            y2={originZ + L}
            stroke={colors.muted}
            strokeWidth={strokeW * 0.8}
            strokeDasharray={`${fs * 0.9} ${fs * 0.45}`}
          />
        )}

        {/* Optional mezzanine dashed zone */}
        {config.hasMezzanine && (
          <g>
            <rect
              x={originX + 0.25}
              y={originZ + 0.25}
              width={W - 0.5}
              height={mezzDepth}
              fill={colors.axis}
              fillOpacity={0.14}
              stroke={colors.axis}
              strokeWidth={strokeW * 1.1}
              strokeDasharray={`${fs * 0.6} ${fs * 0.3}`}
            />
            <text
              x={0}
              y={originZ + mezzDepth / 2 + fs * 0.35}
              textAnchor="middle"
              fontSize={fs * 0.95}
              fontWeight="600"
              fill={colors.text}
            >
              {mezzanineLabel}
            </text>
          </g>
        )}

        {/* Optional overhead crane axis */}
        {config.hasCraneBeam && (
          <g>
            <line
              x1={originX + 0.55}
              y1={originZ}
              x2={originX + 0.55}
              y2={originZ + L}
              stroke={colors.crane}
              strokeWidth={strokeW * 1.4}
            />
            <line
              x1={originX + W - 0.55}
              y1={originZ}
              x2={originX + W - 0.55}
              y2={originZ + L}
              stroke={colors.crane}
              strokeWidth={strokeW * 1.4}
            />
            <rect
              x={originX + 0.55}
              y={originZ + L * 0.35 - 0.4}
              width={W - 1.1}
              height={0.8}
              fill={colors.crane}
              fillOpacity={0.28}
              stroke={colors.crane}
              strokeWidth={strokeW * 0.9}
            />
            <text
              x={0}
              y={originZ + L * 0.35 + fs * 0.3}
              textAnchor="middle"
              fontSize={fs * 0.8}
              fontWeight="600"
              fill={colors.crane}
            >
              {craneLabel}
            </text>
          </g>
        )}

        {/* Steel H-Columns at each portal axis intersection */}
        {zPositions.map((az, idx) => (
          <g key={`col-${idx}`}>
            <rect x={originX - 0.35} y={az - 0.35} width={0.7} height={0.7} fill={colors.axis} />
            <rect x={originX + W - 0.35} y={az - 0.35} width={0.7} height={0.7} fill={colors.axis} />
          </g>
        ))}

        {/* Openings plotted on walls */}
        {config.openings.map((op) => {
          const isHoriz = op.side === "front" || op.side === "back";
          const stroke = op.kind === "sectional-door" || op.kind === "door" ? colors.door : colors.window;
          if (isHoriz) {
            const y = op.side === "front" ? L / 2 : -L / 2;
            const x = op.offset - op.width / 2;
            return (
              <rect
                key={op.id}
                x={x}
                y={y - 0.25}
                width={op.width}
                height={0.5}
                fill={colors.bg}
                stroke={stroke}
                strokeWidth={strokeW * 1.4}
              />
            );
          }
          const x = op.side === "right" ? W / 2 : -W / 2;
          const y = op.offset - op.width / 2;
          return (
            <rect
              key={op.id}
              x={x - 0.25}
              y={y}
              width={0.5}
              height={op.width}
              fill={colors.bg}
              stroke={stroke}
              strokeWidth={strokeW * 1.4}
            />
          );
        })}

        {/* Wall side labels */}
        <text x={0} y={L / 2 - fs * 0.6} textAnchor="middle" fontSize={fs * 0.8} fill={colors.muted}>
          {wallLabels.front}
        </text>
        <text x={0} y={-L / 2 + fs * 1.25} textAnchor="middle" fontSize={fs * 0.8} fill={colors.muted}>
          {wallLabels.back}
        </text>

        {/* Outer Dimensions: Width (Bottom) */}
        <g>
          <line x1={originX} y1={L / 2 + pad * 0.44} x2={W / 2} y2={L / 2 + pad * 0.44} stroke={colors.dim} strokeWidth={strokeW} />
          <line x1={originX} y1={L / 2 + pad * 0.34} x2={originX} y2={L / 2 + pad * 0.52} stroke={colors.dim} strokeWidth={strokeW} />
          <line x1={W / 2} y1={L / 2 + pad * 0.34} x2={W / 2} y2={L / 2 + pad * 0.52} stroke={colors.dim} strokeWidth={strokeW} />
          <text x={0} y={L / 2 + pad * 0.66} textAnchor="middle" fontSize={fs * 1.08} fontWeight="700" fill={colors.text}>
            {W.toFixed(1)} m
          </text>
        </g>

        {/* Outer Dimensions: Length (Right) */}
        <g>
          <line x1={W / 2 + pad * 0.42} y1={originZ} x2={W / 2 + pad * 0.42} y2={L / 2} stroke={colors.dim} strokeWidth={strokeW} />
          <line x1={W / 2 + pad * 0.34} y1={originZ} x2={W / 2 + pad * 0.5} y2={originZ} stroke={colors.dim} strokeWidth={strokeW} />
          <line x1={W / 2 + pad * 0.34} y1={L / 2} x2={W / 2 + pad * 0.5} y2={L / 2} stroke={colors.dim} strokeWidth={strokeW} />
          <text
            x={W / 2 + pad * 0.64}
            y={0}
            textAnchor="middle"
            fontSize={fs * 1.08}
            fontWeight="700"
            fill={colors.text}
            transform={`rotate(90 ${W / 2 + pad * 0.64} 0)`}
          >
            {L.toFixed(1)} m
          </text>
        </g>

        {/* Bay spacing label */}
        <text x={0} y={0} textAnchor="middle" fontSize={fs * 0.92} fontWeight="600" fill={colors.muted}>
          {`${(W * L).toFixed(0)} m² · ${frameCount} ${axisLabel} (${baySpacing.toFixed(1)} m)`}
        </text>
      </svg>

      <p
        className={cx(
          "pointer-events-none absolute bottom-3 left-3 rounded-control px-2.5 py-1 text-caption",
          isDark ? "bg-basalt/85 text-on-basalt-muted" : "bg-paper/85 text-muted",
        )}
      >
        {planCaption}
      </p>
    </div>
  );
}
