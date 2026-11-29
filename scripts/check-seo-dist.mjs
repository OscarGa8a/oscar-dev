// Static checks on the built site (run after `astro build`): og image per page, sitemap lastmod, no dev comments.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://oscardev.co';
const DEFAULT_OG = `${SITE}/og-image.png`;
// Cases whose cover is not suitable as a social card (projects.ts → ogFromCover: false).
const DEFAULT_OG_CASES = ['conectaplay'];
const failures = [];
const fail = (m) => failures.push(m);

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
if (htmlFiles.length < 30) fail(`expected ≥30 html files, found ${htmlFiles.length}`);

const meta = (html, prop) => html.match(new RegExp(`<meta property="${prop}" content="([^"]*)"`))?.[1];
let customOg = 0;

for (const f of htmlFiles) {
  const rel = f.slice(dist.length);
  const html = readFileSync(f, 'utf8');
  // 1. No HTML comments in public HTML
  if (/<!--/.test(html)) fail(`${rel}: contains an HTML comment`);
  // 2. OG image present, absolute, alt present
  const og = meta(html, 'og:image');
  const alt = meta(html, 'og:image:alt');
  if (!og || !og.startsWith(`${SITE}/`)) fail(`${rel}: og:image missing or not absolute (${og})`);
  if (!alt) fail(`${rel}: og:image:alt missing`);
  if (og && og.startsWith(`${SITE}/`)) {
    const file = join(dist, og.slice(SITE.length));
    if (!existsSync(file)) fail(`${rel}: og:image file not in dist (${og})`);
  }
  // 3. Case pages must carry their own image + alt; the rest keep the default
  const isCase = /^(en\/projects|proyectos)\/[^/]+\/index\.html$/.test(rel);
  if (isCase) {
    if (DEFAULT_OG_CASES.some((s) => rel.includes(`/${s}/`))) {
      if (og !== DEFAULT_OG) fail(`${rel}: expected the default og:image (ogFromCover: false)`);
    } else {
      if (og === DEFAULT_OG) fail(`${rel}: case page still uses the default og:image`);
      else customOg++;
      if (/^OscarDev — /.test(alt ?? '')) fail(`${rel}: case page uses the generic og:image:alt`);
    }
  }
}
if (customOg < 10) fail(`expected ≥10 case pages with their own og:image, found ${customOg}`);

// 4. Sitemap lastmod on every URL, valid ISO date
const sm = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
const urls = [...sm.matchAll(/<url>(.*?)<\/url>/gs)].map((m) => m[1]);
if (urls.length === 0) fail('sitemap-0.xml has no <url>');
for (const u of urls) {
  const loc = u.match(/<loc>(.*?)<\/loc>/)?.[1];
  const lm = u.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
  if (!lm || Number.isNaN(Date.parse(lm))) fail(`sitemap: ${loc} lacks a valid lastmod (${lm})`);
}

if (failures.length) {
  console.error(`✗ check-seo-dist: ${failures.length} problem(s)\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`✓ check-seo-dist: ${htmlFiles.length} pages, ${customOg} cases with own og:image, ${urls.length} sitemap URLs with lastmod`);
