import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { join } from 'node:path';

const routes = ['/', '/about/', '/areas/', '/contact/', '/heating-cooling/', '/services/',
  '/services/cooling/', '/services/heating/', '/services/heat-pumps/',
  '/services/air-quality/', '/services/maintenance/', '/services/replacement/'];
for (const route of routes) {
  const file = join('dist', route, 'index.html');
  const html = await readFile(file, 'utf8');
  assert.match(html, /<meta name="robots" content="noindex,nofollow"/, route + ': missing demo noindex');
  assert.doesNotMatch(html, /\b(?:href|src)=(['"])\/(?!modular-HVAC\/|\/)[^'"]*\1/, route + ': unprefixed absolute link');
  await stat(file);
}
const home = await readFile('dist/index.html', 'utf8');
assert.match(home, /href="\/modular-HVAC\/services\/"/);
assert.match(home, /href="\/modular-HVAC\/contact\//);
assert.match(home, /href="\/modular-HVAC\/favicon.svg"/);
console.log('Verified 12 prerendered, noindex routes and project-subpath links.');
