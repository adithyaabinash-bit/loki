import { WebSocketServer } from 'ws';

/**
 * Streams bot state snapshots, logs, and brain updates to connected dashboard clients.
 */
export function attachWebSocketServer(httpServer, botClient, config) {
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  const hz = config?.dashboard?.wsTickHz ?? 10;
  const intervalMs = Math.max(50, Math.round(1000 / hz));

  const broadcast = (payload) => {
    const data = JSON.stringify(payload);
    for (const client of wss.clients) {
      if (client.readyState === 1) {
        client.send(data);
      }
    }
  };

  wss.on('connection', (ws) => {
    ws.send(JSON.stringify({ type: 'state', data: botClient.getFullState() }));

    ws.on('message', (raw) => {
      try {
        const msg = JSON.parse(raw.toString());
        if (msg.type === 'chat' && msg.text) {
          botClient.sendChat(msg.text);
        } else if (msg.type === 'emergency_stop') {
          botClient.emergencyStop();
        } else if (msg.type === 'task' && msg.taskType) {
          botClient.enqueueTask(msg.taskType, msg.params || {}, undefined, msg.reason || `Dashboard: ${msg.taskType}`);
        }
      } catch (err) {
        botClient.log(`WS message error: ${err.message}`, 'warn');
      }
    });
  });

  const timer = setInterval(() => {
    if (wss.clients.size > 0) {
      broadcast({ type: 'state', data: botClient.getFullState() });
    }
  }, intervalMs);

  botClient.on('log', (entry) => {
    if (wss.clients.size > 0) {
      broadcast({ type: 'log', data: entry });
    }
  });

  wss.on('close', () => clearInterval(timer));
  return { wss, broadcast };
}
