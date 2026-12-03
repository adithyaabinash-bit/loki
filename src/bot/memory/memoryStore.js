import fs from 'node:fs';
import path from 'node:path';

/**
 * Persistent JSON store for bot spatial and item memory:
 * - home/base position
 * - last death location
 * - known chests & scanned contents + category assignments
 * - discovered ore veins & farm areas
 * - temporarily blacklisted unreachable block coordinates
 */
export class MemoryStore {
  constructor(filePath = './data/memory.json') {
    this.filePath = path.resolve(process.cwd(), filePath);
    this.data = {
      home: null,
      deathLocation: null,
      chests: {},
      categoryChests: {},
      ores: [],
      farms: [],
      blacklist: {}
    };
    this._saveTimer = null;
    this.load();
  }

  load() {
    try {
      if (fs.existsSync(this.filePath)) {
        const parsed = JSON.parse(fs.readFileSync(this.filePath, 'utf8'));
        this.data = { ...this.data, ...parsed };
      }
    } catch (err) {
      console.warn(`[MemoryStore] Failed to load ${this.filePath}, using empty memory:`, err.message);
    }
  }

  scheduleSave() {
    if (this._saveTimer) return;
    this._saveTimer = setTimeout(() => {
      this._saveTimer = null;
      this.saveNow();
    }, 300);
  }

  saveNow() {
    try {
      const dir = path.dirname(this.filePath);
      fs.mkdirSync(dir, { recursive: true });
      const tmpPath = `${this.filePath}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), 'utf8');
      fs.renameSync(tmpPath, this.filePath);
    } catch (err) {
      console.error(`[MemoryStore] Save failed:`, err.message);
    }
  }

  static posKey(pos) {
    return `${Math.floor(pos.x)},${Math.floor(pos.y)},${Math.floor(pos.z)}`;
  }

  setHome(pos) {
    this.data.home = { x: Math.floor(pos.x), y: Math.floor(pos.y), z: Math.floor(pos.z) };
    this.scheduleSave();
  }

  getHome() {
    return this.data.home;
  }

  setDeathLocation(pos, dimension = 'overworld') {
    this.data.deathLocation = {
      x: Math.floor(pos.x),
      y: Math.floor(pos.y),
      z: Math.floor(pos.z),
      dimension,
      timestamp: Date.now()
    };
    this.scheduleSave();
  }

  clearDeathLocation() {
    this.data.deathLocation = null;
    this.scheduleSave();
  }

  upsertChest(pos, chestInfo) {
    const key = MemoryStore.posKey(pos);
    const existing = this.data.chests[key] || {};
    this.data.chests[key] = {
      ...existing,
      pos: { x: Math.floor(pos.x), y: Math.floor(pos.y), z: Math.floor(pos.z) },
      ...chestInfo,
      lastScanned: Date.now()
    };
    this.scheduleSave();
    return this.data.chests[key];
  }

  getChests() {
    return Object.values(this.data.chests);
  }

  assignCategoryChest(category, posKey) {
    if (!this.data.categoryChests[category]) {
      this.data.categoryChests[category] = [];
    }
    if (!this.data.categoryChests[category].includes(posKey)) {
      this.data.categoryChests[category].push(posKey);
    }
    if (this.data.chests[posKey]) {
      this.data.chests[posKey].category = category;
    }
    this.scheduleSave();
  }

  searchChests(query) {
    const q = String(query || '').toLowerCase().trim();
    const results = [];
    for (const chest of this.getChests()) {
      for (const item of chest.items || []) {
        if (!q || item.name.toLowerCase().includes(q) || (item.displayName || '').toLowerCase().includes(q)) {
          results.push({
            chestPos: chest.pos,
            chestType: chest.type || 'chest',
            category: chest.category || 'misc',
            item
          });
        }
      }
    }
    return results;
  }

  blacklistBlock(pos, reason = 'unreachable', ttlMs = 120_000) {
    const key = MemoryStore.posKey(pos);
    this.data.blacklist[key] = {
      pos: { x: Math.floor(pos.x), y: Math.floor(pos.y), z: Math.floor(pos.z) },
      reason,
      expiresAt: Date.now() + ttlMs
    };
    this.scheduleSave();
  }

  isBlacklisted(pos) {
    const key = MemoryStore.posKey(pos);
    const entry = this.data.blacklist[key];
    if (!entry) return false;
    if (Date.now() > entry.expiresAt) {
      delete this.data.blacklist[key];
      this.scheduleSave();
      return false;
    }
    return true;
  }

  recordOre(pos, name) {
    const key = MemoryStore.posKey(pos);
    if (!this.data.ores.some((o) => MemoryStore.posKey(o) === key)) {
      this.data.ores.push({ x: Math.floor(pos.x), y: Math.floor(pos.y), z: Math.floor(pos.z), name });
      if (this.data.ores.length > 500) this.data.ores.shift();
      this.scheduleSave();
    }
  }

  addFarmArea(pos, radius = 6) {
    this.data.farms.push({ x: Math.floor(pos.x), y: Math.floor(pos.y), z: Math.floor(pos.z), radius });
    this.scheduleSave();
  }
}
