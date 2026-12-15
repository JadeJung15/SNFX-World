'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const aquarium = require('./aquarium.js');
const pet = require('../pet/pet.js');
const serials = (svg) => Array.from(svg.matchAll(/data-fish="(\d+)"/g), (m) => Number(m[1]));

test('one fish per commit with stable identities and exact counts across all tanks', () => {
  for (let n = 0; n <= 144; n++) {
    const { pages, counts } = aquarium.school(n);
    const all = [];
    for (let i = 0; i < pages; i++) {
      const { fish } = aquarium.school(n, i);
      assert.ok(fish.length <= 12);
      all.push(...fish);
    }
    assert.deepEqual(
      all,
      Array.from({ length: n }, (_, i) => n - i),
    );
    assert.equal(
      counts.reduce((a, b) => a + b),
      n,
    );
    assert.equal(counts.filter(Boolean).length, Math.min(8, n));
    counts.forEach((count, i) => assert.equal(count, all.filter((id) => aquarium.kind(id) === i).length));
  }
});
test('a thirteenth fish opens a second tank and older arrivals remain accessible', () => {
  assert.deepEqual(serials(aquarium.scene({ total: 0 })), []);
  assert.deepEqual(serials(aquarium.scene({ total: 1 })), [1]);
  assert.deepEqual(serials(aquarium.scene({ total: 13 })), [13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
  assert.deepEqual(serials(aquarium.scene({ total: 13, page: 1 })), [1]);
  assert.deepEqual(serials(aquarium.scene({ total: 44, page: 999 })), [8, 7, 6, 5, 4, 3, 2, 1]);
  assert.deepEqual(aquarium.school(14, -1), aquarium.school(14));
  const huge = aquarium.school(Number.MAX_SAFE_INTEGER);
  assert.equal(huge.fish.length, 12);
  assert.equal(aquarium.school(huge.total, huge.pages - 1).fish.at(-1), 1);
  assert.ok(aquarium.scene({ total: huge.total }).length < 160000);
});
test('eight silhouettes with alternate colors and no missing pixels', () => {
  const sprites = Array.from({ length: 16 }, (_, i) => aquarium.icon(i + 1));
  assert.equal(new Set(sprites).size, 16);
  for (const svg of sprites) assert.doesNotMatch(svg, /undefined|NaN/);
});
test('each diving buddy and light produces a distinct self-contained SVG with optional motion', () => {
  const scenes = new Set();
  for (const pal of pet.buddies)
    for (const view of Object.keys(aquarium.waters)) {
      const svg = aquarium.scene({ total: 44, pal, view });
      assert.match(svg, /prefers-reduced-motion:no-preference/);
      assert.equal((svg.match(/class="swim"/g) || []).length, 12);
      assert.equal((svg.match(/class="newcomer"/g) || []).length, 1);
      assert.doesNotMatch(svg, /NaN|undefined|<script|href=|foreignObject|onload=|<image/);
      assert.equal((svg.match(/<g[ >]/g) || []).length, (svg.match(/<\/g>/g) || []).length);
      for (const ref of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(svg.includes('id="' + ref[1] + '"'));
      const still = aquarium.scene({ total: 44, pal, view, animated: false });
      assert.doesNotMatch(still, /animation|<style|@keyframes/);
      assert.deepEqual(serials(still), serials(svg));
      scenes.add(svg);
    }
  assert.equal(scenes.size, 12);
  assert.equal(
    fs.readFileSync(path.join(__dirname, '../art/aquarium.svg'), 'utf8'),
    aquarium.scene({ total: 10, pal: 'cat' }),
  );
});
test('invalid inputs are ignored and a cached Pet can still render a tank', () => {
  for (const total of [-1, 1.5, NaN, Infinity, '<script>']) {
    assert.equal(aquarium.scene({ total, view: '__proto__', pal: '</g>', page: 'x' }), aquarium.scene());
  }
  const ctx = { Pet: { ...pet, source: undefined } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'aquarium.js'), 'utf8'), ctx);
  assert.equal(ctx.Aquarium.updater('Sample', {}), null);
  assert.equal(ctx.Aquarium.scene({ total: 44 }), aquarium.scene({ total: 44 }));
});
const settings = { pal: 'rabbit', view: 'night', animated: false };
const previous = aquarium.scene({ ...settings, total: 41 });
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
  await vm.runInNewContext(aquarium.updater('Sample', { ...settings, page: 2 }), context);
  return { writes, exit: context.process.exitCode };
}
const response = { total_count: 42, items: [{ commit: { author: { date: '2026-01-01T00:00:00Z' } } }] };
test('portable updater refreshes the latest tank while preserving the diver, light and motion', async () => {
  assert.deepEqual(await update(response), {
    writes: [[path.join(__dirname, 'snfx-aquarium.svg'), aquarium.scene({ ...settings, total: 42 })]],
    exit: 0,
  });
});
test('malformed account, unrelated file and partial search never result in an update', async () => {
  assert.throws(() => aquarium.updater('../other', settings));
  assert.deepEqual(await update({ ...response, incomplete_results: true }), { writes: [], exit: 1 });
  assert.deepEqual(await update(response, 'unrelated artwork'), { writes: [], exit: 1 });
});
