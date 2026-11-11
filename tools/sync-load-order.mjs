#!/usr/bin/env node
/** Rebuild js/load-order.json from index.html script tags. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\s+src="([^"]+\.js)"/g)].map(m => m[1]);
const out = path.join(root, 'js/load-order.json');
fs.writeFileSync(out, JSON.stringify(scripts, null, 2) + '\n', 'utf8');
console.log(`Wrote ${scripts.length} scripts -> js/load-order.json`);
