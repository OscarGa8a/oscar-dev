import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('Óptica case: Oscar decisions (Cliente, Sanity, no «sin un sitio web propio», no metrics)', () => {
  const n = read('src/data/caseNarratives.ts');
  const body = n.slice(n.indexOf('export const opticaNarrative'));
  assert.match(body, /Sanity/);
  assert.doesNotMatch(body, /sin un sitio web propio|without a website of its own|Concept demo|Concepto \/ demo/i);
  assert.doesNotMatch(body, /\d+\s?%|\+\d+ (visitas|clientes|citas|visits|clients)/, 'no metrics');
  assert.match(read('src/data/projects.ts'), /slug: 'optica-alemania', title: 'Óptica Alemania', kind: 'client'/);
});

test('Óptica case: 5 real captures and accessible tabs', () => {
  for (const k of ['inicio', 'nosotros', 'servicios', 'procedimientos', 'contacto']) assert.ok(existsSync(new URL(`../src/assets/projects/optica/optica-${k}.jpg`, import.meta.url)), k);
  const c = read('src/components/pages/CaseOptica.astro');
  for (const s of ['role="tablist"', 'role="tab"', 'role="tabpanel"', 'aria-selected', 'aria-controls', 'aria-labelledby', 'ArrowRight:', 'Home:', 'End:']) assert.ok(c.includes(s), s);
  assert.match(read('src/components/pages/CasePage.astro'), /slug === 'optica-alemania' \? <CaseOptica/);
});
