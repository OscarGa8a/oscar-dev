// E2E check of the portfolio_cta_click payload in a real browser.
// Usage: node scripts/test-cta-event-e2e.mjs [baseUrl]   (default http://localhost:4321; CHROME_PATH optional)
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';

const base = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '');
const exe = process.env.CHROME_PATH ?? (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? '✓' : '✗'} ${msg}`); if (!ok) failed++; };

for (const path of ['/contacto/', '/']) {
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelectorAll('a').forEach((a) => a.addEventListener('click', (e) => e.preventDefault())));
  for (const kind of ['email_click', 'whatsapp_click']) {
    const loc = page.locator(`a[data-event="${kind}"]:visible`).first();
    if ((await loc.count()) === 0) { console.log(`- ${path}: no visible ${kind} link, skipped`); continue; }
    await page.evaluate(() => { window.__before = (window.dataLayer || []).length; });
    await loc.click();
    await page.waitForTimeout(300);
    const pushed = await page.evaluate(() => window.dataLayer.slice(window.__before).filter((x) => x.event === 'portfolio_cta_click'));
    check(pushed.length === 1, `${path} ${kind}: one portfolio_cta_click pushed`);
    const p = pushed[0] ?? {};
    check(p.cta_type === kind, `${path} ${kind}: cta_type=${p.cta_type}`);
    check(!EMAIL.test(JSON.stringify(p)), `${path} ${kind}: no e-mail address in payload ${JSON.stringify(p)}`);
    if (kind === 'email_click') check(p.destination_type === 'email' && p.destination.startsWith('mailto:'), `${path}: destination_type=email, destination=${p.destination}`);
    if (kind === 'whatsapp_click') check(p.destination_type === 'whatsapp' && /wa\.me|whatsapp/.test(p.destination), `${path}: destination_type=whatsapp, destination=${p.destination}`);
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
