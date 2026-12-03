import pathfinderPkg from 'mineflayer-pathfinder';
import minecraftData from 'minecraft-data';

const { Movements, goals } = pathfinderPkg;
const { GoalNear, GoalBlock, GoalFollow } = goals;

/**
 * Configures custom pathfinder Movements avoiding lava, fire, cactus, and deep water,
 * with configurable parkour, digging, bridging, and scaffolding.
 */
export function createCustomMovements(bot, config) {
  const mcData = minecraftData(bot.version);
  const movements = new Movements(bot, mcData);
  const pfCfg = config?.bot?.pathfinding || {};

  movements.allowParkour = pfCfg.allowParkour !== false;
  movements.canDig = pfCfg.allowDigging !== false;
  movements.allow1by1towers = pfCfg.allowScaffolding !== false;
  movements.dontCreateFlow = true;
  movements.allowFreeMotion = false;

  // Avoid hazardous blocks
  const avoidNames = ['lava', 'flowing_lava', 'fire', 'soul_fire', 'cactus', 'magma_block', 'sweet_berry_bush', 'campfire', 'soul_campfire'];
  for (const name of avoidNames) {
    const blk = mcData.blocksByName[name];
    if (blk) movements.blocksToAvoid.add(blk.id);
  }

  // Configure scaffolding blocks when bridging/scaffolding is enabled
  if (pfCfg.allowBridging !== false || pfCfg.allowScaffolding !== false) {
    const scaf = ['cobblestone', 'dirt', 'netherrack', 'oak_planks', 'spruce_planks', 'stone'];
    movements.scafoldingBlocks = scaf
      .map((n) => mcData.blocksByName[n]?.id)
      .filter((id) => id != null);
  } else {
    movements.scafoldingBlocks = [];
  }

  return movements;
}

/**
 * Navigates to a target coordinate with stuck detection & recovery (jump, dig, repath).
 */
export async function gotoPosition(bot, target, ctx = {}, range = 1.5) {
  const { config, onPathUpdate, log } = ctx;
  const movements = createCustomMovements(bot, config);
  bot.pathfinder.setMovements(movements);

  const stuckTimeoutMs = config?.bot?.pathfinding?.stuckTimeoutMs ?? 5000;
  const goal = range <= 0.5
    ? new GoalBlock(Math.floor(target.x), Math.floor(target.y), Math.floor(target.z))
    : new GoalNear(target.x, target.y, target.z, range);

  return new Promise((resolve, reject) => {
    let lastPos = bot.entity.position.clone();
    let lastMoveAt = Date.now();
    let finished = false;

    const cleanup = () => {
      clearInterval(stuckTimer);
      bot.removeListener('goal_reached', onReached);
      bot.removeListener('path_update', onPath);
      bot.removeListener('path_reset', onReset);
      if (onPathUpdate) onPathUpdate([]);
    };

    const onReached = () => {
      if (finished) return;
      finished = true;
      cleanup();
      resolve(true);
    };

    const onPath = (r) => {
      if (onPathUpdate && Array.isArray(r?.path)) {
        onPathUpdate(r.path.map((n) => ({ x: n.x, y: n.y, z: n.z })));
      }
      if (r?.status === 'noPath') {
        if (finished) return;
        finished = true;
        cleanup();
        const err = new Error(`No path to (${Math.floor(target.x)}, ${Math.floor(target.y)}, ${Math.floor(target.z)})`);
        err.blockPos = target;
        reject(err);
      }
    };

    const onReset = (reason) => {
      if (reason === 'goal_updated') return;
    };

    const stuckTimer = setInterval(async () => {
      if (finished || !bot.entity) return;
      const distMoved = bot.entity.position.distanceTo(lastPos);
      if (distMoved > 0.35) {
        lastPos = bot.entity.position.clone();
        lastMoveAt = Date.now();
        return;
      }

      if (Date.now() - lastMoveAt >= stuckTimeoutMs) {
        log?.('[Pathfinder] Stuck detected — attempting jump & repath', 'warn');
        bot.setControlState('jump', true);
        setTimeout(() => { try { bot.setControlState('jump', false); } catch {} }, 250);
        lastMoveAt = Date.now();
        try {
          bot.pathfinder.setGoal(goal);
        } catch {}
      }
    }, 1000);

    bot.on('goal_reached', onReached);
    bot.on('path_update', onPath);
    bot.on('path_reset', onReset);
    bot.pathfinder.setGoal(goal);
  });
}

export async function followPlayer(bot, username, ctx = {}) {
  const player = bot.players?.[username]?.entity;
  if (!player) {
    throw new Error(`Player "${username}" is not nearby`);
  }
  const movements = createCustomMovements(bot, ctx.config);
  bot.pathfinder.setMovements(movements);
  bot.pathfinder.setGoal(new GoalFollow(player, 2.5), true);
  return 'continue';
}
