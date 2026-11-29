// Pure builder for the `portfolio_cta_click` payload. Inlined into every page by Analytics.astro
// (the `export` keywords are stripped there) and unit-tested by tests/cta-event.test.mjs.
// Privacy rule: the payload never carries a full e-mail address or phone number.

const EMAIL_RE = /[^\s@<>"']+@([^\s@<>"']+\.[^\s@<>"']+)/g;
const PHONE_RE = /\+?\d[\d\s().-]{6,}\d/g;
const WHATSAPP_HOSTS = ['wa.me', 'api.whatsapp.com', 'web.whatsapp.com', 'whatsapp.com', 'www.whatsapp.com'];

/**
 * @param {string} href absolute URL of the link (anchor.href)
 * @param {string} [siteOrigin] origin of the current page, to tell internal from external links
 * @returns {{ type: 'email' | 'phone' | 'whatsapp' | 'internal' | 'external' | 'unknown', destination: string }}
 */
export function classifyDestination(href, siteOrigin) {
  if (!href) return { type: 'unknown', destination: '' };
  let url;
  try {
    url = new URL(href);
  } catch {
    return { type: 'unknown', destination: '' };
  }
  if (url.protocol === 'mailto:') {
    const addr = decodeURIComponent(url.pathname);
    const domain = addr.includes('@') ? addr.split('@').pop() : '';
    return { type: 'email', destination: domain ? `mailto:@${domain}` : 'mailto:' };
  }
  // Cloudflare e-mail obfuscation: before its script runs, the href is /cdn-cgi/l/email-protection#<hex of the address>.
  if (url.pathname.startsWith('/cdn-cgi/l/email-protection')) return { type: 'email', destination: 'mailto:' };
  if (url.protocol === 'tel:') return { type: 'phone', destination: 'tel:' };
  if (WHATSAPP_HOSTS.includes(url.hostname)) {
    // Keep the public business link, drop the query string (pre-filled text) and hash.
    return { type: 'whatsapp', destination: `${url.origin}${url.pathname}` };
  }
  if (siteOrigin && url.origin === siteOrigin) return { type: 'internal', destination: `${url.origin}${url.pathname}${url.search}${url.hash}` };
  return { type: 'external', destination: `${url.origin}${url.pathname}` };
}

/** Replaces e-mail addresses and phone-like numbers inside a visible label. */
export function redactLabel(text) {
  return (text ?? '').trim().replace(EMAIL_RE, '[email]').replace(PHONE_RE, '[phone]');
}

/**
 * @param {{ href?: string, textContent?: string | null, dataset: Record<string, string | undefined> }} el
 * @param {string} [siteOrigin]
 */
export function buildCtaPayload(el, siteOrigin) {
  const { type, destination } = classifyDestination(el.href ?? '', siteOrigin);
  return {
    cta_type: el.dataset.event,
    location: el.dataset.eventLocation,
    label: redactLabel(el.textContent),
    destination,
    destination_type: type,
  };
}
