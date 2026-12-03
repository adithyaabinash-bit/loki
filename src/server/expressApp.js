import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { attachWebSocketServer } from './wsServer.js';
import { saveConfig } from '../config.js';

export function createDashboardServer(botClient, config, ollamaManager = null) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Health & current state
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, connected: botClient.latestSnapshot.connected });
  });

  app.get('/api/state', (_req, res) => {
    res.json(botClient.getFullState());
  });

  app.post('/api/chat', (req, res) => {
    const ok = botClient.sendChat(req.body?.message || '');
    res.json({ ok });
  });

  app.post('/api/stop', (_req, res) => {
    botClient.emergencyStop();
    res.json({ ok: true });
  });

  app.post('/api/connect', (req, res) => {
    const { host, port, version, username, auth, viaProxy } = req.body || {};
    if (!host || !String(host).trim()) {
      return res.status(400).json({ ok: false, error: 'Server host/IP is required' });
    }
    botClient.connectToServer({
      host: String(host).trim(),
      port: Number(port) || 25565,
      version: version || 'auto',
      username: username || config.server?.username || 'AegisBot',
      auth: auth || config.server?.auth || 'offline',
      viaProxy
    });
    saveConfig(config);
    res.json({ ok: true, server: config.server });
  });

  app.post('/api/disconnect', (_req, res) => {
    botClient.disconnect();
    res.json({ ok: true });
  });

  app.post('/api/task', (req, res) => {
    const { type, params, reason } = req.body || {};
    if (!type) return res.status(400).json({ error: 'Missing task type' });
    const task = botClient.enqueueTask(type, params || {}, undefined, reason);
    res.json({ ok: true, task });
  });

  app.get('/api/chests', (req, res) => {
    const q = req.query?.q || '';
    res.json({
      chests: botClient.memory.getChests(),
      matches: q ? botClient.memory.searchChests(q) : []
    });
  });

  app.post('/api/chests/assign', (req, res) => {
    const { posKey, category } = req.body || {};
    if (!posKey || !category) return res.status(400).json({ error: 'Missing posKey or category' });
    botClient.memory.assignCategoryChest(category, posKey);
    res.json({ ok: true });
  });

  app.post('/api/llm/toggle', async (req, res) => {
    const next = typeof req.body?.enabled === 'boolean' ? req.body.enabled : !config.llm.enabled;
    if (next && ollamaManager && ollamaManager.isInstalled()) {
      try {
        await ollamaManager.start();
      } catch (err) {
        return res.status(500).json({ ok: false, error: err.message });
      }
    }
    config.llm.enabled = next;
    if (next) {
      botClient.llmClient.consecutiveFailures = 0;
      botClient.llmClient.autoFallbackAlert = false;
    }
    saveConfig(config);
    botClient.log(`AI Mode switched live to: ${next ? 'Local LLM' : 'Built-in AI'}`);
    res.json({ ok: true, enabled: next });
  });

  app.post('/api/llm/config', (req, res) => {
    const { baseUrl, model, temperature, top_p, top_k, maxTokens, timeoutMs } = req.body || {};
    if (baseUrl !== undefined) config.llm.baseUrl = baseUrl;
    if (model !== undefined) config.llm.model = model;
    if (temperature !== undefined) config.llm.temperature = Number(temperature);
    if (top_p !== undefined) config.llm.top_p = Number(top_p);
    if (top_k !== undefined) config.llm.top_k = Number(top_k);
    if (maxTokens !== undefined) config.llm.maxTokens = Number(maxTokens);
    if (timeoutMs !== undefined) config.llm.timeoutMs = Number(timeoutMs);
    saveConfig(config);
    botClient.log('Updated Local LLM configuration');
    res.json({ ok: true, llm: config.llm });
  });

  app.post('/api/nl-command', async (req, res) => {
    const msg = req.body?.message || '';
    if (!msg.trim()) return res.status(400).json({ error: 'Empty message' });
    const plan = await botClient.handleNaturalLanguageCommand(msg);
    res.json({ ok: true, plan });
  });

  // Serve extracted Minecraft assets when available
  const assetsDir = path.resolve(process.cwd(), config.paths?.assets || './assets');
  if (fs.existsSync(assetsDir)) {
    app.use('/assets', express.static(assetsDir));
  }

  // Serve built frontend in production if present
  const webDist = path.resolve(process.cwd(), 'src/web/dist');
  if (fs.existsSync(webDist)) {
    app.use(express.static(webDist));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(webDist, 'index.html'));
    });
  } else {
    app.get('*', (_req, res) => {
      res.status(200).send(
        '<h2>AegisBot Backend Running</h2><p>Frontend build not found at <code>src/web/dist</code>. Run <code>npm run build:web</code> and refresh.</p>'
      );
    });
  }

  const server = http.createServer(app);
  attachWebSocketServer(server, botClient, config);

  const port = config.dashboard?.port ?? 3000;
  server.listen(port, () => {
    botClient.log(`Dashboard backend listening on http://localhost:${port}`);
  });

  return { app, server };
}
