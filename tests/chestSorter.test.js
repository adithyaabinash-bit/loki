import test from 'node:test';
import assert from 'node:assert/strict';
import { categorizeItem, computeStockDiff } from '../src/bot/skills/inventory.js';

test('categorizeItem classifies ores, tools, food, redstone, blocks, and misc', () => {
  const cfg = {
    ores: ['iron_ingot', 'diamond'],
    food: ['bread']
  };
  assert.equal(categorizeItem('iron_ingot', cfg), 'ores');
  assert.equal(categorizeItem('deepslate_coal_ore', cfg), 'ores');
  assert.equal(categorizeItem('diamond_pickaxe', cfg), 'tools');
  assert.equal(categorizeItem('bread', cfg), 'food');
  assert.equal(categorizeItem('repeater', cfg), 'redstone');
  assert.equal(categorizeItem('oak_planks', cfg), 'blocks');
  assert.equal(categorizeItem('ender_pearl', cfg), 'misc');
});

test('computeStockDiff identifies deficits and surpluses accurately', () => {
  const inv = [
    { name: 'torch', count: 10 },
    { name: 'cobblestone', count: 128 },
    { name: 'dirt', count: 20 }
  ];
  const targets = { torch: 32, cobblestone: 64 };
  const { deficit, surplus } = computeStockDiff(inv, targets);

  assert.equal(deficit.torch, 22);
  assert.equal(surplus.cobblestone, 64);
  assert.equal(surplus.dirt, 20);
});
