import * as THREE from 'three';

function hash1D(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function hash2D(x, y, seed = 0) {
  const h = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return h - Math.floor(h);
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function valueNoise1D(x) {
  const i = Math.floor(x);
  const f = smoothstep(x - i);
  return lerp(hash1D(i), hash1D(i + 1), f);
}

/** 3-octave 1D Fractal Brownian Motion in [-1, 1] */
export function fbm1D(x) {
  let total = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let o = 0; o < 3; o += 1) {
    total += (valueNoise1D(x * frequency) * 2 - 1) * amplitude;
    frequency *= 2.07;
    amplitude *= 0.5;
  }
  return total;
}

function valueNoise2D(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);

  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);

  return lerp(lerp(a, b, fx), lerp(c, d, fx), fy);
}

function fbm2D(x, y, seed, octaves = 4) {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1;
  let norm = 0;
  for (let o = 0; o < octaves; o += 1) {
    value += valueNoise2D(x * frequency, y * frequency, seed + o * 13) * amplitude;
    norm += amplitude;
    amplitude *= 0.5;
    frequency *= 2.05;
  }
  return value / norm;
}

const mapCache = new Map();

/**
 * Generates cached procedural bump + roughness DataTextures for industrial metals.
 * @param {'powder' | 'brushed' | 'concrete' | 'treadplate'} style
 */
export function getProceduralSurfaceMaps(style = 'powder') {
  if (mapCache.has(style)) {
    return mapCache.get(style);
  }

  const size = 128;
  const albedoData = new Uint8Array(size * size * 4);
  const bumpData = new Uint8Array(size * size * 4);
  const roughData = new Uint8Array(size * size * 4);

  const seed =
    style === 'brushed' ? 19 : style === 'concrete' ? 47 : style === 'treadplate' ? 31 : 7;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let n;
      if (style === 'brushed') {
        n = fbm2D(x * 0.04, y * 0.45, seed, 3);
      } else if (style === 'concrete') {
        n = fbm2D(x * 0.14, y * 0.14, seed, 4);
      } else if (style === 'treadplate') {
        const base = fbm2D(x * 0.18, y * 0.18, seed, 3);
        const cx = (x % 16) - 8;
        const cy = (y % 16) - 8;
        const ribA = Math.abs(cx + cy) < 2.2 && Math.abs(cx - cy) < 6 ? 0.35 : 0;
        const ribB =
          ((x + 8) % 16) - 8;
        const ribC = ((y + 8) % 16) - 8;
        const rib2 = Math.abs(ribB - ribC) < 2.2 && Math.abs(ribB + ribC) < 6 ? 0.35 : 0;
        n = Math.min(1, base * 0.55 + ribA + rib2);
      } else {
        n = fbm2D(x * 0.22, y * 0.22, seed, 4);
      }

      const albedoVal = Math.max(165, Math.min(255, Math.floor((0.72 + n * 0.28) * 255)));
      const bumpVal = Math.max(0, Math.min(255, Math.floor(n * 255)));
      const roughVal = Math.max(
        55,
        Math.min(245, Math.floor((0.42 + (1 - n) * 0.45) * 255))
      );

      const idx = (y * size + x) * 4;
      albedoData[idx] = albedoVal;
      albedoData[idx + 1] = albedoVal;
      albedoData[idx + 2] = albedoVal;
      albedoData[idx + 3] = 255;

      bumpData[idx] = bumpVal;
      bumpData[idx + 1] = bumpVal;
      bumpData[idx + 2] = bumpVal;
      bumpData[idx + 3] = 255;

      roughData[idx] = roughVal;
      roughData[idx + 1] = roughVal;
      roughData[idx + 2] = roughVal;
      roughData[idx + 3] = 255;
    }
  }

  const makeTex = (data, isColor = false) => {
    const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  const result = {
    map: makeTex(albedoData, true),
    bumpMap: makeTex(bumpData),
    roughnessMap: makeTex(roughData),
  };
  mapCache.set(style, result);
  return result;
}

/** Procedural Pressure Gauge Dial CanvasTexture (tick marks + PSI arc + red zone) */
export function getGaugeDialTexture() {
  if (mapCache.has('gaugeDial')) return mapCache.get('gaugeDial');

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Green / Red pressure arc
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#16a34a';
  ctx.beginPath();
  ctx.arc(128, 128, 92, Math.PI * 0.75, Math.PI * 1.85);
  ctx.stroke();

  ctx.strokeStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(128, 128, 92, Math.PI * 1.85, Math.PI * 2.25);
  ctx.stroke();

  // Tick marks
  for (let i = 0; i <= 16; i += 1) {
    const angle = Math.PI * 0.75 + (i / 16) * Math.PI * 1.5;
    const inner = i % 4 === 0 ? 74 : 84;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = i % 4 === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(angle) * inner, 128 + Math.sin(angle) * inner);
    ctx.lineTo(128 + Math.cos(angle) * 104, 128 + Math.sin(angle) * 104);
    ctx.stroke();
  }

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BAR', 128, 182);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  mapCache.set('gaugeDial', tex);
  return tex;
}

/** Procedural Yellow/Black Caution Hazard Stripe Texture */
export function getHazardStripeTexture() {
  if (mapCache.has('hazard')) return mapCache.get('hazard');

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, 0, 128, 128);

  ctx.fillStyle = '#0f172a';
  for (let i = -128; i < 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 16, 0);
    ctx.lineTo(i - 48, 128);
    ctx.lineTo(i - 64, 128);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  mapCache.set('hazard', tex);
  return tex;
}

/** Procedural Architectural Glass Curtain-Wall Texture + Emissive Window Lights */
export function getBuildingFacadeTextures() {
  if (mapCache.has('facade')) return mapCache.get('facade');

  const w = 256;
  const h = 384;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = w;
  albedoCanvas.height = h;
  const actx = albedoCanvas.getContext('2d');

  const emissiveCanvas = document.createElement('canvas');
  emissiveCanvas.width = w;
  emissiveCanvas.height = h;
  const ectx = emissiveCanvas.getContext('2d');

  actx.fillStyle = '#0b1426';
  actx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  const cols = 8;
  const rows = 12;
  const cw = w / cols;
  const rh = h / rows;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const rnd = hash2D(c, r, 91);
      const x = c * cw + 3;
      const y = r * rh + 4;
      const gw = cw - 6;
      const gh = rh - 8;

      actx.fillStyle = rnd > 0.6 ? '#172a4a' : '#101d36';
      actx.fillRect(x, y, gw, gh);

      if (rnd > 0.68) {
        ectx.fillStyle = rnd > 0.88 ? '#f88a32' : '#38bdf8';
        ectx.globalAlpha = 0.25 + (rnd - 0.68) * 1.1;
        ectx.fillRect(x + 2, y + 2, gw - 4, gh - 4);
        ectx.globalAlpha = 1;
      }
    }
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.needsUpdate = true;

  const result = { map, emissiveMap };
  mapCache.set('facade', result);
  return result;
}
