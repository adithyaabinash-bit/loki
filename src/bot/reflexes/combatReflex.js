const WEAPON_RANK = [
  'netherite_sword', 'diamond_sword', 'iron_sword', 'stone_sword', 'wooden_sword', 'golden_sword',
  'netherite_axe', 'diamond_axe', 'iron_axe', 'stone_axe', 'wooden_axe', 'golden_axe'
];

/**
 * Selects the best melee weapon in inventory and equips it.
 */
export async function equipBestWeapon(bot) {
  const items = bot.inventory?.items() || [];
  let best = null;
  let bestRank = Infinity;
  for (const item of items) {
    const idx = WEAPON_RANK.indexOf(item.name);
    if (idx !== -1 && idx < bestRank) {
      best = item;
      bestRank = idx;
    }
  }
  if (best && bot.heldItem?.name !== best.name) {
    try {
      await bot.equip(best, 'hand');
    } catch {
      // Ignore equip race
    }
  }
  return best;
}

/**
 * Equips a shield in offhand if available (and no totem is held there).
 */
export async function equipShieldIfAvailable(bot) {
  const offhand = bot.inventory?.slots?.[45];
  if (offhand?.name === 'totem_of_undying' || offhand?.name === 'shield') return;
  const shield = bot.inventory?.items().find((i) => i.name === 'shield');
  if (shield) {
    try {
      await bot.equip(shield, 'off-hand');
    } catch {
      // Ignore
    }
  }
}

/**
 * Combat reflex: evaluates immediate hostile threats (excluding creepers at close range,
 * which are handled by fleeReflex) and executes timed melee + crit strikes.
 */
export class CombatReflex {
  constructor() {
    this.lastAttackAt = 0;
    this.recentAttackers = new Map(); // entityId -> timestamp
  }

  noteAttacker(entityId) {
    if (entityId != null) {
      this.recentAttackers.set(entityId, Date.now());
    }
  }

  pickTarget(bot, snapshot, config) {
    const now = Date.now();
    for (const [id, ts] of this.recentAttackers.entries()) {
      if (now - ts > 15000) this.recentAttackers.delete(id);
    }

    const radius = config?.bot?.threatRadius ?? 10;
    const candidates = (snapshot.hostileThreats || []).filter((t) => {
      if (t.name === 'creeper' && t.distance < 4.5) return false; // let fleeReflex back off
      if (t.name === 'enderman' && !this.recentAttackers.has(t.id)) return false; // don't provoke endermen
      return t.distance <= radius || this.recentAttackers.has(t.id);
    });

    if (candidates.length === 0) return null;
    candidates.sort((a, b) => {
      const aAtk = this.recentAttackers.has(a.id) ? 0 : 1;
      const bAtk = this.recentAttackers.has(b.id) ? 0 : 1;
      if (aAtk !== bAtk) return aAtk - bAtk;
      return a.distance - b.distance;
    });
    return bot.entities?.[candidates[0].id] || null;
  }

  async engage(bot, target) {
    if (!target || !target.isValid) return false;
    await equipBestWeapon(bot);
    await equipShieldIfAvailable(bot);

    const dist = bot.entity.position.distanceTo(target.position);
    await bot.lookAt(target.position.offset(0, target.height * 0.75 || 1.2, 0), true);

    // Raise shield when skeleton is aiming or enemy is closing in
    const hasShield = bot.inventory?.slots?.[45]?.name === 'shield';
    if (dist > 3.5) {
      bot.setControlState('forward', true);
      bot.setControlState('sprint', true);
      if (hasShield && target.name === 'skeleton') {
        bot.activateItem(true);
      }
      return true;
    }

    bot.setControlState('forward', false);
    bot.setControlState('sprint', false);
    if (hasShield) bot.deactivateItem();

    // 1.9+ attack cooldown (~625ms for sword)
    const now = Date.now();
    if (now - this.lastAttackAt >= 650) {
      // Crit jump if on ground
      if (bot.entity.onGround) {
        bot.setControlState('jump', true);
        setTimeout(() => bot.setControlState('jump', false), 150);
      }
      bot.attack(target);
      this.lastAttackAt = now;
    }
    return true;
  }
}
