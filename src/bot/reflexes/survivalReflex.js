const ARMOR_SLOTS = {
  helmet: { slot: 'head', order: ['netherite_helmet', 'diamond_helmet', 'iron_helmet', 'chainmail_helmet', 'golden_helmet', 'leather_helmet'] },
  chestplate: { slot: 'torso', order: ['netherite_chestplate', 'diamond_chestplate', 'iron_chestplate', 'chainmail_chestplate', 'golden_chestplate', 'leather_chestplate'] },
  leggings: { slot: 'legs', order: ['netherite_leggings', 'diamond_leggings', 'iron_leggings', 'chainmail_leggings', 'golden_leggings', 'leather_leggings'] },
  boots: { slot: 'feet', order: ['netherite_boots', 'diamond_boots', 'iron_boots', 'chainmail_boots', 'golden_boots', 'leather_boots'] }
};

const FOOD_PRIORITY = [
  'golden_carrot', 'cooked_beef', 'cooked_porkchop', 'cooked_mutton',
  'cooked_salmon', 'baked_potato', 'bread', 'cooked_chicken', 'cooked_cod',
  'apple', 'carrot', 'melon_slice', 'sweet_berries', 'beef', 'porkchop', 'rotten_flesh'
];

/**
 * Survival Reflex:
 * - Auto-equip best armor & totem of undying in offhand
 * - Auto-eat when hunger drops below threshold
 * - Auto-sleep at night if a bed is nearby
 */
export class SurvivalReflex {
  constructor() {
    this.lastArmorCheck = 0;
    this.isEating = false;
  }

  async checkArmorAndTotem(bot) {
    const now = Date.now();
    if (now - this.lastArmorCheck < 3000) return;
    this.lastArmorCheck = now;

    const items = bot.inventory?.items() || [];

    // Totem in offhand takes top priority
    const offhand = bot.inventory?.slots?.[45];
    if (offhand?.name !== 'totem_of_undying') {
      const totem = items.find((i) => i.name === 'totem_of_undying');
      if (totem) {
        try {
          await bot.equip(totem, 'off-hand');
        } catch {}
      }
    }

    // Best armor per slot
    const slotIdx = { head: 5, torso: 6, legs: 7, feet: 8 };
    for (const { slot, order } of Object.values(ARMOR_SLOTS)) {
      const current = bot.inventory?.slots?.[slotIdx[slot]];
      const currentRank = current ? order.indexOf(current.name) : Infinity;
      for (const item of items) {
        const rank = order.indexOf(item.name);
        if (rank !== -1 && rank < (currentRank === -1 ? Infinity : currentRank)) {
          try {
            await bot.equip(item, slot);
          } catch {}
          break;
        }
      }
    }
  }

  findBestFood(bot) {
    const items = bot.inventory?.items() || [];
    for (const foodName of FOOD_PRIORITY) {
      const match = items.find((i) => i.name === foodName);
      if (match) return match;
    }
    return null;
  }

  async tryEat(bot) {
    if (this.isEating) return false;
    const food = this.findBestFood(bot);
    if (!food) return false;
    this.isEating = true;
    try {
      await bot.equip(food, 'hand');
      await bot.consume();
      return true;
    } catch {
      return false;
    } finally {
      this.isEating = false;
    }
  }

  async trySleepNearby(bot) {
    try {
      const bed = bot.findBlock({
        matching: (b) => bot.isABed(b),
        maxDistance: 12
      });
      if (!bed) return false;
      await bot.sleep(bed);
      return true;
    } catch {
      return false;
    }
  }
}
