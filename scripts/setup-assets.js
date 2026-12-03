import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';

const EXTRACT_PREFIXES = [
  'assets/minecraft/textures/block/',
  'assets/minecraft/textures/item/',
  'assets/minecraft/textures/gui/',
  'assets/minecraft/textures/entity/',
  'assets/minecraft/models/',
  'assets/minecraft/blockstates/'
];

function getDefaultMinecraftDirs() {
  const home = os.homedir();
  if (process.platform === 'win32') {
    const appData = process.env.APPDATA || path.join(home, 'AppData', 'Roaming');
    return [path.join(appData, '.minecraft', 'versions')];
  }
  if (process.platform === 'darwin') {
    return [path.join(home, 'Library', 'Application Support', 'minecraft', 'versions')];
  }
  return [path.join(home, '.minecraft', 'versions')];
}

function findClientJar(preferredVersion) {
  for (const versionsDir of getDefaultMinecraftDirs()) {
    if (!fs.existsSync(versionsDir)) continue;
    const dirs = fs.readdirSync(versionsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
    if (preferredVersion && dirs.includes(preferredVersion)) {
      const candidate = path.join(versionsDir, preferredVersion, `${preferredVersion}.jar`);
      if (fs.existsSync(candidate)) return candidate;
    }
    // Fallback: pick newest directory containing a matching .jar
    for (const dir of dirs.sort().reverse()) {
      const candidate = path.join(versionsDir, dir, `${dir}.jar`);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
}

/**
 * Pure-Node ZIP central directory extractor using node:zlib.
 */
function extractFromJar(jarPath, outDir) {
  const buf = fs.readFileSync(jarPath);
  // Locate End of Central Directory (EOCD) signature 0x06054b50
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) throw new Error('Invalid JAR/ZIP file (EOCD not found)');

  const cdEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);

  let offset = cdOffset;
  let extracted = 0;
  const manifest = { blocks: [], items: [], models: [], blockstates: [] };

  for (let i = 0; i < cdEntries; i++) {
    if (buf.readUInt32LE(offset) !== 0x02014b50) break;
    const compression = buf.readUInt16LE(offset + 10);
    const compSize = buf.readUInt32LE(offset + 20);
    const nameLen = buf.readUInt16LE(offset + 28);
    const extraLen = buf.readUInt16LE(offset + 30);
    const commentLen = buf.readUInt16LE(offset + 32);
    const localHeaderOffset = buf.readUInt32LE(offset + 42);

    const fileName = buf.toString('utf8', offset + 46, offset + 46 + nameLen);
    offset += 46 + nameLen + extraLen + commentLen;

    if (fileName.endsWith('/')) continue;
    if (!EXTRACT_PREFIXES.some((p) => fileName.startsWith(p))) continue;

    // Read local header to find data offset
    const lNameLen = buf.readUInt16LE(localHeaderOffset + 26);
    const lExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
    const compData = buf.subarray(dataStart, dataStart + compSize);

    let fileData;
    if (compression === 0) fileData = compData;
    else if (compression === 8) fileData = zlib.inflateRawSync(compData);
    else continue;

    const destPath = path.join(outDir, fileName);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.writeFileSync(destPath, fileData);
    extracted += 1;

    if (fileName.startsWith('assets/minecraft/textures/block/') && fileName.endsWith('.png')) {
      manifest.blocks.push(path.basename(fileName, '.png'));
    } else if (fileName.startsWith('assets/minecraft/textures/item/') && fileName.endsWith('.png')) {
      manifest.items.push(path.basename(fileName, '.png'));
    }
  }

  fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  return { extracted, manifest };
}

function main() {
  const args = process.argv.slice(2);
  let jarPath = null;
  let version = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--jar' && args[i + 1]) jarPath = args[++i];
    if (args[i] === '--version' && args[i + 1]) version = args[++i];
  }

  if (!jarPath) {
    try {
      const cfg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'config.json'), 'utf8'));
      version = version || cfg.server?.version;
    } catch {}
    jarPath = findClientJar(version);
  }

  if (!jarPath || !fs.existsSync(jarPath)) {
    console.error('Could not locate Minecraft client .jar automatically.');
    console.error('Run with manual path: npm run setup-assets -- --jar "C:\\path\\to\\.minecraft\\versions\\26.1\\26.1.jar"');
    process.exit(1);
  }

  const outDir = path.resolve(process.cwd(), 'assets');
  console.log(`Extracting official assets from: ${jarPath}`);
  const { extracted, manifest } = extractFromJar(jarPath, outDir);
  console.log(`Done! Extracted ${extracted} files (${manifest.blocks.length} block textures, ${manifest.items.length} item textures) into ./assets`);
}

main();
