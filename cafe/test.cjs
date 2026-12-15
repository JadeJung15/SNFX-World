'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const cafe = require('./cafe.js');
const pet = require('../pet/pet.js');
const seats = (svg) =>
  Array.from(svg.matchAll(/data-guest="(\d+)" data-order="(\d+)"/g), (m) => [Number(m[1]), Number(m[2])]);
test('one guest per public commit, latest three orders stay at the tables', () => {
  let last = [];
  const kinds = new Set();
  for (let n = 0; n <= 150; n++) {
    const { total, guests, unlocked } = cafe.service(n);
    assert.equal(total, n);
    assert.equal(guests.length, Math.min(n, 3));
    assert.deepEqual(guests.slice(1), last.slice(0, 2));
    if (n) {
      const { serial, kind, dish } = guests[0];
      assert.equal(serial, n);
      assert.ok(dish >= 0 && dish < unlocked);
      kinds.add(kind);
      if (n > 1) assert.notEqual(kind, last[0].kind);
    }
    last = guests;
  }
  assert.equal(kinds.size, 8);
  for (const total of [0, 1, 2, 3, 4, 5, 6, 7, 8, 30, 137, Number.MAX_SAFE_INTEGER]) {
    const svg = cafe.scene({ total });
    assert.deepEqual(
      seats(svg),
      cafe.service(total).guests.map((g) => [g.serial, g.dish]),
    );
    assert.ok(svg.length < 160000);
  }
});
test('twelve distinct dishes, each ordered upon unlocking, and six decoration upgrades', () => {
  assert.deepEqual(cafe.recipes, [1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 30]);
  const icons = new Set();
  cafe.recipes.forEach((n, i) => {
    assert.equal(cafe.service(n - 1).unlocked, i);
    assert.equal(cafe.service(n).unlocked, i + 1);
    assert.equal(cafe.service(n).guests[0].dish, i);
    const icon = cafe.icon(i);
    assert.doesNotMatch(icon, /NaN|undefined/);
    icons.add(icon);
  });
  assert.equal(icons.size, 12);
  assert.deepEqual(cafe.upgrades, [1, 3, 5, 10, 20, 30]);
  cafe.upgrades.forEach((n, i) => {
    assert.equal(cafe.service(n - 1).level, i);
    assert.equal(cafe.service(n).level, i + 1);
  });
});
test('only the latest guest receives a selected recipe, with locked and invalid choices ignored', () => {
  const before = cafe.service(20);
  assert.deepEqual(cafe.service(20, 10), before);
  const served = cafe.service(20, 0);
  assert.equal(served.guests[0].dish, 0);
  assert.deepEqual(served.guests.slice(1), before.guests.slice(1));
  assert.notEqual(cafe.scene({ total: 20, special: 0 }), cafe.scene({ total: 20 }));
  for (const special of [-5, 1.5, NaN, '0', '<script>']) assert.deepEqual(cafe.service(20, special), before);
});
test('every light and guest yields a standalone scene with optional animation', () => {
  const variants = new Set();
  for (const view of ['day', 'sunset', 'night']) {
    for (let total = 30; total < 38; total++) {
      const svg = cafe.scene({ total, view });
      assert.match(svg, /prefers-reduced-motion:no-preference/);
      for (const name of ['vapor', 'stir', 'pour', 'taste', 'nibble'])
        assert.ok(svg.includes('class="' + name + '"'));
      assert.doesNotMatch(svg, /undefined|NaN|<script|<image|href=|foreignObject|onload=|url\(/);
      assert.equal((svg.match(/<g[ >]/g) || []).length, (svg.match(/<\/g>/g) || []).length);
      const still = cafe.scene({ total, view, animated: false });
      assert.doesNotMatch(still, /<style|animation|@keyframes/);
      assert.deepEqual(seats(still), seats(svg));
      variants.add(svg.replace(/<title>.*?<\/title>/, '').replace(/data-guest="\d+"/g, ''));
    }
  }
  assert.equal(variants.size, 24);
  assert.equal(
    fs.readFileSync(path.join(__dirname, '../art/cafe.svg'), 'utf8'),
    cafe.scene({ total: 35, special: 11 }),
  );
});
test('all three languages include a name, ingredients and instructions for every recipe', () => {
  const source = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  const labels = vm.runInNewContext(source.slice(0, source.indexOf('const langParam')) + 'labels');
  for (const lang of ['ko', 'en', 'ja']) {
    const t = labels[lang];
    assert.equal(t.recipes.length, cafe.recipes.length);
    assert.equal(t.animals.length, 8);
    assert.equal(t.decor.length, cafe.upgrades.length);
    assert.equal(t.views.length, 3);
    for (const row of t.recipes) assert.ok(row.length === 3 && row.every((text) => text.trim()));
  }
});
test('invalid inputs never appear in the SVG and a cached Pet can still render the café', () => {
  for (const total of [-1, 1.5, NaN, Infinity, '<script>'])
    assert.equal(cafe.scene({ total, view: '__proto__', special: '</svg>' }), cafe.scene());
  const ctx = { Pet: { ...pet, source: undefined } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'cafe.js'), 'utf8'), ctx);
  assert.equal(ctx.Cafe.updater('Sample', {}), null);
  assert.equal(ctx.Cafe.scene({ total: 43 }), cafe.scene({ total: 43 }));
});
const settings = { view: 'night', animated: false };
const previous = cafe.scene({ ...settings, total: 41 });
async function update(response, prior = previous) {
  const writes = [];
  const context = {
    module: { exports: {} },
    __dirname,
    AbortSignal,
    URLSearchParams,
    process: { exitCode: 0 },
    fetch: async (url, opts) => {
      assert.equal(opts.credentials, 'omit');
      assert.match(
        decodeURIComponent(url),
        /^https:\/\/api.github.com\/search\/commits\?q=author:Sample\+is:public/,
      );
      return { ok: true, json: async () => response };
    },
    require: (id) =>
      id === 'node:path'
        ? path
        : {
            lstatSync: () => ({ isFile: () => true, nlink: 1 }),
            readFileSync: () => prior,
            writeFileSync: (file, data) => writes.push([file, data]),
          },
    console: { log() {}, error() {} },
  };
  await vm.runInNewContext(cafe.updater('Sample', { ...settings, special: 0 }), context);
  return { writes, exit: context.process.exitCode };
}
const response = { total_count: 42, items: [{ commit: { author: { date: '2026-01-01T00:00:00Z' } } }] };
test('portable updater refreshes the latest default orders while preserving light and motion', async () => {
  assert.deepEqual(await update(response), {
    writes: [[path.join(__dirname, 'snfx-cafe.svg'), cafe.scene({ ...settings, total: 42 })]],
    exit: 0,
  });
});
test('malformed account, unrelated file and partial search never result in an update', async () => {
  assert.throws(() => cafe.updater('../other', settings));
  assert.deepEqual(await update({ ...response, incomplete_results: true }), { writes: [], exit: 1 });
  assert.deepEqual(await update(response, 'unrelated artwork'), { writes: [], exit: 1 });
});
