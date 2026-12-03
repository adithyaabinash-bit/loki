import { PRIORITIES } from '../brain/goalManager.js';
import { CombatReflex } from './combatReflex.js';
import { FleeReflex } from './fleeReflex.js';
import { SurvivalReflex } from './survivalReflex.js';

/**
 * Always-on reflex layer. Runs every tick regardless of Built-in AI or Local LLM mode.
 * Cannot be disabled by the LLM.
 */
export class ReflexManager {
  constructor(goalManager, config, logger) {
    this.goalManager = goalManager;
    this.config = config;
    this.log = logger || console.log;
    this.combat = new CombatReflex();
    this.flee = new FleeReflex();
    this.survival = new SurvivalReflex();
  }

  onEntityHurt(bot, entity, attacker) {
    if (entity === bot.entity && attacker?.id != null) {
      this.combat.noteAttacker(attacker.id);
    }
  }

  async evaluateTick(bot, snapshot) {
    if (!snapshot.connected) return false;

    await this.survival.checkArmorAndTotem(bot);

    // 1. Immediate survival / flee hazards (Priority: SURVIVE / FIGHT_FLEE)
    const fleeCond = this.flee.evaluate(bot, snapshot, this.config);
    if (fleeCond) {
      this.goalManager.ensureInterrupt(
        'reflex_flee',
        fleeCond.urgency >= 95 ? PRIORITIES.SURVIVE : PRIORITIES.FIGHT_FLEE,
        { condition: fleeCond },
        fleeCond.reason
      );
      await this.flee.execute(bot, fleeCond);
      return true;
    } else if (this.goalManager.activeTask?.type === 'reflex_flee') {
      this.goalManager.completeActive('hazard cleared');
    }

    // 2. Eat if hungry (Priority: EAT)
    const eatThreshold = this.config?.bot?.eatHungerThreshold ?? 16;
    if (snapshot.food <= eatThreshold && this.survival.findBestFood(bot)) {
      this.goalManager.ensureInterrupt(
        'reflex_eat',
        PRIORITIES.EAT,
        {},
        `Hunger low (${snapshot.food}/20) — eating`
      );
      await this.survival.tryEat(bot);
      if (this.goalManager.activeTask?.type === 'reflex_eat') {
        this.goalManager.completeActive('ate food');
      }
      return true;
    }

    // 3. Combat reflex (Priority: FIGHT_FLEE)
    const target = this.combat.pickTarget(bot, snapshot, this.config);
    if (target) {
      this.goalManager.ensureInterrupt(
        'reflex_combat',
        PRIORITIES.FIGHT_FLEE,
        { targetId: target.id, targetName: target.name },
        `Engaging hostile ${target.name}`
      );
      await this.combat.engage(bot, target);
      return true;
    } else if (this.goalManager.activeTask?.type === 'reflex_combat') {
      bot.clearControlStates();
      this.goalManager.completeActive('threat neutralized');
    }

    // 4. Night sleep if bed is nearby and no active higher task
    if (
      this.config?.bot?.autoSleep &&
      snapshot.isNight &&
      !bot.isSleeping &&
      (!this.goalManager.activeTask || this.goalManager.activeTask.priority <= PRIORITIES.IDLE_CHORES)
    ) {
      const slept = await this.survival.trySleepNearby(bot);
      if (slept) {
        this.log('[Reflex] Sleeping in nearby bed until morning');
      }
    }

    return false;
  }
}
