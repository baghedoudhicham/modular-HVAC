import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const assets = [
  'atmos-house.webp',
  'atmos-house-mobile.webp',
  'atmos-atmosphere.webp',
  'atmos-garden.webp',
];
const webpMagic = Buffer.from('WEBP');

for (const name of assets) {
  const path = 'public/hero/' + name;
  let bytes;
  try { bytes = await readFile(path); }
  catch {
    throw new Error('Missing hero art: ' + path + '. Add the transparent asset package to the PR before deploying.');
  }
  assert.ok(bytes.byteLength > 20_000 && bytes.byteLength < 2_000_000,
    'Hero asset size outside expected range: ' + path);
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF',
    'Hero asset is not a RIFF container: ' + path);
  assert.ok(bytes.subarray(8, 12).equals(webpMagic),
    'Hero asset is not WebP: ' + path);
  const published = await readFile('dist/hero/' + name);
  assert.ok(bytes.equals(published), 'Generated Astro output missing or changed hero asset: ' + name);
  console.log(path + ': ' + (bytes.byteLength / 1024).toFixed(1) + ' KiB, copied to dist');
}
console.log('Four WebP hero illustrations are present and packaged in the Astro build.');
