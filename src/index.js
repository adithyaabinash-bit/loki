import net from 'node:net';
import { loadConfig } from './config.js';
import { BotClient } from './bot/botClient.js';
import { OllamaManager } from './bot/brain/ollamaManager.js';
import { createDashboardServer } from './server/expressApp.js';

function isTcpPortOpen(host, port, timeoutMs = 500) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port });
    const done = (ok) => {
      socket.removeAllListeners();
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(timeoutMs);
    socket.once('connect', () => done(true));
    socket.once('timeout', () => done(false));
    socket.once('error', () => done(false));
  });
}

const config = loadConfig();

// Optional CLI overrides: --host <ip> --port <port> --version <ver> --username <name> --auth <offline|microsoft> --no-connect
const args = process.argv.slice(2);
let skipInitialConnect = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--host' && args[i + 1]) config.server.host = args[++i];
  else if (args[i] === '--port' && args[i + 1]) config.server.port = Number(args[++i]) || 25565;
  else if (args[i] === '--version' && args[i + 1]) config.server.version = args[++i];
  else if (args[i] === '--username' && args[i + 1]) config.server.username = args[++i];
  else if (args[i] === '--auth' && args[i + 1]) config.server.auth = args[++i];
  else if (args[i] === '--no-connect') skipInitialConnect = true;
}

const botClient = new BotClient(config);
const ollamaManager = new OllamaManager(config, (msg) => botClient.log(msg));

async function start() {
  if (config.llm?.ollama?.autoStart && ollamaManager.isInstalled() && config.llm?.enabled) {
    try {
      await ollamaManager.start();
    } catch (err) {
      botClient.log(`Local Ollama auto-start failed: ${err.message}`, 'warn');
    }
  }
  createDashboardServer(botClient, config, ollamaManager);
  if (skipInitialConnect) {
    botClient.log('Started in standby (--no-connect). Enter server IP in the dashboard to connect.');
    return;
  }

  const srvHost = config.server?.host || 'localhost';
  const srvPort = Number(config.server?.port) || 25565;
  const isLocalDefault = srvHost === 'localhost' || srvHost === '127.0.0.1';
  if (isLocalDefault && !(await isTcpPortOpen(srvHost, srvPort))) {
    botClient.log(`No Minecraft server listening on ${srvHost}:${srvPort} — started in standby. Enter your server IP in the dashboard to connect.`);
    return;
  }

  botClient.connect();
}

start();

process.on('SIGINT', () => {
  console.log('\nShutting down...');
  ollamaManager.stop();
  botClient.memory.saveNow();
  botClient.disconnect();
  process.exit(0);
});
