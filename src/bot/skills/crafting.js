import minecraftData from 'minecraft-data';
import { gotoPosition } from './movement.js';

const FUEL_ORDER = ['coal', 'charcoal', 'oak_planks', 'spruce_planks', 'birch_planks', 'oak_log', 'stick'];

/**
 * Places a block from inventory onto a valid adjacent solid block.
 */
export async function placeBlock(bot, blockName, targetPos, ctx = {}) {
  const item = bot.inventory?.items().find((i) => i.name === blockName);
  if (!item) throw new Error(`Missing ${blockName} in inventory`);

  await gotoPosition(bot, targetPos, ctx, 3.5);
  await bot.equip(item, 'hand');

  const offsets = [
    [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]
  ];
  for (const [dx, dy, dz] of offsets) {
    const ref = bot.blockAt(targetPos.offset(dx, dy, dz));
    if (ref && ref.boundingBox === 'block') {
      await bot.placeBlock(ref, { x: -dx, y: -dy, z: -dz });
      return true;
    }
  }
  throw new Error(`No solid reference block adjacent to ${targetPos.toString()}`);
}

/**
 * Finds or places a crafting_table nearby when a 3x3 recipe requires one.
 */
async function ensureCraftingTable(bot, ctx) {
  let table = bot.findBlock({ matching: (b) => b && b.name === 'crafting_table', maxDistance: 12 });
  if (table) {
    await gotoPosition(bot, table.position, ctx, 3.0);
    return table;
  }

  const hasTableItem = bot.inventory?.items().find((i) => i.name === 'crafting_table');
  if (!hasTableItem) {
    // Craft crafting_table from planks (2x2 recipe)
    const mcData = minecraftData(bot.version);
    const tableId = mcData.itemsByName.crafting_table?.id;
    const recipe = tableId ? bot.recipesFor(tableId, null, 1, null)[0] : null;
    if (!recipe) throw new Error('Need 4 planks to craft a crafting_table');
    await bot.craft(recipe, 1, null);
  }

  const placeTarget = bot.entity.position.floored().offset(1, 0, 0);
  await placeBlock(bot, 'crafting_table', placeTarget, ctx);
  table = bot.blockAt(placeTarget);
  return table;
}

/**
 * Crafts `count` of `itemName`, using a crafting table if required.
 */
export async function craftItem(bot, itemName, count = 1, ctx = {}) {
  const mcData = minecraftData(bot.version);
  const itemDef = mcData.itemsByName[itemName];
  if (!itemDef) throw new Error(`Unknown item "${itemName}"`);

  // Try 2x2 inventory craft first
  let recipes = bot.recipesFor(itemDef.id, null, 1, null);
  let table = null;
  if (!recipes || recipes.length === 0) {
    table = await ensureCraftingTable(bot, ctx);
    recipes = bot.recipesFor(itemDef.id, null, 1, table);
  }

  if (!recipes || recipes.length === 0) {
    throw new Error(`Missing ingredients to craft ${itemName}`);
  }

  await bot.craft(recipes[0], count, table);
  return `Crafted ${count}x ${itemName}`;
}

/**
 * Smelts `count` of `inputName` in a nearby or newly placed furnace with fuel management.
 */
export async function smeltItem(bot, inputName, count = 1, ctx = {}) {
  const mcData = minecraftData(bot.version);
  const inputItem = bot.inventory?.items().find((i) => i.name === inputName);
  if (!inputItem || inputItem.count < count) {
    throw new Error(`Need ${count}x ${inputName} in inventory to smelt`);
  }

  let furnaceBlock = bot.findBlock({ matching: (b) => b && b.name === 'furnace', maxDistance: 16 });
  if (!furnaceBlock) {
    const furnaceItem = bot.inventory?.items().find((i) => i.name === 'furnace');
    if (!furnaceItem) {
      await craftItem(bot, 'furnace', 1, ctx);
    }
    const targetPos = bot.entity.position.floored().offset(1, 0, 1);
    await placeBlock(bot, 'furnace', targetPos, ctx);
    furnaceBlock = bot.blockAt(targetPos);
  }

  await gotoPosition(bot, furnaceBlock.position, ctx, 3.0);
  const furnace = await bot.openFurnace(furnaceBlock);

  try {
    const fuelItem = FUEL_ORDER.map((n) => bot.inventory?.items().find((i) => i.name === n)).find(Boolean);
    if (!fuelItem) throw new Error('No fuel (coal/charcoal/planks/logs) in inventory');

    const inputDef = mcData.itemsByName[inputName];
    const fuelDef = mcData.itemsByName[fuelItem.name];
    await furnace.putFuel(fuelDef.id, null, Math.min(fuelItem.count, Math.ceil(count / 4) + 1));
    await furnace.putInput(inputDef.id, null, count);

    const deadline = Date.now() + count * 11_000 + 5000;
    while (Date.now() < deadline) {
      const out = furnace.outputItem();
      if (out && out.count >= count) {
        await furnace.takeOutput();
        break;
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
  } finally {
    furnace.close();
  }

  return `Smelted ${count}x ${inputName}`;
}
