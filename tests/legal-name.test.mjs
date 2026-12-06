import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('legal name, email and phone come from the single site config', () => {
  const s = read('src/config/site.ts');
  assert.ok(s.includes("legalName: 'GARCIA OCHOA OSCAR DUVAN'"));
  assert.ok(s.includes("operatedBy: { es: 'OscarDev es operado por', en: 'OscarDev is operated by' }"));
  assert.ok(s.includes("phone: '+573180209851'") && s.includes("email: 'hola@oscardev.co'"));
});

test('every footer renders the legal line (main footer and 404)', () => {
  assert.ok(read('src/components/home/Contact.astro').includes('<LegalLine lang={lang} location="footer_legal" />'));
  assert.ok(read('src/components/pages/NotFound.astro').includes('<LegalLine lang={lang} location="404_legal"'));
});

test('schema Person and ProfessionalService carry legalName', () => {
  const b = read('src/layouts/BaseLayout.astro');
  assert.equal((b.match(/legalName: author\.legalName/g) || []).length, 2);
});

test('address: same text in the footer line and the business schema', () => {
  const s = read('src/config/site.ts');
  assert.ok(s.includes("streetAddress: 'Calle 5A # 29A-21, Barrio Comuneros'"));
  assert.ok(s.includes("addressDisplay: 'Calle 5A # 29A-21, Barrio Comuneros, Villavicencio, Meta, Colombia'"));
  assert.ok(read('src/components/LegalLine.astro').includes('{author.addressDisplay}'));
  assert.ok(read('src/layouts/BaseLayout.astro').includes("streetAddress: author.streetAddress, addressLocality: 'Villavicencio', addressRegion: 'Meta', addressCountry: 'CO'"));
});
