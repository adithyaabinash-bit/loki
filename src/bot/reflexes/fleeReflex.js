/**
 * Flee & Hazard Mitigation Reflex:
 * - Lava / Fire escape
 * - Drowning surface swim
 * - Fall damage water-bucket clutch
 * - Creeper standoff (never melee at close range)
 * - Enderman gaze avoidance
 * - Low health retreat
 */
export class FleeReflex {
  constructor() {
    this._clutchAttempted = false;
  }

  /**
   * Evaluates immediate environmental & mob-specific flee conditions.
   * Returns null if safe, or { reason, urgency, action } if reflex action is needed.
   */
  evaluate(bot, snapshot, config) {
    const hazards = snapshot.hazards || {};

    if (hazards.inLava || hazards.onFire) {
      return { reason: hazards.inLava ? 'Escaping lava' : 'Extinguishing fire', urgency: 100, type: 'lava' };
    }
    if (hazards.drowning) {
      return { reason: 'Low oxygen — swimming to surface', urgency: 95, type: 'drowning' };
    }
    if (hazards.fallRisk && bot.entity.velocity.y < -0.65) {
      return { reason: 'Falling fast — attempting water bucket clutch', urgency: 100, type: 'fall' };
    } else if (bot.entity?.onGround) {
      this._clutchAttempted = false;
    }

    // Creeper close-range backoff
    const creeper = (snapshot.hostileThreats || []).find((t) => t.name === 'creeper' && t.distance < 5.5);
    if (creeper) {
      return { reason: `Backing off from creeper (${creeper.distance}m)`, urgency: 92, type: 'creeper', threat: creeper };
    }

    // Enderman gaze avoidance
    const enderman = (snapshot.hostileThreats || []).find((t) => t.name === 'enderman' && t.distance < 12);
    if (enderman) {
      // Look down safely so we don't trigger agro
      bot.look(bot.entity.yaw, -Math.PI / 3, true).catch(() => {});
    }

    // Low health retreat
    const fleeHp = config?.bot?.fleeHealthThreshold ?? 7;
    if (snapshot.health <= fleeHp && snapshot.hostileThreats?.length > 0) {
      return {
        reason: `Low health (${snapshot.health}/20) — fleeing from ${snapshot.hostileThreats[0].name}`,
        urgency: 90,
        type: 'low_health',
        threat: snapshot.hostileThreats[0]
      };
    }

    return null;
  }

  async execute(bot, condition) {
    if (!condition) return;

    if (condition.type === 'lava' || condition.type === 'drowning') {
      bot.setControlState('jump', true);
      bot.setControlState('forward', true);
      bot.setControlState('sprint', true);
      setTimeout(() => {
        try {
          bot.setControlState('jump', false);
          bot.setControlState('forward', false);
          bot.setControlState('sprint', false);
        } catch {}
      }, 450);
      return;
    }

    if (condition.type === 'fall' && !this._clutchAttempted) {
      const bucket = bot.inventory?.items().find((i) => i.name === 'water_bucket');
      if (bucket) {
        this._clutchAttempted = true;
        try {
          await bot.equip(bucket, 'hand');
          await bot.look(bot.entity.yaw, -Math.PI / 2, true);
          bot.activateItem();
        } catch {
          // Ignore if unable to place
        }
      }
      return;
    }

    if ((condition.type === 'creeper' || condition.type === 'low_health') && condition.threat) {
      const threatPos = condition.threat.position;
      const dx = bot.entity.position.x - threatPos.x;
      const dz = bot.entity.position.z - threatPos.z;
      const awayYaw = Math.atan2(-dx, -dz);
      await bot.look(awayYaw, 0, true);
      bot.setControlState('forward', true);
      bot.setControlState('sprint', true);
      bot.setControlState('jump', true);
      setTimeout(() => {
        try {
          bot.setControlState('forward', false);
          bot.setControlState('sprint', false);
          bot.setControlState('jump', false);
        } catch {}
      }, 500);
    }
  }
}
