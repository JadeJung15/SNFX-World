'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const garden = require('./garden.js');

test('an older cached Pet script still allows a standalone garden export', () => {
  const context = { Pet: { ...require('../pet/pet.js'), source: undefined } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'garden.js'), 'utf8'), context);
  assert.equal(context.Garden.updater('Sample', {}), null);
  assert.equal(context.Garden.scene({ total: 42 }), garden.scene({ total: 42 }));
});

test('each commit grows exactly one new flower, with a rolling view of the last 24', () => {
  for (const n of [...Array.from({ length: 100 }, (_, i) => i + 1), 1240, 1000000, Number.MAX_SAFE_INTEGER]) {
    const next = garden.growth(n).flowers;
    const previous = garden.growth(n - 1).flowers;
    assert.deepEqual(
      next.filter((f, i) => previous[i] !== f),
      [n],
    );
    assert.deepEqual(
      next.filter(Boolean).sort((a, b) => b - a),
      Array.from({ length: Math.min(n, 24) }, (_, i) => n - i),
    );
  }
  const visible = (n) => garden.scene({ total: n, animated: false }).replace(/<title>.*?<\/title>/, '');
  assert.notEqual(visible(0), visible(1));
  assert.notEqual(visible(24), visible(25));
  assert.notEqual(visible(24), visible(48));
  assert.notEqual(visible(2000), visible(2001));
});
test('each visiting pal appears exactly at its milestone and stays visible', () => {
  const keys = ['fox', 'cat', 'rabbit', 'puppy'];
  for (const [i, n] of [1, 5, 10, 20].entries()) {
    assert.deepEqual(garden.growth(n - 1).visitors, keys.slice(0, i));
    assert.deepEqual(garden.growth(n).visitors, keys.slice(0, i + 1));
    assert.ok(!garden.scene({ total: n - 1 }).includes('class="pal ' + keys[i] + '"'));
    assert.ok(garden.scene({ total: n }).includes('class="pal ' + keys[i] + '"'));
  }
  assert.deepEqual(garden.growth(5000).visitors, keys);
});
test('all 16 garden styles are distinct, standalone and motion aware', () => {
  const variants = new Set();
  for (const mix of garden.mixes)
    for (const view of garden.views) {
      const svg = garden.scene({ total: 42, view, mix });
      assert.match(svg, /prefers-reduced-motion:no-preference/);
      assert.doesNotMatch(svg, /NaN|undefined|<script|href=|foreignObject|onload=|<image/);
      assert.equal((svg.match(/<g[ >]/g) || []).length, (svg.match(/<\/g>/g) || []).length);
      assert.ok(svg.length < 250000);
      for (const ref of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(svg.includes('id="' + ref[1] + '"'));
      variants.add(svg);
    }
  assert.equal(variants.size, 16);
  for (const total of [NaN, Infinity, -1, 1.5, '<img>']) {
    const image = garden.scene({ total, view: 'constructor', mix: '__proto__', animated: false });
    assert.equal(image, garden.scene({ total: 0, animated: false }));
    assert.doesNotMatch(image, /<style|<script|@keyframes/);
  }
  assert.equal(
    fs.readFileSync(path.join(__dirname, '../art/garden.svg'), 'utf8'),
    garden.scene({ total: 24 }),
  );
});

const settings = { mix: 'lilac', view: 'night', animated: false };
const previous = garden.scene({ ...settings, total: 41 });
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
  await vm.runInNewContext(garden.updater('Sample', settings), context);
  return { writes, exit: context.process.exitCode };
}
const response = { total_count: 42, items: [{ commit: { author: { date: '2026-01-01T00:00:00Z' } } }] };
test('portable updater only replaces its own SVG, preserving the selected palette and motion', async () => {
  assert.deepEqual(await update(response), {
    writes: [[path.join(__dirname, 'snfx-garden.svg'), garden.scene({ ...settings, total: 42 })]],
    exit: 0,
  });
});
test('malformed account, unrelated file and partial search never result in an update', async () => {
  assert.throws(() => garden.updater('../other', settings));
  assert.deepEqual(await update({ ...response, incomplete_results: true }), { writes: [], exit: 1 });
  assert.deepEqual(await update(response, 'unrelated artwork'), { writes: [], exit: 1 });
});
