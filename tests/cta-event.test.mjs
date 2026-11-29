import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCtaPayload, classifyDestination, redactLabel } from '../src/scripts/cta-event.js';

const ORIGIN = 'https://oscardev.co';
const a = (href, text, event, loc = 'test') => ({ href, textContent: text, dataset: { event, eventLocation: loc } });
const noFullEmail = (payload) => assert.doesNotMatch(JSON.stringify(payload), /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);

test('email link: no address in the payload, only type and domain', () => {
  const p = buildCtaPayload(a('mailto:hola@oscardev.co', 'hola@oscardev.co', 'email_click', 'contact_page'), ORIGIN);
  assert.equal(p.cta_type, 'email_click');
  assert.equal(p.location, 'contact_page');
  assert.equal(p.destination_type, 'email');
  assert.equal(p.destination, 'mailto:@oscardev.co');
  assert.equal(p.label, '[email]');
  noFullEmail(p);
});

test('email link with query (subject/body) and surrounding text', () => {
  const p = buildCtaPayload(a('mailto:Hola@OscarDev.co?subject=Hola%20Oscar&body=Mi%20correo%20es%20x@y.com', 'Escríbeme a hola@oscardev.co ahora', 'email_click'), ORIGIN);
  assert.equal(p.destination, 'mailto:@OscarDev.co');
  assert.equal(p.label, 'Escríbeme a [email] ahora');
  noFullEmail(p);
});

test('email link with a button label keeps the label', () => {
  const p = buildCtaPayload(a('mailto:hola@oscardev.co', 'Enviar un correo', 'email_click', 'final_cta'), ORIGIN);
  assert.equal(p.label, 'Enviar un correo');
  noFullEmail(p);
});

test('whatsapp link: keeps the business link, drops query and hash', () => {
  const p = buildCtaPayload(a('https://wa.me/message/YXFZES54VJ2IK1?text=Hola%20quiero%20una%20web#x', 'Cuéntame tu proyecto', 'whatsapp_click', 'navigation'), ORIGIN);
  assert.equal(p.destination_type, 'whatsapp');
  assert.equal(p.destination, 'https://wa.me/message/YXFZES54VJ2IK1');
  assert.equal(p.label, 'Cuéntame tu proyecto');
});

test('tel link: no phone number in destination or label', () => {
  const p = buildCtaPayload(a('tel:+573180209851', '+57 318 020 9851', 'phone_click'), ORIGIN);
  assert.equal(p.destination_type, 'phone');
  assert.equal(p.destination, 'tel:');
  assert.equal(p.label, '[phone]');
  assert.doesNotMatch(JSON.stringify(p), /\d{7,}/);
});

test('internal and external links', () => {
  assert.deepEqual(classifyDestination('https://oscardev.co/servicios/', ORIGIN), { type: 'internal', destination: 'https://oscardev.co/servicios/' });
  assert.deepEqual(classifyDestination('https://lalocurabar.com.co/?utm=x#a', ORIGIN), { type: 'external', destination: 'https://lalocurabar.com.co/' });
});

test('missing or invalid href does not throw', () => {
  assert.equal(classifyDestination('', ORIGIN).type, 'unknown');
  assert.equal(classifyDestination('not a url', ORIGIN).type, 'unknown');
  assert.equal(buildCtaPayload({ dataset: {}, textContent: null }, ORIGIN).label, '');
});

test('redactLabel leaves normal labels untouched', () => {
  assert.equal(redactLabel('  Cuéntame tu proyecto  '), 'Cuéntame tu proyecto');
  assert.equal(redactLabel('Desde COP 600.000 o USD 200'), 'Desde COP 600.000 o USD 200');
});

test('Cloudflare-obfuscated e-mail href: encoded address is not forwarded', () => {
  const p = buildCtaPayload(a('https://oscardev.co/cdn-cgi/l/email-protection#335b5c5f52735c405052415756451d505c', 'hola@oscardev.co', 'email_click'), ORIGIN);
  assert.equal(p.destination_type, 'email');
  assert.equal(p.destination, 'mailto:');
  assert.equal(p.label, '[email]');
  assert.doesNotMatch(JSON.stringify(p), /335b5c5f/);
});
