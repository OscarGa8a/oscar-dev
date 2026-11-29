// Static checks on the built 404 pages (run after `astro build`).
import { readFileSync, existsSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url).pathname;
const failures = [];
const fail = (m) => failures.push(m);

for (const [file, lang, h1] of [['404.html', 'es', 'Parece que nos salimos'], ['en/404.html', 'en', 'Looks like we went']]) {
  if (!existsSync(dist + file)) { fail(`${file} is missing (Cloudflare Pages needs it at this exact path)`); continue; }
  const html = readFileSync(dist + file, 'utf8');
  if (!new RegExp(`<html lang="${lang}"`).test(html)) fail(`${file}: <html lang> is not "${lang}"`);
  if (!/<meta name="robots" content="noindex, follow"/.test(html)) fail(`${file}: missing noindex`);
  if (!html.includes(h1)) fail(`${file}: missing the mockup heading "${h1}"`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(`${file}: expected exactly one <h1>`);
  if (!/id="contenido-principal"/.test(html)) fail(`${file}: missing main landmark`);
  if (/youtube/i.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fail(`${file}: links to YouTube (no channel on the site)`);
  if (!/class="btn btn-wa"[^>]*data-event="whatsapp_click"[^>]*data-event-location="404_cta"/.test(html) && !/data-event="whatsapp_click" data-event-location="404_cta"/.test(html)) fail(`${file}: missing the visible, measured WhatsApp CTA`);
  if (/contenido digital|digital content/i.test(html)) fail(`${file}: mentions «contenido digital», not a published service`);
}
if (existsSync(dist + 'en/404/index.html')) fail('en/404/index.html should not exist (it would answer 200 at /en/404/)');

const sm = readFileSync(dist + 'sitemap-0.xml', 'utf8');
if (/\/404/.test(sm)) fail('sitemap contains a /404 URL');

if (failures.length) { console.error(`✗ check-404-dist: ${failures.length} problem(s)\n- ${failures.join('\n- ')}`); process.exit(1); }
console.log('✓ check-404-dist: /404.html (es) and /en/404.html (en) present, noindex, one h1, not in sitemap');
