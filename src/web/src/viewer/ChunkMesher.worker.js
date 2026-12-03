// Web Worker for off-thread chunk meshing with face culling and ambient-occlusion-style vertex shading

const FACES = [
  { dir: [1, 0, 0], shade: 0.85, corners: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] },
  { dir: [-1, 0, 0], shade: 0.85, corners: [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]] },
  { dir: [0, 1, 0], shade: 1.0, corners: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]] },
  { dir: [0, -1, 0], shade: 0.6, corners: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
  { dir: [0, 0, 1], shade: 0.92, corners: [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]] },
  { dir: [0, 0, -1], shade: 0.78, corners: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]] }
];

function hexToRgb(str) {
  if (str.startsWith('#')) {
    const n = parseInt(str.slice(1), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  const m = str.match(/\d+/g);
  return m ? [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255] : [0.6, 0.6, 0.6];
}

self.onmessage = (e) => {
  const { blocks, colors } = e.data;
  const occupied = new Map();
  for (const b of blocks) {
    occupied.set(`${b.x},${b.y},${b.z}`, b);
  }

  const positions = [];
  const normals = [];
  const vertexColors = [];
  const indices = [];
  let vertCount = 0;

  for (const b of blocks) {
    const baseRgb = hexToRgb(colors[b.name] || '#7d7d7d');
    for (const face of FACES) {
      const nx = b.x + face.dir[0];
      const ny = b.y + face.dir[1];
      const nz = b.z + face.dir[2];
      const neighbor = occupied.get(`${nx},${ny},${nz}`);
      if (neighbor && neighbor.name !== 'glass' && !neighbor.name.includes('leaves')) continue;

      for (const c of face.corners) {
        positions.push(b.x + c[0], b.y + c[1], b.z + c[2]);
        normals.push(face.dir[0], face.dir[1], face.dir[2]);
        vertexColors.push(baseRgb[0] * face.shade, baseRgb[1] * face.shade, baseRgb[2] * face.shade);
      }
      indices.push(vertCount, vertCount + 1, vertCount + 2, vertCount, vertCount + 2, vertCount + 3);
      vertCount += 4;
    }
  }

  const posArr = new Float32Array(positions);
  const normArr = new Float32Array(normals);
  const colArr = new Float32Array(vertexColors);
  const idxArr = new Uint32Array(indices);

  self.postMessage(
    { posArr, normArr, colArr, idxArr },
    [posArr.buffer, normArr.buffer, colArr.buffer, idxArr.buffer]
  );
};
