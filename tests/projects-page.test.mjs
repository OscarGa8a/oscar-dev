import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('/proyectos v2: real filters only, honest labels, Statum without link, no Fuera del Molde', () => {
  const p = read('src/components/pages/ProjectsPage.astro');
  for (const k of ['all', 'web', 'app', 'store', 'own', 'concept']) assert.match(p, new RegExp(`key: '${k}'`));
  assert.doesNotMatch(p, /key: 'content'/, 'no «Contenido» filter without a real content project');
  assert.doesNotMatch(read('src/i18n/pages.ts').match(/explore: \{[^\n]*/g).join(''), /Contenido|Content|Concept Demos/);
  assert.match(p, /\.filter\(\(f\) => f\.n > 0\)/, 'empty categories are hidden');
  assert.match(p, /aria-pressed/);
  const dev = p.match(/inDevelopment\.map[\s\S]*?\)\)\}/)[0];
  assert.doesNotMatch(dev, /<a\s|href=/);
  assert.match(read('src/components/pages/MosaicCard.astro'), /kindLabel\[p\.kind\]/);
  assert.doesNotMatch(read('src/data/projects.ts') + p, /Fuera del Molde'?,? *kind|slug: 'fuera-del-molde'/i);
});
