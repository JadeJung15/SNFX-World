'use strict';
const test = require('node:test'),
  assert = require('node:assert/strict');
const T = require('./town.js'),
  L = require('./life.js'),
  V = require('./tiles.js'),
  G = require('./growth.js'),
  card = require('./postcard.js');
function storage() {
  const map = new Map();
  return { map, getItem: (k) => map.get(k), setItem: (k, v) => map.set(k, v) };
}
function full() {
  const layout = [];
  for (let y = 72; y < 740; y += 8)
    for (let x = 56; x < 1100; x += 8) {
      const p = { i: layout.length, x, y, r: layout.length % 4 };
      if (L.fits(p, layout)) layout.push(p);
      if (layout.length === 60) return layout;
    }
  return layout;
}
const bench = { i: 0, x: 328, y: 392, r: 1 },
  statue = { i: 57, x: 608, y: 448, r: 0 };
test('60 keepsakes have unique art, positive pixel rectangles, labels in all languages and four orientations', () => {
  const set = new Set();
  for (let i = 0; i < 60; i++) {
    for (const lang of ['ko', 'en', 'ja']) assert.ok(V.names(i, lang));
    for (let r = 0; r < 4; r++) {
      const rects = V.tile(i, r);
      assert.ok(rects.length >= 5);
      for (const [x, y, w, h, c] of rects) {
        assert.ok(
          Number.isFinite(x + y) && w > 0 && h > 0 && /^#[0-9a-f]{6}$/i.test(c),
          i + ' ' + [x, y, w, h, c],
        );
      }
    }
    assert.notEqual(V.svg(i, 0), V.svg(i, 1));
    set.add(V.svg(i, 0));
  }
  assert.equal(set.size, 60);
});
test('Every gift can be unlocked through commits and friendship without stars', () => {
  const s = L.fresh('paw');
  assert.equal(L.count(s), 10);
  s.best = G.progress({ ...G.demo(0), total: 400 }).xp;
  assert.equal(L.count(s), 56);
  s.harvest = 2;
  for (const id of L.ids)
    for (const action of ['hello', 'talk', 'walk', ...L.stops]) L.meet(s, id, action, 20261216, 400);
  assert.equal(L.count(s), 60);
  assert.deepEqual(s.mem, [1023, 1023, 1023, 1023]);
  assert.ok(s.hearts.every((n) => L.level(n) === 5));
});
test('Same friend and activity earn once locally per day across loads, with a favorite bonus and no time decay', () => {
  const db = storage(),
    vault = L.vault('~', db),
    s = vault.load();
  assert.equal(L.meet(s, 'cat', 'garden', 20261216, 10), 4);
  assert.equal(L.meet(s, 'puppy', 'garden', 20261216, 10), 2);
  assert.equal(L.meet(s, 'cat', 'cafe', 20261216, 10), 2);
  assert.equal(L.meet(s, 'cat', 'bad'), 0);
  vault.save(s);
  const other = L.vault('~', db).load();
  assert.equal(L.meet(other, 'cat', 'garden', 20261216, 10), 0);
  assert.equal(L.meet(other, 'cat', 'garden', 20261215, 10), 0);
  assert.equal(other.hearts[1], 6);
  assert.equal(L.meet(other, 'cat', 'garden', 20280220, 10), 4);
  assert.equal(other.hearts[1], 10);
});
test('Favorite gifts require real scene milestones and use the earned crop or recipe', () => {
  const s = L.fresh('~');
  assert.equal(L.meet(s, 'fox', 'cafe', L.day(), 1), 0);
  assert.equal(L.gift('cafe', 0, 2, 0), 'cookie');
  assert.equal(L.meet(s, 'fox', 'cafe', L.day(), 4), 4);
  assert.equal(L.meet(s, 'puppy', 'cafe', L.day(), 2), 4);
  assert.equal(L.meet(s, 'cat', 'garden', L.day(), 0), 0);
  assert.equal(L.meet(s, 'rabbit', 'farm', L.day(), 40), 0);
  assert.equal(L.gift('farm', 2, 40, 1), 'berry');
  s.harvest = 2;
  assert.equal(L.meet(s, 'rabbit', 'farm', L.day(), 40), 4);
});
test('Shared layout is bounded, exact and independent from friendship data and owner credentials', () => {
  const layout = full();
  assert.equal(layout.length, 60);
  const code = L.pack(layout);
  assert.equal(code.length, 240);
  assert.deepEqual(L.unpack(code), layout);
  for (const bad of ['####', '0', '____', code + code, code.slice(0, 4).repeat(2)])
    assert.deepEqual(L.unpack(bad), []);
  const q = '?visit=&town=Rose&preview=42&plan=' + code;
  const visit = G.context(G.link(q, 'ja'));
  assert.ok(visit.guest);
  assert.equal(visit.plan, code);
  assert.equal(visit.sample, 42);
  assert.equal(G.entry('train', q, storage()).total, 42);
  assert.equal(G.context('?world=Paw&plan=' + code).plan, '');
  assert.equal(G.context('?visit=Paw&preview=42').sample, null);
  assert.equal(G.context('?visit=Paw&plan=' + code + code).plan, '');
  assert.equal(G.context('?visit=Paw&plan=' + code).plan, code);
});
test('Preview rejects doors, reserved paths, terrain, water, overlaps, player and NPC feet', () => {
  assert.ok(L.fits(bench));
  assert.ok(L.fits(statue, [bench]));
  assert.ok(!L.fits(bench, [{ ...bench, i: 2 }]));
  assert.ok(!L.fits(bench, [], [bench]));
  assert.ok(!L.fits({ ...bench, x: 784, y: 224 }));
  assert.ok(!L.fits({ ...bench, x: 584, y: 400 }));
  for (const a of T.places)
    for (let r = 0; r < 4; r++) {
      assert.ok(!L.fits({ ...bench, r, x: Math.round(a.x / 8) * 8, y: Math.round(a.door.y / 8) * 8 }));
    }
  for (const [x, y, X, Y] of T.roads)
    assert.ok(!L.fits({ ...bench, x: Math.round((x + X) / 16) * 8, y: Math.round((y + Y) / 16) * 8 }));
});
test('Real collision grid blocks a placed object, undo reopens it and redo restores it', () => {
  const h = L.history([]);
  assert.ok(h.change([bench]));
  assert.equal(h.change([bench]), false);
  assert.equal(h.change([bench, bench]), false);
  try {
    T.decorate(h.get().map(L.footprint));
    assert.equal(T.free(328, 392), false);
    const hero = T.actor('fox', { x: 304, y: 392 });
    for (let j = 0; j < 8; j++) T.advance(hero, 0.08, 1, 0, true);
    assert.ok(hero.x < 320);
    assert.ok(h.undo());
    T.decorate(h.get().map(L.footprint));
    assert.ok(T.free(328, 392));
    assert.ok(h.redo());
    assert.deepEqual(h.get(), [bench]);
    assert.ok(h.undo());
    assert.ok(h.change([statue]));
    assert.ok(!h.redo());
  } finally {
    T.decorate([]);
  }
});
test('A full 60-piece village has no isolated walkable pixels, and all nine doors remain reachable', () => {
  const layout = full();
  try {
    T.decorate(layout.map(L.footprint));
    const seen = new Uint8Array(T.W * T.H),
      q = new Uint32Array(seen.length);
    let start = 0,
      end = 0;
    q[end++] = T.home.y * T.W + T.home.x;
    seen[q[0]] = 1;
    while (start < end) {
      const n = q[start++];
      for (const j of [n + 1, n - 1, n + T.W, n - T.W])
        if (!seen[j] && T.free(j % T.W, Math.floor(j / T.W))) {
          q[end++] = j;
          seen[j] = 1;
        }
    }
    for (let y = 48; y < 758; y++)
      for (let x = 26; x < T.W - 26; x++)
        if (T.free(x, y) && !seen[y * T.W + x]) assert.fail('isolated ' + [x, y]);
    for (const { door } of T.places) assert.deepEqual(T.route(T.home, door).at(-1), door);
  } finally {
    T.decorate([]);
  }
});
test('Backup recovery rejects oversized, invalid, locked or foreign layouts and keeps 2.0 and 2.1 records', () => {
  const db = storage(),
    v = L.vault('paw', db),
    s = v.load();
  db.setItem('snfx-world:v2', 'old');
  db.setItem('snfx-world:2.1:home:active', 'paw');
  s.layout = [bench];
  v.save(s);
  const raw = JSON.stringify(s);
  for (const bad of [
    '{}',
    'null',
    raw.repeat(200),
    JSON.stringify({ ...s, owner: '~' }),
    JSON.stringify({ ...s, layout: [statue] }),
    JSON.stringify({ ...s, layout: [{ ...bench, y: -8 }] }),
  ])
    assert.equal(v.restore(bad), null);
  s.layout = [];
  v.save(s);
  db.setItem('snfx-world:2.2:paw', 'bad json');
  assert.deepEqual(v.load().layout, [bench]);
  assert.ok(v.recovered());
  assert.equal(L.vault('~', db).load().layout.length, 0);
  const now = v.load();
  L.meet(now, 'cat', 'garden', L.day(), 1);
  now.layout = [];
  v.save(now);
  const restored = v.restore(raw);
  assert.deepEqual(restored.layout, [bench]);
  assert.equal(restored.hearts[1], 4);
  assert.equal(L.meet(restored, 'cat', 'garden', L.day(), 1), 0);
  assert.equal(db.getItem('snfx-world:v2'), 'old');
  assert.equal(db.getItem('snfx-world:2.1:home:active'), 'paw');
});
test('Blocked storage keeps session progress in memory and reports the failure', () => {
  const v = L.vault('~', {
    getItem() {
      throw Error();
    },
    setItem() {
      throw Error();
    },
  });
  const s = v.load();
  s.layout = [bench];
  assert.equal(v.save(s), false);
  assert.ok(!v.durable());
  assert.deepEqual(v.load().layout, [bench]);
});
test('Portable postcard contains placed tiles and all pets without active or remote content', () => {
  const p = { ...G.progress(G.demo()), name: '<A>', source: 'Demo', layout: full(), bonds: [1, 2, 3, 5] };
  const svg = card(p);
  assert.equal((svg.match(/id="decor-/g) || []).length, 60);
  assert.ok(svg.includes('&lt;A&gt;'));
  assert.doesNotMatch(svg, /<script|<image|onload=|https?:\/\/github/i);
  for (const id of L.ids) assert.ok(svg.includes('id="' + id + '"'));
  assert.notEqual(svg, card({ ...p, bonds: [] }));
  assert.notEqual(svg, card({ ...p, layout: [] }));
});
