'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const vm = require('node:vm');
const path = require('node:path');
const Farm = require('./farm.js');
const { farm, care, scene } = Farm;
test('a seed every commit, then sprout, bloom and ripen, including the first harvest', () => {
  assert.deepEqual(farm().found, ['chick']);
  for (let total = 1; total <= 4; total++) {
    const f = farm({ total });
    assert.equal(f.plots[0], total - 1);
    assert.equal(f.plots.filter((n) => n >= 0).length, total);
    assert.equal(f.ripe, total === 4 ? 1 : 0);
  }
  assert.equal(farm({ total: 36 }).picked, 0);
  assert.equal(farm({ total: 37 }).picked, 1);
  assert.deepEqual(farm({ total: 42 }).basket, [1, 1, 1, 1, 1, 1]);
});
test('watering ripens one stage early, picking moves only the oldest ripe item, no duplicate harvest', () => {
  let state = { total: 3 };
  assert.equal(care(state, 'pick'), state);
  state = care(state, 'water');
  assert.equal(care(state, 'water'), state);
  assert.equal(farm(state).ripe, 1);
  state = care(state, 'pick');
  assert.equal(care(state, 'pick'), state);
  assert.equal(farm(state).plots[0], -2);
  assert.equal(farm({ ...state, total: 4 }).watered, false);
  assert.equal(farm({ ...state, total: 37 }).picked, 1);
  assert.equal(farm({ ...state, total: 38 }).picked, 2);
});
test('field accounting is consistent across hundreds of plantings, auto-harvest and manual care', () => {
  let state = {};
  for (let total = 0; total <= 500; total++) {
    state = { ...state, total };
    if (total % 2) state = care(state, 'water');
    if (total % 3) state = care(state, 'pick');
    const f = farm(state);
    assert.equal(f.total, f.picked + f.plots.filter((x) => x >= 0).length);
    assert.equal(f.ripe, f.plots.filter((x) => x === 3).length);
    assert.equal(
      f.picked,
      f.basket.reduce((sum, n) => sum + n, 0),
    );
    assert.deepEqual(farm(Farm.record(state)), f);
  }
  assert.equal(farm({ total: 1000000 }).picked, 999964);
});
test('animals arrive with products, feeding rewards once per commit, a new commit allows feeding again', () => {
  assert.deepEqual(farm({ total: 2 }).pantry, [0, 0, 0]);
  assert.deepEqual(farm({ total: 3 }).pantry, [1, 0, 0]);
  assert.deepEqual(farm({ total: 8 }).pantry, [1, 1, 0]);
  assert.deepEqual(farm({ total: 14 }).pantry, [2, 2, 1]);
  const fed = care({ total: 14 }, 'feed');
  assert.deepEqual(farm(fed).pantry, [3, 3, 2]);
  assert.equal(care(fed, 'feed'), fed);
  assert.deepEqual(farm(care({ ...fed, total: 15 }, 'feed')).pantry, [5, 4, 3]);
  assert.equal(farm(fed).total, 14);
});
test('all 19 journal milestones and five buildings unlock from commits alone', () => {
  assert.equal(new Set(Farm.items).size, 19);
  for (const [i, key] of Farm.items.entries()) {
    const n = Farm.needs[i];
    if (n > 0) assert.ok(!farm({ total: n - 1 }).found.includes(key));
    assert.ok(farm({ total: n }).found.includes(key));
    assert.match(Farm.icon(key), /<path/);
  }
  assert.equal(farm({ total: 24 }).next, Infinity);
  assert.equal(farm({ total: 24 }).found.length, 19);
});
test('all 36 season, time and weather combinations are distinct portable SVGs', () => {
  const seen = new Set();
  for (const season of Farm.seasons)
    for (const time of Farm.times)
      for (const weather of Farm.skies) {
        const svg = scene({ season, time, weather, total: 43 });
        assert.doesNotMatch(svg, /undefined|NaN|<script|<image|<foreignObject|https:\/\//);
        assert.equal((svg.match(/<g[ >]/g) || []).length, (svg.match(/<\/g>/g) || []).length);
        for (const c of ['millWheel', 'sway', 'chickHop', 'produceTrain'])
          assert.ok(svg.includes('class="' + c + '"'));
        assert.match(svg, /prefers-reduced-motion:no-preference/);
        seen.add(createHash('sha256').update(svg).digest('hex'));
      }
  assert.equal(seen.size, 36);
});
test('motion opt-out and rejected scene settings, fixed image size independent of large commit count', () => {
  const still = scene({ animated: false });
  assert.doesNotMatch(still, /<style|@keyframes|animation:/);
  assert.ok(
    scene({ total: -1, time: '<script>', season: '__proto__', weather: 'constructor', animated: false }) ===
      still,
  );
  assert.ok(scene({ total: 8000000 }).length < 450000);
  assert.ok(scene({ total: 43 }) !== scene({ total: 42 }));
});
const settings = {
  season: 'winter',
  time: 'night',
  weather: 'snow',
  animated: false,
  total: 42,
  picked: 12,
  bonus: [1, 1, 1],
  fedAt: 42,
  wateredAt: 42,
};
const previous = scene(settings);
const response = { total_count: 43, items: [{ commit: { author: { date: '2026-01-01T00:00:00Z' } } }] };
async function run(response, prior = previous, blocked = false) {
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
      if (blocked) return { ok: false, status: 403 };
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
  await vm.runInNewContext(Farm.updater('Sample', { ...settings }), ctx);
  return { writes, requests, exit: ctx.process.exitCode };
}

test('personal updater applies a new public commit while keeping harvest and scene choices', async () => {
  const { writes, requests, exit } = await run(response);
  assert.equal(exit, 0);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].credentials, 'omit');
  assert.match(decodeURIComponent(requests[0].url), /search\/commits\?q=author:Sample\+is:public/);
  assert.equal(writes.length, 1);
  assert.equal(writes[0][0], path.join(__dirname, 'snfx-farm.svg'));
  assert.ok(writes[0][1] === scene({ ...settings, total: 43 }));
});
test('invalid names, wrong files, API limits and partial commit counts never overwrite a good farm', async () => {
  assert.throws(() => Farm.updater('../other', settings));
  for (const out of [
    await run(response, 'other'),
    await run(response, previous, true),
    await run({ ...response, incomplete_results: true }),
  ]) {
    assert.equal(out.exit, 1);
    assert.equal(out.writes.length, 0);
  }
});
