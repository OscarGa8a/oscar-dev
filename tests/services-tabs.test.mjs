import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('/servicios: 4 tabs regroup exactly the 6 published services (no new services)', () => {
  const s = read('src/i18n/services.ts');
  const keys = [...s.matchAll(/key: '([a-z-]+)', slug:/g)].map((m) => m[1]);
  assert.deepEqual(keys, ['landing', 'pymes', 'tiendas', 'reservas', 'apps', 'software']);
  const groups = s.slice(s.indexOf('export const serviceGroups'));
  const grouped = [...groups.matchAll(/services: \[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/'([a-z-]+)'/g)].map((x) => x[1]));
  assert.deepEqual([...grouped].sort(), [...keys].sort(), 'each service in exactly one tab');
  assert.deepEqual([...groups.matchAll(/es: \{ tab: '([^']+)'/g)].map((m) => m[1]), ['Sitios web', 'Tiendas', 'Apps', 'Plataformas']);
  assert.doesNotMatch(groups, /Contenido digital|Estrategia digital|Consultor[ií]a|Bases de datos/i);
});

test('/servicios: accessible tabs, SEO H1 kept, every service linked', () => {
  const c = read('src/components/pages/ServicesIndexPage.astro');
  for (const x of ['role="tablist"', 'role="tab"', 'role="tabpanel"', 'aria-selected', 'aria-controls', 'aria-labelledby', 'ArrowDown:', 'Home:', 'End:']) assert.ok(c.includes(x), x);
  assert.match(c, /<h1 id="page-title" class="sv-h1">\{t\.h1a\} \{t\.h1b\}<\/h1>/);
  assert.match(c, /href=\{serviceUrl\(s, lang\)\}/);
  assert.match(c, /title=\{t\.title\} description=\{t\.description\}/);
});
