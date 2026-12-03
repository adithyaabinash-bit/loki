import { spawnSync } from 'node:child_process';
import { loadConfig } from '../src/config.js';
import { OllamaManager } from '../src/bot/brain/ollamaManager.js';

async function main() {
  const config = loadConfig();
  const model = process.argv[2] || config.llm?.model || 'qwen3:4b';
  const mgr = new OllamaManager(config);

  if (!mgr.isInstalled()) {
    console.error(`Ollama binary not found at ${mgr.binaryPath}`);
    process.exit(1);
  }

  const startedHere = !(await mgr.isServerRunning());
  if (startedHere) {
    await mgr.start();
  }

  console.log(`Pulling model "${model}" into ${mgr.modelsDir}...`);
  const res = spawnSync(mgr.binaryPath, ['pull', model], {
    env: mgr.getEnv(),
    stdio: 'inherit'
  });

  if (startedHere) mgr.stop();
  process.exit(res.status ?? 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
