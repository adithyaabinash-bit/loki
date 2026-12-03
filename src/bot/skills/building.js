import fs from 'node:fs';
import path from 'node:path';
import { Schematic } from 'prismarine-schematic';
import { placeBlock } from './crafting.js';
import { withdrawMaterials } from './inventory.js';

/**
 * Loads a blueprint from JSON or .schem/.nbt via prismarine-schematic.
 */
export async function loadBlueprint(nameOrPath, blueprintsDir = './blueprints') {
  const resolved = fs.existsSync(nameOrPath)
    ? nameOrPath
    : path.resolve(process.cwd(), blueprintsDir, nameOrPath.endsWith('.json') || nameOrPath.endsWith('.schem') ? nameOrPath : `${nameOrPath}.json`);

  if (!fs.existsSync(resolved)) {
    throw new Error(`Blueprint not found: ${resolved}`);
  }

  if (resolved.endsWith('.json')) {
    return JSON.parse(fs.readFileSync(resolved, 'utf8'));
  }

  const buf = fs.readFileSync(resolved);
  const schem = await Schematic.read(buf);
  const blocks = [];
  for (let y = 0; y < schem.size.y; y++) {
    for (let z = 0; z < schem.size.z; z++) {
      for (let x = 0; x < schem.size.x; x++) {
        const blk = schem.getBlock({ x, y, z });
        if (blk && blk.name !== 'air') {
          blocks.push({ x, y, z, block: blk.name });
        }
      }
    }
  }
  return { name: path.basename(resolved), blocks };
}

/**
 * Computes total required materials { [blockName]: count } for a blueprint.
 */
export function calculateRequiredMaterials(blueprint) {
  const counts = {};
  for (const entry of blueprint.blocks || []) {
    if (!entry.block || entry.block === 'air') continue;
    counts[entry.block] = (counts[entry.block] || 0) + 1;
  }
  return counts;
}

/**
 * Orders blocks bottom-up (y ascending, then x, z) so supports are placed first.
 */
export function orderBlocksForPlacement(blocks = []) {
  return [...blocks].sort((a, b) => {
    if (a.y !== b.y) return a.y - b.y;
    if (a.x !== b.x) return a.x - b.x;
    return a.z - b.z;
  });
}

/**
 * Builds a blueprint layer-by-layer with material withdrawal, pause/resume, and ghost-block overlay.
 */
export async function buildStructure(task, ctx) {
  const { bot, memory, config, onGhostBlocks } = ctx;
  const bpName = task.params.blueprint || 'shelter';
  const bp = await loadBlueprint(bpName, config?.paths?.blueprints);
  const ordered = orderBlocksForPlacement(bp.blocks);

  if (!task.state.origin) {
    const p = bot.entity.position.floored().offset(2, 0, 2);
    task.state.origin = { x: p.x, y: p.y, z: p.z };
    task.state.nextIndex = 0;
  }

  // Check missing materials & withdraw from chests if needed
  const required = calculateRequiredMaterials({ blocks: ordered.slice(task.state.nextIndex) });
  const missing = {};
  for (const [name, need] of Object.entries(required)) {
    const have = (bot.inventory?.items() || [])
      .filter((i) => i.name === name)
      .reduce((acc, i) => acc + i.count, 0);
    if (have < need) missing[name] = need - have;
  }
  if (Object.keys(missing).length > 0 && memory.getChests().length > 0) {
    await withdrawMaterials(bot, memory, missing, ctx);
  }

  const origin = task.state.origin;
  while (task.state.nextIndex < ordered.length) {
    if (ctx.goalManager?.activeTask?.id !== task.id) return 'continue';

    if (onGhostBlocks) {
      onGhostBlocks(
        ordered.slice(task.state.nextIndex).map((b) => ({
          x: origin.x + b.x,
          y: origin.y + b.y,
          z: origin.z + b.z,
          block: b.block
        }))
      );
    }

    const spec = ordered[task.state.nextIndex];
    const targetPos = bot.entity.position.floored().set(origin.x + spec.x, origin.y + spec.y, origin.z + spec.z);
    const existing = bot.blockAt(targetPos);
    if (!existing || existing.name !== spec.block) {
      await placeBlock(bot, spec.block, targetPos, ctx);
    }
    task.state.nextIndex += 1;
  }

  if (onGhostBlocks) onGhostBlocks([]);
  return `Built "${bp.name || bpName}" (${ordered.length} blocks)`;
}
