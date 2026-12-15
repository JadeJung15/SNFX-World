'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const { createHash } = require('node:crypto');
const train = require('./train.js');
const pet = require('../pet/pet.js');
const repos = ['Meow-Station', 'Bori_Box', 'snfx.world'];
test('each public commit adds ten kilometers, a new station and eventually a full loop', () => {
  const limits = [1, 3, 5, 8, 12, 16, 21, 27, 34];
  assert.deepEqual(
    train.stops.map((s) => s.km),
    limits.map((n) => n * 10),
  );
  for (let total = 0; total <= 170; total++) {
    const j = train.journey({ total, repos });
    assert.equal(j.km, total * 10);
    assert.equal(j.unlocked, limits.filter((n) => n <= total).length);
    assert.equal(j.next?.km, limits[j.unlocked] ? limits[j.unlocked] * 10 : undefined);
    assert.equal(j.region, total < 35 ? Math.max(0, j.unlocked - 1) : (total - 35) % 9);
    assert.equal(j.station, repos[Math.max(0, total - 1) % 3]);
    assert.equal(j.serial, total);
  }
  assert.doesNotMatch(train.scene({ total: 0 }), /<style/);
});
test('revisit any past leg and keep the full collection, including all special stops', () => {
  const total = 108;
  for (let leg = 1; leg <= total; leg++) {
    const j = train.journey({ total, repos, leg });
    const snapshot = train.journey({ total: leg, repos });
    assert.equal(j.region, snapshot.region);
    assert.equal(j.station, snapshot.station);
    assert.equal(j.km, 1080);
    assert.equal(j.unlocked, 9);
  }
  assert.deepEqual(
    train.stops.filter((s) => s.link).map((s) => s.link),
    ['Garden', 'Aquarium', 'Cafe'],
  );
  for (const s of train.stops) {
    if (s.link) assert.ok(fs.existsSync(path.join(__dirname, '..', s.link.toLowerCase(), 'index.html')));
    const leg = s.km / 10;
    assert.ok(train.scene({ total, leg, repos }) === train.scene({ total: leg, repos }));
  }
  assert.equal(train.journey({ total: 2, leg: 3 }).serial, 2);
});
test('station names are safe, abbreviated on the sign, and fall back without public repositories', () => {
  const total = 6;
  assert.equal(train.journey({ total }).station, 'Sakura');
  const long = 'long-station-'.repeat(7);
  const svg = train.scene({ total, repos: [long] });
  assert.ok(svg.includes(long));
  assert.ok(svg.includes(long.slice(0, 13) + '...'));
  const invalid = ['<script>', '..', '.', 'a&b', '/tmp', 'a'.repeat(101), null, {}];
  assert.ok(
    train.scene({ total, repos: invalid, color: '__proto__', view: 'constructor', leg: 999 }) ===
      train.scene({ total }),
  );
  for (const n of [-1, 1.4, Infinity, '0', NaN])
    assert.deepEqual(train.journey({ total: n }), train.journey());
  assert.equal(train.journey({ total: 7, repos: [...repos, 'a', 'b', 'c', 'd'] }).repo, repos[0]);
});
test('all 108 landscapes, lights and paints are distinct self-contained SVGs', () => {
  const images = new Set(),
    stamps = new Set();
  train.stops.forEach((s, i) => {
    stamps.add(train.stamp(i));
    for (const view of Object.keys(train.views))
      for (const color of Object.keys(train.colors)) {
        const opts = { total: s.km / 10, view, color, repos },
          svg = train.scene(opts);
        assert.match(svg, /prefers-reduced-motion:no-preference/);
        for (const name of [
          'wheel',
          'driver',
          'rod',
          'windowTrees',
          'clouds',
          'hills',
          'sleepers',
          'verge',
          'puff steam0',
        ])
          assert.ok(svg.includes('class="' + name + '"'));
        assert.equal((svg.match(/<g[ >]/g) || []).length, (svg.match(/<\/g>/g) || []).length);
        assert.doesNotMatch(svg, /NaN|undefined|<script|href=|foreignObject|onload=|<image|https:/);
        assert.doesNotMatch(train.scene({ ...opts, animated: false }), /animation|@keyframes|<style/);
        images.add(
          createHash('sha256')
            .update(svg.replace(/<title>.*?<\/title>/, ''))
            .digest('hex'),
        );
      }
  });
  assert.equal(images.size, 108);
  assert.equal(stamps.size, 9);
  assert.equal(
    fs.readFileSync(path.join(__dirname, '../art/train.svg'), 'utf8'),
    train.scene({ total: 5, repos: ['SNFX-World'] }),
  );
});
test('each locale labels every souvenir, destination, color and light', () => {
  const source = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  const labels = vm.runInNewContext(source.slice(0, source.indexOf('const langParam')) + 'labels');
  for (const key of ['ko', 'en', 'ja']) {
    const l = labels[key];
    for (const id of ['places', 'gifts']) assert.equal(new Set(l[id]).size, 9);
    assert.equal(l.colors.length, 4);
    assert.equal(l.views.length, 3);
    for (const [, id] of fs
      .readFileSync(path.join(__dirname, 'index.html'), 'utf8')
      .matchAll(/data-i="(\w+)"/g))
      assert.ok(l[id], id);
  }
});
const settings = { view: 'night', color: 'violet', animated: false };
const previous = train.scene({ ...settings, total: 20 });
const response = { total_count: 42, items: [{ commit: { author: { date: '2026-01-01T00:00:00Z' } } }] };
const projects = [
  { name: 'forked', fork: true },
  { name: 'private', private: true },
  { name: 'archived', archived: true },
  { name: 'internal', visibility: 'internal' },
  ...repos.map((name) => ({ name })),
].map((r) => ({ ...r, owner: { login: 'Sample' } }));
async function run(response, prior = previous, rows = projects) {
  const writes = [],
    requests = [];
  const ctx = {
    module: { exports: {} },
    __dirname,
    URLSearchParams,
    AbortSignal,
    process: { exitCode: 0 },
    console: { log() {}, error() {} },
    fetch: async (url, options) => {
      requests.push({ url, credentials: options.credentials });
      if (url.startsWith('https://api.github.com/users/Sample/repos?')) {
        if (rows === null) return { ok: false, status: 403 };
        return { ok: true, json: async () => rows };
      }
      if (url.includes('search/commits?')) return { ok: true, json: async () => response };
      throw Error('unexpected request');
    },
    require: (id) =>
      id === 'node:path'
        ? path
        : {
            lstatSync: () => ({ isFile: () => true, nlink: 1 }),
            readFileSync: () => prior,
            writeFileSync: (file, data) => writes.push([file, data]),
          },
  };
  await vm.runInNewContext(train.updater('Sample', { ...settings, leg: 3 }), ctx);
  return { writes, requests, exit: ctx.process.exitCode };
}
test('updater uses only public data, selects the latest leg and keeps paint, light and motion', async () => {
  const { requests, writes, exit } = await run(response);
  assert.equal(exit, 0);
  assert.equal(requests.length, 2);
  for (const r of requests) assert.equal(r.credentials, 'omit');
  assert.match(
    decodeURIComponent(requests[0].url),
    /^https:\/\/api.github.com\/search\/commits\?q=author:Sample\+is:public/,
  );
  assert.match(requests[1].url, /type=owner&sort=pushed&direction=desc&per_page=100/);
  assert.equal(writes.length, 1);
  assert.equal(writes[0][0], path.join(__dirname, 'snfx-train.svg'));
  assert.ok(writes[0][1] === train.scene({ ...settings, total: 42, repos }));
  assert.ok((await run(response, previous, [])).writes[0][1] === train.scene({ ...settings, total: 42 }));
});
test('no write after a partial search, rate limit, wrong output file or invalid name', async () => {
  assert.throws(() => train.updater('../other', settings));
  for (const result of [
    await run({ ...response, incomplete_results: true }),
    await run(response, 'unrelated'),
    await run(response, previous, null),
  ]) {
    assert.equal(result.exit, 1);
    assert.equal(result.writes.length, 0);
  }
});
test('an older Pet script can still render a train without shipping an incomplete updater', () => {
  const ctx = { Pet: { ...pet, source: undefined } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'train.js'), 'utf8'), ctx);
  assert.equal(ctx.Train.updater('Sample', {}), null);
  assert.ok(ctx.Train.scene({ total: 22 }) === train.scene({ total: 22 }));
});
