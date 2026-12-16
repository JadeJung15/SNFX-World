'use strict';
const test = require('node:test'),
  assert = require('node:assert/strict');
const N = require('./neighbors'),
  T = require('./town'),
  C = require('./commons'),
  A = require('./porch'),
  P = require('./play'),
  F = require('./field'),
  Fair = require('./fair'),
  L = require('./life'),
  I = require('./interior');
const day = 20261216;
const act = (p, op, i = 0, n = 0, j = 0, d = day, cash = 100) =>
  N.act(p, p.neighbors.rev, { op, i, n, j }, d, cash, P.owns);
function move(p, i, n = i) {
  assert.ok(act(p, 'chat', i));
  assert.ok(act(p, 'letter', i));
  return act(p, 'settle', i, n, i % 4);
}
function fill(p, count = 40) {
  for (let i = 0; i < count; i++) assert.equal(move(p, i).coins, 5);
  return p.neighbors;
}
const env = { time: 'day', season: 'spring', weather: 'clear' };
test('40 original residents have unique trilingual profiles, portraits and dates', () => {
  for (const lang of [0, 1, 2])
    for (const key of ['name', 'species', 'story', 'ending']) {
      const values = N.rows.map((r) => r[key].split('|')[lang]);
      assert.equal(new Set(values).size, 40);
      assert.ok(values.every(Boolean));
    }
  assert.equal(new Set(N.rows.map((r) => r.birth)).size, 40);
  assert.equal(new Set(N.ids.map((i) => A.face(i))).size, 40);
  assert.ok(N.rows.every((r) => r.food >= 144 && r.food < 244 && r.job < 10 && r.hobby < 9));
  assert.equal(new Set(N.guests(N.fresh(), day)).size, 5);
  assert.notDeepEqual(N.guests(N.fresh(), day), N.guests(N.fresh(), day + 1));
});
test('grow through all five districts, reject a duplicate lot, move away and welcome back without paying again', () => {
  const p = P.fresh();
  assert.equal(act(p, 'settle'), false);
  assert.equal(act(p, 'chat', 0, 0, 0, 20260230), false);
  assert.equal(move(p, 0, 8), false);
  assert.ok(act(p, 'settle'));
  assert.equal(move(p, 1, 0), false);
  assert.ok(act(p, 'settle', 1, 7));
  assert.equal(N.unlocked(p.neighbors), 2);
  assert.ok(act(p, 'settle', 0, 8));
  assert.equal(N.count(p.neighbors), 2);
  assert.ok(act(p, 'garden', 0, 0, 2));
  assert.ok(act(p, 'leave', 0));
  assert.equal(N.guests(p.neighbors, day)[0], 0);
  assert.equal(act(p, 'settle', 0).coins, 0);
  assert.equal(N.net(p.neighbors), 10);
  assert.ok(P.validate(p));
  const full = fill(P.fresh());
  assert.equal(N.count(full), 40);
  assert.equal(N.unlocked(full), 5);
  assert.deepEqual(N.guests(full, 20990101), []);
  assert.ok(N.metrics(full).every((n) => n >= 0 && n <= 100));
});
test('daily request, birthday, shop stock, letter and inventory gift are single-use transactions', () => {
  const p = P.fresh(),
    q = N.task(0, day);
  assert.equal(move(p, 0).coins, 5);
  assert.ok(!act(p, 'letter'));
  assert.ok(!act(p, 'request', 0, q));
  assert.ok(act(p, 'outing', 0, q));
  assert.equal(act(p, 'request', 0, q).coins, 3);
  assert.ok(!act(p, 'request', 0, q));
  assert.equal(act(p, 'buy').coins, -1);
  assert.ok(!act(p, 'buy'));
  assert.ok(act(p, 'share'));
  assert.ok(!act(p, 'share'));
  const first = F.bag(p.field, 64),
    rev = p.neighbors.rev;
  assert.ok(act(p, 'gift', 0, 64));
  assert.ok(!act(p, 'gift', 0, 64));
  assert.equal(F.bag(p.field, 64), first - 1);
  assert.ok(!N.act(p, rev, { op: 'chat', i: 1 }, day, 20));
  assert.ok(!act(p, 'party'));
  assert.ok(act(p, 'party', 0, 0, 0, 20270108));
  assert.ok(!act(p, 'party', 0, 0, 0, 20270108));
  assert.ok(!act(p, 'buy', 0, 0, 0, day));
  assert.ok(P.validate(p));
  assert.ok(act(p, 'dream', 0, 0, 0, 20270108));
  assert.ok(!act(p, 'dream', 0, 0, 0, 20270109));
  assert.equal(p.neighbors.letters[0][1], 7);
  const index = Array.from({ length: 84 }, (_, i) => i).find((i) => P.owns(p, i));
  assert.ok(N.act(p, p.neighbors.rev, { op: 'gift', i: 0, n: index, item: true }, 20270109, 0, P.owns));
  assert.equal(N.person(p.neighbors, 0).wear, index);
  assert.equal(N.net(p.neighbors), 7);
});
test('public lot swaps, project budgets, streets and actual crossings keep every doorstep reachable', () => {
  const p = P.fresh();
  T.setCrossings(0);
  assert.equal(act(p, 'donate', 0, 6, 0, day, 5), false);
  assert.ok(act(p, 'donate', 0, 6));
  assert.ok(!act(p, 'donate', 0, 1));
  assert.ok(!act(p, 'street', 0, 2, 1));
  assert.ok(!act(p, 'street', 0, 1, 2));
  const x = T.west + 288;
  assert.ok(!T.free(x, 166));
  assert.ok(T.free(x, 332));
  assert.ok(act(p, 'donate', 0, 10, 2));
  assert.ok(act(p, 'street', 0, 2, 1));
  assert.ok(!act(p, 'street', 0, 2, 1));
  assert.ok(act(p, 'civic', 0, 4, 1));
  assert.equal(C.civic(p.neighbors, 1).lot, 4);
  const flags = C.crossings(p.neighbors);
  assert.equal(flags, 3);
  assert.equal(N.net(p.neighbors), -17);
  for (const mask of [0, flags, 63]) {
    T.setCrossings(mask);
    assert.equal(T.free(x, 166), !!mask);
    for (const a of T.plots) {
      assert.ok(T.reachable(a));
      assert.ok(!T.free(a.x, a.y));
    }
  }
  T.setCrossings(0);
  for (const a of T.plots.filter((a) => a.lot % 8 === 7)) {
    const route = T.route(T.home, a.door);
    assert.deepEqual(route.at(-1), a.door);
    let last = T.home;
    for (const pt of route) {
      assert.ok(T.clear(last, pt));
      last = pt;
    }
  }
});
test('public layout is bounded, survives a full town and excludes every private journal entry', () => {
  const p = P.fresh();
  fill(p);
  act(p, 'meet', 0, 0, 1);
  const code = N.pack(p.neighbors);
  assert.equal(code.length, 100);
  const visit = N.unpack(code);
  assert.deepEqual(visit.homes, p.neighbors.homes);
  assert.deepEqual(visit.garden, p.neighbors.garden);
  for (const k of ['people', 'links', 'news', 'letters', 'photos', 'presents'])
    assert.deepEqual(visit[k], N.fresh()[k]);
  assert.equal(N.count(N.unpack(code.slice(0, -1))), 0);
  const dup = structuredClone(p.neighbors);
  dup.homes[1] = 0;
  assert.equal(N.count(N.unpack(N.pack(dup))), 0);
  assert.ok(!N.valid(dup, p.field));
  assert.deepEqual(N.unpack('N' + '_'.repeat(99)), N.fresh());
  for (const style of ['portrait', 'street', 'indoor', 'memory', 'lot', 'group']) {
    const out = I.exportArt(A.card(p.neighbors, env, 0, style, 0, -1, 8), 360, 200);
    assert.match(out, /<svg/);
    assert.doesNotMatch(out, /NaN|undefined|<script|<image/);
  }
});
test('autonomous encounters, changing weather, night and 40 residents run without player commands', () => {
  const p = P.fresh();
  fill(p);
  const sim = C.create((i, j, n) => act(p, 'meet', i, n, j));
  sim.sync(p.neighbors, day, '~');
  const view = { width: 700, height: 390 },
    cam = { x: T.west, y: 368 };
  const pass = (t, state = env) => {
    for (let k = 0; k < t * 10; k++) {
      sim.tick(0.1, p.neighbors, state, T.home, cam, view, false);
      if (k % 10 === 0) assert.ok(sim.all().every((a) => T.free(a.x, a.y)));
    }
  };
  assert.equal(sim.all().length, 40);
  pass(5);
  assert.ok(sim.all().some((a) => a.moving && !a.visible));
  pass(120);
  assert.ok(Object.keys(p.neighbors.links).length > 1);
  assert.ok(p.neighbors.photos.some((a) => a[1] === 19));
  assert.ok(p.neighbors.photos.some((a) => a[1] === 21));
  const links = structuredClone(p.neighbors.links);
  const k = +Object.keys(links)[0];
  assert.ok(!act(p, 'meet', k % 40, 0, Math.floor(k / 40)));
  assert.deepEqual(p.neighbors.links, links);
  pass(6, { ...env, time: 'sunset' });
  assert.ok(sim.all().every((a) => a.activity === 6));
  pass(6, { ...env, time: 'sunset', weather: 'rain' });
  assert.ok(sim.all().every((a) => a.activity === 4));
  pass(50, { ...env, time: 'night' });
  assert.ok(sim.all().every((a) => a.inside));
  assert.ok(P.validate(p));
});
test('2.6 migration, private vault restore, stale gifts and divergent journals preserve the economy', () => {
  const old = L.fresh('~');
  delete old.fair.play.neighbors;
  old.hearts[1] = 14;
  const restored = L.parse(JSON.stringify(old), '~');
  assert.deepEqual(restored.fair.play.neighbors, N.fresh());
  const db = new Map(),
    vault = L.vault('~', { getItem: (k) => db.get(k), setItem: (k, v) => db.set(k, v) });
  const q = restored.fair.play;
  fill(q, 3);
  act(q, 'buy');
  act(q, 'gift', 1, 64);
  vault.save(restored);
  const backup = JSON.stringify(restored);
  assert.equal(vault.restore(backup).hearts[1], 14);
  assert.equal(vault.restore(backup).fair.play.neighbors.people[0].stock, 1);
  assert.equal(Fair.balance(vault.load().fair), 14);
  assert.ok(!vault.restore('{'));
  assert.ok(!L.parse(backup, 'another'));
  assert.equal(N.count(vault.restore(JSON.stringify(old)).fair.play.neighbors), 3);
  const r = vault.load();
  act(r.fair.play, 'donate', 0, 3);
  vault.save(r);
  const conflict = JSON.parse(backup);
  act(conflict.fair.play, 'donate', 0, 4, 1);
  assert.ok(!vault.restore(JSON.stringify(conflict)));
  assert.equal(Fair.balance(vault.load().fair), 11);
  assert.equal(Fair.balance(vault.restore(backup).fair), 11);
  db.set('snfx-world:2.2:~', 'broken');
  assert.equal(N.count(vault.load().fair.play.neighbors), 3);
  assert.ok(vault.recovered());
});
