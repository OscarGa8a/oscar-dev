import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('rama 16: every remaining case uses CaseV2 with real captures and the published H1', () => {
  const s = read('src/data/caseScreens.ts');
  for (const slug of ['abogados-lobo', 'duartes-auto-detailing', 'upsteppers', 'la-locura-bar']) {
    assert.match(s, new RegExp(`'${slug}': \\{`), slug);
    for (const m of s.matchAll(new RegExp(`'\\.\\./assets/projects/${slug}/([a-z-]+)\\.jpg'`, 'g'))) assert.ok(existsSync(new URL(`../src/assets/projects/${slug}/${m[1]}.jpg`, import.meta.url)), m[1]);
  }
  assert.doesNotMatch(s, /mascot[a]?\.(png|jpg|webp)|mono|monkey/i, 'no Duarte’s mascot');
  const c = read('src/components/pages/CaseV2.astro');
  assert.match(c, /<h1 id="page-title" class="cn-h1 cv-h1">\{c\.h1a\} <span class="accent">\{c\.h1b\}<\/span><\/h1>/);
  assert.match(c, /title=\{c\.title\} description=\{c\.description\}/);
  assert.doesNotMatch(c, /\d+\s?%/);
});

test('rama 16: no case page for Riplai, concepts or Statum', () => {
  const p = read('src/data/projects.ts');
  const riplai = p.slice(p.indexOf("slug: 'riplai'"), p.indexOf("slug: 'riplai'") + 600);
  assert.doesNotMatch(riplai, /hasCase: true/);
  assert.doesNotMatch(read('src/data/caseScreens.ts'), /statum|riplai|glamping/i);
});
