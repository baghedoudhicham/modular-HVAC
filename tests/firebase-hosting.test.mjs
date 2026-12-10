import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read = async path => readFile(new URL(path, import.meta.url), 'utf8');

test('Firebase Hosting serves the Astro dist output, without a catch-all rewrite', async () => {
  const json=JSON.parse(await read('../firebase.json'));
  assert.equal(json.hosting.public, 'dist');
  assert.equal(json.hosting.rewrites, undefined);
  assert.ok(json.hosting.headers.some(r=>r.headers.some(h=>h.key==='X-Robots-Tag'&&h.value.includes('noindex'))));
});
test('Firebase project alias does not contain deployment credentials', async () => {
  const text = await read('../.firebaserc');
  assert.deepEqual(JSON.parse(text).projects, {default:'atmos-hvac'});
  assert.doesNotMatch(text,/private_key|AIza|client_email/);
});
test('Firebase deploy stays manually triggered and requires secure GitHub credential', async () => {
  const yaml=await read('../.github/workflows/deploy-firebase.yml');
  assert.match(yaml,/workflow_dispatch/);
  assert.doesNotMatch(yaml,/branches:\s*\[main\]/);
  assert.match(yaml,/FIREBASE_SERVICE_ACCOUNT_ATMOS_HVAC/);
  assert.match(yaml,/npm run build/);
});
test('GitHub Pages is no longer automatically deployed on each push', async () => {
  const yaml=await read('../.github/workflows/deploy-pages.yml');
  assert.match(yaml,/workflow_dispatch/);
  assert.doesNotMatch(yaml,/branches:\s*\[main\]/);
});
