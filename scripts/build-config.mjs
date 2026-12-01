// Reads .env and writes firebase-config.js, which index.html loads.
// Run: node scripts/build-config.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const env = {};
for (const line of readFileSync(join(root, '.env'), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
}

const config = {
    apiKey: env.FIREBASE_API_KEY || '',
    authDomain: env.FIREBASE_AUTH_DOMAIN || '',
    projectId: env.FIREBASE_PROJECT_ID || '',
    storageBucket: env.FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: env.FIREBASE_MESSAGING_SENDER_ID || '',
    appId: env.FIREBASE_APP_ID || '',
};

writeFileSync(join(root, 'firebase-config.js'),
    `// Generated from .env by scripts/build-config.mjs. Do not edit by hand.\n` +
    `window.FIREBASE_CONFIG = ${JSON.stringify(config, null, 4)};\n`);
console.log(config.apiKey ? `firebase-config.js written for project "${config.projectId}".` : 'firebase-config.js written, but FIREBASE_API_KEY is empty (lead saving off).');
