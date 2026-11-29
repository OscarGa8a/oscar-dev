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

test('Óptica tabs: phones get the real mobile capture of each page, not the laptop', () => {
  const c = readFileSync(new URL('../src/components/pages/CaseOptica.astro', import.meta.url), 'utf8');
  for (const k of ['inicio', 'nosotros', 'servicios', 'procedimientos', 'contacto']) assert.ok(c.includes(`optica-${k}-movil.jpg`), k);
  assert.ok(c.includes('class="op-phone-shot"'));
  const css = readFileSync(new URL('../src/styles/home.css', import.meta.url), 'utf8');
  assert.match(css, /max-width: 767px\) \{\s*\.op-panel \.op-laptop \{ display: none; \}/);
});
