import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateRequiredMaterials, orderBlocksForPlacement } from '../src/bot/skills/building.js';

test('calculateRequiredMaterials sums block counts ignoring air', () => {
  const bp = {
    name: 'test',
    blocks: [
      { x: 0, y: 0, z: 0, block: 'cobblestone' },
      { x: 1, y: 0, z: 0, block: 'cobblestone' },
      { x: 0, y: 1, z: 0, block: 'oak_planks' },
      { x: 0, y: 2, z: 0, block: 'air' }
    ]
  };
  const req = calculateRequiredMaterials(bp);
  assert.deepEqual(req, { cobblestone: 2, oak_planks: 1 });
});

test('orderBlocksForPlacement sorts bottom-up (y ascending)', () => {
  const unordered = [
    { x: 0, y: 2, z: 0, block: 'oak_planks' },
    { x: 0, y: 0, z: 0, block: 'cobblestone' },
    { x: 0, y: 1, z: 0, block: 'oak_log' }
  ];
  const ordered = orderBlocksForPlacement(unordered);
  assert.deepEqual(ordered.map((b) => b.y), [0, 1, 2]);
});
