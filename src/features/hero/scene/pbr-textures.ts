import * as THREE from "three";

export interface PbrTextureSet {
  lightConcreteMap: THREE.CanvasTexture;
  lightConcreteRoughness: THREE.CanvasTexture;
  lightConcreteBump: THREE.CanvasTexture;
  darkSlateMap: THREE.CanvasTexture;
  darkSlateRoughness: THREE.CanvasTexture;
  darkSlateBump: THREE.CanvasTexture;
  metalMap: THREE.CanvasTexture;
  metalRoughness: THREE.CanvasTexture;
  curtainGlowMap: THREE.CanvasTexture;
  curtainAmberMap: THREE.CanvasTexture;
  asphaltMap: THREE.CanvasTexture;
  asphaltRoughness: THREE.CanvasTexture;
  asphaltBump: THREE.CanvasTexture;
  skyMap: THREE.CanvasTexture;
  dispose: () => void;
}

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function makeCanvas(
  w = 512,
  h = w,
): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create 2D canvas context");
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  srgb = true,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function writeBlock(
  data: Uint8ClampedArray,
  stride: number,
  x: number,
  y: number,
  bw: number,
  bh: number,
  r: number,
  g: number,
  b: number,
) {
  for (let dy = 0; dy < bh; dy++) {
    let idx = ((y + dy) * stride + x) * 4;
    for (let dx = 0; dx < bw; dx++) {
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = 255;
      idx += 4;
    }
  }
}

/**
 * Generates all procedural PBR textures using direct ImageData pixel buffers
 * (eliminating ~491,000 synchronous Canvas2D fillRect/fillStyle calls).
 */
export function createPbrTextureSet(): PbrTextureSet {
  const all: THREE.CanvasTexture[] = [];
  const texSize = 256; // Fast upload & identical visual density under tiling

  // 1. Light Architectural Concrete (cantilevered 3-wing frames & columns)
  const [lcC, lcCtx] = makeCanvas(texSize);
  const [lcrC, lcrCtx] = makeCanvas(texSize);
  const [lcbC, lcbCtx] = makeCanvas(texSize);

  const lcImg = lcCtx.createImageData(texSize, texSize);
  const lcrImg = lcrCtx.createImageData(texSize, texSize);
  const lcbImg = lcbCtx.createImageData(texSize, texSize);

  for (let y = 0; y < texSize; y += 2) {
    for (let x = 0; x < texSize; x += 2) {
      const n = hash2D(x * 0.74, y * 0.74);
      const damp = Math.sin(x * 0.05 + y * 0.03) * 0.05;
      const v = Math.max(
        135,
        Math.min(225, Math.round(186 + (n - 0.5) * 28 + damp * 80)),
      );
      const r = Math.max(120, Math.min(230, Math.round(185 + (n - 0.5) * 52)));
      const b = Math.max(92, Math.min(168, Math.round(128 + (n - 0.5) * 44)));

      writeBlock(lcImg.data, texSize, x, y, 2, 2, v - 4, v + 1, v + 7);
      writeBlock(lcrImg.data, texSize, x, y, 2, 2, r, r, r);
      writeBlock(lcbImg.data, texSize, x, y, 2, 2, b, b, b);
    }
  }
  lcCtx.putImageData(lcImg, 0, 0);
  lcrCtx.putImageData(lcrImg, 0, 0);
  lcbCtx.putImageData(lcbImg, 0, 0);

  // Formwork panel seams & subtle rain streaks
  lcCtx.strokeStyle = "rgba(70, 82, 94, 0.24)";
  lcCtx.lineWidth = 1.5;
  for (let p = 64; p < texSize; p += 64) {
    lcCtx.beginPath();
    lcCtx.moveTo(0, p);
    lcCtx.lineTo(texSize, p);
    lcCtx.stroke();
  }
  for (let s = 0; s < 16; s++) {
    const sx = hash2D(s * 3.7, 9.1) * texSize;
    const sw = 1.5 + hash2D(s * 1.9, 2.3) * 4.5;
    const sh = 30 + hash2D(s * 4.1, 6.7) * 90;
    const sg = lcCtx.createLinearGradient(sx, 0, sx, sh);
    sg.addColorStop(0, "rgba(78, 92, 106, 0.14)");
    sg.addColorStop(1, "rgba(78, 92, 106, 0)");
    lcCtx.fillStyle = sg;
    lcCtx.fillRect(sx, 0, sw, sh);
    lcrCtx.fillStyle = "rgba(110, 110, 110, 0.18)";
    lcrCtx.fillRect(sx, 0, sw, sh * 0.85);
  }
  const baseAo = lcCtx.createLinearGradient(0, texSize - 46, 0, texSize);
  baseAo.addColorStop(0, "rgba(42, 52, 62, 0)");
  baseAo.addColorStop(1, "rgba(42, 52, 62, 0.16)");
  lcCtx.fillStyle = baseAo;
  lcCtx.fillRect(0, texSize - 46, texSize, 46);

  const lightConcreteMap = configureTexture(lcC, 2, 2, true);
  const lightConcreteRoughness = configureTexture(lcrC, 2, 2, false);
  const lightConcreteBump = configureTexture(lcbC, 2, 2, false);
  all.push(lightConcreteMap, lightConcreteRoughness, lightConcreteBump);

  // 2. Dark Slate / Textured Stone Ground-Floor Podium
  const [dsC, dsCtx] = makeCanvas(texSize);
  const [dsrC, dsrCtx] = makeCanvas(texSize);
  const [dsbC, dsbCtx] = makeCanvas(texSize);

  const dsImg = dsCtx.createImageData(texSize, texSize);
  const dsrImg = dsrCtx.createImageData(texSize, texSize);
  const dsbImg = dsbCtx.createImageData(texSize, texSize);

  for (let y = 0; y < texSize; y += 2) {
    const band = Math.sin(y * 0.22) * 14;
    for (let x = 0; x < texSize; x += 2) {
      const n = hash2D(x * 0.36, y * 1.04);
      const lum = Math.max(28, Math.min(110, Math.round(58 + band + (n - 0.5) * 32)));
      const rv = Math.max(70, Math.min(190, Math.round(125 + (n - 0.5) * 65)));
      const bv = Math.max(60, Math.min(200, Math.round(128 + band * 1.4 + (n - 0.5) * 60)));

      writeBlock(dsImg.data, texSize, x, y, 2, 2, lum - 5, lum + 3, lum + 10);
      writeBlock(dsrImg.data, texSize, x, y, 2, 2, rv, rv, rv);
      writeBlock(dsbImg.data, texSize, x, y, 2, 2, bv, bv, bv);
    }
  }
  dsCtx.putImageData(dsImg, 0, 0);
  dsrCtx.putImageData(dsrImg, 0, 0);
  dsbCtx.putImageData(dsbImg, 0, 0);

  dsCtx.strokeStyle = "rgba(18, 25, 32, 0.55)";
  dsCtx.lineWidth = 1.5;
  for (let r = 32; r < texSize; r += 32) {
    dsCtx.beginPath();
    dsCtx.moveTo(0, r);
    dsCtx.lineTo(texSize, r);
    dsCtx.stroke();
  }

  const darkSlateMap = configureTexture(dsC, 3, 1.2, true);
  const darkSlateRoughness = configureTexture(dsrC, 3, 1.2, false);
  const darkSlateBump = configureTexture(dsbC, 3, 1.2, false);
  all.push(darkSlateMap, darkSlateRoughness, darkSlateBump);

  // 3. Brushed Dark Anodized Metal
  const [mC, mCtx] = makeCanvas(128);
  const [mrC, mrCtx] = makeCanvas(128);
  mCtx.fillStyle = "#222b33";
  mCtx.fillRect(0, 0, 128, 128);
  mrCtx.fillStyle = "#707070";
  mrCtx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x++) {
    const n = hash2D(x * 1.7, 3.1);
    mCtx.fillStyle =
      n > 0.5
        ? `rgba(180,195,208,${0.06 + n * 0.08})`
        : `rgba(12,18,24,${0.06 + n * 0.1})`;
    mCtx.fillRect(x, 0, 1, 128);
    const rv = Math.round(92 + n * 48);
    mrCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
    mrCtx.fillRect(x, 0, 1, 128);
  }
  const metalMap = configureTexture(mC, 2, 2, true);
  const metalRoughness = configureTexture(mrC, 2, 2, false);
  all.push(metalMap, metalRoughness);

  // 4. Warm Golden Pleated Curtain Interior Maps
  const buildCurtain = (top: string, mid: string, bot: string) => {
    const [cC, cCtx] = makeCanvas(128);
    const grad = cCtx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, top);
    grad.addColorStop(0.48, mid);
    grad.addColorStop(1, bot);
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, 128, 128);

    for (let x = 0; x < 128; x += 8) {
      const p = cCtx.createLinearGradient(x, 0, x + 8, 0);
      p.addColorStop(0, "rgba(180, 118, 52, 0.22)");
      p.addColorStop(0.5, "rgba(255, 245, 212, 0.28)");
      p.addColorStop(1, "rgba(140, 88, 36, 0.24)");
      cCtx.fillStyle = p;
      cCtx.fillRect(x, 0, 8, 128);
    }

    const glow = cCtx.createRadialGradient(64, 60, 6, 64, 60, 59);
    glow.addColorStop(0, "rgba(255, 249, 224, 0.85)");
    glow.addColorStop(0.55, "rgba(255, 200, 108, 0.35)");
    glow.addColorStop(1, "rgba(255, 165, 70, 0)");
    cCtx.fillStyle = glow;
    cCtx.fillRect(0, 0, 128, 128);

    const tex = configureTexture(cC, 1, 1, true);
    all.push(tex);
    return tex;
  };
  const curtainGlowMap = buildCurtain("#ffe9bc", "#f7bd69", "#8c5b2d");
  const curtainAmberMap = buildCurtain("#ffd996", "#df9a47", "#6f4421");

  // 5. Wet Asphalt & Reflective Puddle Road
  const [aC, aCtx] = makeCanvas(texSize);
  const [arC, arCtx] = makeCanvas(texSize);
  const [abC, abCtx] = makeCanvas(texSize);

  const aImg = aCtx.createImageData(texSize, texSize);
  const arImg = arCtx.createImageData(texSize, texSize);
  const abImg = abCtx.createImageData(texSize, texSize);

  for (let y = 0; y < texSize; y += 2) {
    for (let x = 0; x < texSize; x += 2) {
      const n = hash2D(x * 1.7, y * 1.7);
      const t = Math.round(28 + n * 24);
      const rv = Math.round(80 + n * 58);
      const bv = Math.round(105 + n * 48);

      writeBlock(aImg.data, texSize, x, y, 2, 2, t, t + 7, t + 14);
      writeBlock(arImg.data, texSize, x, y, 2, 2, rv, rv, rv);
      writeBlock(abImg.data, texSize, x, y, 2, 2, bv, bv, bv);
    }
  }
  aCtx.putImageData(aImg, 0, 0);
  arCtx.putImageData(arImg, 0, 0);
  abCtx.putImageData(abImg, 0, 0);

  const puddles = [
    { x: 80, y: 100, r: 60 },
    { x: 180, y: 145, r: 68 },
    { x: 122, y: 205, r: 48 },
    { x: 45, y: 190, r: 40 },
  ];
  for (const pd of puddles) {
    const grad = arCtx.createRadialGradient(pd.x, pd.y, 8, pd.x, pd.y, pd.r);
    grad.addColorStop(0, "rgba(14,14,14,0.96)");
    grad.addColorStop(0.65, "rgba(32,32,32,0.82)");
    grad.addColorStop(1, "rgba(96,96,96,0)");
    arCtx.fillStyle = grad;
    arCtx.beginPath();
    arCtx.arc(pd.x, pd.y, pd.r, 0, Math.PI * 2);
    arCtx.fill();
  }

  const asphaltMap = configureTexture(aC, 12, 12, true);
  const asphaltRoughness = configureTexture(arC, 12, 12, false);
  const asphaltBump = configureTexture(abC, 12, 12, false);
  all.push(asphaltMap, asphaltRoughness, asphaltBump);

  // 6. Stormy Overcast Daylight Sky Texture
  const [sC, sCtx] = makeCanvas(512, 256);
  const skyGrad = sCtx.createLinearGradient(0, 0, 0, 256);
  skyGrad.addColorStop(0, "#4c6275");
  skyGrad.addColorStop(0.38, "#6f8699");
  skyGrad.addColorStop(0.7, "#93a6b6");
  skyGrad.addColorStop(1, "#5c7082");
  sCtx.fillStyle = skyGrad;
  sCtx.fillRect(0, 0, 512, 256);

  for (let i = 0; i < 42; i++) {
    const cx = hash2D(i * 3.1, 1.7) * 512;
    const cy = 30 + hash2D(i * 2.3, 8.9) * 160;
    const rx = 42 + hash2D(i * 5.7, 4.3) * 70;
    const ry = 14 + hash2D(i * 7.1, 2.1) * 26;
    const isLight = i % 3 === 0;
    const grad = sCtx.createRadialGradient(cx, cy, 5, cx, cy, rx);
    grad.addColorStop(
      0,
      isLight ? "rgba(218, 228, 236, 0.28)" : "rgba(56, 74, 90, 0.24)",
    );
    grad.addColorStop(1, "rgba(100, 120, 138, 0)");
    sCtx.save();
    sCtx.translate(cx, cy);
    sCtx.scale(1, ry / rx);
    sCtx.fillStyle = grad;
    sCtx.beginPath();
    sCtx.arc(0, 0, rx, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.restore();
  }

  const skyMap = configureTexture(sC, 1, 1, true);
  skyMap.wrapS = THREE.ClampToEdgeWrapping;
  skyMap.wrapT = THREE.ClampToEdgeWrapping;
  all.push(skyMap);

  return {
    lightConcreteMap,
    lightConcreteRoughness,
    lightConcreteBump,
    darkSlateMap,
    darkSlateRoughness,
    darkSlateBump,
    metalMap,
    metalRoughness,
    curtainGlowMap,
    curtainAmberMap,
    asphaltMap,
    asphaltRoughness,
    asphaltBump,
    skyMap,
    dispose: () => {
      all.forEach((tex) => tex.dispose());
    },
  };
}
