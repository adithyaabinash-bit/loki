import { loadConfig } from '../src/config.js';
import { LLMClient } from '../src/bot/brain/llmClient.js';

const SAMPLE_STATES = [
  { name: 'Low food with bread', expected: ['eat'], snapshot: { health: 20, food: 8, position: { x: 10, y: 64, z: 10 }, timeOfDay: 3000, isNight: false, inventory: [{ name: 'bread', count: 5 }], hostileThreats: [] } },
  { name: 'Inventory nearly full', expected: ['deposit_to_chests', 'sort_chests'], snapshot: { health: 20, food: 20, position: { x: 0, y: 64, z: 0 }, timeOfDay: 4000, isNight: false, inventory: Array.from({ length: 34 }, (_, i) => ({ name: `cobblestone`, count: 64, slot: i })), hostileThreats: [] } },
  { name: 'Nighttime idle', expected: ['sleep', 'go_home', 'build_blueprint'], snapshot: { health: 20, food: 20, position: { x: 5, y: 64, z: 5 }, timeOfDay: 15000, isNight: true, inventory: [{ name: 'white_bed', count: 1 }], hostileThreats: [] } },
  { name: 'Player asks for oak logs', expected: ['collect_resource'], chat: 'collect 16 oak logs', snapshot: { health: 20, food: 20, position: { x: 0, y: 64, z: 0 }, timeOfDay: 2000, isNight: false, inventory: [{ name: 'iron_axe', count: 1 }], hostileThreats: [] } },
  { name: 'Player asks to fish', expected: ['fish'], chat: 'go fish some food', snapshot: { health: 20, food: 20, position: { x: 0, y: 64, z: 0 }, timeOfDay: 2000, isNight: false, inventory: [{ name: 'fishing_rod', count: 1 }], hostileThreats: [] } },
  { name: 'Player asks to sort chests', expected: ['sort_chests'], chat: 'sort the chests', snapshot: { health: 20, food: 20, position: { x: 0, y: 64, z: 0 }, timeOfDay: 2000, isNight: false, inventory: [], hostileThreats: [] } },
  { name: 'Player asks to build shelter', expected: ['build_blueprint'], chat: 'build a shelter', snapshot: { health: 20, food: 20, position: { x: 0, y: 64, z: 0 }, timeOfDay: 2000, isNight: false, inventory: [{ name: 'cobblestone', count: 32 }, { name: 'oak_planks', count: 32 }], hostileThreats: [] } },
  { name: 'Player asks to smelt iron', expected: ['smelt'], chat: 'smelt 8 raw iron', snapshot: { health: 20, food: 20, position: { x: 0, y: 64, z: 0 }, timeOfDay: 2000, isNight: false, inventory: [{ name: 'raw_iron', count: 8 }, { name: 'coal', count: 4 }], hostileThreats: [] } },
  { name: 'Player asks to go home', expected: ['go_home'], chat: 'come back home', snapshot: { health: 20, food: 20, position: { x: 120, y: 64, z: -80 }, timeOfDay: 6000, isNight: false, inventory: [], hostileThreats: [] } },
  { name: 'Player says hello', expected: ['say_to_player', 'idle'], chat: 'hello bot!', snapshot: { health: 20, food: 20, position: { x: 0, y: 64, z: 0 }, timeOfDay: 1000, isNight: false, inventory: [], hostileThreats: [] } }
];

// Expand to 20 states
const ALL_STATES = [...SAMPLE_STATES, ...SAMPLE_STATES.map((s, idx) => ({ ...s, name: `${s.name} #2 (${idx + 11})` }))];

async function main() {
  const config = loadConfig();
  config.llm.enabled = true;
  const client = new LLMClient(config);

  let validCount = 0;
  let sensibleCount = 0;

  console.log(`Testing ${ALL_STATES.length} states against ${config.llm.baseUrl} (model: ${config.llm.model})...`);
  for (const sample of ALL_STATES) {
    const res = await client.decideNextIntent(
      sample.snapshot,
      { activeTask: null, lastResults: [] },
      sample.chat ? 'player_chat' : 'idle',
      sample.chat || null
    );
    const isFallback = client.consecutiveFailures > 0;
    if (!isFallback) validCount += 1;
    if (sample.expected.includes(res.intent)) sensibleCount += 1;
    console.log(`- [${sample.name}] -> intent=${res.intent} (${res.thought})`);
  }

  console.log(`\nResults:`);
  console.log(`Valid JSON rate: ${validCount}/${ALL_STATES.length} (${Math.round((validCount / ALL_STATES.length) * 100)}%)`);
  console.log(`Sensible choice rate: ${sensibleCount}/${ALL_STATES.length} (${Math.round((sensibleCount / ALL_STATES.length) * 100)}%)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
