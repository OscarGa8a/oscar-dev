import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('ConectaPlay case narrative: confirmed stack, in operation, no invented data', () => {
  const n = read('src/data/caseNarratives.ts');
  const body = n.slice(n.indexOf('export const narratives'));
  for (const s of ['NestJS', 'PostgreSQL', 'Hetzner', 'Coolify', 'Wompi']) assert.match(body, new RegExp(s));
  assert.doesNotMatch(body, /PostGIS|Cloudflare|En desarrollo|In development|torneo|tournament/i);
  assert.match(body, /'Estado', 'En operación'/);
  assert.doesNotMatch(body, /\d+\s?%|\+\d+ (usuarios|users|partidos|games)/, 'no metrics');
  const c = read('src/components/pages/CaseNarrative.astro');
  assert.match(c, /p\.phoneShots/); assert.doesNotMatch(c, /billetera|perfil|wallet|profile/i);
  assert.match(read('src/components/pages/CasePage.astro'), /narratives\[slug\]/);
});

test('Duarte’s next-project block uses the real logo, never a mascot', () => {
  const p = readFileSync(new URL('../src/data/projects.ts', import.meta.url), 'utf8');
  assert.match(p, /import duartesLogo from '\.\.\/assets\/projects\/duartes-logo\.png'/);
  assert.doesNotMatch(p, /mascot|mascota|monkey|\bmono\b/i);
});

test('ConectaPlay owner tab: only the 4 approved captures, accessible tabs', () => {
  const p = readFileSync(new URL('../src/data/projects.ts', import.meta.url), 'utf8');
  for (const f of ['lugares', 'espacios', 'espacio-detalle', 'historial']) assert.match(p, new RegExp(`conectaplay-owner-${f}\\.jpg`));
  assert.doesNotMatch(p.replace(/\/\/ Not used on purpose:[^\n]*/, ''), /ganancias|propietario_perfil|partidos_proximos|owner-(ganancias|perfil|proximos)/);
  const c = readFileSync(new URL('../src/components/pages/CaseNarrative.astro', import.meta.url), 'utf8');
  for (const x of ['role="tablist"', 'id="cn-tab-owners"', 'role="tabpanel"', 'aria-controls="cn-panel-owners"']) assert.ok(c.includes(x), x);
});
