import test from 'node:test';
import assert from 'node:assert/strict';
import { validateQuote, whatsappLink } from './quote.js';
import { onRequestPost } from '../functions/api/quote.js';

const valid = { name: 'Ana Peña', business: 'Peña & Sons', email: 'ana@example.com', phone: '', website: '', service: 'essential', description: 'Line one\nLine two' };

test('accepts a complete request without the optional fields', () => {
  assert.deepEqual(validateQuote(valid), {});
});

test('flags every missing required field, in form order', () => {
  assert.deepEqual(Object.keys(validateQuote({})), ['name', 'business', 'email', 'service', 'description']);
});

test('checks formats', () => {
  const bad = (field, value) => assert.equal(validateQuote({ ...valid, [field]: value })[field], 'invalid', `${field}: ${value}`);
  const ok = (field, value) => assert.equal(validateQuote({ ...valid, [field]: value })[field], undefined, `${field}: ${value}`);
  ['ana', 'ana@example', 'a b@example.com', 'ana@example..com'].forEach((v) => bad('email', v));
  ['123', 'call me', '+1 678 555 0100 ext'].forEach((v) => bad('phone', v));
  ['(678) 555-0100', '+1 678.555.0100'].forEach((v) => ok('phone', v));
  ['nope', 'javascript:alert(1)', 'two words.com'].forEach((v) => bad('website', v));
  ['mybusiness.com', 'https://www.example.com/a?b=c'].forEach((v) => ok('website', v));
  bad('service', 'platinum');
  bad('description', 'x'.repeat(1001));
});

test('WhatsApp link keeps user text inside the message', () => {
  const t = { labels: { name: 'Name', business: 'Business', email: 'Email', service: 'Service', description: 'Project' }, services: { essential: 'Essential' }, subject: 'Quote' };
  const url = new URL(whatsappLink({ ...valid, business: 'A&phone=1' }, t, { whatsapp: 'https://wa.me/1' }));
  assert.deepEqual([...url.searchParams.keys()], ['text']);
  assert.match(url.searchParams.get('text'), /^Quote: A&phone=1\n\nName: Ana Peña[^]*Service: Essential\nProject: Line one\nLine two$/);
});

const post = (body, { env = {}, origin = 'https://site.test' } = {}) =>
  onRequestPost({
    request: new Request('https://site.test/api/quote', { method: 'POST', headers: { Origin: origin }, body: typeof body === 'string' ? body : JSON.stringify(body) }),
    env: { RESEND_API_KEY: 'resend-key', TURNSTILE_SECRET_KEY: 'turnstile-key', ...env },
  });

test('quote function emails only checked, valid requests and reports the truth', async (t) => {
  t.mock.method(console, 'error', () => {});
  t.mock.method(console, 'warn', () => {});
  let human;
  let resend = async () => new Response('{}', { status: 200 });
  const emails = [];
  const calls = t.mock.method(globalThis, 'fetch', async (url, init) => {
    if (url.startsWith('https://challenges.cloudflare.com/')) return human(JSON.parse(init.body));
    emails.push(JSON.parse(init.body));
    return resend();
  });
  const request = { ...valid, turnstile: 'token' };

  assert.equal((await post(request, { origin: 'https://evil.test' })).status, 403);
  assert.equal((await post('not json')).status, 400);
  assert.equal((await post('null')).status, 400);
  assert.equal((await post({ ...request, email: 'bad' })).status, 400);
  assert.equal((await post({ ...request, name: { a: 1 } })).status, 400);
  assert.equal((await post({ ...request, company_fax: 'bot' })).status, 400);
  assert.equal((await post('x'.repeat(10_001))).status, 413);
  assert.equal((await post(request, { env: { RESEND_API_KEY: '' } })).status, 503);
  assert.equal((await post(request, { env: { TURNSTILE_SECRET_KEY: '' } })).status, 503);
  assert.equal((await post(valid)).status, 403);
  assert.equal((await post({ ...request, turnstile: 'x'.repeat(2049) })).status, 403);
  assert.equal(calls.mock.callCount(), 0);

  human = async () => Response.json({ success: false, 'error-codes': ['timeout-or-duplicate'] });
  assert.equal((await post(request)).status, 403);
  human = async () => Response.json({ success: true, hostname: 'evil.test' });
  assert.equal((await post(request)).status, 403);
  human = async () => Response.json({ success: true, hostname: 'example.com' }); // test keys used in production
  assert.equal((await post(request)).status, 403);
  human = async () => Response.json({ success: true }); // no hostname at all
  assert.equal((await post(request)).status, 403);
  human = async () => new Response('<html>', { status: 500 });
  assert.equal((await post(request)).status, 502);
  human = async () => { throw new DOMException('timed out', 'TimeoutError'); };
  assert.equal((await post(request)).status, 502);
  assert.equal(emails.length, 0);

  human = async (body) => Response.json({ success: body.secret === 'turnstile-key' && body.response === 'token', hostname: 'site.test' });
  const sent = await post({ ...request, business: 'A\nB', lang: 'es' });
  assert.deepEqual([sent.status, await sent.json()], [200, { ok: true }]);
  assert.equal(emails[0].reply_to, valid.email);
  assert.equal(emails[0].subject, 'Quote request: A B');
  assert.match(emails[0].text, /Service: Essential Website[^]*Site language: Spanish/);

  resend = async () => new Response('{}', { status: 403 });
  assert.equal((await post(request)).status, 502);
  resend = async () => { throw new Error('offline'); };
  assert.equal((await post(request)).status, 502);
});
