import { gotoPosition } from './movement.js';
import { collectDrops } from './mining.js';

/**
 * Resumable fishing skill: navigates to water, equips fishing_rod,
 * detects bite via Mineflayer's bobber/sound events, reels in, and collects loot.
 */
export async function fishSkill(task, ctx, targetCatches = 5) {
  const { bot, log } = ctx;
  task.state.catches = task.state.catches ?? 0;

  const waterPos = bot.findBlock({
    matching: (b) => b && b.name === 'water',
    maxDistance: 32
  })?.position;

  if (!waterPos) {
    throw new Error('No water source found within 32 blocks for fishing');
  }

  await gotoPosition(bot, waterPos, ctx, 3.0);

  while (task.state.catches < targetCatches) {
    if (ctx.goalManager?.activeTask?.id !== task.id) return 'continue';

    const rod = bot.inventory?.items().find((i) => i.name === 'fishing_rod');
    if (!rod) throw new Error('No fishing_rod in inventory');

    await bot.equip(rod, 'hand');
    await bot.lookAt(waterPos.offset(0.5, 0.5, 0.5), true);

    try {
      await bot.fish();
      task.state.catches += 1;
      log?.(`[Fishing] Catch #${task.state.catches}/${targetCatches}`);
      await collectDrops(bot, ctx, 6);
    } catch (err) {
      if (ctx.goalManager?.activeTask?.id !== task.id) return 'continue';
      throw err;
    }
  }

  return `Caught ${task.state.catches} fish/items`;
}
