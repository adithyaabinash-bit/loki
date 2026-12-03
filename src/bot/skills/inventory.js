import { gotoPosition } from './movement.js';

const CONTAINER_BLOCKS = new Set([
  'chest', 'trapped_chest', 'barrel', 'shulker_box',
  'white_shulker_box', 'light_gray_shulker_box', 'gray_shulker_box', 'black_shulker_box',
  'brown_shulker_box', 'red_shulker_box', 'orange_shulker_box', 'yellow_shulker_box',
  'lime_shulker_box', 'green_shulker_box', 'cyan_shulker_box', 'light_blue_shulker_box',
  'blue_shulker_box', 'purple_shulker_box', 'magenta_shulker_box', 'pink_shulker_box'
]);

/**
 * Categorizes an item name into ores, tools, food, redstone, blocks, or misc.
 */
export function categorizeItem(itemName, configCategories = {}) {
  const name = String(itemName || '').toLowerCase();
  for (const [category, list] of Object.entries(configCategories)) {
    if (Array.isArray(list) && list.some((entry) => name === entry)) {
      return category;
    }
  }
  if (name.endsWith('_pickaxe') || name.endsWith('_axe') || name.endsWith('_shovel') || name.endsWith('_sword') || name.endsWith('_hoe')) return 'tools';
  if (name.endsWith('_ore') || name.startsWith('raw_') || name.endsWith('_ingot') || name === 'diamond' || name === 'coal') return 'ores';
  if (name.includes('redstone') || name === 'repeater' || name === 'comparator' || name === 'hopper' || name === 'piston') return 'redstone';
  if (name.startsWith('cooked_') || name === 'bread' || name === 'apple' || name === 'carrot' || name === 'baked_potato') return 'food';
  if (name.endsWith('_log') || name.endsWith('_planks') || name === 'cobblestone' || name === 'stone' || name === 'dirt' || name === 'sand') return 'blocks';
  for (const [category, list] of Object.entries(configCategories)) {
    if (Array.isArray(list) && list.some((entry) => name.includes(entry))) {
      return category;
    }
  }
  return 'misc';
}

/**
 * Computes item surpluses (above stock target) and deficits (below stock target).
 */
export function computeStockDiff(inventoryItems = [], stockTargets = {}) {
  const totals = {};
  for (const item of inventoryItems) {
    totals[item.name] = (totals[item.name] || 0) + item.count;
  }

  const surplus = {};
  const deficit = {};

  for (const [name, target] of Object.entries(stockTargets)) {
    const have = totals[name] || 0;
    if (have < target) deficit[name] = target - have;
    else if (have > target) surplus[name] = have - target;
  }

  for (const [name, have] of Object.entries(totals)) {
    if (!(name in stockTargets)) {
      surplus[name] = have;
    }
  }

  return { totals, surplus, deficit };
}

function serializeContainerItems(container) {
  return (container.containerItems?.() || []).map((i) => ({
    name: i.name,
    displayName: i.displayName || i.name,
    count: i.count,
    slot: i.slot
  }));
}

export async function scanNearbyChests(bot, memory, ctx = {}, radius = 16) {
  const positions = bot.findBlocks({
    matching: (b) => b && CONTAINER_BLOCKS.has(b.name),
    maxDistance: radius,
    count: 24
  });

  const scanned = [];
  for (const pos of positions) {
    const blk = bot.blockAt(pos);
    if (!blk) continue;
    try {
      await gotoPosition(bot, pos, ctx, 3.0);
      const container = await bot.openContainer(blk);
      const items = serializeContainerItems(container);
      const slotsCount = container.inventoryStart || 27;
      container.close();

      const info = memory.upsertChest(pos, {
        type: blk.name,
        slotsCount,
        items
      });
      scanned.push(info);
    } catch {
      // Skip blocked/unopenable chests
    }
  }
  return scanned;
}

export async function depositSurplusItems(bot, memory, ctx = {}) {
  const home = memory.getHome();
  if (home) {
    await gotoPosition(bot, home, ctx, 4.0);
  }

  const chests = memory.getChests();
  if (chests.length === 0) {
    await scanNearbyChests(bot, memory, ctx, 16);
  }

  const stockTargets = ctx.config?.bot?.stockTargets || {};
  const categories = ctx.config?.bot?.chestCategories || {};
  const { surplus } = computeStockDiff(bot.inventory?.items() || [], stockTargets);

  let depositedCount = 0;
  for (const [itemName, amount] of Object.entries(surplus)) {
    if (amount <= 0) continue;
    const cat = categorizeItem(itemName, categories);
    const allChests = memory.getChests();
    const targetChest =
      allChests.find((c) => c.category === cat) ||
      allChests[0];
    if (!targetChest) break;

    const blk = bot.blockAt(targetChest.pos);
    if (!blk) continue;

    try {
      await gotoPosition(bot, targetChest.pos, ctx, 3.0);
      const container = await bot.openContainer(blk);
      const invItem = bot.inventory.items().find((i) => i.name === itemName);
      if (invItem) {
        const toDeposit = Math.min(amount, invItem.count);
        await container.deposit(invItem.type, null, toDeposit);
        depositedCount += toDeposit;
      }
      memory.upsertChest(targetChest.pos, { items: serializeContainerItems(container) });
      container.close();
    } catch {
      // Chest full or unreachable
    }
  }

  return `Deposited ${depositedCount} surplus items`;
}

export async function withdrawMaterials(bot, memory, requiredMap, ctx = {}) {
  for (const [itemName, needed] of Object.entries(requiredMap)) {
    let remaining = needed;
    const matches = memory.searchChests(itemName).filter((m) => m.item.name === itemName);
    for (const match of matches) {
      if (remaining <= 0) break;
      const blk = bot.blockAt(match.chestPos);
      if (!blk) continue;
      try {
        await gotoPosition(bot, match.chestPos, ctx, 3.0);
        const container = await bot.openContainer(blk);
        const take = Math.min(remaining, match.item.count);
        const targetItem = container.containerItems().find((i) => i.name === itemName);
        if (targetItem) {
          await container.withdraw(targetItem.type, null, take);
          remaining -= take;
        }
        memory.upsertChest(match.chestPos, { items: serializeContainerItems(container) });
        container.close();
      } catch {}
    }
  }
}

export async function sortChests(bot, memory, ctx = {}) {
  await scanNearbyChests(bot, memory, ctx, 16);
  const categories = ctx.config?.bot?.chestCategories || {};
  const chests = memory.getChests();

  let moved = 0;
  for (const chest of chests) {
    if (!chest.category) continue;
    const misplaced = (chest.items || []).filter(
      (i) => categorizeItem(i.name, categories) !== chest.category
    );
    if (misplaced.length === 0) continue;

    const blk = bot.blockAt(chest.pos);
    if (!blk) continue;
    try {
      await gotoPosition(bot, chest.pos, ctx, 3.0);
      const container = await bot.openContainer(blk);
      for (const item of misplaced.slice(0, 6)) {
        const found = container.containerItems().find((c) => c.name === item.name);
        if (found) {
          await container.withdraw(found.type, null, found.count);
          moved += found.count;
        }
      }
      memory.upsertChest(chest.pos, { items: serializeContainerItems(container) });
      container.close();
    } catch {}
  }

  if (moved > 0) {
    await depositSurplusItems(bot, memory, ctx);
  }
  return `Sorted ${moved} misplaced items across ${chests.length} chests`;
}
