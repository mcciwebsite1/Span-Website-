import * as THREE from 'three';

export type RiverPreset =
  | 'ecosystem-desktop'
  | 'ecosystem-mobile'
  | 'timeline-desktop'
  | 'timeline-mobile'
  | 'divider-wave'
  | 'initiatives-bridge';

interface FieldSegment {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  tx: number;
  ty: number;
  radius: number;
  t: number;
  branchId: number;
}

interface BranchSpec {
  id: number;
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  p3: [number, number];
  wStart: number;
  wEnd: number;
}

function evalCubic(b: BranchSpec, t: number): [number, number] {
  const u = 1 - t;
  return [
    u * u * u * b.p0[0] +
      3 * u * u * t * b.p1[0] +
      3 * u * t * t * b.p2[0] +
      t * t * t * b.p3[0],
    u * u * u * b.p0[1] +
      3 * u * u * t * b.p1[1] +
      3 * u * t * t * b.p2[1] +
      t * t * t * b.p3[1],
  ];
}

function catmullRom(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number,
): [number, number] {
  const t2 = t * t;
  const t3 = t2 * t;
  return [
    0.5 *
      (2 * p1[0] +
        (-p0[0] + p2[0]) * t +
        (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
        (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
    0.5 *
      (2 * p1[1] +
        (-p0[1] + p2[1]) * t +
        (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
        (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
  ];
}

function buildCubicSegments(branches: BranchSpec[], steps = 40): FieldSegment[] {
  const segs: FieldSegment[] = [];
  for (const b of branches) {
    let prev = evalCubic(b, 0);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const cur = evalCubic(b, t);
      const dx = cur[0] - prev[0];
      const dy = cur[1] - prev[1];
      const len = Math.hypot(dx, dy) || 1;
      const radius = b.wStart + (b.wEnd - b.wStart) * t + 0.004 * Math.sin(t * Math.PI * 5);
      segs.push({
        x0: prev[0],
        y0: prev[1],
        x1: cur[0],
        y1: cur[1],
        tx: dx / len,
        ty: dy / len,
        radius,
        t,
        branchId: b.id,
      });
      prev = cur;
    }
  }
  return segs;
}

function buildSplineSegments(
  waypoints: Array<[number, number]>,
  widthBase: number,
  branchId = 0,
): FieldSegment[] {
  const pts: Array<[number, number]> = [];
  const n = waypoints.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = waypoints[Math.max(0, i - 1)];
    const p1 = waypoints[i];
    const p2 = waypoints[i + 1];
    const p3 = waypoints[Math.min(n - 1, i + 2)];
    for (let s = 0; s < 14; s++) {
      pts.push(catmullRom(p0, p1, p2, p3, s / 14));
    }
  }
  pts.push(waypoints[n - 1]);

  const segs: FieldSegment[] = [];
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    const t = i / (pts.length - 1);
    const dx = cur[0] - prev[0];
    const dy = cur[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    const radius = widthBase * (0.9 + 0.14 * Math.sin(t * Math.PI * 6));
    segs.push({
      x0: prev[0],
      y0: prev[1],
      x1: cur[0],
      y1: cur[1],
      tx: dx / len,
      ty: dy / len,
      radius,
      t,
      branchId,
    });
  }
  return segs;
}

function smin(a: number, b: number, k = 0.032): number {
  const h = Math.max(k - Math.abs(a - b), 0.0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function distToSeg(px: number, py: number, s: FieldSegment): number {
  const vx = s.x1 - s.x0;
  const vy = s.y1 - s.y0;
  const wx = px - s.x0;
  const wy = py - s.y0;
  const c1 = wx * vx + wy * vy;
  const c2 = vx * vx + vy * vy || 1e-6;
  const r = Math.max(0, Math.min(1, c1 / c2));
  return Math.hypot(px - (s.x0 + r * vx), py - (s.y0 + r * vy));
}

// Normalized coordinates: x in [0..1] (0 left -> 1 right), y in [0..1] (0 bottom -> 1 top in WebGL UV!)
// Note: in DOM coordinates CSS top=0 is UV y=1. We generate directly in UV space [0..1]x[0..1].
const ECOSYSTEM_DESKTOP_BRANCHES: BranchSpec[] = [
  // 0: MCCI (Top-Left: around x=0.19, y=0.73)
  { id: 0, p0: [0.47, 0.52], p1: [0.42, 0.72], p2: [0.27, 0.48], p3: [0.16, 0.75], wStart: 0.044, wEnd: 0.034 },
  // 1: Academy (Bottom-Left: around x=0.19, y=0.25)
  { id: 1, p0: [0.47, 0.48], p1: [0.35, 0.44], p2: [0.31, 0.19], p3: [0.16, 0.24], wStart: 0.044, wEnd: 0.034 },
  // 2: Darul Qaza (Top-Right: around x=0.81, y=0.73)
  { id: 2, p0: [0.53, 0.52], p1: [0.64, 0.56], p2: [0.69, 0.80], p3: [0.84, 0.75], wStart: 0.044, wEnd: 0.034 },
  // 3: SPAN Nikah (Bottom-Right: around x=0.81, y=0.25)
  { id: 3, p0: [0.53, 0.48], p1: [0.58, 0.28], p2: [0.73, 0.51], p3: [0.84, 0.24], wStart: 0.044, wEnd: 0.034 },
];

const ECOSYSTEM_MOBILE_BRANCHES: BranchSpec[] = [
  // Emerge from top spring (0.5, 0.86) and branch smoothly to 4 columns below (y = 0.06)
  { id: 0, p0: [0.5, 0.82], p1: [0.34, 0.68], p2: [0.14, 0.45], p3: [0.14, 0.05], wStart: 0.045, wEnd: 0.034 },
  { id: 1, p0: [0.5, 0.82], p1: [0.42, 0.62], p2: [0.38, 0.40], p3: [0.38, 0.05], wStart: 0.042, wEnd: 0.034 },
  { id: 2, p0: [0.5, 0.82], p1: [0.58, 0.62], p2: [0.62, 0.40], p3: [0.62, 0.05], wStart: 0.042, wEnd: 0.034 },
  { id: 3, p0: [0.5, 0.82], p1: [0.66, 0.68], p2: [0.86, 0.45], p3: [0.86, 0.05], wStart: 0.045, wEnd: 0.034 },
];

// Top (UV y=0.995) down to Bottom (UV y=0.005)
const TIMELINE_DESKTOP_POINTS: Array<[number, number]> = [
  [0.5, 0.995],
  [0.545, 0.88],
  [0.455, 0.75],
  [0.542, 0.62],
  [0.458, 0.49],
  [0.542, 0.36],
  [0.458, 0.23],
  [0.540, 0.11],
  [0.5, 0.005],
];

const TIMELINE_MOBILE_POINTS: Array<[number, number]> = [
  [0.5, 0.995],
  [0.74, 0.84],
  [0.26, 0.66],
  [0.72, 0.48],
  [0.28, 0.30],
  [0.68, 0.14],
  [0.5, 0.005],
];

const DIVIDER_WAVE_POINTS: Array<[number, number]> = [
  [-0.02, 0.48],
  [0.22, 0.62],
  [0.48, 0.38],
  [0.74, 0.60],
  [1.02, 0.48],
];

const INITIATIVES_BRIDGE_POINTS: Array<[number, number]> = [
  [0.12, 0.86],
  [0.34, 0.44],
  [0.66, 0.56],
  [0.88, 0.14],
];

export interface RiverField2DBundle {
  flowTex: THREE.DataTexture;
  bathTex: THREE.DataTexture;
  hasSpring: boolean;
  isTimeline: boolean;
}

const fieldCache = new Map<string, RiverField2DBundle>();

export function getRiverField2D(preset: RiverPreset, aspectRatio = 1.6): RiverField2DBundle {
  // Quantize aspect slightly so identical instances reuse textures cleanly
  const aspKey = aspectRatio.toFixed(2);
  const key = `${preset}:${aspKey}`;
  const existing = fieldCache.get(key);
  if (existing) return existing;

  let width = 256;
  let height = 160;
  let segs: FieldSegment[];
  let hasSpring = false;
  let isTimeline = false;
  let springCenter: [number, number] = [0.5, 0.5];
  let springRadius = 0.088;
  let depthScaleBase = 0.044;

  switch (preset) {
    case 'ecosystem-desktop':
      width = 256;
      height = 172;
      segs = buildCubicSegments(ECOSYSTEM_DESKTOP_BRANCHES, 38);
      hasSpring = true;
      depthScaleBase = 0.045;
      break;
    case 'ecosystem-mobile':
      width = 192;
      height = 128;
      segs = buildCubicSegments(ECOSYSTEM_MOBILE_BRANCHES, 32);
      hasSpring = true;
      springCenter = [0.5, 0.84];
      springRadius = 0.075;
      depthScaleBase = 0.042;
      break;
    case 'timeline-desktop':
      width = 128;
      height = 512;
      segs = buildSplineSegments(TIMELINE_DESKTOP_POINTS, 0.029, 0);
      isTimeline = true;
      depthScaleBase = 0.032;
      break;
    case 'timeline-mobile':
      width = 64;
      height = 384;
      segs = buildSplineSegments(TIMELINE_MOBILE_POINTS, 0.21, 0);
      isTimeline = true;
      depthScaleBase = 0.21;
      break;
    case 'divider-wave':
      width = 256;
      height = 48;
      segs = buildSplineSegments(DIVIDER_WAVE_POINTS, 0.13, 0);
      depthScaleBase = 0.13;
      break;
    case 'initiatives-bridge':
      width = 256;
      height = 72;
      segs = buildSplineSegments(INITIATIVES_BRIDGE_POINTS, 0.105, 0);
      depthScaleBase = 0.105;
      break;
  }

  const total = width * height;
  const flowBytes = new Uint8Array(total * 4);
  const bathBytes = new Uint8Array(total * 4);

  for (let iy = 0; iy < height; iy++) {
    const v = iy / (height - 1);
    for (let ix = 0; ix < width; ix++) {
      const u = ix / (width - 1);

      let bestSdf = 9.0;
      let bestRaw = 9.0;
      let bestSeg = segs[0];

      // Compare distances in aspect-corrected Euclidean space so curves never squish unevenly
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i];
        // For timeline/divider narrow strips keep UV uniform to spline coords
        const d = distToSeg(u, v, s);
        const sd = d - s.radius;
        if (preset === 'ecosystem-desktop' || preset === 'ecosystem-mobile') {
          bestSdf = smin(bestSdf, sd, 0.022);
        } else if (sd < bestSdf) {
          bestSdf = sd;
        }
        if (sd < bestRaw) {
          bestRaw = sd;
          bestSeg = s;
        }
      }

      if (hasSpring) {
        const dSpring = Math.hypot((u - springCenter[0]) * Math.min(1.5, aspectRatio * 0.72), v - springCenter[1]) - springRadius;
        bestSdf = smin(bestSdf, dSpring, 0.03);
      }

      const inWater = bestSdf < 0;
      const depth = inWater
        ? Math.min(1.0, Math.pow(Math.min(1, -bestSdf / depthScaleBase), 0.72))
        : 0;

      // Directional flow tangent blended radially around spring center
      let fx = bestSeg.tx;
      let fy = bestSeg.ty;
      let branchId = bestSeg.branchId;

      if (hasSpring) {
        const dxS = u - springCenter[0];
        const dyS = v - springCenter[1];
        const rLen = Math.hypot(dxS, dyS);
        const springW = Math.exp(-rLen * rLen * 90.0);
        if (rLen > 0.002) {
          fx = fx * (1 - springW) + (dxS / rLen) * springW;
          fy = fy * (1 - springW) + (dyS / rLen) * springW;
          const fl = Math.hypot(fx, fy) || 1;
          fx /= fl;
          fy /= fl;
        }
        if (rLen < springRadius * 1.1) {
          branchId = -1;
        }
      }

      const idx = (iy * width + ix) * 4;
      flowBytes[idx] = Math.round(Math.max(0, Math.min(255, (fx * 0.5 + 0.5) * 255)));
      flowBytes[idx + 1] = Math.round(Math.max(0, Math.min(255, (fy * 0.5 + 0.5) * 255)));
      flowBytes[idx + 2] = Math.round(depth * 255);
      flowBytes[idx + 3] = Math.round(Math.max(0, Math.min(255, bestSeg.t * 255)));

      // Encode SDF cleanly around shoreline (0.5 = exact bank edge, >0.5 = water, <0.5 = pebbled shore rim -> transparent)
      const sdfScale = preset.startsWith('ecosystem') ? 7.5 : preset === 'timeline-desktop' ? 11.0 : 2.6;
      const sdfNorm = Math.max(0, Math.min(1, 0.5 - bestSdf * sdfScale));
      const branchByte = branchId < 0 ? 0 : Math.round(((branchId + 1) / 4) * 255);

      bathBytes[idx] = Math.round(depth * 255);
      bathBytes[idx + 1] = branchByte;
      bathBytes[idx + 2] = Math.round(Math.max(0, Math.min(255, bestSeg.t * 255)));
      bathBytes[idx + 3] = Math.round(sdfNorm * 255);
    }
  }

  const makeTex = (buf: Uint8Array) => {
    const tex = new THREE.DataTexture(buf, width, height, THREE.RGBAFormat);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearFilter;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  const bundle: RiverField2DBundle = {
    flowTex: makeTex(flowBytes),
    bathTex: makeTex(bathBytes),
    hasSpring,
    isTimeline,
  };
  fieldCache.set(key, bundle);
  return bundle;
}
