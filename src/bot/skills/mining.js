import { gotoPosition } from './movement.js';

const LOG_TO_SAPLING = {
  oak_log: 'oak_sapling',
  birch_log: 'birch_sapling',
  spruce_log: 'spruce_sapling',
  jungle_log: 'jungle_sapling',
  acacia_log: 'acacia_sapling',
  dark_oak_log: 'dark_oak_sapling'
};

/**
 * Picks up nearby dropped item entities.
 */
export async function collectDrops(bot, ctx = {}, radius = 12) {
  const drops = Object.values(bot.entities || {}).filter(
    (e) => e && e.name === 'item' && e.position && e.position.distanceTo(bot.entity.position) <= radius
  );
  drops.sort((a, b) => a.position.distanceTo(bot.entity.position) - b.position.distanceTo(bot.entity.position));

  for (const drop of drops.slice(0, 6)) {
    if (!drop.isValid) continue;
    try {
      await gotoPosition(bot, drop.position, ctx, 1.0);
    } catch {
      // Ignore unreachable drop
    }
  }
}

/**
 * Checks whether any 6-neighbor of a block is lava to prevent lava spills.
 */
function hasAdjacentLava(bot, pos) {
  const offsets = [
    [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]
  ];
  for (const [dx, dy, dz] of offsets) {
    const b = bot.blockAt(pos.offset(dx, dy, dz));
    if (b && (b.name === 'lava' || b.name === 'flowing_lava')) return true;
  }
  return false;
}

/**
 * Mines `count` blocks matching `blockNames` (single name or array), saving progress in `task.state`.
 */
export async function mineBlocks(task, ctx, blockNames, targetCount = 1) {
  const { bot, memory, log } = ctx;
  const names = Array.isArray(blockNames) ? blockNames : [blockNames];
  task.state.collected = task.state.collected ?? 0;

  while (task.state.collected < targetCount) {
    if (ctx.goalManager?.activeTask?.id !== task.id) return 'continue';

    const candidates = bot.findBlocks({
      matching: (b) => b && names.includes(b.name),
      maxDistance: 48,
      count: 20
    }).filter((p) => !memory?.isBlacklisted(p));

    if (candidates.length === 0) {
      throw new Error(`No reachable ${names.join('/')} found within 48 blocks`);
    }

    const pos = candidates[0];
    const block = bot.blockAt(pos);
    if (!block) continue;

    if (hasAdjacentLava(bot, pos)) {
      memory?.blacklistBlock(pos, 'adjacent_lava');
      log?.(`Skipping ${block.name} at ${pos.toString()} due to adjacent lava`, 'warn');
      continue;
    }

    await gotoPosition(bot, pos, ctx, 3.0);
    if (bot.tool?.equipForBlock) {
      try { await bot.tool.equipForBlock(block); } catch {}
    }

    await bot.dig(block);
    task.state.collected += 1;
    await collectDrops(bot, ctx, 6);
  }

  return `Mined ${task.state.collected}x ${names[0]}`;
}

/**
 * Flood-fills a tree from a base log and chops all connected logs, then replants a sapling.
 */
export async function chopTrees(task, ctx, logName = 'oak_log', targetCount = 16) {
  const { bot, memory } = ctx;
  task.state.collected = task.state.collected ?? 0;

  while (task.state.collected < targetCount) {
    if (ctx.goalManager?.activeTask?.id !== task.id) return 'continue';

    const basePos = bot.findBlock({
      matching: (b) => b && b.name === logName && !memory?.isBlacklisted(b.position),
      maxDistance: 48
    })?.position;

    if (!basePos) {
      throw new Error(`No ${logName} trees found nearby`);
    }

    // Flood-fill connected logs
    const visited = new Set();
    const queue = [basePos];
    const treeLogs = [];
    while (queue.length > 0 && treeLogs.length < 32) {
      const p = queue.shift();
      const key = `${p.x},${p.y},${p.z}`;
      if (visited.has(key)) continue;
      visited.add(key);
      const blk = bot.blockAt(p);
      if (!blk || blk.name !== logName) continue;
      treeLogs.push(blk);

      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = 0; dy <= 1; dy++) {
          for (let dz = -1; dz <= 1; dz++) {
            if (dx === 0 && dy === 0 && dz === 0) continue;
            queue.push(p.offset(dx, dy, dz));
          }
        }
      }
    }

    // Chop bottom-up
    treeLogs.sort((a, b) => a.position.y - b.position.y);
    const groundPos = treeLogs[0]?.position?.offset(0, -1, 0);

    for (const logBlock of treeLogs) {
      if (ctx.goalManager?.activeTask?.id !== task.id) return 'continue';
      const current = bot.blockAt(logBlock.position);
      if (!current || current.name !== logName) continue;
      await gotoPosition(bot, current.position, ctx, 3.2);
      if (bot.tool?.equipForBlock) {
        try { await bot.tool.equipForBlock(current); } catch {}
      }
      await bot.dig(current);
      task.state.collected += 1;
      if (task.state.collected >= targetCount) break;
    }

    await collectDrops(bot, ctx, 8);

    // Replant sapling if available
    const saplingName = LOG_TO_SAPLING[logName];
    const sapling = saplingName && bot.inventory?.items().find((i) => i.name === saplingName);
    if (sapling && groundPos) {
      const ground = bot.blockAt(groundPos);
      if (ground && (ground.name === 'dirt' || ground.name === 'grass_block')) {
        try {
          await gotoPosition(bot, groundPos, ctx, 3.0);
          await bot.equip(sapling, 'hand');
          await bot.placeBlock(ground, { x: 0, y: 1, z: 0 });
        } catch {}
      }
    }
  }

  return `Chopped ${task.state.collected} ${logName}`;
}
