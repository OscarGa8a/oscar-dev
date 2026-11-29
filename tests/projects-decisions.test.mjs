import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Oscar's decisions of 28 nov 2026 about projects (see docs/PROGRESS.md, feat/proyectos-decisiones).
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const projects = read('src/data/projects.ts');
const cases = read('src/data/cases.ts');
const home = read('src/i18n/home.ts');

test('ConectaPlay is a published own product, never «en desarrollo»', () => {
  const cp = projects.match(/slug: 'conectaplay'[\s\S]*?displayOrder: \d+/)[0];
  assert.match(cp, /kind: 'own-product'/);
  assert.match(cp, /published: true/);
  assert.doesNotMatch(cases.match(/conectaplay: \{[\s\S]*?\n  \},\n/)[0], /en desarrollo|in development/i);
});

test('Pley and Fuera del Molde are not standalone projects', () => {
  assert.doesNotMatch(projects, /slug: '(pley|fuera-del-molde)'/);
  assert.match(home, /CATO[^']*Fuera del Molde/);
});

test('Statum is listed as in development, without invented capture or URL', () => {
  const block = projects.match(/export const inDevelopment[\s\S]*?\];/)[0];
  assert.match(block, /slug: 'statum'/);
  assert.doesNotMatch(block, /https?:\/\//);
});

test('concepts (e.g. Los Ángeles Glamping) are labelled «Concepto / demo»', () => {
  assert.match(projects, /'concept-demo': \{ es: 'Concepto \/ demo'/);
  assert.match(read('src/i18n/pages.ts'), /label: 'Concepto \/ demo'/);
  assert.match(projects, /concept\('glamping', 'Los Ángeles Glamping'/);
});

test('ConectaPlay stack confirmed by Oscar is published', () => {
  for (const s of ['NestJS', 'PostgreSQL', 'Hetzner', 'Coolify']) assert.ok(cases.includes(s), s);
});

test('start year is 2020 everywhere (never 2019)', () => {
  for (const f of ['src/i18n/home.ts', 'src/data/cases.ts', 'public/llms.txt', 'public/llms-full.txt', 'src/layouts/BaseLayout.astro']) assert.doesNotMatch(read(f), /2019/, f);
  assert.match(home, /desde 2020/);
});

test('ConectaPlay cover is the real app capture; Statum is an own product without link', () => {
  assert.match(projects, /import conectaplay from '\.\.\/assets\/projects\/conectaplay-app\.jpg'/);
  const st = projects.match(/slug: 'statum'[\s\S]*?\} \},/)[0];
  assert.match(st, /Producto propio en desarrollo/);
  assert.doesNotMatch(st, /https?:|electoral/i);
});
