'use strict';
const { test } = require('node:test'),
  assert = require('node:assert/strict');
const V = require('./voyage'),
  M = require('./isles'),
  A = require('./voyage-art'),
  D = require('./atlas'),
  I = require('./interior'),
  F = require('./field'),
  C = require('./catalog'),
  P = require('./play'),
  L = require('./life'),
  T = require('./town'),
  World = require('./growth'),
  Fair = require('./fair'),
  card = require('./postcard');
const noon = { season: 'spring', time: 'day', weather: 'clear' };
const trip = (s, action, friend = 1, rev = s.rev) => F.trade(s, rev, 'voyage', { i: 0, friend, action });
function run(s, action, friend) {
  const r = trip(s, action, friend);
  assert.ok(r, JSON.stringify(action));
  assert.equal(r.next.rev, s.rev + 1);
  assert.equal(F.net(r.next) - F.net(s), r.coins);
  return r.next;
}
const land = (z = 0) => run(F.fresh(), { op: 'visit', z });
const caught = (i = 0) => ({ op: 'record', i, z: V.origin(i), state: noon, variant: 0, mm: 64 });
function legacy(s, i) {
  const r = F.trade(s, s.rev, i < 64 ? 'catch' : 'gather', { i, zone: C.zone(i), mm: 100, friend: 1 });
  assert.ok(r);
  return r.next;
}
test('Harbor, museum and 19 previous entrances are reachable and keep their destinations', () => {
  for (const a of [...T.piers, ...T.places, ...T.street, ...T.trails]) {
    assert.equal(T.entrance(a.door), a);
    assert.ok(T.free(a.door.x, a.door.y));
    assert.deepEqual(T.route(T.home, a.door).at(-1), a.door);
  }
});
test('120 species, 36 finds and 24 local recipes have distinct translated names and original sprites', () => {
  assert.equal(V.species.length, 120);
  const ids = V.items.slice(0, 180);
  for (const lang of ['ko', 'ja', 'en']) {
    const names = ids.map((i) => D.name(i, lang));
    assert.equal(new Set(names).size, 180);
    assert.ok(names.every((s) => s && !/undefined|NaN|\|/.test(s)));
    for (const text of [...D.places, ...D.when, ...D.lore]) assert.ok(C.tr(text, lang));
  }
  assert.equal(new Set(ids.map((i) => JSON.stringify(A.icon(i)))).size, 180);
  assert.deepEqual(
    V.halls.map((h) => h.length),
    [48, 36, 88, 32, 6, 6, 24],
  );
});
test('Paths to each habitat are physically walkable, gates are reciprocal and rocks and water stop motion', () => {
  const reach = new Set([6]);
  for (const z of V.zones) {
    const before = M.build(z, V.fresh(), noon);
    assert.equal(M.route(before, M.start, M.center(23, 3)).length, 0);
    for (const a of before.points.filter((a) => a.type === 'gate')) {
      const other = M.build(a.i, V.fresh(), noon);
      assert.ok(other.points.some((b) => b.type === 'gate' && b.i === z));
      if (reach.has(z)) reach.add(a.i);
    }
    for (const n of [2, 4]) {
      const index = before.cells.findIndex(
        (v, k) => v === n && M.walkable(before, (k % 33) - 1, Math.floor(k / 33)),
      );
      if (index < 0) continue;
      const p = M.center((index % 33) - 1, Math.floor(index / 33)),
        tile = M.tile(p);
      M.move(before, p, 80, 0);
      assert.deepEqual(M.tile(p), tile);
    }
    for (const time of ['day', 'sunset', 'night']) {
      const map = M.build(
        z,
        { ...V.fresh(), seals: 4095 },
        { time, weather: 'rain', season: V.seasons[z % 4] },
      );
      for (const a of map.points) {
        const p = M.start.slice(),
          path = M.route(map, p, a.p);
        assert.ok(path.length);
        for (const q of path) M.move(map, p, q[0] - p[0], q[1] - p[1]);
        assert.ok(M.distance(p, a.p) < 0.01);
      }
    }
  }
  assert.equal(reach.size, 6);
});
test('A landing earns friendship once per friend. Seals, secrets and reward chests are single-use', () => {
  for (const z of V.zones) {
    let s = land(z);
    assert.equal(trip(s, { op: 'visit', z }).points, 0);
    assert.equal(trip(s, { op: 'visit', z }, 2).points, 1);
    assert.equal(trip(s, { op: 'unlock', z, answer: [0, 0, 0] }), null);
    assert.equal(trip(s, { op: 'chest', z }), null);
    assert.equal(trip(s, caught(z * 10 + 9)), null);
    s = run(s, { op: 'unlock', z, answer: V.code(z) });
    assert.equal(trip(s, { op: 'unlock', z, answer: V.code(z) }), null);
    s = run(s, { op: 'chest', z });
    assert.equal(trip(s, { op: 'chest', z }), null);
    assert.equal(F.net(s), 5);
    s = run(s, { op: 'sell', i: 122 + 3 * z });
    assert.equal(trip(s, { op: 'sell', i: 122 + 3 * z }), null);
    s = run(s, { op: 'find', i: 122 + 3 * z, z });
    assert.equal(V.qty(s.voyage, 122 + 3 * z), 1);
  }
});
test('All 240 displays can be filled, including 2.5 fish and ore. Every specimen has one destination', () => {
  let s = F.fresh();
  for (const z of V.zones) {
    for (const a of [
      { op: 'visit', z },
      { op: 'unlock', z, answer: V.code(z) },
      { op: 'chest', z },
      { op: 'find', z, i: 120 + z * 3 },
      { op: 'find', z, i: 121 + z * 3 },
    ])
      s = run(s, a);
    for (let i = z * 10; i < z * 10 + 10; i++) {
      const state = { season: V.seasons[z % 4], time: i % 10 === 4 ? 'day' : 'night', weather: 'rain' };
      const map = M.build(z, s.voyage, state);
      assert.ok(map.points.some((a) => a.type === 'species' && a.i === i));
      s = run(s, {
        ...caught(i),
        state,
        ...V.measure(i, 1, () => 0.04),
        photo: V.category(i) === 1 ? null : [0, z % 4, state.time === 'day' ? 0 : 2, 1, 3],
      });
    }
    assert.equal(V.full(s.voyage, z), 100);
  }
  assert.equal(V.count(s.voyage), 120);
  assert.equal(V.reward(s.voyage), 12 * 5 + 25);
  for (const [h, ids] of V.halls.entries()) {
    for (const i of ids) {
      if (i >= 180) s = legacy(s, V.old(i));
      const op = { op: 'donate', i };
      s = run(s, op);
      assert.equal(trip(s, op), null);
      assert.equal(V.available(s, i, F.bag), 0);
      assert.equal(trip(s, { op: 'sell', i }), null);
    }
    assert.ok(V.complete(s.voyage, h));
  }
  assert.equal(V.reward(s.voyage), 12 * 5 + 25 + 7 * 15 + 8 * 4);
  assert.equal(V.size(s.voyage), 6);
  assert.equal(V.rank(s.voyage), 6);
  const displays = new Set();
  for (let z = 12; z <= 18; z++)
    for (let page = 0; page < M.build(z, s.voyage, noon).pages; page++) {
      const m = M.build(z, s.voyage, noon, page);
      for (const a of m.points) {
        assert.ok(M.route(m, M.start, a.p).length);
        if (a.type === 'case' && a.i >= 0) displays.add(a.i);
      }
    }
  assert.equal(displays.size, 240);
  const game = L.fresh('~');
  game.fair.play.field = s;
  assert.deepEqual(L.parse(JSON.stringify(game), '~'), game);
  assert.deepEqual(
    V.unpack(V.pack(s.voyage)).donated,
    [...displays].sort((a, b) => a - b),
  );
});
test('Season, weather, time, variants, friend orders and photo updates respect the original record', () => {
  let s = land();
  for (const i of [2, 7, 8, 9]) assert.equal(trip(s, caught(i)), null);
  assert.equal(trip(s, { ...caught(5), state: { ...noon, season: 'winter' } }), null);
  const sample = { ...caught(3), mm: 150, variant: 2, photo: [0, 0, 0, 0, 1] };
  s = run(s, sample);
  s = run(s, { ...sample, mm: 54, variant: 0 });
  assert.equal(s.voyage.best[3], 150);
  assert.equal(s.voyage.colors[3], 5);
  assert.equal(s.voyage.album.length, 1);
  assert.equal(s.voyage.album[0][3], 54);
  s = run(s, caught());
  s = run(s, { op: 'order', i: 0 }, 0);
  assert.equal(trip(s, { op: 'order', i: 0 }, 0), null);
  assert.equal(V.net(s.voyage), 4);
});
test('Camp food and souvenirs share materials with the old bag. Sales, recipes and exhibits cannot reuse units', () => {
  for (let i = 156; i < 180; i++) {
    const z = V.origin(i),
      [j, k] = V.need(i);
    let s = land(z);
    assert.equal(trip(s, { op: 'make', i }), null);
    s = run(s, { op: 'find', i: j, z });
    const initial = F.bag(s, k);
    s = run(s, { op: 'make', i });
    assert.equal(F.bag(s, k), initial - 1);
    assert.equal(V.qty(s.voyage, j), 0);
    for (const op of ['sell', 'donate']) assert.equal(trip(s, { op, i: j }), null);
    assert.equal(trip(s, { op: 'make', i }), null);
    const shared = run(s, { op: 'share', i });
    assert.equal(trip(shared, { op: 'sell', i }), null);
    const sold = run(s, { op: 'sell', i });
    assert.equal(trip(sold, { op: 'share', i }), null);
    assert.equal(F.merge(shared, sold), null);
    assert.equal(trip(sold, { op: 'sell', i }, 1, s.rev), null);
  }
  const f = legacy(F.fresh(), 0),
    shown = F.trade(f, f.rev, 'show', { i: 0 }).next;
  assert.equal(trip(shown, { op: 'donate', i: 180 }), null);
});
test('A 2.5 backup upgrades once, conflicting imports fail and the last good expedition survives corruption', () => {
  const rows = new Map(),
    db = L.vault('~', { getItem: (k) => rows.get(k), setItem: (k, v) => rows.set(k, v) });
  const game = L.fresh('~'),
    p = game.fair.play;
  p.field = legacy(p.field, 0);
  delete p.field.voyage;
  const raw = JSON.stringify(game),
    loaded = db.restore(raw),
    s = loaded.fair.play.field;
  const previous = Fair.balance(loaded.fair);
  assert.equal(previous, 3);
  assert.equal(F.bag(s, 0), 1);
  assert.deepEqual(s.voyage, V.fresh());
  loaded.fair.play.field = run(s, { op: 'donate', i: 180 });
  db.save(loaded);
  const copy = JSON.stringify(loaded);
  for (const str of [raw, copy, copy]) {
    const x = db.restore(str);
    assert.equal(Fair.balance(x.fair), previous + 4);
    assert.equal(F.bag(x.fair.play.field, 0), 0);
  }
  for (const bad of [
    { donated: [180, 180] },
    { donated: [180, 181] },
    { visited: -1 },
    { sold: { 0: 2 } },
    { album: [null] },
    { version: 27 },
    { chests: 1 },
    { boat: [4, 11] },
  ]) {
    const altered = JSON.parse(copy);
    Object.assign(altered.fair.play.field.voyage, bad);
    assert.equal(db.restore(JSON.stringify(altered)), null);
  }
  assert.equal(db.restore(JSON.stringify({ ...loaded, owner: 'elsewhere' })), null);
  rows.set('snfx-world:2.2:~', '{');
  assert.deepEqual(db.load().fair.play.field.voyage.donated, [180]);
  assert.ok(db.recovered());
});
test('Visiting a museum reveals only the ship and donated IDs, even when changing languages', () => {
  const v = {
      ...V.fresh(),
      boat: [3, 5],
      found: { 0: 2 },
      donated: [0, 120, 180, 263],
      album: [[3, 1, 0, 20, 0, 0, 0, 0, 0]],
    },
    code = V.pack(v);
  assert.equal(code.length, 47);
  assert.equal(World.context('?museum=' + code).museum, '');
  for (const lang of ['ko', 'en', 'ja']) {
    const visit = World.context(World.link('?visit=&museum=' + code, lang));
    assert.ok(visit.guest);
    assert.equal(visit.museum, code);
    const guest = V.unpack(visit.museum);
    assert.deepEqual(guest, { ...V.fresh(), boat: v.boat, donated: v.donated });
    guest.donated.pop();
    assert.equal(v.donated.length, 4);
  }
  for (const bad of [code + 'x', {}, null, code.slice(1), code.replace('A35', 'A96')])
    assert.deepEqual(V.unpack(bad), V.fresh());
});
test('Inline art covers every region, room, net and photo, with no network or private state in the SVG', () => {
  const p = P.fresh(),
    v = p.field.voyage;
  v.donated = [0, 3, 7, 8, 121, 122, 125];
  const state = { season: 'winter', time: 'night', weather: 'snow' };
  function clean(svg) {
    assert.doesNotMatch(
      svg,
      /undefined|NaN|<script|<image|foreignObject|\sonload=|\.github|purchases|requests|sold/i,
    );
    assert.ok(svg.endsWith('</svg>'));
  }
  const postcard = card({ ...World.progress(World.demo()), name: 'Port', source: 'demo', home: p, theme: 2 });
  assert.match(postcard, /harbor-museum/);
  clean(postcard);
  assert.equal(A.pins.length, 12);
  assert.notDeepEqual(A.chart(v), A.chart({ ...v, visited: 4095 }, 2));
  assert.ok(A.chart(v).every((a) => a.slice(0, 4).every(Number.isFinite)));
  for (let z = 0; z <= 18; z++) {
    const map = M.build(z, v, state),
      shot = (t, extra = {}) => I.exportArt(A.layers({ state, p, map, t, ...extra }), ...M.view);
    const first = shot(1);
    if (z === 9) {
      assert.notEqual(first, shot(1, { lantern: 2 }));
      assert.notEqual(first, shot(1, { lantern: 0 }));
    }
    clean(first);
    assert.notEqual(first, shot(1.75));
    if (z === 0)
      for (const x of [
        { sailing: true },
        { mini: { kind: 'net', i: 0 } },
        { mini: { kind: 'mine', i: 121 } },
        { photo: [3, 1, 0, 20, 0, 0, 0, 0, 0] },
      ])
        clean(shot(1, x));
  }
});
