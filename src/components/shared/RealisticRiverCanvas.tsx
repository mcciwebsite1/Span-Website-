import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RiverPreset, getRiverField2D } from '../../animations/riverField2D';

interface RealisticRiverCanvasProps {
  preset: RiverPreset;
  activeBranch?: number;
  scrollProgress?: number;
  speed?: number;
  className?: string;
  reducedMotion?: boolean;
}

interface SharedWaterTextures {
  pebbles: THREE.Texture;
  normal0: THREE.Texture;
  normal1: THREE.Texture;
}

let cachedTextures: SharedWaterTextures | null = null;

function loadSharedTextures(onReady?: () => void): SharedWaterTextures {
  if (cachedTextures) {
    onReady?.();
    return cachedTextures;
  }
  const loader = new THREE.TextureLoader();

  const loadTile = (url: string, srgb: boolean) => {
    const tex = loader.load(url, () => onReady?.());
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  };

  cachedTextures = {
    pebbles: loadTile('/assets/water/pebbles-bed.webp', true),
    normal0: loadTile('/assets/water/water-normal-1.webp', false),
    normal1: loadTile('/assets/water/water-normal-2.webp', false),
  };
  return cachedTextures;
}

const SHALLOW_WATER_2D_FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform float uSpeed;
  uniform float uModeTimeline;
  uniform float uScrollProgress;
  uniform float uActiveBranch;
  uniform float uHasSpring;
  uniform float uShoreAlphaScale;
  uniform vec2 uSize;

  uniform sampler2D tFlowData;
  uniform sampler2D tBathymetry;
  uniform sampler2D tPebbles;
  uniform sampler2D tNormal0;
  uniform sampler2D tNormal1;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float voronoiCaustic(vec2 uv, float t) {
    vec2 g = floor(uv);
    vec2 f = fract(uv);
    float minD1 = 8.0;
    float minD2 = 8.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 lat = vec2(float(x), float(y));
        float h = hash21(g + lat);
        vec2 offset = 0.5 + 0.42 * sin(t + 6.2831 * vec2(h, fract(h * 17.3)));
        float d = length(lat + offset - f);
        if (d < minD1) {
          minD2 = minD1;
          minD1 = d;
        } else if (d < minD2) {
          minD2 = d;
        }
      }
    }
    return smoothstep(0.02, 0.26, minD2 - minD1);
  }

  // Soft sunlit sky dome gradient matching Option C Golden-Daylight palette
  vec3 sampleSkyDome(vec3 dir) {
    float elev = clamp(dir.y, 0.0, 1.0);
    vec3 horizon = vec3(0.89, 0.955, 1.0);
    vec3 midSky = vec3(0.58, 0.82, 0.97);
    vec3 zenith = vec3(0.18, 0.48, 0.84);
    vec3 sky = mix(horizon, midSky, smoothstep(0.0, 0.42, elev));
    sky = mix(sky, zenith, smoothstep(0.42, 0.96, elev));
    // Warm sunlit sky glow toward solar azimuth
    vec3 sunDir = normalize(vec3(0.42, 0.72, 0.36));
    float sunAura = pow(max(dot(dir, sunDir), 0.0), 6.0);
    return sky + vec3(1.0, 0.93, 0.80) * sunAura * 0.24;
  }

  void main() {
    vec4 flowSample = texture2D(tFlowData, vUv);
    vec4 bathSample = texture2D(tBathymetry, vUv);

    float sdfNorm = bathSample.a;   // 0.5 = shoreline, >0.5 water, <0.5 pebble bank -> fades to transparent
    float baseDepth = bathSample.r; // [0..1]
    float branchCode = bathSample.g * 4.0;
    float alongT = bathSample.b;

    // Physical meter-scale 2D coordinates so waves & pebbles stay crisp on all canvas proportions
    vec2 worldXY = (vUv - 0.5) * (uSize / 72.0);

    // Gentle organic bank contour modulation
    float bankWobble = (vnoise(worldXY * 2.5) - 0.5) * 0.028;
    float wetEdge = sdfNorm + bankWobble;

    // Transparent canvas outside outer bank rim
    if (wetEdge < 0.30) {
      discard;
    }

    // Damp pebble riverbed rim texture visible along shoreline + dry timeline section
    vec2 bedBaseUv = worldXY * 0.46;
    vec3 dryPebble = texture2D(tPebbles, bedBaseUv).rgb;
    vec3 dampShoreCol = mix(vec3(0.76, 0.87, 0.95), dryPebble * vec3(0.84, 0.92, 0.98), 0.55);
    float shoreRimAlpha = smoothstep(0.30, 0.44, wetEdge) * (1.0 - smoothstep(0.49, 0.56, wetEdge));

    // Timeline scroll wavefront progression
    float fillMask = 1.0;
    float waterfrontFoam = 0.0;
    if (uModeTimeline > 0.5) {
      float frontNoise = (vnoise(worldXY * 2.4) - 0.5) * 0.036;
      float frontPos = mix(-0.02, 1.04, uScrollProgress) + frontNoise;
      fillMask = 1.0 - smoothstep(frontPos - 0.032, frontPos + 0.005, alongT);
      waterfrontFoam = smoothstep(frontPos - 0.042, frontPos - 0.008, alongT) *
                       (1.0 - smoothstep(frontPos - 0.008, frontPos + 0.006, alongT));
    }

    // Ahead of timeline water, show subtle damp pale riverbed stones feathering cleanly to transparent
    if (wetEdge < 0.47 || fillMask < 0.015) {
      float dryBedMask = smoothstep(0.44, 0.56, wetEdge) * (1.0 - fillMask);
      float outerHaloAlpha = max(shoreRimAlpha * 0.55, dryBedMask * 0.42);
      vec3 dryColor = mix(dampShoreCol, vec3(0.84, 0.93, 0.99), 0.45);
      gl_FragColor = vec4(dryColor, outerHaloAlpha * uShoreAlphaScale);
      return;
    }

    // Tangent flow vector + active institutional channel flow boost
    vec2 flow = flowSample.rg * 2.0 - 1.0;
    float isSelectedBranch = 1.0 - smoothstep(0.0, 0.48, abs(branchCode - (uActiveBranch + 1.0)));
    vec2 springDelta = vUv - vec2(0.5);
    float inCenterSpring = uHasSpring * (1.0 - smoothstep(0.06, 0.14, length(springDelta)));
    float activeBoost = mix(1.0, 1.65, max(isSelectedBranch, inCenterSpring * 0.5) * (1.0 - uModeTimeline));
    float speedLocal = uSpeed * activeBoost * (0.76 + 0.34 * baseDepth);

    // Dual-phase Vlachos advection cycle
    float halfCycle = 0.5;
    float tFlow = uTime * 0.25 * speedLocal;
    float phase0 = fract(tFlow);
    float phase1 = fract(tFlow + halfCycle);
    float blend = abs(phase0 - halfCycle) / halfCycle;

    vec2 tiledUv = worldXY * 0.30;
    vec2 advect0 = tiledUv - flow * phase0 * 1.25;
    vec2 advect1 = tiledUv - flow * phase1 * 1.25;

    vec3 n0 = texture2D(tNormal0, advect0).xyz * 2.0 - 1.0;
    vec3 n1 = texture2D(tNormal1, advect1 * 1.45 + vec2(0.17, 0.31)).xyz * 2.0 - 1.0;
    vec3 nFine = texture2D(tNormal0, advect0 * 2.6 - vec2(uTime * 0.035, 0.0)).xyz * 2.0 - 1.0;

    vec3 nTangent = normalize(mix(n0, n1, blend) * 0.68 + nFine * 0.32);
    float turb = vnoise(worldXY * 4.6 - flow * uTime * 1.15 * speedLocal) - 0.5;
    float streak = vnoise(worldXY * 6.8 - flow * uTime * 2.0 * speedLocal) - 0.5;

    // Overhead Z-up surface normal tilted in XY screen space by flowing waves
    vec3 surfaceNormal = normalize(vec3(
      nTangent.x * 0.46 + turb * 0.08 + flow.y * streak * 0.07,
      1.0,
      nTangent.y * 0.46 - turb * 0.08 - flow.x * streak * 0.07
    ));

    // Top-down view vector with slight natural parallax
    vec3 viewDir = normalize(vec3((0.5 - vUv.x) * 0.22, 1.0, (0.5 - vUv.y) * 0.16));

    // Snell refraction sampling pebbled riverbed underneath waves
    vec2 refractUv = bedBaseUv + surfaceNormal.xz * (0.045 + 0.075 * baseDepth);
    vec3 bedAlbedo = texture2D(tPebbles, refractUv).rgb;
    bedAlbedo = mix(bedAlbedo, vec3(0.44, 0.65, 0.78), 0.26);

    // Dual-layer Voronoi caustics projected across shallow clear water
    float c1 = 1.0 - voronoiCaustic(refractUv * 5.2 - flow * uTime * 0.32 * speedLocal, uTime * 1.1);
    float c2 = 1.0 - voronoiCaustic(refractUv * 6.5 + vec2(2.1, 1.3) - flow * uTime * 0.22 * speedLocal, uTime * 1.38);
    float caustic = pow(max(0.0, c1 * 0.52 + c2 * 0.58), 2.9);
    float causticAtten = exp(-baseDepth * 1.45) * smoothstep(0.47, 0.56, wetEdge);
    vec3 litBed = bedAlbedo + vec3(0.48, 0.86, 1.0) * caustic * causticAtten * 0.46;

    // Beer-Lambert optical water depth absorption (turquoise shallow -> rich #06448F midstream)
    float effDepth = baseDepth * (1.0 + 0.22 * max(isSelectedBranch, inCenterSpring) * (1.0 - uModeTimeline));
    vec3 absorb = exp(-effDepth * vec3(2.35, 0.92, 0.36));
    vec3 shallowTint = vec3(0.22, 0.74, 0.97);
    vec3 deepTint = vec3(0.024, 0.267, 0.561);
    vec3 volumeTint = mix(shallowTint, deepTint, smoothstep(0.08, 0.96, effDepth));
    vec3 refractedCol = mix(volumeTint, litBed * volumeTint * 1.5, absorb);

    // Schlick Fresnel sky dome reflection + crisp golden-daylight solar sparkles
    float cosTheta = max(dot(viewDir, surfaceNormal), 0.0);
    float fresnel = 0.04 + 0.96 * pow(1.0 - cosTheta, 4.2);
    vec3 reflDir = reflect(-viewDir, surfaceNormal);
    reflDir.y = max(0.08, reflDir.y);
    vec3 reflectedSky = sampleSkyDome(normalize(reflDir));

    vec3 sunDir = normalize(vec3(0.42, 0.78, 0.34));
    vec3 halfVec = normalize(sunDir + viewDir);
    float spec = pow(max(dot(surfaceNormal, halfVec), 0.0), 185.0);
    vec3 sunSparkle = vec3(1.0, 0.96, 0.86) * spec * (1.15 + 0.55 * isSelectedBranch);

    vec3 waterCol = mix(refractedCol, reflectedSky, clamp(fresnel * 0.85 + 0.10, 0.0, 0.85));
    waterCol += sunSparkle;

    // Flowing micro-glint filaments riding downstream velocity
    float glintMask = smoothstep(0.28, 0.46, abs(streak)) * smoothstep(0.54, 0.84, wetEdge);
    waterCol += vec3(0.20, 0.38, 0.52) * glintMask * (0.28 + 0.45 * isSelectedBranch);

    // Subtle organic bank foam, spring boil, & scroll wavefront foam crest
    float foamNoise = vnoise(worldXY * 7.8 - flow * uTime * 1.5 * speedLocal);
    float edgeFoam = (1.0 - smoothstep(0.47, 0.545, wetEdge)) * smoothstep(0.44, 0.76, foamNoise) * 0.56;
    float springBoil = inCenterSpring * (1.0 - uModeTimeline) * smoothstep(0.58, 0.88, foamNoise) * 0.24;
    float crestFoam = waterfrontFoam * smoothstep(0.28, 0.78, foamNoise) * 0.88;
    float totalFoam = clamp(edgeFoam + springBoil + crestFoam, 0.0, 0.9);
    waterCol = mix(waterCol, vec3(0.96, 0.99, 1.0), totalFoam);

    // Subtle tonal focus on selected branch
    if (uModeTimeline < 0.5 && uHasSpring > 0.5) {
      float channelMask = smoothstep(0.2, 0.9, branchCode) * (1.0 - inCenterSpring);
      float focusGain = mix(1.0, mix(0.84, 1.06, isSelectedBranch), channelMask);
      waterCol *= focusGain;
    }

    // Feather water seamlessly over damp shoreline rim directly into SPAN page gradient
    float waterAlpha = smoothstep(0.465, 0.535, wetEdge) * fillMask;
    vec3 finalCol = mix(dampShoreCol, waterCol, waterAlpha);
    float finalAlpha = max(shoreRimAlpha * 0.62, waterAlpha * 0.97);

    gl_FragColor = vec4(finalCol, finalAlpha);
  }
`;

export const RealisticRiverCanvas: React.FC<RealisticRiverCanvasProps> = ({
  preset,
  activeBranch = 0,
  scrollProgress = 1,
  speed = 1.15,
  className = '',
  reducedMotion = false,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [sysReducedMotion, setSysReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSysReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSysReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const effectiveReducedMotion = reducedMotion || sysReducedMotion;

  const liveRef = useRef({
    activeBranch,
    scrollProgress,
    speed,
    reducedMotion: effectiveReducedMotion,
    inView: true,
  });
  liveRef.current = {
    activeBranch,
    scrollProgress,
    speed,
    reducedMotion: effectiveReducedMotion,
    inView: liveRef.current.inView,
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const w = host.clientWidth || 640;
    const h = host.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);

    host.innerHTML = '';
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    let disposed = false;
    const textures = loadSharedTextures(() => {
      if (!disposed) {
        renderer.render(scene, camera);
      }
    });
    const field = getRiverField2D(preset, w / Math.max(1, h));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: effectiveReducedMotion ? 1.8 : 0 },
        uSpeed: { value: liveRef.current.speed },
        uModeTimeline: { value: field.isTimeline ? 1.0 : 0.0 },
        uScrollProgress: { value: liveRef.current.scrollProgress },
        uActiveBranch: { value: liveRef.current.activeBranch },
        uHasSpring: { value: field.hasSpring ? 1.0 : 0.0 },
        uShoreAlphaScale: { value: field.isTimeline ? 0.92 : 0.78 },
        uSize: { value: new THREE.Vector2(w, h) },
        tFlowData: { value: field.flowTex },
        tBathymetry: { value: field.bathTex },
        tPebbles: { value: textures.pebbles },
        tNormal0: { value: textures.normal0 },
        tNormal1: { value: textures.normal1 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: SHALLOW_WATER_2D_FRAG,
    });

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadMesh = new THREE.Mesh(quadGeo, material);
    scene.add(quadMesh);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              liveRef.current.inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.02 },
          )
        : null;
    io?.observe(host);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      const cur = liveRef.current;
      if (!cur.inView && !cur.reducedMotion) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      if (!cur.reducedMotion) {
        material.uniforms.uTime.value += dt;
      }
      material.uniforms.uSpeed.value = cur.speed;
      material.uniforms.uActiveBranch.value = cur.activeBranch;
      material.uniforms.uScrollProgress.value = cur.scrollProgress;

      renderer.render(scene, camera);
    };

    // Draw initial frame synchronously so static/reduced-motion paints immediately
    renderer.render(scene, camera);
    if (!effectiveReducedMotion) {
      renderFrame();
    }

    const onResize = () => {
      if (!host) return;
      const nw = host.clientWidth || 640;
      const nh = host.clientHeight || 360;
      renderer.setSize(nw, nh);
      material.uniforms.uSize.value.set(nw, nh);
      if (liveRef.current.reducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('resize', onResize);
      quadGeo.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [preset, effectiveReducedMotion]);

  if (webglFailed) {
    return (
      <div
        className={`pointer-events-none bg-gradient-to-b from-surface-ice/70 via-sky-accent/25 to-surface-ice/70 ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={hostRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
