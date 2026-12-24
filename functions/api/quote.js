// Cloudflare Pages Function: POST /api/quote emails a quote request through Resend.
// Needs the RESEND_API_KEY secret (see README). The key never reaches the browser.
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

// shortcut: spam is limited only by the hidden field, the origin check and Resend's daily cap; add Cloudflare Turnstile if bots get through.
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

  if (!env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set');
    return reply(503, false);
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
