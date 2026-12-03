# AegisBot — Minecraft Java Edition Survival Bot & Browser Dashboard

A modular, production-quality Minecraft Java Edition survival bot built in Node.js (ESM) using `mineflayer`, featuring a layered cognitive architecture, always-on survival reflexes, a Three.js 3D browser dashboard using your local official Minecraft assets, and a live-switchable **Local LLM Strategist Mode** (tuned for Qwen3.8 4B).

---

## 1. Installation

Requires **Node.js 20+** (tested on Node 26).

```bash
npm install
npm run build:web
```

---

## 2. Extract Official Minecraft Assets

Textures, blockstates, and models are **not** bundled in this repository. Extract them from your own Minecraft Java Edition client `.jar`:

```bash
npm run setup-assets
```

Or specify your `.jar` path manually:

```bash
npm run setup-assets -- --jar "C:\Users\YourName\AppData\Roaming\.minecraft\versions\26.1\26.1.jar"
```

This populates `./assets` (gitignored) with textures, models, and blockstates.

---

## 3. Configuration (`config.json`)

Edit `config.json` (or copy `config.example.json`):

- **`server.host` / `server.port`**: Target Minecraft server address.
- **`server.version`**: Default `"26.1"` (latest natively supported by `mineflayer@4.39.0`).
- **`server.auth`**: `"offline"` for cracked/local servers, or `"microsoft"` for online-mode servers.
- **`server.viaProxy`**: Set `enabled: true` to join **`26.52`** (or `26.3+`) servers through **ViaProxy**!

### Joining `26.52` Servers (via ViaProxy)
1. Start ViaProxy locally translating `26.1` ↔ `26.52`:
   ```bash
   java -jar ViaProxy.jar cli --target-address your.server.ip:25565 --target-version 26.52
   ```
2. Set `server.viaProxy.enabled: true` in `config.json` (default proxy port `25568`, `server.version: "26.1"`).

### Online-Mode (Microsoft Auth) vs Offline-Mode Troubleshooting
- **Online-Mode (`auth: "microsoft"`)**: On first run, Mineflayer prints a Microsoft device-code URL and 8-character code in the console. Open the URL, enter the code, and sign in. Tokens are cached locally.
- **Offline-Mode (`auth: "offline"`)**: Ensure `online-mode=false` in the server's `server.properties`. No Microsoft login is required.

---

## 4. Running the Bot & Dashboard

Start the bot and dashboard server:

```bash
npm start
```

Then open **http://localhost:3000** in your browser.

For frontend development with hot reload:
```bash
# Terminal 1 (Backend + Bot)
npm start
# Terminal 2 (Vite Dev Server on :5173)
npm run dev:web
```

---

## 5. Local LLM Mode (Qwen3.8 4B)

1. Start **Ollama**, **LM Studio**, or **llama.cpp server** with an OpenAI-compatible endpoint (default `http://localhost:11434/v1`, model `qwen3.8:4b`).
2. Toggle **Built-in AI ↔ Local LLM** directly in the dashboard header (no restart needed).
3. Test your model against 20 sample game states:
   ```bash
   npm run test:llm
   ```

---

## 6. Running Automated Tests

```bash
npm test
```
