import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('home carousel: device frames with real captures, Statum without link, segmented bar', () => {
  const c = read('src/components/home/Projects.astro');
  assert.match(c, /<ProjectCard[^>]*device \/>/);
  const dev = c.match(/inDevelopment\.map[\s\S]*?\)\)\}/)[0];
  assert.doesNotMatch(dev, /<a\s|href=/, 'Statum card must not link anywhere');
  assert.match(c, /class="progress segs"/);
  const d = read('src/components/home/DeviceShot.astro');
  assert.match(d, /p\.cover/); assert.match(d, /phoneShots/);
  const p = read('src/data/projects.ts');
  assert.match(p, /phoneShots: \[\n\s*\/?\/?[^\n]*\n?\s*\{ src: cpDetail1/, 'match detail is the main ConectaPlay screen');
  assert.doesNotMatch(p, /import [^\n]*(billetera|perfil|wallet|profile)/i, 'never import wallet/profile captures');
  assert.doesNotMatch(p, /glamping[^\n]*published: true/i);
});
