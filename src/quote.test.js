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

const post = (body, { key = 'test-key', origin = 'https://site.test' } = {}) =>
  onRequestPost({
    request: new Request('https://site.test/api/quote', { method: 'POST', headers: { Origin: origin }, body: typeof body === 'string' ? body : JSON.stringify(body) }),
    env: { RESEND_API_KEY: key },
  });

test('quote function reports success only when Resend accepts the email', async (t) => {
  t.mock.method(console, 'error', () => {});
  const send = t.mock.method(globalThis, 'fetch', async () => new Response('{}', { status: 200 }));

  assert.equal((await post(valid, { origin: 'https://evil.test' })).status, 403);
  assert.equal((await post('not json')).status, 400);
  assert.equal((await post('null')).status, 400);
  assert.equal((await post({ ...valid, email: 'bad' })).status, 400);
  assert.equal((await post({ ...valid, name: { a: 1 } })).status, 400);
  assert.equal((await post({ ...valid, company_fax: 'bot' })).status, 400);
  assert.equal((await post('x'.repeat(10_001))).status, 413);
  assert.equal((await post(valid, { key: '' })).status, 503);
  assert.equal(send.mock.callCount(), 0);

  const sent = await post({ ...valid, business: 'A\nB', lang: 'es' });
  assert.deepEqual([sent.status, await sent.json()], [200, { ok: true }]);
  const mail = JSON.parse(send.mock.calls[0].arguments[1].body);
  assert.equal(mail.reply_to, valid.email);
  assert.equal(mail.subject, 'Quote request: A B');
  assert.match(mail.text, /Service: Essential Website[^]*Site language: Spanish/);

  send.mock.mockImplementation(async () => new Response('{}', { status: 403 }));
  assert.equal((await post(valid)).status, 502);
  send.mock.mockImplementation(async () => { throw new Error('offline'); });
  assert.equal((await post(valid)).status, 502);
});
