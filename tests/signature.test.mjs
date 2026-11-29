import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('«Una idea en acción»: 3-stage journey with real public screens only, accessible tabs', () => {
  const s = read('src/components/home/Signature.astro');
  assert.match(s, /phoneShots/);
  assert.match(s, /shots\.length >= c\.steps\.length/, 'not rendered without one real screen per stage');
  assert.match(s, /role="tablist"/); assert.match(s, /role="tabpanel"/); assert.match(s, /aria-selected/);
  assert.doesNotMatch(s.split('---')[2] + read('src/i18n/home.ts'), /Hola, Oscar|Partido amistoso|Visualización conceptual/);
});
