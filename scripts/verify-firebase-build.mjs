import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { services } from '../src/lib/content.js';

const routes = [
  'index.html', 'heating-cooling/index.html', 'services/index.html',
  'areas/index.html', 'about/index.html', 'contact/index.html',
  'services/cooling/index.html', 'services/heating/index.html',
  'services/heat-pumps/index.html', 'services/air-quality/index.html',
  'services/maintenance/index.html', 'services/replacement/index.html',
];
const config = JSON.parse(await readFile('firebase.json', 'utf8'));
const project = JSON.parse(await readFile('.firebaserc', 'utf8'));
assert.equal(project.projects.default, 'atmos-hvac');
assert.equal(config.hosting.public, 'dist');
assert.equal(config.hosting.rewrites, undefined, 'No SPA catch-all rewrite: use Astro static routes');
assert.ok(config.hosting.headers.some(rule =>
  rule.headers.some(h => h.key === 'X-Robots-Tag' && /noindex/.test(h.value))
));
for (const page of routes) {
  const path = 'dist/' + page;
  assert.ok((await stat(path)).isFile(), `Missing Astro page: ${path}`);
  const html = await readFile(path, 'utf8');
  assert.match(html, /noindex,nofollow/, `Missing fictional-site robots directive: ${page}`);
  assert.doesNotMatch(html, /\/(?:modular-HVAC)\//, `Pages-only base leaked into Firebase build: ${page}`);
}

for (const service of services) {
  const html = await readFile(`dist/services/${service.id}/index.html`, 'utf8');
  assert.ok(html.includes(service.title), `Missing service title: ${service.id}`);
  assert.ok(html.includes(service.heroLine), `Missing service-specific heading: ${service.id}`);
  assert.ok(html.includes(`service=${service.id}`), `Missing contextual demo request: ${service.id}`);
  assert.ok(html.includes('What a visit could involve'));
}

const areas = await readFile('dist/areas/index.html', 'utf8');
assert.match(areas, /A visit starts/);
assert.match(areas, /What to check/);
assert.doesNotMatch(areas, /areas-neighborhood-svg|neighborhood-title|NeighborhoodStudy/);
assert.doesNotMatch(areas,/id="zip-code"|id="area-check"|data-area-check|LOCATION \/ TO BE CONFIRMED/);
assert.doesNotMatch(areas, /Confirmed locations/);
const about = await readFile('dist/about/index.html', 'utf8');
assert.match(about, /Home comfort/);
assert.match(about, /Start with the room/);
assert.match(about, /Try the request preview/);
assert.doesNotMatch(about, /GOOD SERVICE IS CLEAR SERVICE|Awaiting licensed, verified company assets|01 \/ LISTEN/);
const contact = await readFile('dist/contact/index.html', 'utf8');
assert.match(contact, /nothing is sent to a contractor/i);
assert.match(contact, /id="preview-request"/);
assert.match(contact, /id="request-preview"/);
assert.match(contact, /id="fill-sample"/);
assert.match(contact, /id="request-context"/);
assert.match(contact, /Preview example request/);
assert.doesNotMatch(contact, /<form[^>]*action=/);
assert.doesNotMatch(contact, /type="submit"/);
console.log(`Firebase Hosting output verified: ${routes.length} static routes and demo-only contact.`);
