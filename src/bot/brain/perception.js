const HOSTILE_MOBS = new Set([
  'zombie', 'zombie_villager', 'husk', 'drowned', 'skeleton', 'stray', 'bogged',
  'creeper', 'spider', 'cave_spider', 'enderman', 'witch', 'slime', 'magma_cube',
  'blaze', 'ghast', 'phantom', 'pillager', 'vindicator', 'evoker', 'ravager',
  'piglin_brute', 'hoglin', 'zoglin', 'warden', 'breeze', 'silverfish', 'endermite',
  'wither_skeleton', 'guardian', 'elder_guardian', 'vex', 'shulker'
]);

const INTEREST_BLOCKS = new Set([
  'chest', 'trapped_chest', 'barrel', 'ender_chest',
  'crafting_table', 'furnace', 'blast_furnace', 'smoker',
  'oak_log', 'birch_log', 'spruce_log', 'jungle_log', 'acacia_log', 'dark_oak_log',
  'iron_ore', 'deepslate_iron_ore', 'coal_ore', 'deepslate_coal_ore',
  'diamond_ore', 'deepslate_diamond_ore', 'gold_ore', 'deepslate_gold_ore',
  'white_bed', 'red_bed', 'blue_bed', 'black_bed'
]);

/**
 * Builds a clean, crash-safe WorldSnapshot from Mineflayer's bot state.
 */
export function buildWorldSnapshot(bot, config) {
  if (!bot || !bot.entity) {
    return {
      connected: false,
      timestamp: Date.now(),
      health: 0,
      food: 0,
      saturation: 0,
      oxygen: 20,
      xp: { level: 0, progress: 0, points: 0 },
      position: { x: 0, y: 0, z: 0 },
      yaw: 0,
      pitch: 0,
      dimension: 'overworld',
      timeOfDay: 0,
      isNight: false,
      weather: 'clear',
      lightLevel: 15,
      biome: 'unknown',
      inventory: [],
      equipment: {},
      nearbyEntities: [],
      hostileThreats: [],
      hazards: { inLava: false, onFire: false, drowning: false, nearCactus: false, fallRisk: false },
      nearbyBlocksOfInterest: []
    };
  }

  const pos = bot.entity.position;
  const threatRadius = config?.bot?.threatRadius ?? 10;

  // Inventory items
  const inventory = (bot.inventory?.items() || []).map((item) => ({
    name: item.name,
    displayName: item.displayName || item.name,
    count: item.count,
    slot: item.slot,
    durabilityUsed: item.durabilityUsed ?? 0,
    maxDurability: item.maxDurability ?? null
  }));

  // Equipment slots (head=5, torso=6, legs=7, feet=8, offhand=45)
  const slots = bot.inventory?.slots || [];
  const serializeSlot = (s) => (s ? { name: s.name, displayName: s.displayName || s.name, count: s.count, durabilityUsed: s.durabilityUsed ?? 0, maxDurability: s.maxDurability ?? null } : null);
  const equipment = {
    head: serializeSlot(slots[5]),
    torso: serializeSlot(slots[6]),
    legs: serializeSlot(slots[7]),
    feet: serializeSlot(slots[8]),
    offhand: serializeSlot(slots[45]),
    mainhand: serializeSlot(bot.heldItem)
  };

  // Nearby entities & hostiles
  const nearbyEntities = [];
  const hostileThreats = [];
  for (const entity of Object.values(bot.entities || {})) {
    if (!entity || entity === bot.entity || !entity.position) continue;
    const dist = entity.position.distanceTo(pos);
    if (dist > 32) continue;
    const name = entity.name || entity.displayName || 'unknown';
    const isHostile = HOSTILE_MOBS.has(name) || entity.type === 'hostile';
    const entry = {
      id: entity.id,
      name,
      type: entity.type || 'other',
      username: entity.username || null,
      distance: Number(dist.toFixed(2)),
      position: { x: entity.position.x, y: entity.position.y, z: entity.position.z },
      yaw: entity.yaw || 0,
      pitch: entity.pitch || 0,
      isHostile
    };
    nearbyEntities.push(entry);
    if (isHostile && dist <= threatRadius) {
      hostileThreats.push(entry);
    }
  }
  hostileThreats.sort((a, b) => a.distance - b.distance);

  // Hazards
  let inLava = false;
  let nearCactus = false;
  let lightLevel = 15;
  let biome = 'unknown';
  try {
    const feetBlock = bot.blockAt(pos.floored());
    const headBlock = bot.blockAt(pos.offset(0, 1, 0).floored());
    if (feetBlock?.name === 'lava' || headBlock?.name === 'lava') inLava = true;
    if (feetBlock?.name === 'cactus') nearCactus = true;
    if (typeof feetBlock?.light === 'number') lightLevel = feetBlock.light;
    if (feetBlock?.biome?.name) biome = feetBlock.biome.name;
  } catch {
    // Ignore unloaded chunk lookup errors
  }

  const timeOfDay = bot.time?.timeOfDay ?? 0;
  const isNight = timeOfDay >= 12541 && timeOfDay <= 23458;
  const weather = bot.thunderState > 0 ? 'thunder' : bot.isRaining ? 'rain' : 'clear';

  // Nearby blocks of interest (lightweight scan around bot)
  const nearbyBlocksOfInterest = [];
  try {
    const found = bot.findBlocks({
      matching: (b) => b && INTEREST_BLOCKS.has(b.name),
      maxDistance: 16,
      count: 15
    });
    for (const p of found) {
      const blk = bot.blockAt(p);
      if (blk) {
        nearbyBlocksOfInterest.push({ name: blk.name, x: p.x, y: p.y, z: p.z });
      }
    }
  } catch {
    // Safe fallback
  }

  return {
    connected: true,
    timestamp: Date.now(),
    health: bot.health ?? 20,
    food: bot.food ?? 20,
    saturation: bot.foodSaturation ?? 5,
    oxygen: bot.oxygenLevel ?? 20,
    xp: {
      level: bot.experience?.level ?? 0,
      progress: bot.experience?.progress ?? 0,
      points: bot.experience?.points ?? 0
    },
    position: {
      x: Number(pos.x.toFixed(2)),
      y: Number(pos.y.toFixed(2)),
      z: Number(pos.z.toFixed(2))
    },
    yaw: bot.entity.yaw ?? 0,
    pitch: bot.entity.pitch ?? 0,
    dimension: bot.game?.dimension ?? 'overworld',
    timeOfDay,
    isNight,
    weather,
    lightLevel,
    biome,
    inventory,
    equipment,
    nearbyEntities,
    hostileThreats,
    hazards: {
      inLava,
      onFire: Boolean(bot.entity.onFire),
      drowning: (bot.oxygenLevel ?? 20) <= 4,
      nearCactus,
      fallRisk: (bot.entity.velocity?.y ?? 0) < -0.55
    },
    nearbyBlocksOfInterest
  };
}
