import * as THREE from "three";

export interface AvatarTextureResult {
  texture: THREE.CanvasTexture;
  aspect: number;
}

function isBackgroundPixel(r: number, g: number, b: number, a: number): boolean {
  if (a < 40) return true;
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  const sat = maxC - minC;
  // Pure white or light-gray checkerboard background (keeps warm skin/clothing opaque)
  return minC >= 208 && sat <= 24;
}

/**
 * Loads an avatar PNG from `public/avatars/` and cleanly removes its exterior
 * white / faint-checkerboard background via edge flood-fill so interior white
 * sneakers, tees, and hoodies remain completely opaque.
 */
export function loadKeyedAvatarTexture(url: string): Promise<AvatarTextureResult> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const maxDim = 512;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Could not create 2D canvas context"));
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      // Edge-connected BFS flood fill to strip exterior background cleanly
      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const tryPush = (x: number, y: number) => {
        if (x < 0 || x >= w || y < 0 || y >= h) return;
        const idx = y * w + x;
        if (visited[idx]) return;
        const p = idx * 4;
        if (isBackgroundPixel(data[p] ?? 0, data[p + 1] ?? 0, data[p + 2] ?? 0, data[p + 3] ?? 0)) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < w; x++) {
        tryPush(x, 0);
        tryPush(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        tryPush(0, y);
        tryPush(w - 1, y);
      }

      while (head < tail) {
        const idx = queue[head++] ?? 0;
        const x = idx % w;
        const y = (idx - x) / w;
        data[idx * 4 + 3] = 0;

        tryPush(x + 1, y);
        tryPush(x - 1, y);
        tryPush(x, y + 1);
        tryPush(x, y - 1);
      }

      // Soften 1px fringe bordering cleared pixels to eliminate white halo
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          if (visited[idx]) continue;
          const touchesBg =
            visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w];
          if (touchesBg) {
            const p = idx * 4;
            const r = data[p] ?? 0;
            const g = data[p + 1] ?? 0;
            const b = data[p + 2] ?? 0;
            if (Math.min(r, g, b) > 175 && Math.max(r, g, b) - Math.min(r, g, b) < 35) {
              data[p + 3] = Math.round((data[p + 3] ?? 255) * 0.35);
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      texture.needsUpdate = true;

      resolve({ texture, aspect: w / h });
    };
    img.onerror = () => reject(new Error(`Failed to load avatar texture: ${url}`));
    img.src = url;
  });
}

/**
 * Shared soft radial ground contact shadow texture beneath each walking avatar.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 58);
    g.addColorStop(0, "rgba(8, 16, 24, 0.58)");
    g.addColorStop(0.55, "rgba(8, 16, 24, 0.24)");
    g.addColorStop(1, "rgba(8, 16, 24, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
