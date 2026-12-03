import { EventEmitter } from 'node:events';

export const PRIORITIES = {
  SURVIVE: 100,
  FIGHT_FLEE: 90,
  EAT: 80,
  HEAL: 70,
  CURRENT_TASK: 50,
  IDLE_CHORES: 10
};

let nextTaskId = 1;

/**
 * Priority-based resumable task queue with interrupt/resume and decision reasoning.
 * Higher-priority tasks pause the active task, save its progress state, run to completion,
 * and then automatically resume the interrupted task.
 */
export class GoalManager extends EventEmitter {
  constructor() {
    super();
    this.activeTask = null;
    this.queue = [];
    this.reasoningLog = [];
    this.lastResults = [];
    this.currentReason = 'Idle — awaiting goals';
  }

  _recordReason(reason) {
    this.currentReason = reason;
    this.reasoningLog.unshift({ timestamp: Date.now(), reason });
    if (this.reasoningLog.length > 50) this.reasoningLog.pop();
    this.emit('reason', reason);
  }

  _recordResult(task, status, detail = '') {
    this.lastResults.unshift({
      id: task.id,
      type: task.type,
      status,
      detail,
      timestamp: Date.now()
    });
    if (this.lastResults.length > 10) this.lastResults.pop();
  }

  /**
   * Enqueues a new task. If its priority exceeds the active task's priority,
   * the active task is paused and pushed back onto the queue to be resumed later.
   */
  enqueue({ type, priority = PRIORITIES.CURRENT_TASK, params = {}, state = {}, reason = '' }) {
    const task = {
      id: `task_${nextTaskId++}`,
      type,
      priority,
      params,
      state,
      status: 'pending',
      createdAt: Date.now(),
      pausedAt: null,
      pauseCount: 0,
      reason: reason || `Queued ${type}`
    };

    if (this.activeTask && priority > this.activeTask.priority) {
      const interrupted = this.activeTask;
      interrupted.status = 'paused';
      interrupted.pausedAt = Date.now();
      interrupted.pauseCount += 1;
      this.queue.push(interrupted);
      this._sortQueue();

      this.activeTask = task;
      this.activeTask.status = 'running';
      this._recordReason(
        `Interrupted "${interrupted.type}" (p=${interrupted.priority}) for "${task.type}" (p=${priority}): ${task.reason}`
      );
      this.emit('interrupt', { interrupted, by: task });
      this.emit('changed', this.getState());
      return task;
    }

    if (!this.activeTask) {
      this.activeTask = task;
      this.activeTask.status = 'running';
      this._recordReason(`Started "${task.type}" (p=${priority}): ${task.reason}`);
    } else {
      this.queue.push(task);
      this._sortQueue();
      this._recordReason(`Queued "${task.type}" (p=${priority}) behind "${this.activeTask.type}"`);
    }

    this.emit('changed', this.getState());
    return task;
  }

  /**
   * Ensures a reflex/interrupt task is active only once (deduped by type).
   */
  ensureInterrupt(type, priority, params = {}, reason = '') {
    if (this.activeTask?.type === type) {
      this.activeTask.params = { ...this.activeTask.params, ...params };
      return this.activeTask;
    }
    const existingIdx = this.queue.findIndex((t) => t.type === type);
    if (existingIdx !== -1) {
      this.queue.splice(existingIdx, 1);
    }
    return this.enqueue({ type, priority, params, reason });
  }

  completeActive(detail = 'completed') {
    if (!this.activeTask) return null;
    const finished = this.activeTask;
    finished.status = 'done';
    this._recordResult(finished, 'done', detail);
    this.activeTask = null;
    this._promoteNext(finished, detail);
    return finished;
  }

  failActive(errorMsg = 'failed') {
    if (!this.activeTask) return null;
    const failed = this.activeTask;
    failed.status = 'failed';
    this._recordResult(failed, 'failed', errorMsg);
    this.activeTask = null;
    this._promoteNext(failed, `failed: ${errorMsg}`);
    return failed;
  }

  _promoteNext(prevTask, prevDetail) {
    this._sortQueue();
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      const wasPaused = next.status === 'paused';
      next.status = 'running';
      this.activeTask = next;
      this._recordReason(
        wasPaused
          ? `Resumed "${next.type}" after "${prevTask.type}" (${prevDetail})`
          : `Started next "${next.type}" after "${prevTask.type}" (${prevDetail})`
      );
    } else {
      this._recordReason(`Finished "${prevTask.type}" (${prevDetail}) — now idle`);
    }
    this.emit('changed', this.getState());
  }

  clearAll(reason = 'Emergency stop / cleared') {
    this.activeTask = null;
    this.queue = [];
    this._recordReason(reason);
    this.emit('changed', this.getState());
  }

  _sortQueue() {
    // Higher priority first; for equal priority, paused tasks resume before newer pending tasks
    this.queue.sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      if (a.status === 'paused' && b.status !== 'paused') return -1;
      if (b.status === 'paused' && a.status !== 'paused') return 1;
      return a.createdAt - b.createdAt;
    });
  }

  getState() {
    return {
      activeTask: this.activeTask,
      queue: this.queue,
      currentReason: this.currentReason,
      reasoningLog: this.reasoningLog.slice(0, 15),
      lastResults: this.lastResults.slice(0, 5)
    };
  }
}
