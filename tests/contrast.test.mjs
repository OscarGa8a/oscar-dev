import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/home.css', import.meta.url), 'utf8');
const hex = (h) => { const n = h.replace('#', ''); const f = n.length === 3 ? n.replace(/./g, '$&$&') : n; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const lum = (rgb) => { const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(hex(a)), lum(hex(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const token = (name) => css.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{3,6})`))?.[1];

test('hero H1 italic line meets WCAG AA (4.5:1) on the orange hero background', () => {
  const orange = token('--orange');
  const accent = token('--hero-accent');
  assert.ok(orange && accent, 'tokens --orange and --hero-accent must exist');
  const r = ratio(accent, orange);
  assert.ok(r >= 4.5, `contrast ${r.toFixed(2)}:1 is below 4.5:1`);
});

test('hero H1 italic line is not a hard-coded light colour', () => {
  const rule = css.match(/\.hero h1 \.l2\s*\{[^}]*\}/)?.[0] ?? '';
  assert.match(rule, /color:\s*var\(--hero-accent\)/);
  assert.doesNotMatch(rule, /text-shadow/);
});
