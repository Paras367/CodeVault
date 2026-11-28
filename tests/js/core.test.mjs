// Run: node --test tests/js
import test from 'node:test';
import assert from 'node:assert/strict';
import { debounce, throttle } from '../../snippets/javascript/debounce-throttle/debounce-throttle.js';
import { LRU, memoize } from '../../snippets/javascript/memoize-lru/memoize-lru.js';
import { createBus } from '../../snippets/javascript/event-bus/event-bus.js';
import { pool, retry, withTimeout } from '../../snippets/javascript/promise-pool/promise-pool.js';
import { loadEnv } from '../../snippets/nodejs/env-validator/env-validator.js';
import { sign, verifyWebhook } from '../../snippets/nodejs/webhook-verify/webhook-verify.js';
import { safeJoin } from '../../snippets/security/safe-path-join/safe-path-join.js';
import { escapeHtml, safeUrl } from '../../snippets/security/sanitize-escape/sanitize-escape.js';
import { rateLimit } from '../../snippets/nodejs/rate-limiter/rate-limiter.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('debounce fires once with last args; cancel works', async () => {
  let calls = []; const d = debounce((x) => calls.push(x), 30);
  d(1); d(2); d(3); await sleep(70);
  assert.deepEqual(calls, [3]);
  d(4); d.cancel(); await sleep(60); assert.deepEqual(calls, [3]);
});

test('throttle leading + trailing', async () => {
  const calls = []; const t = throttle((x) => calls.push(x), 50);
  t(1); t(2); t(3); await sleep(120);
  assert.equal(calls[0], 1); assert.equal(calls.at(-1), 3);
});

test('LRU evicts least recently used and honours ttl', async () => {
  const c = new LRU({ max: 2 }); c.set('a', 1).set('b', 2); c.get('a'); c.set('c', 3);
  assert.equal(c.has('b'), false); assert.equal(c.get('a'), 1);
  const t = new LRU({ ttl: 20 }); t.set('x', 1); await sleep(40); assert.equal(t.get('x'), undefined);
});

test('memoize caches and drops failed promises', async () => {
  let n = 0; const f = memoize(async (x) => { n++; if (x === 'bad') throw new Error('no'); return x * 2; });
  assert.equal(await f(2), 4); assert.equal(await f(2), 4); assert.equal(n, 1);
  await assert.rejects(f('bad')); await assert.rejects(f('bad')); assert.equal(n, 3);
});

test('event bus on/once/off/wildcard and listener isolation', () => {
  const bus = createBus(); const seen = [];
  bus.on('a', (p) => seen.push(['a', p])); bus.once('a', () => seen.push('once')); bus.on('*', (_p, t) => seen.push(['*', t]));
  bus.emit('a', 1); bus.emit('a', 2);
  assert.equal(seen.filter((x) => x === 'once').length, 1);
  assert.equal(seen.filter((x) => Array.isArray(x) && x[0] === '*').length, 2);
});

test('pool respects concurrency and collects errors', async () => {
  let running = 0, peak = 0;
  const task = (v, fail) => async () => { running++; peak = Math.max(peak, running); await sleep(10); running--; if (fail) throw new Error('x'); return v; };
  const r = await pool([task(1), task(2), task(3, true), task(4), task(5)], 2);
  assert.ok(peak <= 2); assert.equal(r[2].ok, false); assert.equal(r[4].value, 5);
});

test('retry eventually succeeds; withTimeout rejects', async () => {
  let n = 0; const v = await retry(async () => { if (++n < 3) throw new Error('flaky'); return 'ok'; }, { retries: 3, delay: 1 });
  assert.equal(v, 'ok');
  await assert.rejects(withTimeout(sleep(100), 10), /Timed out/);
});

test('loadEnv coerces, defaults, and reports every problem', () => {
  const env = loadEnv({ PORT: { type: 'number', default: 3000 }, DEBUG: { type: 'boolean' } }, { DEBUG: 'yes' });
  assert.equal(env.PORT, 3000); assert.equal(env.DEBUG, true);
  assert.throws(() => loadEnv({ A: { required: true }, B: { type: 'number' } }, { B: 'zz' }), /A is required[\s\S]*B must be a number/);
});

test('webhook verification: valid, tampered, stale', () => {
  const secret = 's'.repeat(32), body = Buffer.from('{"a":1}'), ts = String(Math.floor(Date.now() / 1000));
  const sig = sign(secret, ts, body);
  assert.equal(verifyWebhook({ secret, rawBody: body, signature: sig, timestamp: ts }), true);
  assert.equal(verifyWebhook({ secret, rawBody: Buffer.from('{"a":2}'), signature: sig, timestamp: ts }), false);
  const old = String(Math.floor(Date.now() / 1000) - 3600);
  assert.equal(verifyWebhook({ secret, rawBody: body, signature: sign(secret, old, body), timestamp: old }), false);
});

test('safeJoin blocks traversal', async () => {
  const os = await import('node:os'); const fs = await import('node:fs/promises'); const path = await import('node:path');
  const base = await fs.mkdtemp(path.join(os.tmpdir(), 'cvx-'));
  await fs.writeFile(path.join(base, 'ok.txt'), 'x');
  assert.ok((await safeJoin(base, 'ok.txt')).endsWith('ok.txt'));
  await assert.rejects(safeJoin(base, '../etc/passwd'), /escapes/);
  await assert.rejects(safeJoin(base, 'a\0b'), /Invalid/);
});

test('escapeHtml + safeUrl', () => {
  assert.equal(escapeHtml('<img src=x onerror="a()">'), '&lt;img src=x onerror=&quot;a()&quot;&gt;');
  assert.equal(safeUrl('javascript:alert(1)'), '#'); assert.equal(safeUrl('https://a.com/x'), 'https://a.com/x');
});

test('rateLimit blocks after max and sets headers', () => {
  const mw = rateLimit({ windowMs: 1000, max: 2 }); const hdr = {};
  const res = { setHeader: (k, v) => (hdr[k] = v), status(c) { this.code = c; return this; }, json(b) { this.body = b; } };
  const req = { ip: '1.1.1.1' }; let passed = 0; const next = () => passed++;
  mw(req, res, next); mw(req, res, next); mw(req, res, next);
  assert.equal(passed, 2); assert.equal(res.code, 429); assert.ok(hdr['Retry-After'] >= 1);
});
