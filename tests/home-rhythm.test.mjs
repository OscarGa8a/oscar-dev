import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Background rhythm of the home (mockup #5) and the colour pairs it relies on (WCAG AA ≥ 4.5:1 for body text).
const css = readFileSync(new URL('../src/styles/home.css', import.meta.url), 'utf8');
const read = (f) => readFileSync(new URL(`../src/components/home/${f}`, import.meta.url), 'utf8');
const hex = (h) => { const n = h.replace('#', ''); const f = n.length === 3 ? n.replace(/./g, '$&$&') : n; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const lum = (rgb) => { const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const ratio = (a, b) => { const [x, y] = [lum(hex(a)), lum(hex(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const token = (name) => css.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{3,6})`))?.[1];

test('section backgrounds follow mockup #5', () => {
  assert.match(read('Services.astro'), /class="section surface-dark[^"]*"[^>]*id="servicios"/);
  assert.match(read('Signature.astro'), /class="section surface-paper"[^>]*id="experiencia"/);
  assert.match(read('Method.astro'), /class="section surface-warm[^"]*"[^>]*id="metodo"/);
  assert.match(read('Manifesto.astro'), /surface-paper/);
});

test('text colours used on the dark sections pass AA on ink', () => {
  const ink = token('--ink');
  for (const t of ['--ivory', '--muted-dark', '--orange']) {
    const r = ratio(token(t), ink);
    assert.ok(r >= 4.5, `${t} on --ink = ${r.toFixed(2)}:1`);
  }
});

test('text colours used on the light sections pass AA on paper', () => {
  const paper = token('--paper');
  for (const c of [token('--ink'), token('--muted-light'), token('--orange-ink'), '#3b3631']) {
    const r = ratio(c, paper);
    assert.ok(r >= 4.5, `${c} on --paper = ${r.toFixed(2)}:1`);
  }
});

test('services rows (rama 4): accent part, micro-tag and footer CTA', () => {
  const svc = read('Services.astro');
  assert.match(svc, /class="accent"/);
  assert.match(svc, /class="tag"/);
  assert.match(svc, /data-event-location="services_footer"/);
  const ink = token('--ink');
  for (const c of ['#9A9083', '#FBF6EE']) assert.ok(ratio(c, ink) >= 4.5, `${c} on ink = ${ratio(c, ink).toFixed(2)}`);
});

test('method (rama 5): vertical list with result line, decorative numbers readable', () => {
  const m = read('Method.astro');
  assert.match(m, /class="met-list"/);
  assert.match(m, /resultLabel/);
  assert.ok(ratio('#8A8178', token('--ink')) >= 3, 'inactive step numbers (large text) need 3:1 on ink');
});

test('final CTA (rama 2): orange band, accent and text readable on orange, footer keeps NAP and local landings', () => {
  const c = read('Contact.astro');
  assert.match(c, /class="section surface-orange"/);
  const orange = token('--orange');
  assert.ok(ratio(token('--accent-on-orange'), orange) >= 4.5, 'accent on orange');
  assert.ok(ratio(token('--ink'), orange) >= 4.5, 'ink on orange');
  for (const k of ['phoneDisplay', 'hours', 'city', 'f.local', 'f.usa', 'hola@oscardev.co']) assert.ok(c.includes(k), `footer keeps ${k}`);
  assert.doesNotMatch(c, /youtube/i);
});

test('faq (rama 6): plus/minus toggle, footer CTA measured, answers unchanged', () => {
  const f = read('Faq.astro');
  assert.match(f, /ph:plus/); assert.match(f, /ph:minus/);
  assert.match(f, /data-event-location="faq"/);
  const copy = readFileSync(new URL('../src/i18n/home.ts', import.meta.url), 'utf8');
  assert.match(copy, /COP 600\.000/);
});

test('hero V3 (rama 8): real photo from one constant, AVIF/WebP, SEO H1 kept, accent readable, no overlay on the photo', () => {
  const h = read('Hero.astro');
  assert.match(h, /from '..\/..\/config\/hero'/);
  assert.match(h, /type="image\/avif"/); assert.match(h, /type="image\/webp"/); assert.match(h, /media="\(max-width: 639px\)"/);
  assert.match(h, /<h1 id="hero-title">/);
  const photo = h.match(/<div class="hero-photo">([\s\S]*?)<\/div>/)[1];
  assert.deepEqual([...new Set(photo.match(/<([a-zA-Z]+)/g))].sort(), ['<img', '<picture', '<source'], 'only <picture>/<source>/<img> inside .hero-photo (no overlays)');
  const rule = css.match(/\.hero \.display \.accent \{[^}]*\}/)[0];
  assert.match(rule, /var\(--hero-accent\)/);
  assert.doesNotMatch(css.match(/\.hero-photo[^{]*\{[^}]*\}/g).join(''), /gradient|::after|::before/);
  const copy = readFileSync(new URL('../src/i18n/home.ts', import.meta.url), 'utf8');
  assert.match(copy, /h1a: 'Páginas web, tiendas y sistemas de reservas para negocios en'/);
});

test('Sobre mí uses the real photo A (same constant as the hero), lazy, with real alt', () => {
  const a = readFileSync(new URL('../src/components/home/About.astro', import.meta.url), 'utf8');
  assert.match(a, /<Portrait[^>]*src=\{heroPhoto\}[^>]*lazy/);
  assert.match(a, /alt=\{heroPhotoAlt\[lang\]\}/);
});
