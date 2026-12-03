import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

/**
 * Manages a portable, project-local Ollama binary and models directory
 * inside ./ollama and ./ollama/models.
 */
export class OllamaManager {
  constructor(config = {}, logger = console.log) {
    this.config = config;
    this.log = logger;
    this.proc = null;

    const ollamaCfg = config.llm?.ollama || {};
    this.binaryPath = path.resolve(process.cwd(), ollamaCfg.binaryPath || './ollama/ollama.exe');
    this.modelsDir = path.resolve(process.cwd(), ollamaCfg.modelsDir || './ollama/models');
    this.host = ollamaCfg.host || '127.0.0.1:11434';
  }

  isInstalled() {
    return fs.existsSync(this.binaryPath);
  }

  getEnv() {
    return {
      ...process.env,
      OLLAMA_MODELS: this.modelsDir,
      OLLAMA_HOST: this.host
    };
  }

  async isServerRunning() {
    try {
      const res = await fetch(`http://${this.host}/api/tags`, { signal: AbortSignal.timeout(1500) });
      return res.ok;
    } catch {
      return false;
    }
  }

  async start() {
    if (!this.isInstalled()) {
      throw new Error(`Local Ollama binary not found at ${this.binaryPath}`);
    }
    if (await this.isServerRunning()) {
      this.log(`[Ollama] Server already running at http://${this.host}`);
      return true;
    }

    fs.mkdirSync(this.modelsDir, { recursive: true });
    this.log(`[Ollama] Starting local server (${this.binaryPath}) with models in ${this.modelsDir}...`);

    this.proc = spawn(this.binaryPath, ['serve'], {
      env: this.getEnv(),
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true
    });

    this.proc.stderr.on('data', (d) => {
      const msg = d.toString().trim();
      if (msg) this.log(`[Ollama] ${msg}`);
    });

    this.proc.on('exit', (code) => {
      this.log(`[Ollama] Process exited with code ${code}`);
      this.proc = null;
    });

    // Wait up to 15s for HTTP API to come online
    const deadline = Date.now() + 15000;
    while (Date.now() < deadline) {
      if (await this.isServerRunning()) {
        this.log(`[Ollama] Server ready at http://${this.host}`);
        return true;
      }
      await new Promise((r) => setTimeout(r, 400));
    }
    throw new Error('Timed out waiting for local Ollama server to start');
  }

  stop() {
    if (this.proc) {
      this.proc.kill();
      this.proc = null;
    }
  }
}
