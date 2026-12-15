'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const F = require('./fox.js'),
  pack = require('./pack.js');
const options = { pet: 'fox', season: 'spring', accent: F.accents[0] };
const row = (name, more = {}) => ({
  name,
  owner: { login: 'test-user' },
  visibility: 'public',
  stargazers_count: 2,
  ...more,
});
const data = F.snapshot('test-user', [row('tiny'), row('big')]);
test('validates account names before making requests', async () => {
  for (const name of ['', '<hi>', '../a', '-a', 'a--b', 'a-', 'x'.repeat(40), '😀', 'a?x=1', 'a.b']) {
    assert.equal(F.validName(name), false);
    await assert.rejects(F.lookup(name), /name/);
  }
  for (const name of ['a', 'test-100', 'Y'.repeat(39)]) assert.equal(F.validName(name), true);
});
test('keeps eligible public originals only and deduplicates', () => {
  const d = F.snapshot('test-user', [
    row('one'),
    row('one'),
    row('archived', { archived: true }),
    row('fork', { fork: true }),
    row('secret', { private: true }),
    row('internal', { visibility: 'internal' }),
    row('x', { owner: { login: 'other' } }),
    row('wrong<script>'),
    row('../file'),
    row('..'),
  ]);
  assert.deepEqual(d, { user: 'test-user', count: 1, stars: 2, names: ['one'] });
});
test('up to six recent houses, all eligible repos count', () => {
  const d = F.snapshot(
    'test-user',
    Array.from({ length: 100 }, (_, i) => row('project-' + i)),
  );
  assert.equal(d.count, 100);
  assert.equal(d.names.length, 6);
  const result = F.generate(d, options);
  assert.equal(Object.keys(result.files).length, 7);
  assert.equal((result.text.match(/width="33%"/g) || []).length, 6);
  assert.equal(result.text.includes('project-6'), false);
});
test('account lookup is public and handles errors', async (t) => {
  const api = t.mock.method(globalThis, 'fetch', async (url, config) => {
    assert.equal(config.credentials, 'omit');
    assert.equal(config.redirect, 'error');
    assert.equal(new URL(url).hostname, 'api.github.com');
    assert.match(url, /users\/Test-User\/repos\?.*sort=pushed/);
    return { ok: true, json: async () => [row('one')] };
  });
  assert.equal((await F.lookup('Test-User')).user, 'test-user');
  for (const [status, code] of [
    [404, 'missing'],
    [429, 'limit'],
    [403, 'limit'],
    [500, 'network'],
  ]) {
    api.mock.mockImplementation(async () => ({ ok: false, status }));
    await assert.rejects(F.lookup('test-user'), new RegExp(code));
  }
});
test('level thresholds, empty account and badges', () => {
  for (const [stars, level] of [
    [0, 1],
    [1, 1],
    [2, 2],
    [7, 2],
    [8, 3],
    [31, 4],
    [32, 5],
  ]) {
    const p = F.progress({ count: 0, stars });
    assert.equal(p.level, level);
    assert.ok(p.ratio >= 0 && p.ratio < 1);
  }
  const d = F.snapshot('new-account', []);
  assert.deepEqual(F.progress(d).badges, [false, false, false, false]);
  assert.deepEqual(Object.keys(F.generate(d, options).files), ['fox/profile.svg']);
});
test('northern seasons in UTC at month boundaries', () => {
  assert.deepEqual(
    Array.from({ length: 12 }, (_, m) => F.seasonAt(new Date(Date.UTC(2026, m, 1)))),
    [
      'winter',
      'winter',
      'spring',
      'spring',
      'spring',
      'summer',
      'summer',
      'summer',
      'autumn',
      'autumn',
      'autumn',
      'winter',
    ],
  );
});
test('all 96 pet, season and color combinations render with portable links', () => {
  const set = new Set();
  for (const pet of F.buddies)
    for (const season of F.seasons)
      for (const accent of F.accents) {
        const r = F.generate(data, { pet, season, accent });
        for (const [path, svg] of Object.entries(r.files)) {
          assert.ok(r.text.includes('./' + path));
          assert.match(svg, /^<svg .+<\/svg>$/s);
          assert.doesNotMatch(svg, /undefined|<script|NaN|foreignObject|javascript:|href=/);
          assert.match(svg, /prefers-reduced-motion/);
        }
        set.add(r.files['fox/profile.svg']);
      }
  assert.equal(set.size, 96);
});
test('motion and village can be disabled independently', () => {
  const r = F.generate(data, { ...options, village: false, animate: false, badges: false });
  assert.doesNotMatch(r.files['fox/profile.svg'], /@keyframes|animation:/);
  assert.equal(Object.keys(r.files).length, 1);
  assert.ok(!r.text.includes('home-1'));
});
test('invalid paths and injected configuration are rejected', () => {
  assert.throws(() => F.generate({ ...data, names: ['x"><bad>'] }, options), /repo/);
  assert.throws(() => F.generate(data, { ...options, accent: '" onload="alert(1)' }), /style/);
  assert.throws(() => F.generate({ ...data, count: '<x>' }, options), /data/);
  assert.throws(() => pack.zip({ '../readme': 'no' }), /filename/);
});
test('ZIP has standard CRC and directory signatures', async () => {
  assert.equal(pack.crc32(new TextEncoder().encode('123456789')), 0xcbf43926);
  const buf = Buffer.from(await pack.zip({ 'fox/a.svg': '🦊' }).arrayBuffer());
  assert.equal(buf.readUInt32LE(0), 0x04034b50);
  assert.equal(buf.readUInt32LE(buf.length - 22), 0x06054b50);
  assert.equal(buf.readUInt16LE(buf.length - 12), 1);
});
test('portable updater looks up the chosen account and leaves README alone', async () => {
  const browser = {};
  vm.runInNewContext(fs.readFileSync(__dirname + '/fox.js', 'utf8'), browser);
  const kit = pack.bundle(data, options, browser.FOX_SOURCE);
  const writes = {};
  const env = {
    module: { exports: {} },
    console: { log() {}, error: assert.fail },
    AbortSignal,
    require: (id) => {
      assert.equal(id, 'node:fs');
      return {
        mkdirSync(p) {
          assert.equal(p, 'fox');
        },
        writeFileSync(p, v) {
          writes[p] = v;
        },
      };
    },
    fetch: async (url) => {
      assert.match(url, /users\/test-user\/repos/);
      return { ok: true, json: async () => [row('tiny'), row('big')] };
    },
  };
  await vm.runInNewContext(kit['fox-update.cjs'], env);
  for (const [name, v] of Object.entries(writes)) assert.equal(v, kit[name]);
  assert.equal(Object.keys(writes).length, 4);
  assert.ok(!writes['README.md']);
});

test('the portable updater includes the project license', () => {
  const browser = {};
  vm.runInNewContext(fs.readFileSync(__dirname + '/fox.js', 'utf8'), browser);
  const kit = pack.bundle(data, options, browser.FOX_SOURCE);
  const notice = fs.readFileSync(__dirname + '/LICENSE', 'utf8').replaceAll('\r\n', '\n').trim();
  assert.ok(kit['fox-update.cjs'].startsWith('/*\n' + notice + '\n*/'));
});
