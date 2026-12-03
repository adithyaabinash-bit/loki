import test from 'node:test';
import assert from 'node:assert/strict';
import { GoalManager, PRIORITIES } from '../src/bot/brain/goalManager.js';
import { stripThinkTags, validateIntentPayload } from '../src/bot/brain/llmClient.js';

test('GoalManager interrupts lower priority task and resumes it with saved state', () => {
  const gm = new GoalManager();

  const mineTask = gm.enqueue({
    type: 'mine_ore',
    priority: PRIORITIES.CURRENT_TASK,
    params: { block: 'iron_ore', count: 20 },
    state: { collected: 7 },
    reason: 'Mine 20 iron'
  });

  assert.equal(gm.activeTask.id, mineTask.id);
  assert.equal(gm.activeTask.status, 'running');

  // Combat interrupt
  const combatTask = gm.enqueue({
    type: 'reflex_combat',
    priority: PRIORITIES.FIGHT_FLEE,
    params: { targetName: 'zombie' },
    reason: 'Zombie attacked'
  });

  assert.equal(gm.activeTask.id, combatTask.id);
  assert.equal(gm.queue.length, 1);
  assert.equal(gm.queue[0].id, mineTask.id);
  assert.equal(gm.queue[0].status, 'paused');
  assert.equal(gm.queue[0].state.collected, 7);

  // Finish combat -> mineTask should resume automatically
  gm.completeActive('zombie defeated');
  assert.equal(gm.activeTask.id, mineTask.id);
  assert.equal(gm.activeTask.status, 'running');
  assert.equal(gm.activeTask.state.collected, 7);
});

test('GoalManager orders queued tasks by priority and FIFO within same priority', () => {
  const gm = new GoalManager();
  gm.enqueue({ type: 'idle', priority: PRIORITIES.IDLE_CHORES });
  gm.enqueue({ type: 'collect', priority: PRIORITIES.CURRENT_TASK });
  // Idle was active, so collect interrupted it; now add another CURRENT_TASK
  const secondCurrent = gm.enqueue({ type: 'build', priority: PRIORITIES.CURRENT_TASK });
  assert.equal(gm.activeTask.type, 'collect');
  assert.equal(gm.queue[0].id, secondCurrent.id);
  assert.equal(gm.queue[1].type, 'idle');
});

test('LLMClient strips <think> tags and validates strict intent JSON', () => {
  const raw = '<think>Let me check hunger... it is low.</think>\n{"thought":"Eat bread now","intent":"eat","args":{}}';
  const cleaned = stripThinkTags(raw);
  assert.ok(!cleaned.includes('<think>'));
  const parsed = validateIntentPayload(raw);
  assert.equal(parsed.intent, 'eat');
  assert.equal(parsed.thought, 'Eat bread now');
});
