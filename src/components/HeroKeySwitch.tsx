import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

interface HeroKeySwitchProps {
  /** Controlled hover/open state triggered by pointer hover, tap, or keyboard focus */
  isOpen: boolean;
  onToggleOpen?: () => void;
  onHoverChange?: (hovered: boolean) => void;
  reducedMotion?: boolean;
  /** Normalized pointer coords (-0.5..0.5) across the hero stage for responsive 3D rotation */
  pointer?: { x: number; y: number };
  className?: string;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function staggerProgress(globalT: number, start: number, end: number): number {
  return easeInOutCubic((globalT - start) / (end - start));
}

/**
 * Custom high-contrast macro photography softbox environment map.
 * Crisp pure-white narrow studio strips over deep obsidian create razor-sharp
 * liquid-glass specular reflections on the smoked esc® keycap and chrome spring.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer): {
  texture: THREE.Texture;
  dispose: () => void;
} {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x040202);

  const makePanel = (
    color: number,
    intensity: number,
    w: number,
    h: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0],
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    envScene.add(mesh);
  };

  // Sharp overhead softbox ribbon (glossy crystal crown highlight)
  makePanel(0xffffff, 7.2, 7.8, 2.8, [2.4, 7.6, 3.0]);
  // Tall razor-sharp vertical white strip on right (signature glass edge sheen from reference)
  makePanel(0xffffff, 9.5, 1.0, 9.0, [6.4, 1.2, 2.0]);
  // Crisp vertical left rim strip (clean silver separation against obsidian hero)
  makePanel(0xffffff, 8.2, 1.1, 8.5, [-6.6, 2.0, -2.0]);
  // Secondary thin front-upper highlight bar catching concave lip
  makePanel(0xfaf8f8, 5.5, 5.2, 0.7, [-1.0, 4.8, 6.2]);
  // Crimson bounce strip low-left (ties glass into the red switch underneath)
  makePanel(0xff2020, 4.0, 6.5, 2.8, [-4.5, -3.8, 2.8]);
  // Warm low-right bounce for gold pins
  makePanel(0xffdca8, 2.6, 5.5, 2.6, [3.0, -5.4, 3.4]);

  const rt = pmrem.fromScene(envScene, 0.025);
  const dispose = () => {
    rt.dispose();
    pmrem.dispose();
    envScene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        (obj.material as THREE.Material).dispose();
      }
    });
  };
  return { texture: rt.texture, dispose };
}

/**
 * Generates crisp minimalist `esc®` transparent canvas texture matching the reference keycap.
 */
function createEscLegendTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  // Subtle dark frosted shadow for crisp legibility at oblique glass angles
  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // Position cleanly inside the front-left concave top dish with safe edge clearance
  const x = 132;
  const y = 730;
  ctx.font = '400 248px "Inter", "Helvetica Neue", "Segoe UI", Arial, sans-serif';
  ctx.fillText('esc', x, y);

  // Crisp ® mark right next to `c` (bold enough to remain sharp at hero scale)
  const escWidth = ctx.measureText('esc').width;
  const regX = x + escWidth + 52;
  const regY = y - 34;
  const regR = 38;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.98)';
  ctx.lineWidth = 9.5;
  ctx.beginPath();
  ctx.arc(regX, regY, regR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = '700 44px "Inter", "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('R', regX, regY + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates subtle fine matte-POM micro-grain bump map for the red switch internals.
 */
function createSwitchGrainTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  let seed = 4207;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < img.data.length; i += 4) {
    const n = 114 + Math.floor((rand() - 0.5) * 44);
    img.data[i] = n;
    img.data[i + 1] = n;
    img.data[i + 2] = n;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, 'rgba(12, 2, 2, 0.76)');
  grad.addColorStop(0.38, 'rgba(24, 3, 3, 0.4)');
  grad.addColorStop(0.7, 'rgba(12, 2, 2, 0.12)');
  grad.addColorStop(1.0, 'rgba(5, 5, 5, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Generates an EXACT circular-fillet rounded rectangle ring.
 */
function buildRoundedRectRing(w: number, d: number, r: number, cornerSegs: number): [number, number][] {
  const cr = Math.min(r, w / 2 - 0.01, d / 2 - 0.01);
  const hx = w / 2 - cr;
  const hz = d / 2 - cr;
  const pts: [number, number][] = [];

  const corners: { cx: number; cz: number; startA: number }[] = [
    { cx: hx, cz: hz, startA: 0 },
    { cx: -hx, cz: hz, startA: Math.PI / 2 },
    { cx: -hx, cz: -hz, startA: Math.PI },
    { cx: hx, cz: -hz, startA: (Math.PI * 3) / 2 },
  ];

  for (const c of corners) {
    for (let s = 0; s <= cornerSegs; s++) {
      const a = c.startA + (s / cornerSegs) * (Math.PI / 2);
      pts.push([c.cx + Math.cos(a) * cr, c.cz + Math.sin(a) * cr]);
    }
  }
  return pts;
}

// Shared keycap dish dimensions so outer glass shell, Fresnel rim, and curved `esc®` legend align perfectly
const KEYCAP_TOP_W = 1.22;
const KEYCAP_TOP_D = 1.26;
const KEYCAP_HEIGHT = 0.7;
const KEYCAP_DISH_DEPTH = 0.11;
const KEYCAP_TOP_Z_SHIFT = -0.07;

function keycapDishDrop(x: number, lz: number): number {
  const nx = Math.min(1, Math.abs(x) / (KEYCAP_TOP_W * 0.49));
  const nz = Math.min(1, Math.abs(lz) / (KEYCAP_TOP_D * 0.49));
  return (1 - nx * nx * 0.9) * (1 - nz * nz * 0.25) * KEYCAP_DISH_DEPTH;
}

function keycapTopY(x: number, lz: number): number {
  const tiltY = (lz / (KEYCAP_TOP_D * 0.5)) * 0.042;
  return KEYCAP_HEIGHT - keycapDishDrop(x, lz) + tiltY;
}

/**
 * True sculpted Cherry/OEM R1 rounded-glass keycap geometry.
 */
function createKeycapGeometry(): THREE.BufferGeometry {
  const bottomW = 1.76;
  const bottomD = 1.76;
  const bottomR = 0.16;
  const topR = 0.15;
  const cornerSegs = 9;
  const ringCount = 4 * (cornerSegs + 1);
  const heightSegs = 22;

  function profileAt(v: number) {
    // Plush glass-molded shoulder radius catching crisp continuous silver Fresnel highlights
    const shoulder = v > 0.78 ? Math.sin(((v - 0.78) / 0.22) * (Math.PI / 2)) : 0;
    const botChamfer = v < 0.05 ? (1 - v / 0.05) * 0.025 : 0;
    const t = Math.pow(v, 0.96);
    const w = THREE.MathUtils.lerp(bottomW, KEYCAP_TOP_W, t) - botChamfer - shoulder * 0.06;
    const d = THREE.MathUtils.lerp(bottomD, KEYCAP_TOP_D, t) - botChamfer - shoulder * 0.06;
    const r = THREE.MathUtils.lerp(bottomR, topR, t) + shoulder * 0.03;
    const zShift = v * KEYCAP_TOP_Z_SHIFT;
    return { w, d, r, y: v * KEYCAP_HEIGHT, zShift };
  }

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const stride = ringCount + 1;

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    const { w, d, r, y, zShift } = profileAt(v);
    const ring = buildRoundedRectRing(w, d, r, cornerSegs);
    const topBlend = clamp01((v - 0.78) / 0.22);
    const smoothTopBlend = topBlend * topBlend * (3 - 2 * topBlend);

    for (let ix = 0; ix <= ringCount; ix++) {
      const [x, lz] = ring[ix % ringCount];
      const tiltY = (lz / (d * 0.5)) * 0.042 * smoothTopBlend;
      const drop = keycapDishDrop(x, lz) * smoothTopBlend;
      positions.push(x, y - drop + tiltY, lz + zShift);
      uvs.push(ix / ringCount, v);
    }
  }

  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < ringCount; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const capStart = positions.length / 3;
  const topRings = 12;
  const tp = profileAt(1);
  const topRing = buildRoundedRectRing(tp.w, tp.d, tp.r, cornerSegs);

  for (let ir = 0; ir <= topRings; ir++) {
    const frac = 1 - ir / topRings;
    for (let ix = 0; ix <= ringCount; ix++) {
      const [rx, rlz] = topRing[ix % ringCount];
      const x = rx * frac;
      const lz = rlz * frac;
      positions.push(x, keycapTopY(x, lz), lz + tp.zShift);
      uvs.push(ix / ringCount, 1.0);
    }
  }

  for (let ir = 0; ir < topRings; ir++) {
    for (let ix = 0; ix < ringCount; ix++) {
      const a = capStart + ir * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  // Thick polished crystal skirt bottom rim
  const wallT = 0.13;
  const lipStart = positions.length / 3;
  const lipRings = [
    buildRoundedRectRing(bottomW - 0.025, bottomD - 0.025, bottomR, cornerSegs).map(
      ([x, z]) => [x, 0, z] as [number, number, number],
    ),
    buildRoundedRectRing(
      bottomW - wallT * 2,
      bottomD - wallT * 2,
      Math.max(0.07, bottomR - 0.05),
      cornerSegs,
    ).map(([x, z]) => [x, 0, z] as [number, number, number]),
    buildRoundedRectRing(
      bottomW - wallT * 2.08,
      bottomD - wallT * 2.08,
      Math.max(0.07, bottomR - 0.05),
      cornerSegs,
    ).map(([x, z]) => [x, 0.22, z] as [number, number, number]),
  ];

  for (let iy = 0; iy < lipRings.length; iy++) {
    const lr = lipRings[iy];
    for (let ix = 0; ix <= ringCount; ix++) {
      const [px, py, pz] = lr[ix % ringCount];
      positions.push(px, py, pz);
      uvs.push(ix / ringCount, 0.06);
    }
  }

  for (let iy = 0; iy < lipRings.length - 1; iy++) {
    for (let ix = 0; ix < ringCount; ix++) {
      const a = lipStart + iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Curved patch conforming directly onto the concave glass keycap dish to hold the crisp `esc®` legend.
 */
function createLegendSurfaceGeometry(): THREE.BufferGeometry {
  const segs = 16;
  const planeW = KEYCAP_TOP_W * 0.84;
  const planeD = KEYCAP_TOP_D * 0.84;
  const geo = new THREE.PlaneGeometry(planeW, planeD, segs, segs);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    // PlaneGeometry starts in XY (+Y up = -Z back when rotated onto top dish)
    const lz = -pos.getY(i);
    pos.setXYZ(i, x, keycapTopY(x, lz) + 0.032, lz + KEYCAP_TOP_Z_SHIFT);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds the smoked obsidian crystal `esc®` keycap with:
 * - Outer glossy dark smoked glass shell
 * - Optical liquid-silver Fresnel rim glow shader (matches uploaded reference image!)
 * - Inset refraction thickness inner glass wall
 * - Curved floating white `esc®` legend in the lower-left dish corner
 * - Subtle dark smoked interior cross-stem mount socket peeking through
 */
function createGlassEscKeycapGroup(legendTex: THREE.CanvasTexture): THREE.Group {
  const group = new THREE.Group();
  const outerGeo = createKeycapGeometry();

  // 1. Deep smoked obsidian physical crystal shell
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0a0909,
    transparent: true,
    opacity: 0.62,
    roughness: 0.03,
    metalness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    reflectivity: 1.0,
    envMapIntensity: 2.9,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const outerMesh = new THREE.Mesh(outerGeo, glassMat);
  outerMesh.renderOrder = 4;
  group.add(outerMesh);

  // 2. Optical Fresnel liquid-silver rim shader wrapping rounded edges & concave ridge
  const fresnelMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uRimColor: { value: new THREE.Color(0xf6f4f3) },
      uRedTint: { value: new THREE.Color(0xff3830) },
    },
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying float vLocalY;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        vLocalY = position.y;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uRimColor;
      uniform vec3 uRedTint;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying float vLocalY;
      void main() {
        float ndotv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
        float fresnel = pow(1.0 - ndotv, 2.35);
        float softEdge = pow(1.0 - ndotv, 4.4);
        // Taper the very bottom lip gently so it reads like thick molded smoked glass, not a wireframe line
        float bottomSoft = smoothstep(0.0, 0.14, vLocalY);
        float botMix = smoothstep(0.32, 0.04, vLocalY) * 0.42;
        vec3 col = mix(uRimColor, uRedTint, botMix) * (fresnel * 0.56 + softEdge * 0.68);
        float alpha = clamp((fresnel * 0.54 + softEdge * 0.58) * (0.32 + 0.68 * bottomSoft), 0.0, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  const rimMesh = new THREE.Mesh(outerGeo, fresnelMat);
  rimMesh.scale.setScalar(1.003);
  rimMesh.renderOrder = 5;
  group.add(rimMesh);

  // 3. Inset thick-glass inner refraction wall (stays cleanly inside top dish)
  const innerGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x050404,
    transparent: true,
    opacity: 0.45,
    roughness: 0.08,
    metalness: 0.16,
    envMapIntensity: 1.5,
    depthWrite: false,
  });
  const innerWall = new THREE.Mesh(outerGeo, innerGlassMat);
  innerWall.scale.set(0.86, 0.82, 0.86);
  innerWall.position.y = 0.02;
  innerWall.renderOrder = 3;
  group.add(innerWall);

  // 4. Smoked glass MX mount socket faintly visible through the crystal walls
  const socketMat = new THREE.MeshPhysicalMaterial({
    color: 0x161212,
    transparent: true,
    opacity: 0.68,
    roughness: 0.25,
    metalness: 0.2,
  });
  const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.27, 0.24, 24), socketMat);
  socket.position.set(0, 0.14, -0.02);
  socket.renderOrder = 3;
  group.add(socket);

  // 5. Crisp curved white `esc®` legend hugging the concave top dish cleanly above glass surface
  const legendMat = new THREE.MeshBasicMaterial({
    map: legendTex,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    toneMapped: false,
  });
  const legendMesh = new THREE.Mesh(createLegendSurfaceGeometry(), legendMat);
  legendMesh.renderOrder = 10;
  group.add(legendMesh);

  return group;
}

/**
 * Fine 12-turn precision stainless chrome coiled MX switch spring.
 */
function createSpringGeometry(): THREE.BufferGeometry {
  const turns = 12;
  const height = 0.72;
  const radius = 0.2;
  const points: THREE.Vector3[] = [];
  const totalSamples = 280;

  for (let i = 0; i <= totalSamples; i++) {
    const t = i / totalSamples;
    const angle = t * turns * Math.PI * 2;
    let y: number;
    if (t < 0.05) {
      y = (t / 0.05) * 0.018;
    } else if (t > 0.95) {
      y = height - ((1 - t) / 0.05) * 0.018;
    } else {
      y = 0.018 + ((t - 0.05) / 0.9) * (height - 0.036);
    }
    points.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
  }

  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.TubeGeometry(curve, 280, 0.024, 14, false);
}

/**
 * Precision injection-molded dustproof MX cross stem in vibrant RCCTechz scarlet red.
 */
function createStemGroup(material: THREE.Material): THREE.Group {
  const group = new THREE.Group();

  const body = new THREE.Mesh(new RoundedBoxGeometry(0.64, 0.34, 0.56, 3, 0.024), material);
  body.position.y = 0.14;
  group.add(body);

  const railGeo = new RoundedBoxGeometry(0.11, 0.32, 0.2, 2, 0.018);
  const rL = new THREE.Mesh(railGeo, material);
  rL.position.set(-0.37, 0.14, 0);
  const rR = rL.clone();
  rR.position.x = 0.37;
  group.add(rL, rR);

  const legGeo = new RoundedBoxGeometry(0.085, 0.18, 0.075, 2, 0.014);
  const legL = new THREE.Mesh(legGeo, material);
  legL.position.set(-0.18, -0.05, -0.22);
  const legR = legL.clone();
  legR.position.x = 0.18;
  group.add(legL, legR);

  const crossX = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.3, 0.09, 2, 0.014), material);
  crossX.position.y = 0.43;
  const crossZ = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.3, 0.4, 2, 0.014), material);
  crossZ.position.y = 0.43;
  group.add(crossX, crossZ);

  const shroudGeo = new RoundedBoxGeometry(0.068, 0.27, 0.52, 2, 0.012);
  const shL = new THREE.Mesh(shroudGeo, material);
  shL.position.set(-0.245, 0.415, 0);
  const shR = shL.clone();
  shR.position.x = 0.245;

  const endTabGeo = new RoundedBoxGeometry(0.16, 0.27, 0.068, 2, 0.012);
  const tFL = new THREE.Mesh(endTabGeo, material);
  tFL.position.set(-0.2, 0.415, 0.225);
  const tFR = tFL.clone();
  tFR.position.x = 0.2;
  const tBL = tFL.clone();
  tBL.position.z = -0.225;
  const tBR = tFR.clone();
  tBR.position.z = -0.225;
  group.add(shL, shR, tFL, tFR, tBL, tBR);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.056, 0.3, 24), material);
  pole.position.y = -0.15;
  group.add(pole);

  return group;
}

/**
 * Crystal-clear molded polycarbonate upper switch housing.
 */
function createUpperHousingGroup(glassMat: THREE.Material, frostMat: THREE.Material): THREE.Group {
  const group = new THREE.Group();

  const wallFB = new RoundedBoxGeometry(1.42, 0.42, 0.11, 3, 0.022);
  const front = new THREE.Mesh(wallFB, glassMat);
  front.position.set(0, 0.17, 0.57);
  front.rotation.x = -0.27;
  const back = front.clone();
  back.position.z = -0.57;
  back.rotation.x = 0.27;

  const wallLR = new RoundedBoxGeometry(0.11, 0.42, 1.32, 3, 0.022);
  const left = new THREE.Mesh(wallLR, glassMat);
  left.position.set(-0.62, 0.17, 0);
  left.rotation.z = -0.27;
  const right = left.clone();
  right.position.x = 0.62;
  right.rotation.z = 0.27;
  group.add(front, back, left, right);

  const pillarGeo = new RoundedBoxGeometry(0.11, 0.44, 0.11, 2, 0.02);
  for (const sx of [-0.57, 0.57]) {
    for (const sz of [-0.54, 0.54]) {
      const p = new THREE.Mesh(pillarGeo, frostMat);
      p.position.set(sx, 0.17, sz);
      group.add(p);
    }
  }

  const topFBGeo = new RoundedBoxGeometry(1.26, 0.08, 0.23, 3, 0.02);
  const topF = new THREE.Mesh(topFBGeo, frostMat);
  topF.position.set(0, 0.37, 0.41);
  const topB = topF.clone();
  topB.position.z = -0.41;

  const topLRGeo = new RoundedBoxGeometry(0.25, 0.08, 0.62, 3, 0.02);
  const topL = new THREE.Mesh(topLRGeo, frostMat);
  topL.position.set(-0.48, 0.37, 0);
  const topR = topL.clone();
  topR.position.x = 0.48;
  group.add(topF, topB, topL, topR);

  const flangeFB = new RoundedBoxGeometry(1.56, 0.068, 0.12, 2, 0.016);
  const flF = new THREE.Mesh(flangeFB, frostMat);
  flF.position.set(0, -0.02, 0.675);
  const flB = flF.clone();
  flB.position.z = -0.675;

  const flangeLR = new RoundedBoxGeometry(0.12, 0.068, 1.48, 2, 0.016);
  const flL = new THREE.Mesh(flangeLR, frostMat);
  flL.position.set(-0.715, -0.02, 0);
  const flR = flL.clone();
  flR.position.x = 0.715;
  group.add(flF, flB, flL, flR);

  const ledLens = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.08, 0.07, 2, 0.015), frostMat);
  ledLens.position.set(0, 0.06, 0.66);
  group.add(ledLens);

  const legGeo = new RoundedBoxGeometry(0.068, 0.33, 0.145, 2, 0.014);
  for (const [lx, lz] of [
    [-0.71, -0.4],
    [-0.71, 0.4],
    [0.71, -0.4],
    [0.71, 0.4],
  ] as [number, number][]) {
    const leg = new THREE.Mesh(legGeo, frostMat);
    leg.position.set(lx, -0.2, lz);
    group.add(leg);
  }

  return group;
}

/**
 * Precision MX lower housing in deep matte crimson with slim latch hooks,
 * recessed dark floor, stamped brass leaf w/ silver crossbar, and tapered gold pins.
 */
function createLowerHousingGroup(
  bodyMat: THREE.Material,
  cavityMat: THREE.Material,
  goldMat: THREE.Material,
  silverMat: THREE.Material,
): THREE.Group {
  const group = new THREE.Group();

  const floor = new THREE.Mesh(new RoundedBoxGeometry(1.42, 0.12, 1.42, 3, 0.02), bodyMat);
  floor.position.y = -0.44;
  group.add(floor);

  const cavityFloor = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 1.2), cavityMat);
  cavityFloor.position.y = -0.375;
  group.add(cavityFloor);

  const wallFB = new RoundedBoxGeometry(1.42, 0.38, 0.11, 3, 0.018);
  const wF = new THREE.Mesh(wallFB, bodyMat);
  wF.position.set(0, -0.22, 0.655);
  const wB = wF.clone();
  wB.position.z = -0.655;

  const wallLR = new RoundedBoxGeometry(0.11, 0.38, 1.42, 3, 0.018);
  const wL = new THREE.Mesh(wallLR, bodyMat);
  wL.position.set(-0.655, -0.22, 0);
  const wR = wL.clone();
  wR.position.x = 0.655;
  group.add(wF, wB, wL, wR);

  const postGeo = new RoundedBoxGeometry(0.16, 0.3, 0.16, 2, 0.016);
  for (const [cx, cz] of [
    [-0.51, -0.51],
    [0.51, -0.51],
    [-0.51, 0.51],
    [0.51, 0.51],
  ] as [number, number][]) {
    const post = new THREE.Mesh(postGeo, bodyMat);
    post.position.set(cx, -0.23, cz);
    group.add(post);
  }

  const hookGeo = new RoundedBoxGeometry(0.065, 0.095, 0.19, 2, 0.012);
  for (const sx of [-0.73, 0.73]) {
    for (const sz of [-0.4, 0.4]) {
      const h = new THREE.Mesh(hookGeo, bodyMat);
      h.position.set(sx, -0.19, sz);
      group.add(h);
    }
  }
  const frontLip = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.075, 0.07, 2, 0.012), bodyMat);
  frontLip.position.set(0, -0.17, 0.725);
  const backLip = frontLip.clone();
  backLip.position.z = -0.725;
  group.add(frontLip, backLip);

  const springWell = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.195, 0.25, 28), bodyMat);
  springWell.position.set(0, -0.28, 0);
  const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.26, 22), cavityMat);
  bore.position.set(0, -0.27, 0);
  group.add(springWell, bore);

  const leafBase = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.028, 0.22, 2, 0.006), goldMat);
  leafBase.position.set(-0.24, -0.35, -0.45);
  const leafBack = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.36, 0.028, 2, 0.006), goldMat);
  leafBack.position.set(-0.24, -0.16, -0.5);
  const leafSpring = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.32, 0.02, 2, 0.005), goldMat);
  leafSpring.position.set(-0.18, -0.15, -0.36);
  leafSpring.rotation.x = 0.2;
  const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.07, 14), silverMat);
  crossbar.rotation.z = Math.PI / 2;
  crossbar.position.set(-0.18, -0.05, -0.34);
  const leafFork = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.22, 0.028, 2, 0.005), goldMat);
  leafFork.position.set(-0.34, -0.08, -0.45);
  group.add(leafBase, leafBack, leafSpring, crossbar, leafFork);

  const centerPost = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.125, 0.28, 24), bodyMat);
  centerPost.position.set(0, -0.6, 0);
  const sidePinGeo = new THREE.CylinderGeometry(0.05, 0.036, 0.18, 14);
  const spL = new THREE.Mesh(sidePinGeo, bodyMat);
  spL.position.set(-0.46, -0.56, 0);
  const spR = spL.clone();
  spR.position.x = 0.46;
  group.add(centerPost, spL, spR);

  const makePin = (x: number, z: number) => {
    const pinGroup = new THREE.Group();
    const shaft = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.44, 0.026, 2, 0.006), goldMat);
    shaft.position.y = -0.68;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.1, 4), goldMat);
    tip.rotation.x = Math.PI;
    tip.rotation.y = Math.PI / 4;
    tip.scale.set(1.3, 1, 0.45);
    tip.position.y = -0.94;
    pinGroup.add(shaft, tip);
    pinGroup.position.set(x, 0, z);
    return pinGroup;
  };
  group.add(makePin(-0.3, 0.24), makePin(0.24, 0.16));

  return group;
}

export function HeroKeySwitch({
  isOpen,
  onToggleOpen,
  onHoverChange,
  reducedMotion = false,
  pointer = { x: 0, y: 0 },
  className = '',
}: HeroKeySwitchProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({
    isOpen,
    reducedMotion,
    pointer,
    explode: 0,
    inView: true,
  });

  useEffect(() => {
    stateRef.current.isOpen = isOpen;
    stateRef.current.reducedMotion = reducedMotion;
    stateRef.current.pointer = pointer;
  }, [isOpen, reducedMotion, pointer]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const studioEnv = createStudioEnvironment(renderer);
    scene.environment = studioEnv.texture;
    scene.environmentIntensity = 0.9;

    const camera = new THREE.PerspectiveCamera(29, width / height, 0.1, 45);
    // Distance calibrated for constant full-scale exploded height so nothing ever shrinks or clips
    const computeCameraZ = (aspect: number) => 9.5 / Math.max(0.66, Math.min(1, aspect * 1.06));
    camera.position.set(0, 0.04, computeCameraZ(width / height));
    camera.lookAt(0, 0.0, 0);

    // Sculptural dark-studio lighting rig
    scene.add(new THREE.AmbientLight(0x220808, 0.28));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5.5, 6.8, 5.2);
    scene.add(keyLight);

    const rimScarlet = new THREE.DirectionalLight(0xff2020, 2.6);
    rimScarlet.position.set(-6.5, 3.0, -3.5);
    scene.add(rimScarlet);

    const underBounce = new THREE.PointLight(0xff3028, 1.3, 10);
    underBounce.position.set(0.8, -2.5, 2.2);
    scene.add(underBounce);

    const grainBump = createSwitchGrainTexture();
    const legendTex = createEscLegendTexture();
    const shadowTex = createContactShadowTexture();

    // Vibrant scarlet red switch stem & lower housing glowing beneath the smoked obsidian `esc®` cap
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0xc21212,
      bumpMap: grainBump,
      bumpScale: 0.005,
      roughness: 0.4,
      metalness: 0.05,
      envMapIntensity: 0.72,
    });

    const lowerHousingMat = new THREE.MeshStandardMaterial({
      color: 0x8f0a0a,
      bumpMap: grainBump,
      bumpScale: 0.006,
      roughness: 0.48,
      metalness: 0.06,
      envMapIntensity: 0.65,
    });

    const cavityMat = new THREE.MeshStandardMaterial({
      color: 0x1b0303,
      roughness: 0.9,
      metalness: 0.02,
    });

    const upperGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xfefaf8,
      transparent: true,
      opacity: 0.17,
      roughness: 0.04,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      envMapIntensity: 1.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const upperFrostMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6f0ee,
      transparent: true,
      opacity: 0.34,
      roughness: 0.16,
      metalness: 0.06,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.65,
      depthWrite: false,
    });

    const springMat = new THREE.MeshStandardMaterial({
      color: 0xd8d3d0,
      metalness: 1.0,
      roughness: 0.16,
      envMapIntensity: 1.35,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe6b85c,
      metalness: 0.96,
      roughness: 0.16,
      envMapIntensity: 1.35,
    });

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xf0ecea,
      metalness: 0.98,
      roughness: 0.14,
      envMapIntensity: 1.3,
    });

    const root = new THREE.Group();
    scene.add(root);

    const keycapGroup = createGlassEscKeycapGroup(legendTex);
    const stemGroup = createStemGroup(stemMat);
    const upperHousingGroup = createUpperHousingGroup(upperGlassMat, upperFrostMat);
    const springGroup = new THREE.Group();
    springGroup.add(new THREE.Mesh(createSpringGeometry(), springMat));
    const lowerHousingGroup = createLowerHousingGroup(
      lowerHousingMat,
      cavityMat,
      goldMat,
      silverMat,
    );

    upperHousingGroup.renderOrder = 2;

    root.add(lowerHousingGroup, springGroup, stemGroup, upperHousingGroup, keycapGroup);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.85, 0);
    scene.add(shadowPlane);

    // Position glass cap with constant scale so exposing the key never shrinks or zooms it
    const FIXED_SCALE = 1.0;
    const BASE_KEYCAP_Y = 0.08;
    const BASE_STEM_Y = -0.06;
    const BASE_UPPER_Y = -0.08;
    const BASE_SPRING_Y = -0.44;
    const BASE_LOWER_Y = -0.08;

    root.scale.setScalar(FIXED_SCALE);

    const applyExplode = (rawT: number) => {
      const capT = staggerProgress(rawT, 0.0, 0.78);
      const stemT = staggerProgress(rawT, 0.14, 0.88);
      const upperT = staggerProgress(rawT, 0.24, 0.94);
      const springT = staggerProgress(rawT, 0.18, 0.96);
      const lowerT = staggerProgress(rawT, 0.28, 1.0);
      const globalEase = easeInOutCubic(rawT);

      keycapGroup.position.y = BASE_KEYCAP_Y + capT * 1.18;
      // Gently pitch the lifted keycap slightly forward while exploded so `esc®` reads unmistakably
      keycapGroup.rotation.x = capT * 0.22;
      stemGroup.position.y = BASE_STEM_Y + stemT * 0.68;
      upperHousingGroup.position.y = BASE_UPPER_Y + upperT * 0.3;
      springGroup.position.y = BASE_SPRING_Y + springT * 0.02;
      springGroup.scale.y = 1 + springT * 0.32;
      lowerHousingGroup.position.y = BASE_LOWER_Y - lowerT * 0.32;

      springGroup.visible = rawT > 0.04;

      // Constant scale (no shrinking!) — only recenter vertically so crown & gold pins keep even margins
      root.position.y = 0.08 - globalEase * 0.32;
      shadowPlane.scale.setScalar(1 + globalEase * 0.14);
      shadowPlane.position.y = -1.52 - globalEase * 0.3;
      (shadowPlane.material as THREE.MeshBasicMaterial).opacity = 0.86 - globalEase * 0.3;
    };

    applyExplode(0);
    // Angled slightly higher so the viewer looks cleanly into the glossy black `esc®` top dish
    root.rotation.set(0.52, -0.54, 0.0);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.position.z = computeCameraZ(aspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        stateRef.current.inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const animate = (now: number) => {
      // Render frame 1 synchronously before rAF so the keycap appears immediately on mount
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
      if (!stateRef.current.inView) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Balanced smooth reveal & graceful reassembly (~1.9s silky glide)
      const target = stateRef.current.isOpen ? 1 : 0;
      if (stateRef.current.reducedMotion) {
        stateRef.current.explode = target;
      } else {
        const rate = target > stateRef.current.explode ? 1.75 : 1.6;
        stateRef.current.explode +=
          (target - stateRef.current.explode) * (1 - Math.exp(-rate * dt));
      }

      applyExplode(stateRef.current.explode);

      const px = stateRef.current.reducedMotion ? 0 : stateRef.current.pointer.x;
      const py = stateRef.current.reducedMotion ? 0 : stateRef.current.pointer.y;
      const idleYaw = stateRef.current.reducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.06;
      const idlePitch = stateRef.current.reducedMotion ? 0 : Math.cos(elapsed * 0.42) * 0.02;

      // Subtle upright angle so glass cap walls & crisp `esc®` top legend both shine clearly
      const pitchSpan = THREE.MathUtils.lerp(0.56, 0.38, stateRef.current.explode);
      const targetRotX = 0.54 - stateRef.current.explode * 0.04 + py * pitchSpan + idlePitch;
      const targetRotY = -0.54 + px * 1.48 + idleYaw;
      const targetRotZ = -px * 0.12;

      const rotLerp = 1 - Math.exp(-9.5 * dt);
      root.rotation.x += (targetRotX - root.rotation.x) * rotLerp;
      root.rotation.y += (targetRotY - root.rotation.y) * rotLerp;
      root.rotation.z += (targetRotZ - root.rotation.z) * rotLerp;

      renderer.render(scene, camera);
    };

    // Render frame 1 synchronously before rAF so the keycap appears immediately on mount
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      grainBump.dispose();
      legendTex.dispose();
      shadowTex.dispose();
      studioEnv.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <img
        src="/images/keycap-poster.jpg"
        alt="Mechanical keyboard keycap and switch"
        className={`h-full w-full object-contain mix-blend-lighten ${className}`}
        style={{
          maskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, #000 52%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 68% at 50% 50%, #000 52%, transparent 96%)',
        }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={onToggleOpen}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onHoverChange?.(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') onHoverChange?.(false);
      }}
      onFocus={() => onHoverChange?.(true)}
      onBlur={() => onHoverChange?.(false)}
      aria-label={
        isOpen
          ? 'Close 3D mechanical key switch'
          : 'Open 3D smoked glass esc key switch to inspect internal red stem, clear housing, spring, and gold pins'
      }
      aria-pressed={isOpen}
      className={`relative block h-full w-full cursor-pointer rounded-3xl bg-transparent focus-visible:outline-2 focus-visible:outline-[#FF2020] ${className}`}
    >
      <div ref={containerRef} className="h-full w-full" />
    </button>
  );
}

export default HeroKeySwitch;
