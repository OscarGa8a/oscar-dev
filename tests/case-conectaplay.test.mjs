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
