import * as THREE from "three";
import { getRidgeHeight } from "./metrics";
import type { CladdingMaterial, OpeningKind, StudioConfig, StudioTheme, StructureOpening } from "./types";

type Disposables = {
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
  textures: THREE.Texture[];
};

export type BuiltSteelModel = {
  group: THREE.Group;
  dispose: () => void;
};

function track<T extends THREE.BufferGeometry | THREE.Material | THREE.Texture>(
  bag: Disposables,
  item: T,
): T {
  if (item instanceof THREE.BufferGeometry) bag.geometries.push(item);
  else if (item instanceof THREE.Material) bag.materials.push(item);
  else bag.textures.push(item);
  return item;
}

function createCladdingTexture(
  kind: CladdingMaterial,
  baseHex: string,
  bag: Disposables,
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 256;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  if (kind === "sandwich-panel") {
    const panelStep = 64;
    for (let x = 0; x < size; x += 16) {
      ctx.fillStyle = x % panelStep === 0 ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.05)";
      ctx.fillRect(x, 0, x % panelStep === 0 ? 2 : 1, size);
      bCtx.fillStyle = x % panelStep === 0 ? "#404040" : "#a8a8a8";
      bCtx.fillRect(x, 0, 2, size);
    }
    for (let y = 0; y < size; y += 64) {
      ctx.fillStyle = "rgba(0,0,0,0.07)";
      ctx.fillRect(0, y, size, 1);
      bCtx.fillStyle = "#5a5a5a";
      bCtx.fillRect(0, y, size, 2);
    }
  } else if (kind === "corrugated-steel") {
    for (let x = 0; x < size; x += 16) {
      const grad = ctx.createLinearGradient(x, 0, x + 16, 0);
      grad.addColorStop(0, "rgba(0,0,0,0.18)");
      grad.addColorStop(0.4, "rgba(255,255,255,0.10)");
      grad.addColorStop(0.8, "rgba(0,0,0,0.12)");
      grad.addColorStop(1, "rgba(0,0,0,0.18)");
      ctx.fillStyle = grad;
      ctx.fillRect(x, 0, 16, size);

      const bGrad = bCtx.createLinearGradient(x, 0, x + 16, 0);
      bGrad.addColorStop(0, "#3a3a3a");
      bGrad.addColorStop(0.5, "#e0e0e0");
      bGrad.addColorStop(1, "#3a3a3a");
      bCtx.fillStyle = bGrad;
      bCtx.fillRect(x, 0, 16, size);
    }
  } else if (kind === "concrete") {
    for (let i = 0; i < 420; i++) {
      const x = (i * 53) % size;
      const y = (i * 97) % size;
      ctx.fillStyle = i % 2 === 0 ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.04)";
      ctx.fillRect(x, y, 4, 4);
    }
    ctx.strokeStyle = "rgba(0,0,0,0.12)";
    ctx.lineWidth = 2;
    for (let y = 0; y < size; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
      bCtx.fillStyle = "#505050";
      bCtx.fillRect(0, y, size, 2);
    }
    for (let x = 0; x < size; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
  } else if (kind === "stone") {
    const rows = 8;
    const rh = size / rows;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * 32;
      for (let x = -32; x < size + 32; x += 64) {
        const shade = ((r * 17 + x * 3) % 18) - 9;
        ctx.fillStyle = shade > 0 ? `rgba(255,255,255,${shade * 0.008})` : `rgba(0,0,0,${-shade * 0.01})`;
        ctx.fillRect(x + offset + 2, r * rh + 2, 60, rh - 4);
        ctx.strokeStyle = "rgba(0,0,0,0.2)";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + offset, r * rh, 64, rh);

        bCtx.fillStyle = "#b0b0b0";
        bCtx.fillRect(x + offset + 2, r * rh + 2, 60, rh - 4);
        bCtx.strokeStyle = "#2b2b2b";
        bCtx.lineWidth = 3;
        bCtx.strokeRect(x + offset, r * rh, 64, rh);
      }
    }
  } else if (kind === "wood") {
    for (let y = 0; y < size; y += 24) {
      ctx.fillStyle = y % 48 === 0 ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.04)";
      ctx.fillRect(0, y, size, 22);
      ctx.fillStyle = "rgba(0,0,0,0.24)";
      ctx.fillRect(0, y + 22, size, 2);

      bCtx.fillStyle = "#bababa";
      bCtx.fillRect(0, y, size, 22);
      bCtx.fillStyle = "#333333";
      bCtx.fillRect(0, y + 22, size, 2);
    }
  }

  const map = track(bag, new THREE.CanvasTexture(colorCanvas));
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.repeat.set(3, 1.5);

  const bumpMap = track(bag, new THREE.CanvasTexture(bumpCanvas));
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 1.5);

  return { map, bumpMap };
}

function createSlabTexture(bag: Disposables): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#AEAFAC";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 600; i++) {
    const x = (i * 73) % size;
    const y = (i * 41) % size;
    ctx.fillStyle = i % 2 === 0 ? "rgba(0,0,0,0.035)" : "rgba(255,255,255,0.04)";
    ctx.fillRect(x, y, 3, 3);
  }
  ctx.strokeStyle = "rgba(32,36,39,0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, size, size);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  const tex = track(bag, new THREE.CanvasTexture(canvas));
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(4, 6);
  return tex;
}

function createRoofRibTexture(baseHex: string, bag: Disposables): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  for (let x = 0; x < size; x += 16) {
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(x, 0, 2, size);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(x + 2, 0, 2, size);
  }
  for (let y = 0; y < size; y += 64) {
    ctx.fillStyle = "rgba(0,0,0,0.1)";
    ctx.fillRect(0, y, size, 1);
  }
  const tex = track(bag, new THREE.CanvasTexture(canvas));
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(5, 3);
  return tex;
}

function createDimensionSprite(text: string, theme: StudioTheme, bag: Disposables): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext("2d")!;

  const bg = theme === "blueprint" ? "#1B2024" : "#F1F1EE";
  const border = theme === "blueprint" ? "#7FB89A" : "#2B6449";
  const fg = theme === "blueprint" ? "#E9E9E5" : "#1C1F22";

  ctx.fillStyle = bg;
  ctx.fillRect(6, 8, 244, 56);
  ctx.strokeStyle = border;
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 8, 244, 56);

  ctx.fillStyle = fg;
  ctx.font = "700 32px ui-sans-serif, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 37);

  const tex = track(bag, new THREE.CanvasTexture(canvas));
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = track(bag, new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(4.2, 1.18, 1);
  sprite.renderOrder = 20;
  return sprite;
}

function addBeam(
  parent: THREE.Group,
  start: THREE.Vector3,
  end: THREE.Vector3,
  thickness: number,
  depth: number,
  material: THREE.Material,
  bag: Disposables,
  castShadow = true,
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = dir.length();
  const geom = track(bag, new THREE.BoxGeometry(thickness, len, depth));
  const mesh = new THREE.Mesh(geom, material);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addHColumn(
  parent: THREE.Group,
  x: number,
  z: number,
  height: number,
  mat: THREE.Material,
  footMat: THREE.Material,
  bag: Disposables,
  size = 0.34,
) {
  const flangeT = 0.045;
  const webT = 0.04;
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  // Concrete pad footing (tekil temel)
  const footGeom = track(bag, new THREE.BoxGeometry(1.15, 0.28, 1.15));
  const foot = new THREE.Mesh(footGeom, footMat);
  foot.position.y = 0.14;
  foot.receiveShadow = true;
  foot.castShadow = true;
  g.add(foot);

  // Steel base plate
  const plateGeom = track(bag, new THREE.BoxGeometry(size + 0.18, 0.05, size + 0.18));
  const plate = new THREE.Mesh(plateGeom, mat);
  plate.position.y = 0.305;
  g.add(plate);

  // H-beam web + two flanges
  const colH = Math.max(0.5, height - 0.33);
  const webGeom = track(bag, new THREE.BoxGeometry(size - flangeT * 2, colH, webT));
  const web = new THREE.Mesh(webGeom, mat);
  web.position.y = 0.33 + colH / 2;
  web.castShadow = true;
  g.add(web);

  const flangeGeom = track(bag, new THREE.BoxGeometry(flangeT, colH, size));
  const f1 = new THREE.Mesh(flangeGeom, mat);
  f1.position.set(-(size - flangeT) / 2, 0.33 + colH / 2, 0);
  f1.castShadow = true;
  g.add(f1);

  const f2 = new THREE.Mesh(flangeGeom, mat);
  f2.position.set((size - flangeT) / 2, 0.33 + colH / 2, 0);
  f2.castShadow = true;
  g.add(f2);

  parent.add(g);
}

function getRoofYAtX(x: number, config: StudioConfig, ridgeY: number): number {
  const halfW = config.width / 2;
  if (config.roofType === "flat") return config.eaveHeight + 0.25;
  if (config.roofType === "monopitch") {
    const t = (x + halfW) / config.width; // 0 left (low) -> 1 right (high)
    return config.eaveHeight + t * (ridgeY - config.eaveHeight);
  }
  const t = 1 - Math.abs(x) / halfW;
  return config.eaveHeight + t * (ridgeY - config.eaveHeight);
}

function createOpeningMesh(
  opening: StructureOpening,
  kind: OpeningKind,
  config: StudioConfig,
  bag: Disposables,
): THREE.Group {
  const g = new THREE.Group();
  const frameMat = track(
    bag,
    new THREE.MeshStandardMaterial({ color: "#22272B", roughness: 0.45, metalness: 0.6 }),
  );
  const w = opening.width;
  const h = opening.height;
  const thickness = 0.22;

  // Frame border
  const frameTop = new THREE.Mesh(track(bag, new THREE.BoxGeometry(w + 0.18, 0.12, thickness)), frameMat);
  frameTop.position.set(0, h / 2 + 0.04, 0);
  g.add(frameTop);

  const sideGeom = track(bag, new THREE.BoxGeometry(0.12, h + 0.1, thickness));
  const fL = new THREE.Mesh(sideGeom, frameMat);
  fL.position.set(-w / 2 - 0.04, 0, 0);
  g.add(fL);
  const fR = new THREE.Mesh(sideGeom, frameMat);
  fR.position.set(w / 2 + 0.04, 0, 0);
  g.add(fR);

  if (kind === "sectional-door") {
    const slatMat = track(
      bag,
      new THREE.MeshStandardMaterial({ color: "#394147", roughness: 0.42, metalness: 0.62 }),
    );
    const panel = new THREE.Mesh(track(bag, new THREE.BoxGeometry(w, h, 0.1)), slatMat);
    g.add(panel);
    const slats = Math.max(4, Math.round(h / 0.6));
    const lineMat = track(bag, new THREE.MeshStandardMaterial({ color: "#1A1F22", roughness: 0.7 }));
    for (let i = 1; i < slats; i++) {
      const y = -h / 2 + (h / slats) * i;
      const line = new THREE.Mesh(track(bag, new THREE.BoxGeometry(w - 0.04, 0.035, 0.13)), lineMat);
      line.position.y = y;
      g.add(line);
    }
    // Small glazed inspection strip in sectional door
    const glassMat = track(
      bag,
      new THREE.MeshStandardMaterial({ color: "#88B0BE", roughness: 0.15, metalness: 0.35 }),
    );
    const windowStrip = new THREE.Mesh(track(bag, new THREE.BoxGeometry(w * 0.72, 0.34, 0.14)), glassMat);
    windowStrip.position.y = h * 0.18;
    g.add(windowStrip);
  } else if (kind === "door") {
    const leafMat = track(
      bag,
      new THREE.MeshStandardMaterial({ color: "#2B6449", roughness: 0.5, metalness: 0.25 }),
    );
    const leaf = new THREE.Mesh(track(bag, new THREE.BoxGeometry(w, h, 0.08)), leafMat);
    g.add(leaf);
    const handleMat = track(
      bag,
      new THREE.MeshStandardMaterial({ color: "#D9DCE0", roughness: 0.25, metalness: 0.9 }),
    );
    const handle = new THREE.Mesh(track(bag, new THREE.BoxGeometry(0.18, 0.05, 0.16)), handleMat);
    handle.position.set(w * 0.3, -0.05, 0.06);
    g.add(handle);
  } else {
    const glassMat = track(
      bag,
      new THREE.MeshPhysicalMaterial({
        color: "#8EB8C9",
        roughness: 0.12,
        metalness: 0.1,
        transparent: true,
        opacity: 0.82,
        reflectivity: 0.8,
      }),
    );
    const glass = new THREE.Mesh(track(bag, new THREE.BoxGeometry(w, h, 0.08)), glassMat);
    g.add(glass);

    // Vertical mullions
    const mullionCount = Math.max(1, Math.round(w / 1.4));
    for (let i = 1; i < mullionCount; i++) {
      const x = -w / 2 + (w / mullionCount) * i;
      const m = new THREE.Mesh(track(bag, new THREE.BoxGeometry(0.06, h, 0.13)), frameMat);
      m.position.x = x;
      g.add(m);
    }
    const sill = new THREE.Mesh(track(bag, new THREE.BoxGeometry(w + 0.26, 0.1, thickness + 0.08)), frameMat);
    sill.position.set(0, -h / 2 - 0.03, 0);
    g.add(sill);
  }

  // Position opening on correct building face
  const halfW = config.width / 2;
  const halfL = config.length / 2;
  const yCenter = opening.sillHeight + h / 2 + 0.16;
  const eps = 0.14;

  if (opening.side === "front") {
    g.position.set(opening.offset, yCenter, halfL + eps);
  } else if (opening.side === "back") {
    g.position.set(opening.offset, yCenter, -halfL - eps);
    g.rotation.y = Math.PI;
  } else if (opening.side === "right") {
    g.position.set(halfW + eps, yCenter, opening.offset);
    g.rotation.y = Math.PI / 2;
  } else {
    g.position.set(-halfW - eps, yCenter, opening.offset);
    g.rotation.y = -Math.PI / 2;
  }

  return g;
}

export function buildSteelScene(config: StudioConfig, theme: StudioTheme): BuiltSteelModel {
  const bag: Disposables = { geometries: [], materials: [], textures: [] };
  const root = new THREE.Group();

  const W = config.width;
  const L = config.length;
  const halfW = W / 2;
  const halfL = L / 2;
  const H = config.eaveHeight;
  const ridgeY = getRidgeHeight(config);
  const frameCount = Math.max(2, config.bayCount + 1);
  const baySpacing = L / config.bayCount;

  // Materials
  const steelMat = track(
    bag,
    new THREE.MeshStandardMaterial({
      color: config.frameColor,
      metalness: 0.68,
      roughness: 0.36,
    }),
  );
  const secondarySteelMat = track(
    bag,
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.frameColor).offsetHSL(0, -0.05, 0.12),
      metalness: 0.58,
      roughness: 0.44,
    }),
  );
  const bracingMat = track(
    bag,
    new THREE.MeshStandardMaterial({
      color: theme === "blueprint" ? "#7FB89A" : "#2B6449",
      metalness: 0.55,
      roughness: 0.38,
    }),
  );
  const slabTex = createSlabTexture(bag);
  const slabMat = track(
    bag,
    new THREE.MeshStandardMaterial({ map: slabTex, roughness: 0.92, metalness: 0.04 }),
  );
  const footingMat = track(
    bag,
    new THREE.MeshStandardMaterial({ color: "#8C908E", roughness: 0.9, metalness: 0.05 }),
  );

  // 1. Concrete Foundation Slab + Curb
  const slabMargin = 0.55;
  const slabW = W + slabMargin * 2;
  const slabL = L + slabMargin * 2 + (config.hasCanopy ? 2.6 : 0);
  const slabZOffset = config.hasCanopy ? 1.3 : 0;
  const slabGeom = track(bag, new THREE.BoxGeometry(slabW, 0.24, slabL));
  const slab = new THREE.Mesh(slabGeom, slabMat);
  slab.position.set(0, 0.04, slabZOffset);
  slab.receiveShadow = true;
  slab.castShadow = true;
  root.add(slab);

  // 2. Primary Steel Structure (Columns, Rafters / Trusses, Purlins, Girts, Wind Bracing)
  const structureGroup = new THREE.Group();
  root.add(structureGroup);

  const zPositions: number[] = [];
  for (let i = 0; i < frameCount; i++) {
    zPositions.push(-halfL + i * baySpacing);
  }

  // Frames
  for (let i = 0; i < zPositions.length; i++) {
    const z = zPositions[i];
    const leftTopY = getRoofYAtX(-halfW, config, ridgeY);
    const rightTopY = getRoofYAtX(halfW, config, ridgeY);

    addHColumn(structureGroup, -halfW, z, leftTopY, steelMat, footingMat, bag, W >= 16 ? 0.38 : 0.3);
    addHColumn(structureGroup, halfW, z, rightTopY, steelMat, footingMat, bag, W >= 16 ? 0.38 : 0.3);

    // Gable end wind posts (orta kolonlar) for wide steel buildings
    if ((i === 0 || i === frameCount - 1) && W >= 12) {
      const postCount = W >= 18 ? 2 : 1;
      for (let p = 1; p <= postCount; p++) {
        const px = -halfW + (W / (postCount + 1)) * p;
        const py = getRoofYAtX(px, config, ridgeY);
        addHColumn(structureGroup, px, z, py, secondarySteelMat, footingMat, bag, 0.22);
      }
    }

    if (config.roofType === "gable") {
      const peak = new THREE.Vector3(0, ridgeY, z);
      const lTop = new THREE.Vector3(-halfW, leftTopY, z);
      const rTop = new THREE.Vector3(halfW, rightTopY, z);
      addBeam(structureGroup, lTop, peak, 0.26, 0.24, steelMat, bag);
      addBeam(structureGroup, rTop, peak, 0.26, 0.24, steelMat, bag);

      if (config.hasTrussRoof && W >= 8) {
        const chordY = H - 0.12;
        const cL = new THREE.Vector3(-halfW + 0.18, chordY, z);
        const cR = new THREE.Vector3(halfW - 0.18, chordY, z);
        addBeam(structureGroup, cL, cR, 0.12, 0.12, secondarySteelMat, bag);

        const segs = Math.max(4, Math.round(W / 2.2));
        for (let s = 1; s < segs; s++) {
          const x0 = -halfW + (W / segs) * s;
          const xPrev = -halfW + (W / segs) * (s - 1);
          const yTop = getRoofYAtX(x0, config, ridgeY) - 0.08;
          const yTopPrev = getRoofYAtX(xPrev, config, ridgeY) - 0.08;
          const botPt = new THREE.Vector3(x0, chordY, z);
          const topPt = new THREE.Vector3(x0, yTop, z);
          if (yTop - chordY > 0.25) {
            addBeam(structureGroup, botPt, topPt, 0.075, 0.075, secondarySteelMat, bag, false);
          }
          // Diagonal web member
          const diagStart = s <= segs / 2 ? new THREE.Vector3(xPrev, chordY, z) : new THREE.Vector3(x0, chordY, z);
          const diagEnd = s <= segs / 2 ? topPt : new THREE.Vector3(xPrev, yTopPrev, z);
          if (diagStart.distanceTo(diagEnd) > 0.4) {
            addBeam(structureGroup, diagStart, diagEnd, 0.065, 0.065, secondarySteelMat, bag, false);
          }
        }
      }
    } else if (config.roofType === "monopitch") {
      const lTop = new THREE.Vector3(-halfW, leftTopY, z);
      const rTop = new THREE.Vector3(halfW, rightTopY, z);
      addBeam(structureGroup, lTop, rTop, 0.28, 0.24, steelMat, bag);

      if (config.hasTrussRoof && W >= 8) {
        const chordY = H - 0.15;
        addBeam(
          structureGroup,
          new THREE.Vector3(-halfW + 0.15, chordY, z),
          new THREE.Vector3(halfW - 0.15, chordY, z),
          0.11,
          0.11,
          secondarySteelMat,
          bag,
        );
        const segs = Math.max(4, Math.round(W / 2.4));
        for (let s = 1; s < segs; s++) {
          const x = -halfW + (W / segs) * s;
          const yTop = getRoofYAtX(x, config, ridgeY) - 0.06;
          if (yTop - chordY > 0.25) {
            addBeam(
              structureGroup,
              new THREE.Vector3(x, chordY, z),
              new THREE.Vector3(x, yTop, z),
              0.07,
              0.07,
              secondarySteelMat,
              bag,
              false,
            );
          }
        }
      }
    } else {
      addBeam(
        structureGroup,
        new THREE.Vector3(-halfW, H + 0.25, z),
        new THREE.Vector3(halfW, H + 0.25, z),
        0.3,
        0.24,
        steelMat,
        bag,
      );
    }
  }

  // Longitudinal eave beams
  const leftEaveY = getRoofYAtX(-halfW, config, ridgeY);
  const rightEaveY = getRoofYAtX(halfW, config, ridgeY);
  addBeam(
    structureGroup,
    new THREE.Vector3(-halfW, leftEaveY, -halfL),
    new THREE.Vector3(-halfW, leftEaveY, halfL),
    0.18,
    0.18,
    steelMat,
    bag,
  );
  addBeam(
    structureGroup,
    new THREE.Vector3(halfW, rightEaveY, -halfL),
    new THREE.Vector3(halfW, rightEaveY, halfL),
    0.18,
    0.18,
    steelMat,
    bag,
  );

  // Roof Purlins (Aşık profilleri)
  const purlinRows = Math.max(4, Math.round(W / 2.6));
  for (let i = 0; i <= purlinRows; i++) {
    const x = -halfW + (W / purlinRows) * i;
    const py = getRoofYAtX(x, config, ridgeY) + 0.08;
    addBeam(
      structureGroup,
      new THREE.Vector3(x, py, -halfL - 0.35),
      new THREE.Vector3(x, py, halfL + 0.35),
      0.085,
      0.11,
      secondarySteelMat,
      bag,
      false,
    );
  }

  // Wall Girts (Yan kuşak profilleri)
  const girtRows = Math.max(2, Math.floor(H / 2.1));
  for (let i = 1; i <= girtRows; i++) {
    const gy = (H / (girtRows + 1)) * i;
    addBeam(
      structureGroup,
      new THREE.Vector3(-halfW - 0.08, gy, -halfL),
      new THREE.Vector3(-halfW - 0.08, gy, halfL),
      0.07,
      0.09,
      secondarySteelMat,
      bag,
      false,
    );
    addBeam(
      structureGroup,
      new THREE.Vector3(halfW + 0.08, gy, -halfL),
      new THREE.Vector3(halfW + 0.08, gy, halfL),
      0.07,
      0.09,
      secondarySteelMat,
      bag,
      false,
    );
  }

  // Diagonal X Wind Bracing in end bays (Rüzgar çaprazları)
  if (config.bayCount >= 2) {
    const braceBays = config.bayCount >= 3 ? [0, config.bayCount - 1] : [0];
    for (const bi of braceBays) {
      const z0 = zPositions[bi];
      const z1 = zPositions[bi + 1];
      for (const sideX of [-halfW, halfW]) {
        const topY = getRoofYAtX(sideX, config, ridgeY) - 0.25;
        addBeam(
          structureGroup,
          new THREE.Vector3(sideX, 0.45, z0),
          new THREE.Vector3(sideX, topY, z1),
          0.055,
          0.055,
          bracingMat,
          bag,
          false,
        );
        addBeam(
          structureGroup,
          new THREE.Vector3(sideX, 0.45, z1),
          new THREE.Vector3(sideX, topY, z0),
          0.055,
          0.055,
          bracingMat,
          bag,
          false,
        );
      }
      // Roof plan cross-bracing
      const midXLeft = -halfW * 0.5;
      const midXRight = halfW * 0.5;
      const yL = getRoofYAtX(midXLeft, config, ridgeY);
      const yR = getRoofYAtX(midXRight, config, ridgeY);
      addBeam(
        structureGroup,
        new THREE.Vector3(-halfW, getRoofYAtX(-halfW, config, ridgeY), z0),
        new THREE.Vector3(midXLeft, yL, z1),
        0.045,
        0.045,
        bracingMat,
        bag,
        false,
      );
      addBeam(
        structureGroup,
        new THREE.Vector3(halfW, getRoofYAtX(halfW, config, ridgeY), z0),
        new THREE.Vector3(midXRight, yR, z1),
        0.045,
        0.045,
        bracingMat,
        bag,
        false,
      );
    }
  }

  // 3. Optional Overhead Crane Beam & Bridge (Gezer Köprülü Vinç)
  if (config.hasCraneBeam && H >= 4.5) {
    const craneY = H - 1.45;
    const craneMat = track(
      bag,
      new THREE.MeshStandardMaterial({ color: "#D4A024", roughness: 0.4, metalness: 0.45 }),
    );
    const railX = halfW - 0.55;

    // Brackets & runway girders
    for (const z of zPositions) {
      addBeam(
        structureGroup,
        new THREE.Vector3(-halfW, craneY - 0.35, z),
        new THREE.Vector3(-railX, craneY - 0.12, z),
        0.16,
        0.22,
        steelMat,
        bag,
      );
      addBeam(
        structureGroup,
        new THREE.Vector3(halfW, craneY - 0.35, z),
        new THREE.Vector3(railX, craneY - 0.12, z),
        0.16,
        0.22,
        steelMat,
        bag,
      );
    }
    addBeam(
      structureGroup,
      new THREE.Vector3(-railX, craneY, -halfL),
      new THREE.Vector3(-railX, craneY, halfL),
      0.22,
      0.34,
      craneMat,
      bag,
    );
    addBeam(
      structureGroup,
      new THREE.Vector3(railX, craneY, -halfL),
      new THREE.Vector3(railX, craneY, halfL),
      0.22,
      0.34,
      craneMat,
      bag,
    );

    // Bridge crane parked at ~35% length
    const bridgeZ = -halfL + L * 0.35;
    addBeam(
      structureGroup,
      new THREE.Vector3(-railX, craneY + 0.38, bridgeZ - 0.45),
      new THREE.Vector3(railX, craneY + 0.38, bridgeZ - 0.45),
      0.28,
      0.42,
      craneMat,
      bag,
    );
    addBeam(
      structureGroup,
      new THREE.Vector3(-railX, craneY + 0.38, bridgeZ + 0.45),
      new THREE.Vector3(railX, craneY + 0.38, bridgeZ + 0.45),
      0.28,
      0.42,
      craneMat,
      bag,
    );
    // Hoist trolley
    const trolley = new THREE.Mesh(
      track(bag, new THREE.BoxGeometry(1.1, 0.55, 1.15)),
      track(bag, new THREE.MeshStandardMaterial({ color: "#2B3034", roughness: 0.45, metalness: 0.6 })),
    );
    trolley.position.set(1.2, craneY + 0.72, bridgeZ);
    trolley.castShadow = true;
    structureGroup.add(trolley);
  }

  // 4. Optional Mezzanine Floor (Asma Kat)
  if (config.hasMezzanine && H >= 4.2 && L >= 10) {
    const mezzY = 3.1;
    const mezzD = Math.min(7, L * 0.32);
    const mezzZ = -halfL + mezzD / 2 + 0.12;
    const deckMat = track(
      bag,
      new THREE.MeshStandardMaterial({ color: "#9C9E9A", roughness: 0.8, metalness: 0.15 }),
    );
    const deck = new THREE.Mesh(track(bag, new THREE.BoxGeometry(W - 0.4, 0.22, mezzD)), deckMat);
    deck.position.set(0, mezzY, mezzZ);
    deck.castShadow = true;
    deck.receiveShadow = true;
    structureGroup.add(deck);

    // Mezzanine edge girder + support columns
    const edgeZ = mezzZ + mezzD / 2;
    addBeam(
      structureGroup,
      new THREE.Vector3(-halfW + 0.2, mezzY - 0.12, edgeZ),
      new THREE.Vector3(halfW - 0.2, mezzY - 0.12, edgeZ),
      0.22,
      0.26,
      steelMat,
      bag,
    );
    const postCount = Math.max(2, Math.floor(W / 5));
    for (let i = 1; i < postCount; i++) {
      const px = -halfW + (W / postCount) * i;
      addBeam(
        structureGroup,
        new THREE.Vector3(px, 0.16, edgeZ),
        new THREE.Vector3(px, mezzY - 0.12, edgeZ),
        0.18,
        0.18,
        steelMat,
        bag,
      );
    }
    // Safety handrail
    addBeam(
      structureGroup,
      new THREE.Vector3(-halfW + 0.3, mezzY + 1.05, edgeZ),
      new THREE.Vector3(halfW - 0.3, mezzY + 1.05, edgeZ),
      0.06,
      0.06,
      bracingMat,
      bag,
      false,
    );
  }

  // 5. Exterior Wall Cladding Shell (controlled by claddingOpacity slider)
  const claddingAlpha = config.claddingOpacity;
  if (claddingAlpha > 0.02) {
    const { map, bumpMap } = createCladdingTexture(config.wallCladding, config.wallColor, bag);
    const wallMat = track(
      bag,
      new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.08,
        roughness: config.wallCladding === "corrugated-steel" ? 0.42 : 0.72,
        metalness:
          config.wallCladding === "corrugated-steel"
            ? 0.42
            : config.wallCladding === "sandwich-panel"
              ? 0.22
              : 0.05,
        transparent: claddingAlpha < 0.99,
        opacity: claddingAlpha,
        depthWrite: claddingAlpha >= 0.96,
        side: THREE.DoubleSide,
      }),
    );

    const wallThick = 0.14;
    // Left wall
    const leftH = getRoofYAtX(-halfW, config, ridgeY) - 0.12;
    const leftWall = new THREE.Mesh(track(bag, new THREE.BoxGeometry(wallThick, leftH, L)), wallMat);
    leftWall.position.set(-halfW - wallThick / 2, 0.16 + leftH / 2, 0);
    leftWall.castShadow = claddingAlpha > 0.5;
    leftWall.receiveShadow = true;
    root.add(leftWall);

    // Right wall
    const rightH = getRoofYAtX(halfW, config, ridgeY) - 0.12;
    const rightWall = new THREE.Mesh(track(bag, new THREE.BoxGeometry(wallThick, rightH, L)), wallMat);
    rightWall.position.set(halfW + wallThick / 2, 0.16 + rightH / 2, 0);
    rightWall.castShadow = claddingAlpha > 0.5;
    rightWall.receiveShadow = true;
    root.add(rightWall);

    // Front & Back gable/wall polygons extruded cleanly
    const shape = new THREE.Shape();
    shape.moveTo(-halfW - 0.12, 0.16);
    shape.lineTo(halfW + 0.12, 0.16);
    shape.lineTo(halfW + 0.12, rightH + 0.16);
    if (config.roofType === "gable") {
      shape.lineTo(0, ridgeY + 0.08);
    }
    shape.lineTo(-halfW - 0.12, leftH + 0.16);
    shape.closePath();

    const endGeom = track(
      bag,
      new THREE.ExtrudeGeometry(shape, { depth: wallThick, bevelEnabled: false }),
    );
    const frontWall = new THREE.Mesh(endGeom, wallMat);
    frontWall.position.z = halfL;
    frontWall.castShadow = claddingAlpha > 0.5;
    frontWall.receiveShadow = true;
    root.add(frontWall);

    const backWall = new THREE.Mesh(endGeom, wallMat);
    backWall.position.z = -halfL - wallThick;
    backWall.castShadow = claddingAlpha > 0.5;
    backWall.receiveShadow = true;
    root.add(backWall);

    // Openings (doors / sectional doors / windows)
    for (const op of config.openings) {
      root.add(createOpeningMesh(op, op.kind, config, bag));
    }
  }

  // 6. Roof Sheeting + Optional Skylight Strips + Gutters
  const roofOverhangX = 0.45;
  const roofOverhangZ = 0.55;
  const roofTex = createRoofRibTexture(config.roofColor, bag);
  const roofOpacity = Math.max(0.22, Math.min(1, config.claddingOpacity + 0.18));
  const roofMat = track(
    bag,
    new THREE.MeshStandardMaterial({
      map: roofTex,
      roughness: 0.4,
      metalness: 0.48,
      transparent: config.claddingOpacity < 0.85,
      opacity: config.claddingOpacity <= 0.02 ? 0.18 : roofOpacity,
      side: THREE.DoubleSide,
    }),
  );
  const skylightMat = track(
    bag,
    new THREE.MeshPhysicalMaterial({
      color: "#D7ECF2",
      roughness: 0.15,
      metalness: 0.05,
      transparent: true,
      opacity: 0.72,
      emissive: "#8CB5C4",
      emissiveIntensity: 0.18,
    }),
  );

  const roofLen = L + roofOverhangZ * 2;
  if (config.roofType === "gable") {
    const rise = ridgeY - H;
    const angle = Math.atan2(rise, halfW);
    const eaveOverhangSlope = roofOverhangX / Math.max(0.25, Math.cos(angle));
    const slopeLen = Math.hypot(halfW, rise) + eaveOverhangSlope;
    const ridgeSurfaceY = ridgeY + 0.16;

    const panelGeom = track(bag, new THREE.BoxGeometry(slopeLen, 0.12, roofLen));
    const leftSlope = new THREE.Mesh(panelGeom, roofMat);
    leftSlope.position.set(
      -(Math.cos(angle) * slopeLen) / 2,
      ridgeSurfaceY - (Math.sin(angle) * slopeLen) / 2,
      0,
    );
    leftSlope.rotation.z = angle;
    leftSlope.castShadow = true;
    leftSlope.receiveShadow = true;
    root.add(leftSlope);

    const rightSlope = new THREE.Mesh(panelGeom, roofMat);
    rightSlope.position.set(
      (Math.cos(angle) * slopeLen) / 2,
      ridgeSurfaceY - (Math.sin(angle) * slopeLen) / 2,
      0,
    );
    rightSlope.rotation.z = -angle;
    rightSlope.castShadow = true;
    rightSlope.receiveShadow = true;
    root.add(rightSlope);

    // Ridge cap
    const ridgeCap = new THREE.Mesh(
      track(bag, new THREE.BoxGeometry(0.45, 0.16, roofLen + 0.08)),
      steelMat,
    );
    ridgeCap.position.set(0, ridgeSurfaceY + 0.08, 0);
    root.add(ridgeCap);

    // Translucent roof skylight strips
    if (config.hasSkylight) {
      const stripGeom = track(bag, new THREE.BoxGeometry(1.35, 0.15, roofLen * 0.68));
      const sL = new THREE.Mesh(stripGeom, skylightMat);
      sL.position.set(-halfW * 0.34, getRoofYAtX(-halfW * 0.34, config, ridgeY) + 0.2, 0);
      sL.rotation.z = angle;
      root.add(sL);
      const sR = new THREE.Mesh(stripGeom, skylightMat);
      sR.position.set(halfW * 0.34, getRoofYAtX(halfW * 0.34, config, ridgeY) + 0.2, 0);
      sR.rotation.z = -angle;
      root.add(sR);
    }
  } else if (config.roofType === "monopitch") {
    const rise = ridgeY - H;
    const slopeLen = Math.hypot(W, rise) + roofOverhangX * 2;
    const angle = Math.atan2(rise, W);
    const roofMesh = new THREE.Mesh(
      track(bag, new THREE.BoxGeometry(slopeLen, 0.14, roofLen)),
      roofMat,
    );
    roofMesh.position.set(0, (H + ridgeY) / 2 + 0.16, 0);
    roofMesh.rotation.z = angle;
    roofMesh.castShadow = true;
    roofMesh.receiveShadow = true;
    root.add(roofMesh);

    if (config.hasSkylight) {
      const strip = new THREE.Mesh(
        track(bag, new THREE.BoxGeometry(W * 0.42, 0.17, roofLen * 0.62)),
        skylightMat,
      );
      strip.position.set(0, getRoofYAtX(0, config, ridgeY) + 0.22, 0);
      strip.rotation.z = angle;
      root.add(strip);
    }
  } else {
    const roofMesh = new THREE.Mesh(
      track(bag, new THREE.BoxGeometry(W + roofOverhangX * 2, 0.28, roofLen)),
      roofMat,
    );
    roofMesh.position.set(0, H + 0.36, 0);
    roofMesh.castShadow = true;
    roofMesh.receiveShadow = true;
    root.add(roofMesh);

    if (config.hasSkylight) {
      const lantern = new THREE.Mesh(
        track(bag, new THREE.BoxGeometry(W * 0.32, 0.42, L * 0.45)),
        skylightMat,
      );
      lantern.position.set(0, H + 0.68, 0);
      root.add(lantern);
    }
  }

  // 7. Optional Front Canopy / Veranda (Sundurma / Veranda)
  if (config.hasCanopy) {
    const canopyD = 2.6;
    const canopyH = Math.min(H - 0.55, 4.1);
    const canopyZ = halfL + canopyD;
    const cMat = track(
      bag,
      new THREE.MeshStandardMaterial({
        color: config.roofColor,
        roughness: 0.4,
        metalness: 0.45,
      }),
    );
    const canopyRoof = new THREE.Mesh(
      track(bag, new THREE.BoxGeometry(W * 0.86, 0.14, canopyD + 0.2)),
      cMat,
    );
    canopyRoof.position.set(0, canopyH, halfL + canopyD / 2);
    canopyRoof.rotation.x = 0.09;
    canopyRoof.castShadow = true;
    root.add(canopyRoof);

    // Canopy support columns
    addHColumn(root, -W * 0.4, canopyZ - 0.12, canopyH - 0.1, steelMat, footingMat, bag, 0.16);
    addHColumn(root, W * 0.4, canopyZ - 0.12, canopyH - 0.1, steelMat, footingMat, bag, 0.16);
  }

  // 8. Architectural 3D Dimension Lines & Labels
  if (config.showDimensions) {
    const dimColor = theme === "blueprint" ? 0x7fb89a : 0x2b6449;
    const lineMat = track(bag, new THREE.LineBasicMaterial({ color: dimColor }));

    const addDimLine = (p1: THREE.Vector3, p2: THREE.Vector3, label: string, labelOffset: THREE.Vector3) => {
      const geom = track(bag, new THREE.BufferGeometry().setFromPoints([p1, p2]));
      const line = new THREE.Line(geom, lineMat);
      root.add(line);
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5).add(labelOffset);
      const sprite = createDimensionSprite(label, theme, bag);
      sprite.position.copy(mid);
      root.add(sprite);
    };

    const offsetDist = 2.6 + (config.hasCanopy ? 2.4 : 0);
    // Width dimension (front)
    addDimLine(
      new THREE.Vector3(-halfW, 0.12, halfL + offsetDist),
      new THREE.Vector3(halfW, 0.12, halfL + offsetDist),
      `${W.toFixed(1)} m`,
      new THREE.Vector3(0, 0.8, 0),
    );
    // Length dimension (right)
    addDimLine(
      new THREE.Vector3(halfW + 2.6, 0.12, -halfL),
      new THREE.Vector3(halfW + 2.6, 0.12, halfL),
      `${L.toFixed(1)} m`,
      new THREE.Vector3(0, 0.8, 0),
    );
    // Height dimension (front-right)
    addDimLine(
      new THREE.Vector3(halfW + 1.8, 0.16, halfL + 1.8),
      new THREE.Vector3(halfW + 1.8, ridgeY, halfL + 1.8),
      `H=${ridgeY.toFixed(1)} m`,
      new THREE.Vector3(2.3, 0, 0),
    );
  }

  return {
    group: root,
    dispose: () => {
      bag.geometries.forEach((g) => g.dispose());
      bag.materials.forEach((m) => m.dispose());
      bag.textures.forEach((t) => t.dispose());
    },
  };
}
