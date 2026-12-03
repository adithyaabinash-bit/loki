import { EventEmitter } from 'node:events';
import mineflayer from 'mineflayer';
import minecraftData from 'minecraft-data';
import pathfinderPkg from 'mineflayer-pathfinder';
import { plugin as collectBlockPlugin } from 'mineflayer-collectblock';
import { plugin as pvpPlugin } from 'mineflayer-pvp';
import { loader as autoEatPlugin } from 'mineflayer-auto-eat';
import { plugin as toolPlugin } from 'mineflayer-tool';

import { MemoryStore } from './memory/memoryStore.js';
import { buildWorldSnapshot } from './brain/perception.js';
import { GoalManager, PRIORITIES } from './brain/goalManager.js';
import { Executor } from './brain/executor.js';
import { LLMClient } from './brain/llmClient.js';
import { ReflexManager } from './reflexes/reflexManager.js';
import { gotoPosition, followPlayer } from './skills/movement.js';
import { mineBlocks, chopTrees, collectDrops } from './skills/mining.js';
import { craftItem, smeltItem, placeBlock } from './skills/crafting.js';
import { scanNearbyChests, depositSurplusItems, sortChests } from './skills/inventory.js';
import { fishSkill } from './skills/fishing.js';
import { buildStructure } from './skills/building.js';

const { pathfinder } = pathfinderPkg;

/**
 * Core BotClient managing Mineflayer lifecycle, plugins, auto-reconnect,
 * layered brain tick loop, and safe error resilience.
 */
export class BotClient extends EventEmitter {
  constructor(config) {
    super();
    this.config = config;
    this.bot = null;
    this.memory = new MemoryStore(config.paths?.memory);
    this.goalManager = new GoalManager();
    this.logs = [];
    this.reconnectAttempts = 0;
    this._reconnectTimer = null;
    this._tickTimer = null;
    this._stopping = false;
    this.latestSnapshot = buildWorldSnapshot(null, config);
    this.currentPath = [];
    this.ghostBlocks = [];

    this.executor = new Executor(this.goalManager, this.memory, (msg) => this.log(msg));
    this.llmClient = new LLMClient(config, (msg, lvl) => this.log(msg, lvl));
    this.reflexManager = new ReflexManager(this.goalManager, config, (msg) => this.log(msg));

    this._registerPhase1Skills();
    this._registerPhase2Skills();
    this._registerPhase3Skills();
    this._registerPhase5Skills();
  }

  log(message, level = 'info') {
    const entry = {
      timestamp: Date.now(),
      level,
      message: String(message)
    };
    this.logs.unshift(entry);
    if (this.logs.length > 200) this.logs.pop();
    console.log(`[${level.toUpperCase()}] ${entry.message}`);
    this.emit('log', entry);
  }

  _registerPhase1Skills() {
    // Reflex skills are handled by ReflexManager; executor keeps them alive until cleared
    this.executor.registerSkill('reflex_flee', async () => 'continue');
    this.executor.registerSkill('reflex_combat', async () => 'continue');
    this.executor.registerSkill('reflex_eat', async () => 'continue');
    this.executor.registerSkill('idle', async () => {
      await new Promise((r) => setTimeout(r, 500));
      return 'done';
    });
  }

  _registerPhase2Skills() {
    this.executor.registerSkill('goto', async (task, ctx) => {
      await gotoPosition(ctx.bot, task.params.target, ctx, task.params.range ?? 1.5);
      return `Arrived at ${JSON.stringify(task.params.target)}`;
    });

    this.executor.registerSkill('go_home', async (_task, ctx) => {
      const home = this.memory.getHome();
      if (!home) throw new Error('Home position is not set');
      await gotoPosition(ctx.bot, home, ctx, 2.0);
      return 'Arrived at home base';
    });

    this.executor.registerSkill('follow_player', async (task, ctx) => {
      return followPlayer(ctx.bot, task.params.username, ctx);
    });

    this.executor.registerSkill('chop_tree', async (task, ctx) => {
      return chopTrees(task, ctx, task.params.log || 'oak_log', task.params.count || 16);
    });

    this.executor.registerSkill('collect_resource', async (task, ctx) => {
      const res = task.params.resource || 'oak_log';
      const count = task.params.count || 16;
      if (res.endsWith('_log')) return chopTrees(task, ctx, res, count);
      const targets = res === 'iron_ore' ? ['iron_ore', 'deepslate_iron_ore'] : [res];
      return mineBlocks(task, ctx, targets, count);
    });

    this.executor.registerSkill('mine_ore', async (task, ctx) => {
      const ore = task.params.ore || 'iron_ore';
      const targets = ore === 'iron_ore' ? ['iron_ore', 'deepslate_iron_ore'] : [ore];
      return mineBlocks(task, ctx, targets, task.params.count || 10);
    });

    this.executor.registerSkill('collect_drops', async (_task, ctx) => {
      await collectDrops(ctx.bot, ctx, 16);
      return 'Collected nearby drops';
    });

    this.executor.registerSkill('craft_item', async (task, ctx) => {
      return craftItem(ctx.bot, task.params.item, task.params.count || 1, ctx);
    });

    this.executor.registerSkill('smelt_item', async (task, ctx) => {
      return smeltItem(ctx.bot, task.params.item, task.params.count || 1, ctx);
    });

    this.executor.registerSkill('place_block', async (task, ctx) => {
      await placeBlock(ctx.bot, task.params.block, task.params.pos, ctx);
      return `Placed ${task.params.block}`;
    });
  }

  _registerPhase3Skills() {
    this.executor.registerSkill('scan_chests', async (_task, ctx) => {
      const scanned = await scanNearbyChests(ctx.bot, this.memory, ctx, 16);
      return `Scanned ${scanned.length} chests`;
    });

    this.executor.registerSkill('deposit_to_chests', async (_task, ctx) => {
      return depositSurplusItems(ctx.bot, this.memory, ctx);
    });

    this.executor.registerSkill('sort_chests', async (_task, ctx) => {
      return sortChests(ctx.bot, this.memory, ctx);
    });
  }

  _registerPhase5Skills() {
    this.executor.registerSkill('fish', async (task, ctx) => {
      return fishSkill(task, ctx, task.params.count || 5);
    });

    this.executor.registerSkill('build_blueprint', async (task, ctx) => {
      return buildStructure(task, ctx);
    });
  }

  _parseHostAndPort(rawHost, rawPort) {
    let host = String(rawHost || '').trim();
    let port = Number(rawPort) || 25565;

    // Support "ip:port" or "hostname:port" in the host field
    const lastColon = host.lastIndexOf(':');
    const firstColon = host.indexOf(':');
    if (lastColon > 0 && lastColon === firstColon) {
      const maybePort = Number(host.slice(lastColon + 1));
      if (Number.isInteger(maybePort) && maybePort > 0 && maybePort <= 65535) {
        host = host.slice(0, lastColon).trim();
        port = maybePort;
      }
    }

    return { host: host || 'localhost', port };
  }

  _resolveConnectionOptions() {
    const srv = this.config.server || {};
    const useProxy = Boolean(srv.viaProxy?.enabled);
    const rawHost = useProxy ? (srv.viaProxy.proxyHost || 'localhost') : (srv.host || 'localhost');
    const rawPort = useProxy ? (srv.viaProxy.proxyPort || 25568) : (srv.port || 25565);
    const { host, port } = this._parseHostAndPort(rawHost, rawPort);
    let version = srv.version;

    const supported = minecraftData.supportedVersions?.pc || [];
    if (version && version !== false && version !== 'auto' && supported.length > 0 && !supported.includes(version)) {
      this.log(
        `Configured version "${version}" is not in minecraft-data's native list (latest: ${supported[supported.length - 1]}). ` +
        `Tip: Use version "26.1" with ViaProxy for 26.52 servers, or set version: "auto".`,
        'warn'
      );
    }

    return {
      host,
      port,
      version: version === 'auto' ? false : version,
      username: srv.username || 'AegisBot',
      auth: srv.auth || 'offline',
      hideErrors: true
    };
  }

  connect() {
    this._cleanupBot();
    this._stopping = false;
    this._lastErrorCode = null;
    if (this._reconnectTimer) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = null;
    }

    const opts = this._resolveConnectionOptions();
    this.log(`Connecting to ${opts.host}:${opts.port} as "${opts.username}" (version=${opts.version || 'auto'}, auth=${opts.auth})...`);

    const bot = mineflayer.createBot(opts);
    this.bot = bot;

    // Load core plugins safely
    try {
      bot.loadPlugin(pathfinder);
      bot.loadPlugin(collectBlockPlugin);
      bot.loadPlugin(pvpPlugin);
      bot.loadPlugin(autoEatPlugin);
      bot.loadPlugin(toolPlugin);
    } catch (err) {
      this.log(`Plugin load warning: ${err.message}`, 'warn');
    }

    bot.once('spawn', () => {
      if (this.bot !== bot) return;
      this.reconnectAttempts = 0;
      this._lastErrorCode = null;
      this.log(`Spawned in ${bot.game?.dimension || 'overworld'} at ${bot.entity.position.floored().toString()}`);

      if (!this.memory.getHome()) {
        this.memory.setHome(bot.entity.position);
        this.log(`Home base initialized at ${JSON.stringify(this.memory.getHome())}`);
      }

      // Configure mineflayer-auto-eat safely
      if (bot.autoEat) {
        bot.autoEat.options = {
          priority: 'foodPoints',
          startAt: this.config.bot?.eatHungerThreshold ?? 16,
          bannedFood: ['rotten_flesh', 'spider_eye', 'poisonous_potato', 'pufferfish']
        };
      }

      this._startBrainLoop();
      this.emit('spawn');
    });

    bot.on('resourcePack', (url) => {
      if (this.config.server?.acceptResourcePack !== false) {
        this.log(`Accepting server resource pack: ${url}`);
        try {
          bot.acceptResourcePack();
        } catch {}
      }
    });

    bot.on('entityHurt', (entity, attacker) => {
      try {
        this.reflexManager.onEntityHurt(bot, entity, attacker);
      } catch {}
    });

    bot.on('death', () => {
      if (bot.entity?.position) {
        this.memory.setDeathLocation(bot.entity.position, bot.game?.dimension);
        this.log(`Bot died at ${bot.entity.position.floored().toString()} — location saved to memory`, 'warn');
      }
      this.goalManager.clearAll('Died — awaiting respawn');
    });

    bot.on('respawn', () => {
      this.log('Respawned');
      const deathLoc = this.memory.data.deathLocation;
      if (deathLoc && this.config.bot?.recoverDeathItems) {
        this.log(`Death items recorded at (${deathLoc.x}, ${deathLoc.y}, ${deathLoc.z})`);
      }
    });

    bot.on('chat', (username, message) => {
      if (username === bot.username) return;
      this.log(`[Chat] <${username}> ${message}`);
      this.emit('playerChat', { username, message });
    });

    bot.on('kicked', (reason) => {
      if (this.bot !== bot) return;
      this.log(`Kicked from server: ${typeof reason === 'string' ? reason : JSON.stringify(reason)}`, 'warn');
    });

    bot.on('error', (err) => {
      if (this.bot !== bot) return;
      this._lastErrorCode = err?.code || null;
      if (err?.code === 'ECONNREFUSED') {
        this.log(`Connection refused at ${opts.host}:${opts.port} — make sure the Minecraft server is running and reachable.`, 'error');
        return;
      }
      const msg = err?.message || err?.code || err?.errors?.[0]?.message || String(err);
      this.log(`Bot error: ${msg}`, 'error');
    });

    bot.on('end', (reason) => {
      if (this.bot !== bot) return;
      this._stopBrainLoop();
      this.latestSnapshot = buildWorldSnapshot(null, this.config);
      this.log(`Disconnected (${reason || 'unknown'})`, 'warn');
      this.emit('disconnected', reason);

      if (this._lastErrorCode === 'ECONNREFUSED' && this.reconnectAttempts >= 3) {
        this.log(`Stopped auto-reconnecting to ${opts.host}:${opts.port} after ${this.reconnectAttempts} connection-refused attempts. Verify the server IP/port and click Connect.`, 'warn');
        return;
      }

      if (!this._stopping && this.config.server?.autoReconnect !== false) {
        this._scheduleReconnect();
      }
    });
  }

  _scheduleReconnect() {
    this.reconnectAttempts += 1;
    const base = this.config.server?.reconnectBaseMs ?? 3000;
    const max = this.config.server?.reconnectMaxMs ?? 30000;
    const delay = Math.min(max, base * Math.pow(1.5, Math.min(this.reconnectAttempts - 1, 6)));
    this.log(`Reconnecting in ${Math.round(delay / 1000)}s (attempt #${this.reconnectAttempts})...`);
    this._reconnectTimer = setTimeout(() => this.connect(), delay);
  }

  _startBrainLoop() {
    this._stopBrainLoop();
    this._tickTimer = setInterval(async () => {
      if (!this.bot || !this.bot.entity) return;
      try {
        this.latestSnapshot = buildWorldSnapshot(this.bot, this.config);
        const reflexActive = await this.reflexManager.evaluateTick(this.bot, this.latestSnapshot);
        if (!reflexActive) {
          await this.executor.tick({
            bot: this.bot,
            snapshot: this.latestSnapshot,
            memory: this.memory,
            goalManager: this.goalManager,
            config: this.config,
            onPathUpdate: (p) => { this.currentPath = p; },
            onGhostBlocks: (g) => { this.ghostBlocks = g; },
            log: (m, l) => this.log(m, l)
          });
        }
      } catch (err) {
        this.log(`Brain tick recovered from error: ${err.message}`, 'error');
      }
    }, 200);
  }

  _stopBrainLoop() {
    if (this._tickTimer) {
      clearInterval(this._tickTimer);
      this._tickTimer = null;
    }
  }

  sendChat(text) {
    if (!this.bot || !this.latestSnapshot.connected) {
      this.log('Cannot send chat: bot is not connected', 'warn');
      return false;
    }
    this.bot.chat(String(text));
    this.log(`[Bot Chat] ${text}`);
    return true;
  }

  emergencyStop() {
    this.log('EMERGENCY STOP triggered — clearing all tasks and halting movement', 'warn');
    this.goalManager.clearAll('Emergency stop');
    if (this.bot) {
      try {
        this.bot.clearControlStates();
        this.bot.pathfinder?.setGoal(null);
      } catch {}
    }
  }

  enqueueTask(type, params = {}, priority = PRIORITIES.CURRENT_TASK, reason = '') {
    return this.goalManager.enqueue({ type, priority, params, reason });
  }

  _sampleNearbyBlocks() {
    if (!this.bot?.entity) return [];
    const origin = this.bot.entity.position.floored();
    const blocks = [];
    for (let dx = -10; dx <= 10; dx++) {
      for (let dy = -4; dy <= 5; dy++) {
        for (let dz = -10; dz <= 10; dz++) {
          const p = origin.offset(dx, dy, dz);
          const b = this.bot.blockAt(p);
          if (b && b.name !== 'air' && b.name !== 'cave_air' && b.name !== 'void_air') {
            blocks.push({ x: p.x, y: p.y, z: p.z, name: b.name });
          }
        }
      }
    }
    return blocks;
  }

  getFullState() {
    return {
      snapshot: this.latestSnapshot,
      brain: this.goalManager.getState(),
      currentPath: this.currentPath,
      ghostBlocks: this.ghostBlocks,
      worldBlocks: this._sampleNearbyBlocks(),
      home: this.memory.getHome(),
      chests: this.memory.getChests(),
      deathLocation: this.memory.data.deathLocation,
      logs: this.logs.slice(0, 60),
      server: {
        host: this.config.server?.host,
        port: this.config.server?.port,
        version: this.config.server?.version,
        username: this.config.server?.username,
        auth: this.config.server?.auth || 'offline',
        viaProxy: this.config.server?.viaProxy?.enabled || false
      },
      llmMode: Boolean(this.config.llm?.enabled),
      llmAutoFallbackAlert: this.llmClient.autoFallbackAlert,
      llm: this.llmClient.telemetry,
      llmConfig: this.config.llm
    };
  }

  async handleNaturalLanguageCommand(message) {
    const plan = await this.llmClient.planFromChat(message, this.latestSnapshot, this.goalManager.getState());
    for (const step of plan) {
      if (step.intent === 'say_to_player') {
        this.sendChat(step.args?.message || 'Okay!');
      } else {
        const mappedType = step.intent === 'smelt' ? 'smelt_item' : step.intent;
        this.enqueueTask(mappedType, step.args || {}, PRIORITIES.CURRENT_TASK, step.thought || message);
      }
    }
    return plan;
  }

  connectToServer({ host, port, version, username, auth, viaProxy } = {}) {
    this.disconnect();
    if (host !== undefined) {
      const parsed = this._parseHostAndPort(host, port ?? this.config.server.port);
      this.config.server.host = parsed.host;
      this.config.server.port = parsed.port;
    } else if (port !== undefined) {
      this.config.server.port = Number(port) || 25565;
    }
    if (version !== undefined) this.config.server.version = version;
    if (username !== undefined) this.config.server.username = username;
    if (auth !== undefined) this.config.server.auth = auth;
    if (viaProxy !== undefined) {
      this.config.server.viaProxy = { ...this.config.server.viaProxy, ...viaProxy };
    }
    this.reconnectAttempts = 0;
    this.connect();
  }

  _cleanupBot() {
    const oldBot = this.bot;
    this.bot = null;
    if (oldBot) {
      try { oldBot.removeAllListeners(); } catch {}
      try { oldBot.quit(); } catch {}
      try { oldBot._client?.end(); } catch {}
    }
  }

  disconnect() {
    this._stopping = true;
    this._stopBrainLoop();
    if (this._reconnectTimer) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = null;
    }
    this._cleanupBot();
    this.latestSnapshot = buildWorldSnapshot(null, this.config);
  }
}
