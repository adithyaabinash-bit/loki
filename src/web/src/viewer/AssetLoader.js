import * as THREE from 'three';

const BLOCK_COLORS = {
  grass_block: '#5d9b47',
  dirt: '#866043',
  stone: '#7d7d7d',
  cobblestone: '#6b6b6b',
  oak_log: '#6d5533',
  oak_planks: '#a2824e',
  oak_leaves: '#4a7a34',
  sand: '#dbd3a0',
  water: '#2b58de',
  lava: '#d9571c',
  iron_ore: '#8c7d72',
  coal_ore: '#505050',
  diamond_ore: '#4aedd9',
  chest: '#a87832',
  crafting_table: '#9b6d3c',
  furnace: '#666666',
  glass: '#bfe6ff'
};

export function getFallbackColor(name) {
  if (BLOCK_COLORS[name]) return BLOCK_COLORS[name];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  const r = 80 + (Math.abs(hash) % 130);
  const g = 80 + (Math.abs(hash >> 4) % 130);
  const b = 80 + (Math.abs(hash >> 8) % 130);
  return `rgb(${r},${g},${b})`;
}

/**
 * Loads extracted official Minecraft textures into a Three.js nearest-neighbor atlas
 * when ./assets/manifest.json exists, or provides deterministic procedural fallback colors.
 */
export async function loadMinecraftAssets() {
  try {
    const res = await fetch('/assets/manifest.json');
    if (!res.ok) return { hasAssets: false, blockMap: new Map(), atlasTexture: null };
    const manifest = await res.json();
    const blockNames = manifest.blocks || [];
    const cols = 32;
    const tileSize = 16;
    const rows = Math.max(1, Math.ceil(blockNames.length / cols));

    const canvas = document.createElement('canvas');
    canvas.width = cols * tileSize;
    canvas.height = rows * tileSize;
    const ctx = canvas.getContext('2d');
    const blockMap = new Map();

    await Promise.all(
      blockNames.slice(0, 512).map(
        (name, idx) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              const cx = (idx % cols) * tileSize;
              const cy = Math.floor(idx / cols) * tileSize;
              ctx.drawImage(img, 0, 0, tileSize, tileSize, cx, cy, tileSize, tileSize);
              blockMap.set(name, {
                u0: cx / canvas.width,
                v0: 1 - (cy + tileSize) / canvas.height,
                u1: (cx + tileSize) / canvas.width,
                v1: 1 - cy / canvas.height
              });
              resolve();
            };
            img.onerror = () => resolve();
            img.src = `/assets/minecraft/textures/block/${name}.png`;
          })
      )
    );

    const atlasTexture = new THREE.CanvasTexture(canvas);
    atlasTexture.magFilter = THREE.NearestFilter;
    atlasTexture.minFilter = THREE.NearestFilter;
    atlasTexture.colorSpace = THREE.SRGBColorSpace;
    return { hasAssets: true, blockMap, atlasTexture, manifest };
  } catch {
    return { hasAssets: false, blockMap: new Map(), atlasTexture: null };
  }
}
