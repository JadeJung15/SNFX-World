'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const { createHash } = require('node:crypto');
const sky = require('./sky.js');
const pet = require('../pet/pet.js');

const names = ['Meow-Station', 'Bori_Box', 'snfx.world', 'stars', 'star_5'];
const repos = names.map((name, i) => ({ name, stars: i }));
test('all discoveries from public commits alone, from a crescent to the wish star', () => {
  const order = [0, 1, 3, 4, 7, 9, 12, 16, 25];
  for (let n = 0; n <= 26; n++) {
    const chart = sky.chart({ total: n });
    assert.equal(chart.stars, 0);
    assert.equal(chart.next, order.find((k) => k > n) ?? Infinity);
    assert.equal(chart.found.filter(Boolean).length, order.filter((k) => k <= n).length);
    assert.equal(
      (sky.scene({ total: n }).match(/data-sign=/g) || []).length,
      [1, 4, 9, 16].filter((k) => k <= n).length,
    );
  }
  assert.ok(sky.scene({ total: 26 }) !== sky.scene({ total: 25 }));
  assert.ok(sky.scene({ total: 13000 }).length < 500000);
});
test('sky pages, empty accounts and repeated slots never inflate stargazer counts', () => {
  assert.deepEqual(sky.chart({}).slots, [null, null, null, null]);
  const field = sky.chart({ repos });
  assert.equal(field.pages, 2);
  assert.equal(field.stars, 10);
  assert.deepEqual(field.slots, repos.slice(0, 4));
  assert.deepEqual(sky.chart({ repos, page: 1 }).slots, Array(4).fill(repos[4]));
  assert.equal(sky.chart({ repos, page: 22 }).page, 1);
  assert.equal(sky.chart({ repos: Array.from({ length: 110 }, (_, i) => ({ name: 'A' + i })) }).pages, 25);
  assert.equal(sky.chart({ total: -1 }).total, 0);
  assert.ok(sky.scene({ repos, page: 1 }).includes('star_5 · 4 stars'));
});
test('only the corresponding sign brightens, including the zero-commit cluster', () => {
  assert.equal(sky.light(0), 0);
  assert.ok(sky.light(1) > 0 && sky.light(30) > sky.light(1) && sky.light(100000) > sky.light(30));
  for (const total of [0, 42]) {
    const effects = (stars) =>
      sky
        .scene({ repos: [{ name: 'A', stars }, ...repos], total })
        .split('<g data-sign=')
        .slice(1)
        .map((part) => part.replace(/<title>.*?<\/title>/, ''));
    const a = effects(0),
      b = effects(90);
    assert.equal(a.length, 4);
    assert.ok(a[0] !== b[0]);
    assert.ok(a.slice(1).join() === b.slice(1).join());
  }
});
test('four distinct standalone skies, motion opt-out, icons and no untrusted markup', () => {
  const variants = new Set();
  for (const view of Object.keys(sky.views)) {
    const svg = sky.scene({ view, total: 25, repos });
    assert.match(svg, /prefers-reduced-motion:no-preference/);
    assert.match(svg, /class="localTrain"/);
    assert.doesNotMatch(svg, /NaN|undefined|<script|<image|<foreignObject|https:\/\//);
    assert.equal((svg.match(/<g[ >]/g) || []).length, (svg.match(/<\/g>/g) || []).length);
    variants.add(createHash('sha256').update(svg).digest('hex'));
  }
  assert.equal(variants.size, 4);
  for (let i = 0; i < 9; i++) assert.doesNotMatch(sky.icon(i), /undefined|NaN/);
  const still = sky.scene({
    total: 25,
    view: '__proto__',
    animated: false,
    repos: [{ name: '<script>' }, { name: '..' }, { name: 'ok', description: '<image>' }],
  });
  assert.doesNotMatch(still, /<style|<script|<image|NaN|undefined/);
  assert.ok(still === sky.scene({ view: 'galaxy', total: 25, animated: false, repos: [{ name: 'ok' }] }));
});
const settings = { view: 'aurora', page: 1, animated: false };
const previous = sky.scene({ ...settings, total: 14 });
const response = { total_count: 42, items: [{ commit: { author: { date: '2026-01-01T00:00:00Z' } } }] };
const projects = [
  { name: 'private', private: true },
  { name: 'secret', visibility: 'internal' },
  { name: 'wrong', owner: { login: 'SomeoneElse' } },
  { name: '../bad' },
  ...repos.map(({ name, stars }) => ({
    name,
    stargazers_count: stars,
    language: 'JavaScript',
    description: 'Look\nhere',
  })),
  { name: names[0], stargazers_count: 200 },
].map((row) => ({ owner: { login: 'Sample' }, private: false, ...row }));
test('lookup filters other owners, non-public repositories, duplicates and unsafe names', async () => {
  const got = await sky.lookup('Sample', undefined, async (url) => ({
    ok: true,
    json: async () => (url.includes('search/commits') ? response : projects),
  }));
  assert.equal(got.total, 42);
  assert.deepEqual(
    got.repos,
    repos.map((x) => ({ ...x, language: 'JavaScript', description: 'Look here' })),
  );
});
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
  await vm.runInNewContext(sky.updater('Sample', { ...settings }), ctx);
  return { writes, requests, exit: ctx.process.exitCode };
}
test('updater uses only public data, keeps the selected sky, page and motion', async () => {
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
  assert.equal(writes[0][0], path.join(__dirname, 'snfx-sky.svg'));
  assert.ok(writes[0][1] === sky.scene({ ...settings, total: 42, repos }));
  assert.ok((await run(response, previous, [])).writes[0][1] === sky.scene({ ...settings, total: 42 }));
});
test('no write after a partial search, rate limit, wrong output file or invalid name', async () => {
  assert.throws(() => sky.updater('../other', settings));
  for (const result of [
    await run({ ...response, incomplete_results: true }),
    await run(response, 'unrelated'),
    await run(response, previous, null),
  ]) {
    assert.equal(result.exit, 1);
    assert.equal(result.writes.length, 0);
  }
});
test('an older Pet script can still render a sky without shipping an incomplete updater', () => {
  const ctx = { Pet: { ...pet, source: undefined } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'sky.js'), 'utf8'), ctx);
  assert.equal(ctx.Sky.updater('Sample', {}), null);
  assert.ok(ctx.Sky.scene({ total: 22 }) === sky.scene({ total: 22 }));
});
