'use strict';
const { test } = require('node:test'),
  assert = require('node:assert/strict');
const C = require('./catalog'),
  F = require('./field'),
  A = require('./wild'),
  T = require('./town'),
  I = require('./interior'),
  L = require('./life'),
  P = require('./play'),
  Fair = require('./fair'),
  World = require('./growth'),
  card = require('./postcard');
function apply(s, op, i, data = {}) {
  const r = F.trade(s, s.rev, op, { i, ...data });
  assert.ok(r, op + ' ' + i);
  assert.equal(r.next.rev, s.rev + 1);
  return r.next;
}
const river = { season: 'spring', time: 'day', weather: 'clear' };
test('All four trail signs, shops and historic doorways remain walkable', () => {
  assert.equal(T.trails.length, 4);
  for (const a of [...T.places, ...T.street, ...T.trails]) {
    assert.equal(T.entrance(a.door), a);
    const route = T.route(T.home, a.door);
    assert.ok(route.length && T.distance(route.at(-1), a.door) < 1);
  }
});
test('344 individual illustrations, unique names within each collection, three languages', () => {
  assert.deepEqual(
    [0, 1, 2, 3].map((g) => F.all(g).length),
    [64, 80, 100, 100],
  );
  for (const lang of ['ko', 'en', 'ja'])
    for (let g = 0; g < 4; g++) {
      const titles = F.all(g).map((i) => C.name(i, lang));
      assert.equal(new Set(titles).size, titles.length);
      assert.ok(titles.every((v) => v && !/undefined|NaN|\|/.test(v)));
    }
  assert.equal(new Set(F.ids.map((i) => A.thumb(i))).size, 344);
  for (let i of F.ids) {
    assert.ok(A.icon(i).length && A.icon(i).every((a) => a.slice(0, 4).every(Number.isFinite)));
    assert.ok(Number.isInteger(C.cost(i)) && C.cost(i) > 0);
  }
});
test('All fish and forage can appear. Seasons, sunset, storms, secrets and legend rolls matter', () => {
  const s = F.fresh(),
    seen = new Set();
  for (let z = 0; z < 4; z++) {
    for (const roll of [0, 0.1, 0.45, 0.96])
      for (let j = 0; j < 36; j++) {
        const a = [roll, (j + 0.1) / 36, 0.33];
        seen.add(F.catchAt(s, z, river, () => a.shift()).i);
      }
    // The grid rotates after each find. Sample successive trips, including rare replacements.
    let run = F.fresh();
    for (let turn = 0; turn < 16; turn++) {
      for (const secret of [false, true])
        for (let n = 0; n < 6; n++)
          for (let j = 0; j < 3; j++)
            seen.add(F.forage(run, z, river, n, secret, false, () => (j + 0.5) / 3));
      run = apply(
        run,
        'gather',
        F.forage(run, z, river, 0, false, false, () => 0.3),
        { zone: z },
      );
    }
    assert.equal(C.tier(F.catchAt(s, z, river, () => 0).i), 3);
  }
  assert.deepEqual(
    [...seen].sort((a, b) => a - b),
    F.ids.slice(0, 144),
  );
  const cast = (extra) => F.catchAt(s, 0, { ...river, ...extra }, () => 0.4).i;
  for (const state of [{ time: 'sunset' }, { time: 'night' }, { season: 'summer' }, { weather: 'rain' }])
    assert.notEqual(cast(state), cast({}));
  assert.equal(F.forage(s, 0, river, 5, false, true), 81);
  assert.equal(F.forage(s, 1, { ...river, time: 'night' }, 5), 101);
  assert.equal(F.forage(s, 2, river, 5), 121);
  assert.equal(F.forage(s, 3, { ...river, weather: 'snow' }, 5), 141);
});
test('Records only rise, the first memory and collection bonus cannot pay twice', () => {
  const s = F.fresh(),
    catchFish = (s, mm) => F.trade(s, s.rev, 'catch', { i: 4, zone: 0, friend: 1, mm });
  const a = catchFish(s, 620),
    b = catchFish(a.next, 560),
    c = catchFish(b.next, 770);
  assert.equal(a.award, 3);
  assert.ok(a.record && a.points === 2);
  assert.equal(b.record, false);
  assert.equal(b.coins + b.points, 0);
  assert.equal(b.next.best[4], 620);
  assert.equal(c.next.best[4], 770);
  assert.equal(F.rank(c.next, 0), 2);
  assert.equal(F.trade(c.next, c.next.rev, 'catch', { i: 4, zone: 2, mm: 100 }), null);
  assert.equal(F.trade(c.next, c.next.rev, 'catch', { i: 4, zone: 0, mm: -1 }), null);
  assert.equal(F.trade(s, 0, 'make', { i: 234 }), null);
  assert.deepEqual(s, F.fresh());
});
test('Every meal and project can be produced from actual gathered stock, then furniture, clothing, decor and tools unlock', () => {
  let s = F.fresh();
  for (let i = 0; i < 144; i++)
    s = apply(s, i < 64 ? 'catch' : 'gather', i, { zone: C.zone(i), mm: 188, secret: true });
  assert.equal(s.secrets, 15);
  assert.equal(s.visited, 15);
  for (const g of [2, 3]) {
    const combos = new Set();
    for (const i of F.all(g)) {
      const pair = C.recipe(i);
      combos.add(pair.join(':'));
      for (const j of pair) if (j >= 0 && F.bag(s, j) < 1) s = apply(s, 'gather', j, { zone: C.zone(j) });
      const ingredients = F.ingredients(s, i);
      assert.ok(F.canMake(s, i), C.name(i, 'ko'));
      const next = apply(s, 'make', i, { friend: g === 2 ? 0 : 3 });
      for (const j of ingredients) assert.equal(F.bag(next, j), F.bag(s, j) - 1);
      s = next;
      assert.equal(F.bag(s, i), 1);
      if (g === 3) {
        s = apply(s, 'install', i);
        assert.equal(F.bag(s, i), 0);
        assert.equal(F.trade(s, s.rev, 'install', { i }), null);
        const game = L.fresh('~');
        game.fair.play.field = s;
        if (i < 294) assert.ok(P.owns(game.fair.play, C.craftTarget(i)));
        else if (i < 314) assert.ok(L.unlocked(game, C.craftTarget(i)));
        else assert.equal(F.equipped(s, C.craftTarget(i)), C.tier(i));
      }
    }
    assert.equal(combos.size, 100);
    assert.equal(F.rank(s, g), 5);
  }
  for (let g = 0; g < 4; g++) assert.equal(F.medals(s, g), 6);
  assert.equal(F.net(s), 72);
  assert.equal(F.equipped(apply(s, 'equip', 0, { q: 2 }), 0), 1);
  const game = L.fresh('~');
  game.fair.play.field = s;
  assert.equal(Fair.balance(game.fair), 72);
  assert.deepEqual(L.parse(JSON.stringify(game), '~'), game);
});
test('Chest, favorites and single-copy exhibits keep fish out of automatic recipes and sales', () => {
  let s = apply(F.fresh(), 'catch', 0, { mm: 12, zone: 0 });
  s = apply(s, 'show', 0);
  assert.equal(F.bag(s, 0), 0);
  assert.equal(F.trade(s, s.rev, 'sell', { i: 0, list: [[0, 1]] }), null);
  assert.equal(F.trade(s, s.rev, 'make', { i: 153 }), null);
  s = apply(s, 'show', 0);
  s = apply(s, 'store', 0);
  assert.equal(F.trade(s, s.rev, 'store', { i: 0 }), null);
  s = apply(s, 'take', 0);
  s = apply(s, 'pin', 0);
  assert.equal(F.canMake(s, 153), false);
  assert.equal(F.canMake(s, 153, 0), true);
  s = apply(s, 'make', 153, { fishId: 0 });
  assert.equal(F.bag(s, 0), 0);
  assert.equal(F.trade(s, s.rev, 'make', { i: 153, fishId: 0 }), null);
  s = apply(s, 'show', 153);
  assert.equal(F.bag(s, 153), 0);
  assert.equal(F.trade(s, s.rev, 'eat', { i: 153, friend: 0 }), null);
  const legendary = apply(F.fresh(), 'catch', 15, { mm: 1200, zone: 0 });
  assert.equal(F.canMake(legendary, 153), false);
  assert.equal(F.canMake(legendary, 153, 15), true);
});
test('Sales are atomic, checked against bag, quantity and revision. Farm receipts are single use', () => {
  let s = apply(F.fresh(), 'farm', 64, { picked: 1 });
  assert.equal(F.trade(s, s.rev, 'farm', { picked: 1, i: 64 }), null);
  s = apply(s, 'farm', 87, { picked: 2 });
  assert.equal(F.trade(s, s.rev, 'farm', { picked: 1, i: 64 }), null);
  assert.equal(F.bag(s, 64), 3);
  const before = JSON.stringify(s);
  for (const list of [
    [],
    [
      [64, 3],
      [64, 1],
    ],
    [
      [64, 1],
      [65, 2],
    ],
    [[64, -1]],
    [[64, 0]],
    [[64, 0.1]],
    [[344, 1]],
  ])
    assert.equal(F.trade(s, s.rev, 'sell', { i: 64, list }), null);
  const receipt = {
      i: 64,
      list: [
        [64, 3],
        [87, 1],
      ],
    },
    r = F.trade(s, s.rev, 'sell', receipt);
  assert.equal(JSON.stringify(s), before);
  assert.equal(r.coins, 4);
  assert.equal(F.trade(r.next, s.rev, 'sell', receipt), null);
  assert.equal(F.trade(r.next, r.next.rev, 'sell', receipt), null);
  assert.equal(F.trade(r.next, r.next.rev, 'make', { i: 144 }), null);
});

test('Companions grant skill XP, favorite food reactions, gifts and repeat-safe rotating requests', () => {
  const s = apply(F.fresh(), 'make', 144, { friend: 0 });
  assert.equal(F.xp(s, 2), 2);
  assert.equal(F.bag(s, 144), 1);
  const meal = (friend) => F.trade(s, s.rev, 'eat', { i: 144, friend });
  assert.ok(meal(0).points > meal(1).points);
  assert.ok(meal(0).next.memories[0] & 16);
  const q = F.trade(s, s.rev, 'order', { i: 144, friend: 0 });
  assert.equal(q.coins, 3);
  assert.equal(F.request(q.next, 0), 64);
  assert.equal(F.trade(q.next, q.next.rev, 'order', { i: 144, friend: 0 }), null);
  const item = apply(q.next, 'make', 244, { friend: 3 });
  assert.equal(F.rank(item, 3), 2);
  const gift = apply(item, 'gift', 244, { friend: 3 });
  assert.equal(F.bag(gift, 244), 0);
  assert.ok(gift.memories[3] & 32);
});
test('Import migrates older journals without resetting or duplicating stock and rejects divergent ledgers', () => {
  const rows = new Map(),
    storage = { getItem: (k) => rows.get(k), setItem: (k, v) => rows.set(k, v) },
    db = L.vault('~', storage);
  const old = L.fresh('~');
  old.hearts[0] = 11;
  old.fair.play.welcome = 20261216;
  delete old.fair.play.field;
  const raw = JSON.stringify(old),
    game = db.restore(raw);
  assert.equal(game.hearts[0], 11);
  assert.deepEqual(game.fair.play.field, F.fresh());
  const p = game.fair.play;
  p.field = apply(p.field, 'make', 144);
  db.save(game);
  const copy = JSON.stringify(game);
  p.field = apply(p.field, 'sell', 144, { list: [[144, 1]] });
  db.save(game);
  const before = Fair.balance(game.fair);
  for (const backup of [raw, copy, copy]) {
    const next = db.restore(backup);
    assert.equal(Fair.balance(next.fair), before);
    assert.equal(F.bag(next.fair.play.field, 144), 0);
  }
  const fork = JSON.parse(copy);
  fork.fair.play.field = apply(fork.fair.play.field, 'eat', 144, { friend: 1 });
  assert.equal(db.restore(JSON.stringify(fork)), null);
  assert.equal(db.restore(JSON.stringify({ ...old, owner: 'other' })), null);
  for (const bad of [
    { version: 26 },
    { sold: { 64: 8 } },
    { got: { 144: 2 } },
    { gear: [5, 5] },
    { best: { 45: 4 } },
    { requests: [-1, 0, 0, 0] },
    { requests: [1, 0, 0, 0] },
  ]) {
    const broken = JSON.parse(copy);
    Object.assign(broken.fair.play.field, bad);
    assert.equal(db.restore(JSON.stringify(broken)), null);
  }
  assert.equal(Fair.balance(db.load().fair), before);
  assert.ok(db.durable());
  rows.set('snfx-world:2.2:~', '{');
  assert.equal(Fair.balance(db.load().fair), before);
  assert.ok(db.recovered());
});
test('Visit links carry only public exhibits, including id zero, preserved across languages', () => {
  let s = apply(F.fresh(), 'catch', 0, { zone: 0, mm: 111 });
  s = apply(s, 'make', 144);
  s = apply(s, 'make', 244);
  for (const i of [0, 144, 244]) s = apply(s, 'show', i);
  const code = F.pack(s);
  assert.equal(code, '1.145.245');
  assert.deepEqual(F.unpack(code), s.display);
  assert.equal(World.context('?display=' + code).display, '');
  assert.equal(World.context(World.link('?visit=&display=' + code, 'ja')).display, code);
  for (const bad of ['145.145.245', '1.99.0', '1.0.0.0', '64.244.345', '1.1.bad'])
    assert.equal(F.unpack(bad), null);
});
test('All activity SVGs share their canvas layers. The postcard keeps festival scenery, layout and all three exhibits', () => {
  const p = P.fresh();
  p.field.display = [36, 215, 244];
  const scene = {
    ...World.progress(World.demo()),
    name: 'Beach',
    source: 'demo',
    home: p,
    layout: L.unpack('25B4A6gu07By38BWv9ZW4AC4TAiOhDyu'),
    theme: 3,
  };
  const svg = card(scene);
  assert.match(svg, /trail-exhibits/);
  assert.match(svg, /festival-3/);
  assert.equal((svg.match(/id="decor-/g) || []).length, 8);
  const check = (str) =>
    assert.doesNotMatch(
      str,
      /NaN|undefined|<script|<image|foreignObject|\sonload=|memories|purchases|requests|sold/i,
    );
  check(svg);
  for (const i of p.field.display) assert.ok(svg.includes(require('./goods').svg(A.icon(i))));
  for (let tab = 0; tab < 4; tab++) {
    const options = {
      p,
      tab,
      z: tab,
      state: { season: 'winter', time: 'night', weather: 'snow' },
      phase: 3,
      nodes: [64, 65, 66, 68, 81, 83],
      product: tab === 3 ? 274 : 214,
      stage: 2,
    };
    const render = (t) => I.exportArt(A.layers({ ...options, t }));
    const a = render(1);
    check(a);
    assert.notEqual(a, render(1.4));
  }
});
