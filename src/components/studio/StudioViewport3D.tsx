"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { buildSteelScene, type BuiltSteelModel } from "@/lib/studio/buildSteelScene";
import { getRidgeHeight } from "@/lib/studio/metrics";
import type { CameraPreset, StudioConfig, StudioTheme } from "@/lib/studio/types";
import { cx } from "@/lib/cx";

export type StudioViewport3DHandle = {
  captureSnapshot: () => string | null;
  setCameraPreset: (preset: CameraPreset) => void;
};

type StudioViewport3DProps = {
  config: StudioConfig;
  theme: StudioTheme;
  activePreset?: CameraPreset;
  onReady?: () => void;
  fallbackLabel: string;
  hintLabel: string;
  ref?: Ref<StudioViewport3DHandle>;
  className?: string;
};

function getPresetCamera(preset: CameraPreset, config: StudioConfig): { pos: THREE.Vector3; target: THREE.Vector3 } {
  const maxSpan = Math.max(config.width, config.length);
  const ridgeY = getRidgeHeight(config);
  const targetY = Math.max(2, ridgeY * 0.42);
  const target = new THREE.Vector3(0, targetY, 0);

  switch (preset) {
    case "front":
      return {
        pos: new THREE.Vector3(0, Math.max(5, ridgeY * 0.72), config.length * 0.5 + maxSpan * 0.92),
        target,
      };
    case "side":
      return {
        pos: new THREE.Vector3(config.width * 0.5 + maxSpan * 0.96, Math.max(5, ridgeY * 0.72), 0),
        target,
      };
    case "top":
      return {
        pos: new THREE.Vector3(0, maxSpan * 1.48, 0.01),
        target: new THREE.Vector3(0, 0, 0),
      };
    case "interior":
      return {
        pos: new THREE.Vector3(0, Math.min(3.2, config.eaveHeight * 0.6), config.length * 0.44),
        target: new THREE.Vector3(0, Math.min(3.4, config.eaveHeight * 0.62), -config.length * 0.3),
      };
    case "iso":
    default:
      return {
        pos: new THREE.Vector3(maxSpan * 0.95, Math.max(12, maxSpan * 0.58), maxSpan * 1.02),
        target,
      };
  }
}

export function StudioViewport3D({
  config,
  theme,
  onReady,
  fallbackLabel,
  hintLabel,
  ref,
  className,
}: StudioViewport3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const gridRef = useRef<THREE.GridHelper | null>(null);
  const modelRef = useRef<BuiltSteelModel | null>(null);
  const targetCamRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);
  const configRef = useRef(config);
  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useImperativeHandle(ref, () => ({
    captureSnapshot: () => {
      const renderer = rendererRef.current;
      const scene = sceneRef.current;
      const camera = cameraRef.current;
      if (!renderer || !scene || !camera) return null;
      renderer.render(scene, camera);
      return renderer.domElement.toDataURL("image/png");
    },
    setCameraPreset: (preset: CameraPreset) => {
      targetCamRef.current = getPresetCamera(preset, configRef.current);
    },
  }));

  // Initialize Three.js renderer, scene, lights, controls
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: true,
      });
    } catch {
      queueMicrotask(() => setWebglError(true));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.setAttribute("aria-label", "3D interactive steel structure model");

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.25, 280);
    const initCam = getPresetCamera("iso", configRef.current);
    camera.position.copy(initCam.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(initCam.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.025;
    controls.minDistance = 5;
    controls.maxDistance = 120;
    controls.update();

    const cancelTransition = () => {
      targetCamRef.current = null;
    };
    controls.addEventListener("start", cancelTransition);

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xf6f8f5, 0x5c605c, 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff8eb, 1.9);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 140;
    const d = 38;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xc2d5e0, 0.55);
    fillLight.position.set(-28, 18, -22);
    scene.add(fillLight);

    // Ground shadow catcher plane
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.ShadowMaterial({ opacity: 0.2 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.08;
    ground.receiveShadow = true;
    scene.add(ground);

    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;
    controlsRef.current = controls;
    sunLightRef.current = sunLight;
    hemiLightRef.current = hemiLight;

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    ro.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const tCam = targetCamRef.current;
      if (tCam) {
        camera.position.lerp(tCam.pos, 0.12);
        controls.target.lerp(tCam.target, 0.12);
        if (camera.position.distanceTo(tCam.pos) < 0.08 && controls.target.distanceTo(tCam.target) < 0.08) {
          camera.position.copy(tCam.pos);
          controls.target.copy(tCam.target);
          targetCamRef.current = null;
        }
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    onReady?.();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener("start", cancelTransition);
      controls.dispose();
      modelRef.current?.dispose();
      modelRef.current = null;
      ground.geometry.dispose();
      (ground.material as THREE.Material).dispose();
      if (gridRef.current) {
        gridRef.current.geometry.dispose();
        const gm = gridRef.current.material;
        if (Array.isArray(gm)) gm.forEach((m) => m.dispose());
        else gm.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady]);

  // Apply studio theme (blueprint basalt vs architectural paper)
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const bgHex = theme === "blueprint" ? 0x1a1f23 : 0xecece7;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.Fog(bgHex, 62, 165);

    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = theme === "blueprint" ? 0.92 : 1.25;
    }

    if (gridRef.current) {
      scene.remove(gridRef.current);
      gridRef.current.geometry.dispose();
      const gm = gridRef.current.material;
      if (Array.isArray(gm)) gm.forEach((m) => m.dispose());
      else gm.dispose();
    }

    const major = theme === "blueprint" ? 0x3b484e : 0xaaa9a2;
    const minor = theme === "blueprint" ? 0x262f34 : 0xd2d1cb;
    const grid = new THREE.GridHelper(120, 60, major, minor);
    grid.position.y = -0.07;
    scene.add(grid);
    gridRef.current = grid;
  }, [theme]);

  // Update sun angle dynamically
  useEffect(() => {
    const sun = sunLightRef.current;
    if (!sun) return;
    const angle = THREE.MathUtils.degToRad(20 + (config.sunProgress / 100) * 140);
    const radius = 48;
    const elev = Math.sin(angle) * 34 + 10;
    sun.position.set(Math.cos(angle) * radius, elev, Math.sin(angle * 0.72) * 32 + 16);
    sun.intensity = 1.45 + Math.sin(angle) * 0.65;
  }, [config.sunProgress]);

  // Rebuild procedural 3D steel structure model when parameters or theme change
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (modelRef.current) {
      scene.remove(modelRef.current.group);
      modelRef.current.dispose();
      modelRef.current = null;
    }
    const built = buildSteelScene(config, theme);
    scene.add(built.group);
    modelRef.current = built;
  }, [config, theme]);

  if (webglError) {
    return (
      <div
        className={cx(
          "flex h-full min-h-[22rem] items-center justify-center rounded-control border border-rule bg-paper-2 p-6 text-center text-small text-ink-2",
          className,
        )}
      >
        {fallbackLabel}
      </div>
    );
  }

  return (
    <div
      className={cx(
        "relative h-full min-h-[22rem] w-full overflow-hidden",
        theme === "blueprint" ? "bg-basalt" : "bg-paper-2",
        className,
      )}
    >
      <div ref={containerRef} className="h-full w-full touch-none" />
      <p
        className={cx(
          "pointer-events-none absolute bottom-3 left-3 rounded-control px-2.5 py-1 text-caption",
          theme === "blueprint"
            ? "bg-basalt/80 text-on-basalt-muted"
            : "bg-paper/85 text-muted",
        )}
      >
        {hintLabel}
      </p>
    </div>
  );
}
