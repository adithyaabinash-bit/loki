/**
 * Runs the active task from GoalManager using registered skill handlers.
 * Handles retries with exponential backoff, unreachable block blacklisting, and failure escalation.
 */
export class Executor {
  constructor(goalManager, memoryStore, logger) {
    this.goalManager = goalManager;
    this.memoryStore = memoryStore;
    this.log = logger || console.log;
    this.skills = new Map();
    this._runningTaskId = null;
    this._busy = false;
  }

  registerSkill(taskType, handler) {
    this.skills.set(taskType, handler);
  }

  async tick(ctx) {
    const task = this.goalManager.activeTask;
    if (!task) return;
    if (this._busy && this._runningTaskId === task.id) return;

    const handler = this.skills.get(task.type);
    if (!handler) {
      this.log(`[Executor] No skill registered for "${task.type}"`);
      this.goalManager.failActive(`No skill handler for ${task.type}`);
      return;
    }

    this._busy = true;
    this._runningTaskId = task.id;
    try {
      const result = await handler(task, ctx);
      // Only complete if this task is still the active one (wasn't interrupted/cleared mid-flight)
      if (this.goalManager.activeTask?.id === task.id) {
        if (result === 'continue') {
          // Task remains active for next tick
        } else {
          this.goalManager.completeActive(typeof result === 'string' ? result : 'completed');
        }
      }
    } catch (err) {
      if (this.goalManager.activeTask?.id !== task.id) return;

      task.state.retries = (task.state.retries ?? 0) + 1;
      const maxRetries = task.params.maxRetries ?? 2;

      if (err?.blockPos && this.memoryStore) {
        this.memoryStore.blacklistBlock(err.blockPos, err.message || 'unreachable');
      }

      if (task.state.retries <= maxRetries) {
        const backoffMs = Math.min(4000, 500 * Math.pow(2, task.state.retries - 1));
        this.log(`[Executor] Task "${task.type}" error (${err.message}), retrying (${task.state.retries}/${maxRetries}) in ${backoffMs}ms`);
        await new Promise((r) => setTimeout(r, backoffMs));
      } else {
        this.log(`[Executor] Task "${task.type}" failed permanently: ${err.message}`);
        this.goalManager.failActive(err.message);
      }
    } finally {
      this._busy = false;
      this._runningTaskId = null;
    }
  }
}
