#!/usr/bin/env node
// SessionStart hook: check if a newer version exists and notify via systemMessage.
// No update logic — users update from the /plugin panel or with `claude plugin update`.

const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');

const REPO = 'simons-plugins/indigo-claude-plugin';
const CACHE_FILE = path.join(os.homedir(), '.claude', 'cache', 'indigo-plugin-update-check.json');
const PLUGIN_JSON = path.join(__dirname, '..', '.claude-plugin', 'plugin.json');
const CACHE_MAX_AGE = 3600; // 1 hour

function getInstalledVersion() {
  try {
    return JSON.parse(fs.readFileSync(PLUGIN_JSON, 'utf8')).version || '0.0.0';
  } catch {
    return '0.0.0';
  }
}

function readCache() {
  try {
    const cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
    if (Date.now() / 1000 - cache.checked < CACHE_MAX_AGE) return cache;
  } catch {}
  return null;
}

// Compare dotted numeric versions ("2.4.10" vs "2.4.9").
// Returns >0 if a is newer, <0 if b is newer, 0 if equal; NaN if either isn't a plain x.y.z version.
function compareVersions(a, b) {
  const parse = (v) => (/^\d+(\.\d+)*$/.test(v) ? v.split('.').map(Number) : null);
  const pa = parse(a);
  const pb = parse(b);
  if (!pa || !pb) return NaN;
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function outputResult(installed, latest) {
  const output = {};
  // Notify only when GitHub has a strictly newer version; NaN (unparseable) compares false.
  if (latest && compareVersions(latest, installed) > 0) {
    output.systemMessage = `Indigo plugin update available: ${installed} → ${latest}. To install: open \`/plugin\`, choose the Installed tab, select indigo and pick Update now; or run \`claude plugin update indigo@indigo-claude-plugin\` in a shell. Then run \`/reload-plugins\`.`;
  }
  console.log(JSON.stringify(output));
}

function refreshCacheInBackground(installed) {
  const { spawn } = require('child_process');
  const child = spawn(process.execPath, ['-e', `
    const fs = require('fs');
    const https = require('https');
    const url = 'https://raw.githubusercontent.com/${REPO}/main/.claude-plugin/plugin.json';
    const req = https.get(url, { headers: { 'User-Agent': 'indigo-update-check' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try {
          const latest = JSON.parse(data).version || 'unknown';
          const dir = '${path.dirname(CACHE_FILE).replace(/'/g, "\\'")}';
          if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync('${CACHE_FILE.replace(/'/g, "\\'")}', JSON.stringify({
            installed: '${installed}', latest, checked: Math.floor(Date.now() / 1000)
          }));
        } catch {}
      });
    });
    req.on('error', () => {});
    setTimeout(() => req.destroy(), 10000);
  `], { stdio: 'ignore', detached: true });
  child.unref();
}

// Main
const installed = getInstalledVersion();
const cache = readCache();

if (cache) {
  outputResult(installed, cache.latest);
} else {
  console.log(JSON.stringify({}));
  refreshCacheInBackground(installed);
}
