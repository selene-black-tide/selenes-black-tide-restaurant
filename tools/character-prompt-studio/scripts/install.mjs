#!/usr/bin/env node
// Real-copy installer for Antigravity plugin `character-prompt-studio` (Windows & macOS)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PLUGIN_SRC = resolve(__dirname, '..');
const PLUGIN_ID = 'character-prompt-studio';

function resolveDestDir() {
  const idx = process.argv.indexOf('--dest');
  if (idx >= 0 && process.argv[idx + 1]) return resolve(process.argv[idx + 1]);
  return join(homedir(), '.gemini', 'config', 'plugins', PLUGIN_ID);
}

const REQUIRED = [
  'plugin.json',
  'THIRD_PARTY_LICENSES.md',
  join('assets', 'logo.svg'),
  join('skills', 'character-prompt-studio', 'SKILL.md'),
  join('sidecars', 'prompt_pane', 'sidecar.json'),
  join('sidecars', 'prompt_pane', 'server.mjs'),
  join('sidecars', 'prompt_pane', 'public', 'index.html'),
  join('sidecars', 'prompt_pane', 'public', 'app.js'),
  join('sidecars', 'prompt_pane', 'public', 'data', 'dict_full.js'),
];

for (const rel of REQUIRED) {
  const full = join(PLUGIN_SRC, rel);
  if (!existsSync(full)) {
    console.error(`[install] Missing required file: ${full}`);
    process.exit(1);
  }
}

const destDir = resolveDestDir();
if (destDir === PLUGIN_SRC) {
  console.error('[install] Destination equals source directory.');
  process.exit(1);
}

if (existsSync(destDir)) {
  const entries = readdirSync(destDir);
  const looksLikePlugin =
    entries.length === 0 ||
    existsSync(join(destDir, 'plugin.json')) ||
    existsSync(join(destDir, 'sidecars'));
  if (!looksLikePlugin) {
    console.error(`[install] Refusing to overwrite non-plugin directory: ${destDir}`);
    process.exit(1);
  }
  // In-place overwrite so running Windows sidecar CWD does not trigger EPERM on root dir removal
}

mkdirSync(destDir, { recursive: true });
const COPY_ITEMS = [
  'plugin.json',
  'README.md',
  'THIRD_PARTY_LICENSES.md',
  'assets',
  'skills',
  'sidecars',
  'scripts',
];

for (const item of COPY_ITEMS) {
  const src = join(PLUGIN_SRC, item);
  if (!existsSync(src)) continue;
  cpSync(src, join(destDir, item), {
    recursive: true,
    force: true,
    dereference: true,
    filter: (p) => !p.endsWith('.tmp') && !p.includes('node_modules') && !p.includes('__pycache__'),
  });
}

const installedManifest = join(destDir, 'plugin.json');
if (!existsSync(installedManifest) || !statSync(installedManifest).isFile()) {
  console.error('[install] Verification failed after copy.');
  process.exit(1);
}

console.log(`[install] Installed "${PLUGIN_ID}" to ${destDir}`);
console.log('[install] Enable it in Antigravity Customizations, then open "人物提示词图鉴" from the right side pane.');
