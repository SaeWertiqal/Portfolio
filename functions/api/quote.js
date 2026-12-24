// Cloudflare Pages Function: POST /api/quote emails a quote request through Resend.
// Needs the RESEND_API_KEY and TURNSTILE_SECRET_KEY secrets (see README). They never reach the browser.
import { FIELDS, validateQuote, quoteMessage } from '../../src/quote.js';

// Resend's shared sender only delivers to the address that owns the Resend account,
// so the account must be created with TO. With a verified domain, change FROM to use it.
const FROM = 'Website quote form <onboarding@resend.dev>';
const TO = 'saework11@gmail.com';
const MAX_BODY = 10_000;

const TEXT = {
  labels: { name: 'Name', business: 'Business', email: 'Email', phone: 'Phone', website: 'Website', service: 'Service', description: 'Project' },
  services: { essential: 'Essential Website', professional: 'Professional Website', care: 'Website Care', custom: 'Custom Project' },
};

const reply = (status, ok) => Response.json({ ok }, { status });

// Asks Cloudflare whether the visitor passed the bot check on this site.
// Cloudflare refuses tokens that are older than 5 minutes or already used.
async function isHuman(token, secret, ip, hostname) {
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, response: token, remoteip: ip }),
    signal: AbortSignal.timeout(10_000),
  });
  const result = await res.json();
  if (result.success !== true) {
    console.warn('Turnstile refused the request', result['error-codes']);
    return false;
  }
  // Cloudflare's test keys always answer "example.com", so only local testing skips this.
  if (result.hostname !== hostname && hostname !== 'localhost') {
    console.warn('Turnstile token came from another hostname', result.hostname);
    return false;
  }
  return true;
}

export async function onRequestPost({ request, env }) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403, false);

  let data;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY) return reply(413, false);
    data = JSON.parse(body);
  } catch {
    return reply(400, false);
  }
  if (!data || typeof data !== 'object' || data.company_fax) return reply(400, false);

  const values = Object.fromEntries(
    FIELDS.map((f) => [f, typeof data[f] === 'string' ? data[f].trim() : ''])
  );
  if (Object.keys(validateQuote(values)).length) return reply(400, false);

  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY) {
    console.error('RESEND_API_KEY or TURNSTILE_SECRET_KEY is not set');
    return reply(503, false);
  }

  if (typeof data.turnstile !== 'string' || !data.turnstile || data.turnstile.length > 2048) return reply(403, false);
  try {
    const ip = request.headers.get('CF-Connecting-IP') ?? undefined;
    if (!(await isHuman(data.turnstile, env.TURNSTILE_SECRET_KEY, ip, new URL(request.url).hostname))) return reply(403, false);
  } catch (error) {
    console.error('Could not reach Turnstile', error);
    return reply(502, false);
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: values.email,
        subject: `Quote request: ${values.business}`.replace(/\s+/g, ' '),
        text: `${quoteMessage(values, TEXT)}\n\nSite language: ${data.lang === 'es' ? 'Spanish' : 'English'}`,
      }),
    });
    if (!res.ok) {
      console.error('Resend refused the email', res.status);
      return reply(502, false);
    }
  } catch (error) {
    console.error('Could not reach Resend', error);
    return reply(502, false);
  }
  return reply(200, true);
}
