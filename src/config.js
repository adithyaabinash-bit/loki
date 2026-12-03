import fs from 'node:fs';
import path from 'node:path';

const CONFIG_PATH = path.resolve(process.cwd(), 'config.json');

const DEFAULT_CONFIG = {
  server: {
    host: 'localhost',
    port: 25565,
    version: '26.1',
    username: 'AegisBot',
    auth: 'offline',
    autoReconnect: true,
    reconnectBaseMs: 3000,
    reconnectMaxMs: 30000,
    acceptResourcePack: true,
    viaProxy: {
      enabled: false,
      proxyHost: 'localhost',
      proxyPort: 25568,
      targetServerVersion: '26.52'
    }
  },
  dashboard: {
    port: 3000,
    wsTickHz: 10
  },
  paths: {
    assets: './assets',
    memory: './data/memory.json',
    blueprints: './blueprints'
  },
  bot: {
    threatRadius: 10,
    fleeHealthThreshold: 7,
    eatHungerThreshold: 16,
    autoSleep: true,
    recoverDeathItems: true,
    pathfinding: {
      allowParkour: true,
      allowDigging: true,
      allowBridging: true,
      allowScaffolding: true,
      stuckTimeoutMs: 5000
    },
    stockTargets: {},
    chestCategories: {}
  },
  llm: {
    enabled: false,
    baseUrl: 'http://localhost:11434/v1',
    model: 'qwen3:4b',
    temperature: 0.6,
    top_p: 0.95,
    top_k: 20,
    maxTokens: 350,
    timeoutMs: 15000,
    maxConsecutiveFailures: 3
  }
};

function deepMerge(target, source) {
  const out = { ...target };
  for (const [k, v] of Object.entries(source || {})) {
    if (v && typeof v === 'object' && !Array.isArray(v) && typeof out[k] === 'object' && !Array.isArray(out[k])) {
      out[k] = deepMerge(out[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

/**
 * Loads config.json merged with defaults.
 */
export function loadConfig(configPath = CONFIG_PATH) {
  let raw = {};
  if (fs.existsSync(configPath)) {
    raw = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  }
  return deepMerge(DEFAULT_CONFIG, raw);
}

/**
 * Persists updated config sections back to config.json.
 */
export function saveConfig(config, configPath = CONFIG_PATH) {
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
}
