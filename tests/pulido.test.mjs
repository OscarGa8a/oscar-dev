import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('USA landing titles carry the «| OscarDev» suffix (ES/EN)', () => {
  const s = read('src/i18n/pages.ts');
  assert.ok(s.includes("title: 'Páginas web para negocios latinos en EE. UU. | OscarDev'"));
  assert.ok(s.includes("title: 'Websites for Hispanic Businesses in the US | OscarDev'"));
});

test('noindex pages (404) get no canonical or og:url', () => {
  const s = read('src/layouts/BaseLayout.astro');
  assert.ok(s.includes('{!noindex && <link rel="canonical" href={canonical} />}'));
  assert.ok(s.includes('{!noindex && <meta property="og:url" content={canonical} />}'));
});

test('language switch on pages without a pair says it goes to the other home', () => {
  const s = read('src/components/home/SiteHeader.astro');
  assert.ok(s.includes("'EN — English home page'") && s.includes("'ES — Inicio en español'"));
});

test('/servicios: Platforms shows owner-panel screens, Apps keeps the player screens', () => {
  const g = read('src/i18n/services.ts');
  assert.match(g, /id: 'plataformas'[^\n]*screens: 'owner'/);
  assert.doesNotMatch(g, /id: 'apps'[^\n]*screens: 'owner'/);
  const p = read('src/components/pages/ServicesIndexPage.astro');
  assert.ok(p.includes("shots={g.screens === 'owner' ? ownerPick(g.ex.ownerShots) : undefined}"));
  const all = read('src/data/projects.ts');
  const imports = all.split('\n').filter((l) => l.startsWith('import ')).join('\n');
  assert.doesNotMatch(imports, /billetera|perfil|ganancias|proximos/);
});

test('dark-hero breadcrumbs: current page in ivory', () => {
  assert.ok(read('src/styles/home.css').includes('.page-hero-dark .crumbs [aria-current], .cn-hero .crumbs [aria-current], .sv-hero .crumbs [aria-current] { color: var(--ivory); }'));
});
