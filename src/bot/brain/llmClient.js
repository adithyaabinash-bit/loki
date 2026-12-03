import { decideBuiltinIntent } from './builtinAI.js';

export const ALLOWED_INTENTS = [
  'collect_resource',
  'craft_item',
  'smelt',
  'deposit_to_chests',
  'sort_chests',
  'fish',
  'build_blueprint',
  'eat',
  'sleep',
  'go_home',
  'explore',
  'idle',
  'say_to_player'
];

const SINGLE_INTENT_SCHEMA = {
  type: 'json_schema',
  json_schema: {
    name: 'bot_intent',
    strict: true,
    schema: {
      type: 'object',
      properties: {
        thought: { type: 'string' },
        intent: { type: 'string', enum: ALLOWED_INTENTS },
        args: { type: 'object' }
      },
      required: ['thought', 'intent', 'args'],
      additionalProperties: false
    }
  }
};

const PLAN_SCHEMA = {
  type: 'json_schema',
  json_schema: {
    name: 'bot_plan',
    strict: true,
    schema: {
      type: 'object',
      properties: {
        plan: {
          type: 'array',
          maxItems: 5,
          items: {
            type: 'object',
            properties: {
              thought: { type: 'string' },
              intent: { type: 'string', enum: ALLOWED_INTENTS },
              args: { type: 'object' }
            },
            required: ['thought', 'intent', 'args'],
            additionalProperties: false
          }
        }
      },
      required: ['plan'],
      additionalProperties: false
    }
  }
};

const SYSTEM_PROMPT = `You are AegisBot's high-level Minecraft survival strategist.
Pick ONE intent from: ${ALLOWED_INTENTS.join(', ')}.
Reply ONLY with valid JSON: {"thought":"<=200 chars","intent":"<enum>","args":{...}}.
Examples:
State: hp=20 food=10 inv=[bread:4] -> {"thought":"Hunger low, eat bread","intent":"eat","args":{}}
State: hp=20 food=20 invSlots=33/36 -> {"thought":"Inventory full, deposit to chests","intent":"deposit_to_chests","args":{}}
State: hp=20 food=20 chat="mine 10 iron" -> {"thought":"Player asked for iron","intent":"collect_resource","args":{"resource":"iron_ore","count":10}}`;

export function stripThinkTags(text = '') {
  return String(text).replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
}

export function buildCompactSummary(snapshot, goalState, eventType = 'idle', playerChat = null) {
  const topInv = (snapshot.inventory || [])
    .slice(0, 5)
    .map((i) => `${i.name}:${i.count}`)
    .join(', ');
  const threats = (snapshot.hostileThreats || []).slice(0, 3).map((t) => `${t.name}@${t.distance}m`).join(', ') || 'none';
  const results = (goalState.lastResults || []).slice(0, 3).map((r) => `${r.type}:${r.status}`).join(', ') || 'none';
  const pos = snapshot.position || { x: 0, y: 0, z: 0 };

  return [
    `Event: ${eventType}`,
    `HP: ${snapshot.health}/20, Food: ${snapshot.food}/20, Pos: (${Math.round(pos.x)},${Math.round(pos.y)},${Math.round(pos.z)}), Time: ${snapshot.timeOfDay}${snapshot.isNight ? '(night)' : '(day)'}`,
    `InvSlots: ${(snapshot.inventory || []).length}/36, Top5: [${topInv || 'empty'}]`,
    `Threats: ${threats}`,
    `ActiveTask: ${goalState.activeTask ? `${goalState.activeTask.type}(${goalState.activeTask.status})` : 'none'}`,
    `Last3: [${results}]`,
    playerChat ? `PlayerChat: "${playerChat}"` : ''
  ].filter(Boolean).join('\n');
}

export function validateIntentPayload(rawText) {
  const cleaned = stripThinkTags(rawText);
  const parsed = JSON.parse(cleaned);
  if (!parsed || typeof parsed !== 'object') throw new Error('Not an object');
  if (!ALLOWED_INTENTS.includes(parsed.intent)) throw new Error(`Invalid intent: ${parsed.intent}`);
  if (typeof parsed.thought !== 'string') parsed.thought = '';
  if (parsed.thought.length > 200) parsed.thought = parsed.thought.slice(0, 200);
  if (!parsed.args || typeof parsed.args !== 'object') parsed.args = {};
  return parsed;
}

export class LLMClient {
  constructor(config, logger) {
    this.config = config;
    this.log = logger || console.log;
    this.consecutiveFailures = 0;
    this.autoFallbackAlert = false;
    this.telemetry = {
      lastThought: '',
      lastIntent: 'idle',
      lastLatencyMs: 0,
      lastTokens: 0,
      lastInvalidResponse: '',
      history: []
    };
  }

  async _callEndpoint(messages, schema, enableThinking = false) {
    const llm = this.config.llm || {};
    const url = `${(llm.baseUrl || 'http://localhost:11434/v1').replace(/\/$/, '')}/chat/completions`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), llm.timeoutMs ?? 45000);
    const start = Date.now();

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          model: llm.model || 'qwen3:4b',
          messages,
          temperature: llm.temperature ?? 0.6,
          top_p: llm.top_p ?? 0.95,
          top_k: llm.top_k ?? 20,
          max_tokens: enableThinking ? Math.max(500, llm.maxTokens ?? 350) : (llm.maxTokens ?? 350),
          response_format: schema,
          enable_thinking: enableThinking,
          think: enableThinking,
          reasoning_effort: enableThinking ? 'medium' : 'none'
        })
      });

      if (!res.ok) {
        let detail = '';
        try {
          const errText = await res.text();
          const errJson = JSON.parse(errText);
          detail = errJson?.error?.message || errJson?.error || errText;
        } catch {}
        throw new Error(`HTTP ${res.status}${detail ? `: ${detail}` : ''}`);
      }
      const json = await res.json();
      const content = json.choices?.[0]?.message?.content || '';
      const latencyMs = Date.now() - start;
      const tokens = json.usage?.total_tokens ?? 0;
      return { content, latencyMs, tokens };
    } finally {
      clearTimeout(timeout);
    }
  }

  async decideNextIntent(snapshot, goalState, eventType = 'idle', playerChat = null) {
    if (!this.config.llm?.enabled) {
      return decideBuiltinIntent(snapshot, goalState);
    }

    const summary = buildCompactSummary(snapshot, goalState, eventType, playerChat);
    const enableThinking = eventType === 'task_failed';
    const sysContent = enableThinking ? SYSTEM_PROMPT : `/no_think\n${SYSTEM_PROMPT}`;
    const messages = [
      { role: 'system', content: sysContent },
      { role: 'user', content: summary }
    ];

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const { content, latencyMs, tokens } = await this._callEndpoint(messages, SINGLE_INTENT_SCHEMA, enableThinking);
        const validated = validateIntentPayload(content);
        this.consecutiveFailures = 0;
        this.telemetry.lastThought = validated.thought;
        this.telemetry.lastIntent = validated.intent;
        this.telemetry.lastLatencyMs = latencyMs;
        this.telemetry.lastTokens = tokens;
        this.telemetry.history.unshift({
          timestamp: Date.now(),
          thought: validated.thought,
          intent: validated.intent,
          latencyMs,
          tokens
        });
        if (this.telemetry.history.length > 20) this.telemetry.history.pop();
        return validated;
      } catch (err) {
        this.telemetry.lastInvalidResponse = `${err.message}`;
        if (attempt === 0) continue;
      }
    }

    this.consecutiveFailures += 1;
    const maxFails = this.config.llm?.maxConsecutiveFailures ?? 3;
    if (this.consecutiveFailures >= maxFails) {
      this.config.llm.enabled = false;
      this.autoFallbackAlert = true;
      this.log(`[LLM] ${maxFails} consecutive failures — auto-switched to Built-in AI`, 'warn');
    }

    return decideBuiltinIntent(snapshot, goalState);
  }

  async planFromChat(message, snapshot, goalState) {
    if (!this.config.llm?.enabled) {
      return [{ thought: 'Built-in AI chat echo', intent: 'say_to_player', args: { message: `Received: ${message}` } }];
    }

    const summary = buildCompactSummary(snapshot, goalState, 'player_chat', message);
    const messages = [
      {
        role: 'system',
        content: `/no_think
Convert the player's request into an ordered JSON plan of up to 5 steps: {"plan":[{"thought":"...","intent":"<enum>","args":{...}}]}.
Allowed intents: ${ALLOWED_INTENTS.join(', ')}.
Use {"resource":"iron_ore","count":10} for collect_resource, {"item":"iron_ingot","count":10} for smelt/craft_item.`
      },
      { role: 'user', content: summary }
    ];

    try {
      const { content, latencyMs, tokens } = await this._callEndpoint(messages, PLAN_SCHEMA, false);
      const parsed = JSON.parse(stripThinkTags(content));
      if (!Array.isArray(parsed?.plan)) throw new Error('Missing plan array');
      this.telemetry.lastLatencyMs = latencyMs;
      this.telemetry.lastTokens = tokens;
      return parsed.plan.slice(0, 5).filter((s) => ALLOWED_INTENTS.includes(s.intent));
    } catch (err) {
      this.telemetry.lastInvalidResponse = `Plan error: ${err.message}`;
      return [];
    }
  }
}
