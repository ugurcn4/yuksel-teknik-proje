"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Columns2,
  Download,
  Eye,
  Info,
  Layers,
  Map as MapIcon,
  Maximize2,
  MessageCircle,
  Minimize2,
  Plus,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  Sun,
  Trash2,
  Warehouse,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StudioRangeField } from "@/components/studio/controls/StudioRangeField";
import { StudioSegmentedControl } from "@/components/studio/controls/StudioSegmentedControl";
import { StudioOptionChip } from "@/components/studio/controls/StudioOptionChip";
import { StudioStatCard } from "@/components/studio/controls/StudioStatCard";
import { StudioSectionGroup } from "@/components/studio/controls/StudioSectionGroup";
import { BlueprintCanvas2D } from "@/components/studio/BlueprintCanvas2D";
import {
  StudioViewport3D,
  type StudioViewport3DHandle,
} from "@/components/studio/StudioViewport3D";
import { getWhatsAppHref } from "@/lib/site";
import { downloadConceptSheet } from "@/lib/studio/exportSheet";
import { buildInquiryMessage, calculateStudioMetrics } from "@/lib/studio/metrics";
import {
  frameSwatches,
  getTemplateConfig,
  roofSwatches,
  studioTemplates,
  wallSwatches,
} from "@/lib/studio/presets";
import type {
  CameraPreset,
  CladdingMaterial,
  OpeningKind,
  ProjectTemplateId,
  RoofType,
  StudioConfig,
  StudioTheme,
  StudioViewMode,
  StructureOpening,
  WallSide,
} from "@/lib/studio/types";
import { cx } from "@/lib/cx";

type InspectorTab = "dimensions" | "structure" | "openings";

export type StudioCopy = {
  templatesLabel: string;
  viewModeLabel: string;
  view3d: string;
  view2d: string;
  viewSplit: string;
  themeLabel: string;
  themeBlueprint: string;
  themePaper: string;
  reset: string;
  enterFullscreen: string;
  exitFullscreen: string;
  xrayLabel: string;
  xraySolid: string;
  xrayHalf: string;
  xraySkeleton: string;
  cameraLabel: string;
  cameras: Record<CameraPreset, string>;
  tabs: Record<InspectorTab, string>;
  dimensions: {
    groupMain: string;
    width: string;
    length: string;
    eaveHeight: string;
    roofSlope: string;
    bayCount: string;
    groupEnv: string;
    claddingOpacity: string;
    sunAngle: string;
    showDimensions: string;
  };
  structure: {
    groupRoof: string;
    roofTypes: Record<RoofType, string>;
    groupCladding: string;
    claddingTypes: Record<CladdingMaterial, string>;
    groupColors: string;
    roofColor: string;
    wallColor: string;
    frameColor: string;
    groupExtras: string;
    trussRoof: string;
    skylight: string;
    mezzanine: string;
    craneBeam: string;
    canopy: string;
  };
  openings: {
    groupAdd: string;
    wallLabel: string;
    kindLabel: string;
    walls: Record<WallSide, string>;
    kinds: Record<OpeningKind, string>;
    addButton: string;
    groupList: string;
    empty: string;
    remove: string;
  };
  summary: {
    heading: string;
    footprint: string;
    roofArea: string;
    ridgeHeight: string;
    frames: string;
    steel: string;
    axesUnit: string;
    spacingHint: string;
    footingsHint: string;
    disclaimer: string;
    downloadSheet: string;
    downloading: string;
    whatsappCta: string;
    switchTo3dHint: string;
  };
  viewport: {
    webglFallback: string;
    orbitHint: string;
    planCaption: string;
    axisLabel: string;
    mezzanineLabel: string;
    craneLabel: string;
  };
};

type ProjectStudioProps = {
  locale: "tr" | "en";
  copy: StudioCopy;
};

function createOpeningForKind(kind: OpeningKind, side: WallSide, config: StudioConfig): StructureOpening {
  const id = `op-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const wallLen = side === "front" || side === "back" ? config.width : config.length;
  const maxWidth = Math.max(1.2, wallLen - 2);
  const existingOnWall = config.openings.filter((o) => o.side === side).length;
  const offsetDir = existingOnWall % 2 === 0 ? 1 : -1;
  const offsetMag = existingOnWall === 0 ? 0 : Math.min(wallLen * 0.26, 2.8 + Math.floor(existingOnWall / 2) * 2.4);

  if (kind === "sectional-door") {
    return {
      id,
      side,
      kind,
      offset: Number((offsetDir * offsetMag).toFixed(1)),
      width: Math.min(4.5, maxWidth),
      height: Math.min(4.5, Math.max(2.6, config.eaveHeight - 0.8)),
      sillHeight: 0,
    };
  }
  if (kind === "door") {
    return {
      id,
      side,
      kind,
      offset: Number((offsetDir * offsetMag).toFixed(1)),
      width: 1.1,
      height: 2.2,
      sillHeight: 0,
    };
  }
  if (kind === "strip-window") {
    return {
      id,
      side,
      kind,
      offset: 0,
      width: Math.min(Math.max(4, wallLen * 0.45), maxWidth),
      height: Math.min(1.4, Math.max(0.9, config.eaveHeight * 0.25)),
      sillHeight: Math.max(1.4, config.eaveHeight - 2.3),
    };
  }
  return {
    id,
    side,
    kind,
    offset: Number((offsetDir * offsetMag).toFixed(1)),
    width: Math.min(2.2, maxWidth),
    height: 1.4,
    sillHeight: Math.min(1.1, Math.max(0.7, config.eaveHeight - 2.1)),
  };
}

export function ProjectStudio({ locale, copy }: ProjectStudioProps) {
  const [config, setConfig] = useState<StudioConfig>(() => getTemplateConfig("steel-warehouse"));
  const [viewMode, setViewMode] = useState<StudioViewMode>("3d");
  const [theme, setTheme] = useState<StudioTheme>("blueprint");
  const [activeTab, setActiveTab] = useState<InspectorTab>("dimensions");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("iso");
  const [newOpeningWall, setNewOpeningWall] = useState<WallSide>("front");
  const [newOpeningKind, setNewOpeningKind] = useState<OpeningKind>("sectional-door");
  const [isExporting, setIsExporting] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const viewportRef = useRef<StudioViewport3DHandle | null>(null);
  const workbenchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFullscreen(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
    };
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("fullscreenchange", handleFsChange);
    };
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (workbenchRef.current?.requestFullscreen && !document.fullscreenElement) {
          await workbenchRef.current.requestFullscreen();
        }
      } catch {
        // CSS fixed full-viewport mode remains active (e.g., iOS Safari).
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignored safely.
      }
    }
  };

  const activeTemplate = useMemo(
    () => studioTemplates.find((t) => t.id === config.templateId) ?? studioTemplates[0],
    [config.templateId],
  );
  const metrics = useMemo(() => calculateStudioMetrics(config), [config]);

  const updateConfig = <K extends keyof StudioConfig>(key: K, value: StudioConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectTemplate = (id: ProjectTemplateId) => {
    const next = getTemplateConfig(id);
    setConfig(next);
    setCameraPreset("iso");
    viewportRef.current?.setCameraPreset("iso");
  };

  const handleCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    if (viewMode === "2d") {
      setViewMode("3d");
    }
    window.requestAnimationFrame(() => {
      viewportRef.current?.setCameraPreset(preset);
    });
  };

  const handleReset = () => {
    const next = getTemplateConfig(config.templateId);
    setConfig(next);
    setCameraPreset("iso");
    viewportRef.current?.setCameraPreset("iso");
  };

  const handleAddOpening = () => {
    const created = createOpeningForKind(newOpeningKind, newOpeningWall, config);
    setConfig((prev) => ({ ...prev, openings: [...prev.openings, created] }));
  };

  const handleRemoveOpening = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      openings: prev.openings.filter((o) => o.id !== id),
    }));
  };

  const handleDownloadSheet = async () => {
    const snapshot = viewportRef.current?.captureSnapshot();
    if (!snapshot) {
      setViewMode("3d");
      return;
    }
    setIsExporting(true);
    try {
      await downloadConceptSheet({
        snapshotDataUrl: snapshot,
        config,
        metrics,
        templateLabel: activeTemplate.label[locale],
        locale,
      });
    } finally {
      setIsExporting(false);
    }
  };

  const whatsappHref = useMemo(
    () =>
      getWhatsAppHref(buildInquiryMessage(config, metrics, activeTemplate.label[locale], locale)),
    [config, metrics, activeTemplate, locale],
  );

  const isDarkViewport = theme === "blueprint";

  return (
    <div className="flex flex-col gap-6">
      {/* Template Quick Selector Strip */}
      <div
        role="group"
        aria-label={copy.templatesLabel}
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {studioTemplates.map((tpl) => {
          const active = tpl.id === config.templateId;
          return (
            <button
              key={tpl.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleSelectTemplate(tpl.id)}
              className={cx(
                "flex min-h-16 flex-col items-start justify-center gap-1 rounded-control border px-4 py-3 text-left transition-colors duration-150",
                active
                  ? "border-accent bg-basalt text-on-basalt"
                  : "border-rule bg-paper-2 text-ink hover:border-border-strong",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-display text-lead font-semibold leading-none">
                  <Warehouse
                    aria-hidden
                    size={16}
                    strokeWidth={1.6}
                    className={active ? "text-accent-on-dark" : "text-accent"}
                  />
                  {tpl.label[locale]}
                </span>
                <span
                  className={cx(
                    "shrink-0 rounded-control px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
                    active ? "bg-accent text-paper" : "bg-paper text-accent",
                  )}
                >
                  {tpl.badge[locale]}
                </span>
              </div>
              <span className={cx("text-caption", active ? "text-on-basalt-muted" : "text-muted")}>
                {tpl.subtitle[locale]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main CAD Workbench Frame */}
      <div
        ref={workbenchRef}
        className={cx(
          "overflow-hidden bg-paper",
          isFullscreen
            ? "fixed inset-0 z-50 flex h-dvh w-screen flex-col rounded-none border-0"
            : "rounded-control border border-border-strong shadow-overlay",
        )}
      >
        {/* Top Toolbar */}
        <div
          className={cx(
            "flex flex-wrap items-center justify-between gap-3 border-b px-3 py-2.5 sm:px-4",
            isDarkViewport ? "border-on-basalt-muted/25 bg-basalt text-on-basalt" : "border-rule bg-paper-2 text-ink",
          )}
        >
          <div className="flex flex-wrap items-center gap-2">
            <StudioSegmentedControl<StudioViewMode>
              ariaLabel={copy.viewModeLabel}
              value={viewMode}
              onChange={setViewMode}
              dark={isDarkViewport}
              size="sm"
              options={[
                { value: "3d", label: copy.view3d, icon: <Box aria-hidden size={14} /> },
                { value: "2d", label: copy.view2d, icon: <MapIcon aria-hidden size={14} /> },
                { value: "split", label: copy.viewSplit, icon: <Columns2 aria-hidden size={14} className="hidden sm:block" /> },
              ]}
            />

            {/* Quick X-Ray / Steel Skeleton Switcher */}
            <StudioSegmentedControl<string>
              ariaLabel={copy.xrayLabel}
              value={
                config.claddingOpacity <= 0.05
                  ? "skeleton"
                  : config.claddingOpacity <= 0.85
                    ? "half"
                    : "solid"
              }
              onChange={(mode) => {
                if (mode === "skeleton") updateConfig("claddingOpacity", 0);
                else if (mode === "half") updateConfig("claddingOpacity", 0.65);
                else updateConfig("claddingOpacity", 1);
              }}
              dark={isDarkViewport}
              size="sm"
              options={[
                { value: "skeleton", label: copy.xraySkeleton, icon: <Layers aria-hidden size={14} /> },
                { value: "half", label: copy.xrayHalf, icon: <Eye aria-hidden size={14} /> },
                { value: "solid", label: copy.xraySolid },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <StudioSegmentedControl<StudioTheme>
              ariaLabel={copy.themeLabel}
              value={theme}
              onChange={setTheme}
              dark={isDarkViewport}
              size="sm"
              options={[
                { value: "blueprint", label: copy.themeBlueprint },
                { value: "paper", label: copy.themePaper },
              ]}
            />
            {isFullscreen && (
              <button
                type="button"
                onClick={handleDownloadSheet}
                disabled={isExporting}
                aria-label={copy.summary.downloadSheet}
                className={cx(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-control border px-3 text-caption font-medium transition-colors duration-150",
                  isDarkViewport
                    ? "border-on-basalt-muted/35 text-on-basalt hover:border-on-basalt"
                    : "border-border-strong text-ink hover:border-ink",
                )}
              >
                <Download aria-hidden size={14} />
                <span className="hidden md:inline">PNG</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              aria-label={copy.reset}
              className={cx(
                "inline-flex min-h-9 items-center gap-1.5 rounded-control border px-3 text-caption font-medium transition-colors duration-150",
                isDarkViewport
                  ? "border-on-basalt-muted/35 text-on-basalt hover:border-on-basalt"
                  : "border-border-strong text-ink hover:border-ink",
              )}
            >
              <RotateCcw aria-hidden size={14} />
              <span className="hidden sm:inline">{copy.reset}</span>
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-pressed={isFullscreen}
              aria-label={isFullscreen ? copy.exitFullscreen : copy.enterFullscreen}
              className={cx(
                "inline-flex min-h-9 items-center gap-1.5 rounded-control border px-3 text-caption font-semibold transition-colors duration-150",
                isFullscreen
                  ? "border-accent bg-accent text-paper hover:bg-accent-hover"
                  : isDarkViewport
                    ? "border-accent-on-dark/60 text-accent-on-dark hover:border-accent-on-dark hover:bg-accent-on-dark/10"
                    : "border-accent text-accent hover:bg-accent/10",
              )}
            >
              {isFullscreen ? <Minimize2 aria-hidden size={14} /> : <Maximize2 aria-hidden size={14} />}
              <span className="hidden sm:inline">
                {isFullscreen ? copy.exitFullscreen : copy.enterFullscreen}
              </span>
            </button>
          </div>
        </div>

        {/* Workspace Split: Viewport(s) + Inspector Panel */}
        <div
          className={cx(
            "grid grid-cols-1 lg:grid-cols-12",
            isFullscreen && "min-h-0 flex-1 overflow-y-auto lg:overflow-hidden",
          )}
        >
          {/* Viewport Area */}
          <div className={cx("flex flex-col lg:col-span-8", isFullscreen && "lg:min-h-0")}>
            <div
              className={cx(
                "relative grid flex-1",
                viewMode === "split" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
                isFullscreen && "lg:min-h-0",
              )}
            >
              {/* 3D stays mounted at full size while in 2D mode so snapshot export stays sharp */}
              <div
                className={cx(
                  isFullscreen
                    ? "h-[52dvh] min-h-[20rem] lg:h-full lg:min-h-0"
                    : "h-[54svh] min-h-[22rem] lg:h-[36rem]",
                  viewMode === "2d" ? "pointer-events-none invisible absolute inset-0" : "relative",
                  viewMode === "split" && "border-b border-rule md:border-r md:border-b-0",
                )}
                aria-hidden={viewMode === "2d"}
              >
                <StudioViewport3D
                  ref={viewportRef}
                  config={config}
                  theme={theme}
                  activePreset={cameraPreset}
                  fallbackLabel={copy.viewport.webglFallback}
                  hintLabel={copy.viewport.orbitHint}
                />
              </div>

              {(viewMode === "2d" || viewMode === "split") && (
                <div
                  className={cx(
                    "relative",
                    isFullscreen
                      ? "h-[48dvh] min-h-[18rem] lg:h-full lg:min-h-0"
                      : "h-[48svh] min-h-[20rem] lg:h-[36rem]",
                  )}
                >
                  <BlueprintCanvas2D
                    config={config}
                    theme={theme}
                    axisLabel={copy.viewport.axisLabel}
                    mezzanineLabel={copy.viewport.mezzanineLabel}
                    craneLabel={copy.viewport.craneLabel}
                    wallLabels={copy.openings.walls}
                    planCaption={copy.viewport.planCaption}
                  />
                </div>
              )}
            </div>

            {/* Camera Angle Presets Bar */}
            <div
              className={cx(
                "flex flex-wrap items-center gap-1.5 border-t px-3 py-2",
                isDarkViewport ? "border-on-basalt-muted/25 bg-basalt" : "border-rule bg-paper-2",
              )}
            >
              <span
                className={cx(
                  "mr-1 text-caption font-medium",
                  isDarkViewport ? "text-on-basalt-muted" : "text-muted",
                )}
              >
                {copy.cameraLabel}:
              </span>
              {(["iso", "front", "side", "top", "interior"] as CameraPreset[]).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={cameraPreset === preset && viewMode !== "2d"}
                  onClick={() => handleCameraPreset(preset)}
                  className={cx(
                    "min-h-9 rounded-control border px-2.5 text-caption font-medium transition-colors duration-150 sm:min-h-8",
                    cameraPreset === preset && viewMode !== "2d"
                      ? "border-accent bg-accent text-paper"
                      : isDarkViewport
                        ? "border-on-basalt-muted/25 text-on-basalt-muted hover:border-on-basalt-muted hover:text-on-basalt"
                        : "border-rule bg-paper text-ink-2 hover:border-border-strong hover:text-ink",
                  )}
                >
                  {copy.cameras[preset]}
                </button>
              ))}
            </div>
          </div>

          {/* Right Inspector Panel */}
          <aside
            className={cx(
              "flex flex-col border-t border-rule bg-paper lg:col-span-4 lg:border-t-0 lg:border-l",
              isFullscreen && "lg:min-h-0 lg:overflow-hidden",
            )}
          >
            {/* Inspector Tabs */}
            <div
              role="tablist"
              aria-label={copy.tabs.dimensions}
              className="grid grid-cols-3 border-b border-rule bg-paper-2"
            >
              {(
                [
                  { id: "dimensions", label: copy.tabs.dimensions, icon: <Ruler aria-hidden size={14} /> },
                  { id: "structure", label: copy.tabs.structure, icon: <SlidersHorizontal aria-hidden size={14} /> },
                  { id: "openings", label: copy.tabs.openings, icon: <Plus aria-hidden size={14} /> },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={cx(
                      "flex min-h-12 items-center justify-center gap-1.5 border-b-2 px-2 text-caption font-semibold transition-colors duration-150",
                      active
                        ? "border-accent bg-paper text-accent"
                        : "border-transparent text-muted hover:text-ink",
                    )}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Inspector Scroll Area */}
            <div
              className={cx(
                "flex flex-col gap-5 overflow-y-auto p-4",
                isFullscreen
                  ? "lg:min-h-0 lg:flex-1"
                  : "max-h-[34rem] lg:h-[36rem] lg:max-h-none",
              )}
            >
              {activeTab === "dimensions" && (
                <>
                  <StudioSectionGroup title={copy.dimensions.groupMain}>
                    <StudioRangeField
                      label={copy.dimensions.width}
                      value={config.width}
                      min={6}
                      max={32}
                      step={1}
                      unit="m"
                      onChange={(v) => updateConfig("width", v)}
                    />
                    <StudioRangeField
                      label={copy.dimensions.length}
                      value={config.length}
                      min={8}
                      max={54}
                      step={1}
                      unit="m"
                      onChange={(v) => updateConfig("length", v)}
                    />
                    <StudioRangeField
                      label={copy.dimensions.eaveHeight}
                      value={config.eaveHeight}
                      min={2.8}
                      max={12}
                      step={0.5}
                      unit="m"
                      onChange={(v) => updateConfig("eaveHeight", v)}
                    />
                    {config.roofType !== "flat" && (
                      <StudioRangeField
                        label={copy.dimensions.roofSlope}
                        value={config.roofSlope}
                        min={5}
                        max={30}
                        step={1}
                        unit="°"
                        onChange={(v) => updateConfig("roofSlope", v)}
                      />
                    )}
                    <StudioRangeField
                      label={copy.dimensions.bayCount}
                      value={config.bayCount}
                      min={2}
                      max={10}
                      step={1}
                      formatValue={(v) => `${v + 1} ${copy.summary.axesUnit}`}
                      onChange={(v) => updateConfig("bayCount", v)}
                    />
                  </StudioSectionGroup>

                  <StudioSectionGroup title={copy.dimensions.groupEnv}>
                    <StudioRangeField
                      label={copy.dimensions.claddingOpacity}
                      value={Math.round(config.claddingOpacity * 100)}
                      min={0}
                      max={100}
                      step={5}
                      unit="%"
                      onChange={(v) => updateConfig("claddingOpacity", v / 100)}
                    />
                    <StudioRangeField
                      label={copy.dimensions.sunAngle}
                      value={config.sunProgress}
                      min={0}
                      max={100}
                      step={2}
                      formatValue={(v) => `${v}%`}
                      onChange={(v) => updateConfig("sunProgress", v)}
                    />
                    <StudioOptionChip
                      label={copy.dimensions.showDimensions}
                      active={config.showDimensions}
                      icon={<Sun aria-hidden size={14} className="text-accent" />}
                      onClick={() => updateConfig("showDimensions", !config.showDimensions)}
                    />
                  </StudioSectionGroup>
                </>
              )}

              {activeTab === "structure" && (
                <>
                  <StudioSectionGroup title={copy.structure.groupRoof}>
                    <div className="grid grid-cols-3 gap-2">
                      {(["gable", "monopitch", "flat"] as RoofType[]).map((rt) => (
                        <StudioOptionChip
                          key={rt}
                          label={copy.structure.roofTypes[rt]}
                          active={config.roofType === rt}
                          onClick={() => updateConfig("roofType", rt)}
                          className="justify-center px-2"
                        />
                      ))}
                    </div>
                  </StudioSectionGroup>

                  <StudioSectionGroup title={copy.structure.groupCladding}>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          "sandwich-panel",
                          "corrugated-steel",
                          "concrete",
                          "stone",
                          "wood",
                        ] as CladdingMaterial[]
                      ).map((mat) => (
                        <StudioOptionChip
                          key={mat}
                          label={copy.structure.claddingTypes[mat]}
                          active={config.wallCladding === mat}
                          onClick={() => updateConfig("wallCladding", mat)}
                        />
                      ))}
                    </div>
                  </StudioSectionGroup>

                  <StudioSectionGroup title={copy.structure.groupExtras}>
                    <div className="grid grid-cols-1 gap-2">
                      <StudioOptionChip
                        label={copy.structure.trussRoof}
                        active={config.hasTrussRoof}
                        onClick={() => updateConfig("hasTrussRoof", !config.hasTrussRoof)}
                      />
                      <StudioOptionChip
                        label={copy.structure.craneBeam}
                        active={config.hasCraneBeam}
                        onClick={() => updateConfig("hasCraneBeam", !config.hasCraneBeam)}
                      />
                      <StudioOptionChip
                        label={copy.structure.mezzanine}
                        active={config.hasMezzanine}
                        onClick={() => updateConfig("hasMezzanine", !config.hasMezzanine)}
                      />
                      <StudioOptionChip
                        label={copy.structure.skylight}
                        active={config.hasSkylight}
                        onClick={() => updateConfig("hasSkylight", !config.hasSkylight)}
                      />
                      <StudioOptionChip
                        label={copy.structure.canopy}
                        active={config.hasCanopy}
                        onClick={() => updateConfig("hasCanopy", !config.hasCanopy)}
                      />
                    </div>
                  </StudioSectionGroup>

                  <StudioSectionGroup title={copy.structure.groupColors}>
                    <div className="flex flex-col gap-2">
                      <span className="text-caption font-medium text-ink">{copy.structure.roofColor}</span>
                      <div className="flex flex-wrap gap-2">
                        {roofSwatches.map((s) => (
                          <StudioOptionChip
                            key={s.id}
                            label={s.label[locale]}
                            swatchHex={s.hex}
                            active={config.roofColor === s.hex}
                            onClick={() => updateConfig("roofColor", s.hex)}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-caption font-medium text-ink">{copy.structure.wallColor}</span>
                      <div className="flex flex-wrap gap-2">
                        {wallSwatches.map((s) => (
                          <StudioOptionChip
                            key={s.id}
                            label={s.label[locale]}
                            swatchHex={s.hex}
                            active={config.wallColor === s.hex}
                            onClick={() => updateConfig("wallColor", s.hex)}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-caption font-medium text-ink">{copy.structure.frameColor}</span>
                      <div className="flex flex-wrap gap-2">
                        {frameSwatches.map((s) => (
                          <StudioOptionChip
                            key={s.id}
                            label={s.label[locale]}
                            swatchHex={s.hex}
                            active={config.frameColor === s.hex}
                            onClick={() => updateConfig("frameColor", s.hex)}
                          />
                        ))}
                      </div>
                    </div>
                  </StudioSectionGroup>
                </>
              )}

              {activeTab === "openings" && (
                <>
                  <StudioSectionGroup title={copy.openings.groupAdd}>
                    <div className="flex flex-col gap-2">
                      <span className="text-caption font-medium text-ink">{copy.openings.wallLabel}</span>
                      <div className="grid grid-cols-2 gap-2">
                        {(["front", "back", "left", "right"] as WallSide[]).map((side) => (
                          <StudioOptionChip
                            key={side}
                            label={copy.openings.walls[side]}
                            active={newOpeningWall === side}
                            onClick={() => setNewOpeningWall(side)}
                            className="justify-center"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="text-caption font-medium text-ink">{copy.openings.kindLabel}</span>
                      <div className="grid grid-cols-2 gap-2">
                        {(["sectional-door", "door", "strip-window", "window"] as OpeningKind[]).map((kind) => (
                          <StudioOptionChip
                            key={kind}
                            label={copy.openings.kinds[kind]}
                            active={newOpeningKind === kind}
                            onClick={() => setNewOpeningKind(kind)}
                          />
                        ))}
                      </div>
                    </div>

                    <Button variant="primary" onClick={handleAddOpening} className="w-full">
                      <Plus aria-hidden size={18} />
                      {copy.openings.addButton}
                    </Button>
                  </StudioSectionGroup>

                  <StudioSectionGroup title={`${copy.openings.groupList} (${config.openings.length})`}>
                    {config.openings.length === 0 ? (
                      <p className="rounded-control border border-rule bg-paper-2 p-3 text-caption text-muted">
                        {copy.openings.empty}
                      </p>
                    ) : (
                      <ul className="flex flex-col gap-2">
                        {config.openings.map((op) => (
                          <li
                            key={op.id}
                            className="flex items-center justify-between gap-2 rounded-control border border-rule bg-paper-2 px-3 py-2 text-caption"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-ink">
                                {copy.openings.kinds[op.kind]}
                              </p>
                              <p className="text-muted tabular-nums">
                                {copy.openings.walls[op.side]} · {op.width.toFixed(1)}×{op.height.toFixed(1)} m
                              </p>
                            </div>
                            <button
                              type="button"
                              aria-label={`${copy.openings.remove} ${copy.openings.kinds[op.kind]}`}
                              onClick={() => handleRemoveOpening(op.id)}
                              className="inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-control border border-rule bg-paper text-ink-2 transition-colors hover:border-ink hover:text-ink"
                            >
                              <Trash2 aria-hidden size={14} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </StudioSectionGroup>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Live Engineering Summary Strip + Export / Inquiry Actions */}
      <section aria-labelledby="studio-summary-heading" className="flex flex-col gap-4">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 id="studio-summary-heading" className="font-display text-h3 font-semibold text-ink">
            {copy.summary.heading}
          </h2>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={handleDownloadSheet} disabled={isExporting}>
              <Download aria-hidden size={18} />
              {isExporting ? copy.summary.downloading : copy.summary.downloadSheet}
            </Button>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-accent px-6 text-small font-semibold text-paper transition-[background-color,transform] duration-150 ease-out hover:bg-accent-hover active:translate-y-px"
              >
                <MessageCircle aria-hidden size={18} />
                {copy.summary.whatsappCta}
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <StudioStatCard label={copy.summary.footprint} value={`${metrics.footprintArea} m²`} hint={`${config.width} × ${config.length} m`} />
          <StudioStatCard label={copy.summary.roofArea} value={`${metrics.roofArea} m²`} hint={`${copy.structure.roofTypes[config.roofType]}`} />
          <StudioStatCard label={copy.summary.ridgeHeight} value={`${metrics.ridgeHeight} m`} hint={`${copy.dimensions.eaveHeight}: ${config.eaveHeight} m`} />
          <StudioStatCard
            label={copy.summary.frames}
            value={`${metrics.frameCount} ${copy.summary.axesUnit}`}
            hint={`${metrics.baySpacing} m ${copy.summary.spacingHint} · ${metrics.footingCount} ${copy.summary.footingsHint}`}
          />
          <StudioStatCard
            label={copy.summary.steel}
            value={`~${metrics.estimatedSteelTons} t`}
            hint={activeTemplate.label[locale]}
            highlight
            className="col-span-2 lg:col-span-1"
          />
        </div>

        <p className="flex gap-3 rounded-control border border-rule bg-paper-2 p-4 text-small text-ink-2">
          <Info aria-hidden size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-accent" />
          <span>{copy.summary.disclaimer}</span>
        </p>
      </section>
    </div>
  );
}
