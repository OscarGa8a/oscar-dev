import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../src/components/pages/${p}`, import.meta.url), 'utf8');

test('rama 17: interior pages use the dark hero and keep their SEO inputs', () => {
  for (const f of ['ServicePage.astro', 'LocalPage.astro', 'PricingPage.astro', 'ContactPage.astro']) {
    const c = read(f);
    assert.match(c, /<PageHero [^>]*\bdark\b/, f);
    assert.match(c, /<PageShell lang=\{lang\} title=\{t\.title\} description=\{t\.description\}/, f);
    assert.match(c, /h1a=\{t\.h1a\} h1b=\{t\.h1b\}/, f);
  }
  assert.match(read('ServicePage.astro'), /DeviceShot p=\{p\}/);
});

test('3-card .why lists (contact «Así empezamos») get 3 columns: no empty cell', () => {
  const css = readFileSync(new URL('../src/styles/home.css', import.meta.url), 'utf8');
  assert.match(css, /\.why:has\(> li:nth-child\(3\):last-child\) \{ grid-template-columns: repeat\(3, 1fr\); \}/);
});
