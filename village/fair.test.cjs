'use strict';
const test = require('node:test'),
  assert = require('node:assert/strict');
const F = require('./fair.js'),
  L = require('./life.js'),
  G = require('./growth.js'),
  T = require('./town.js'),
  V = require('./tiles.js'),
  card = require('./postcard.js');
const date = 20261216;
const storage = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k), setItem: (k, v) => m.set(k, v) };
};
test('Local calendar boundaries, birthday, leap years and one-day replays', () => {
  assert.deepEqual(
    [101, 107, 108, 228, 301, 531, 601, 831, 901, 1130, 1201, 1231].map((x) => F.festival(20260000 + x)),
    [4, 4, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3],
  );
  assert.equal(F.festival(date, 1216), 5);
  assert.equal(F.festival(20280101, 101), 5);
  assert.equal(F.validBirthday(229), true);
  for (const n of [230, 31, 1331, 229.5, 4011]) assert.equal(F.validBirthday(n), false);
  const s = { ...F.fresh(), when: 20261231, replay: 2 };
  assert.equal(F.current(s, s.when), 2);
  assert.equal(F.current(s, 20270101), 4);
  assert.equal(F.dateKey(F.dateOf(20280229)), 20280229);
  assert.equal(F.validDay(20260229), false);
});
test('A full year of rotating, finishable account-free quests and reproducible visitors', () => {
  const types = new Set(),
    guests = new Set(),
    s = F.fresh();
  for (let n = 0; n < 365; n++) {
    const d = F.dateKey(new Date(2027, 0, n + 1)),
      list = F.plan(d, false);
    assert.equal(list.length, 4);
    assert.equal(F.plan(d, true).length, 5);
    list.forEach((action) => types.add(action));
    guests.add(F.guestOf(d));
    const before = F.balance(s);
    F.act(s, d, list[0]);
    F.act(s, d, 'water');
    F.join(s, d, F.current(s, d));
    F.discover(s, d, 6, 'day', 'snow');
    assert.equal(F.balance(s) - before, 19);
    for (let i = 0; i < 4; i++) assert.ok(F.has(s, d, i));
    assert.equal(F.act(s, d, list[1]), 0);
  }
  assert.equal(guests.size, 6);
  assert.equal(types.size, 12);
  assert.deepEqual(F.validate(s), s);
});
test('A public activity source enables one extra quest and demo timestamps never count', () => {
  const demo = G.activity(G.demo(3000));
  assert.deepEqual(demo, { connected: false, workAt: null });
  const s = F.fresh();
  assert.equal(F.act(s, date, 'work', demo.connected), 0);
  const account = G.activity({ user: 'u', total: 4, last: F.dateOf(date).getTime() });
  assert.equal(F.dateKey(new Date(account.workAt)), date);
  assert.equal(F.act(s, date, 'work', account.connected), 5);
  assert.equal(F.act(s, date, 'work', true), 0);
  assert.equal(G.activity({ user: 'u', total: 0, last: null }).workAt, null);
});
test('Meet actions in the village and the seven outing editors share one reward', () => {
  for (let n = 1; n <= 21; n++) {
    const d = 20260900 + n,
      s = L.fresh('~'),
      [social, q] = F.plan(d);
    s.harvest = 10;
    assert.ok(L.meet(s, 'cat', social, d, 10));
    assert.equal(F.balance(s.fair), 3);
    if (['pick', 'water'].includes(q)) assert.equal(F.act(s.fair, d, q), 4);
    else assert.ok(L.meet(s, 'cat', q, d, 10));
    assert.equal(F.balance(s.fair), 7);
    L.meet(s, 'fox', social, d, 10);
    F.act(s.fair, d, 'water');
    assert.equal(F.balance(s.fair), 7);
  }
});

test('Manual scenery survives while a one-day replay, a birthday and a new year have priority', () => {
  const s = F.fresh();
  assert.equal(F.current(s, date, 0), 0);
  assert.equal(F.join(s, date, 0, false, 0), 5);
  s.birthday = 1216;
  assert.equal(F.current(s, date, 0), 5);
  s.when = date;
  s.replay = 2;
  assert.equal(F.current(s, date, 0), 2);
  assert.equal(F.current(s, date + 1, 0), 0);
  assert.equal(F.current(s, 20270102, 0), 4);
});
test('Festival wardrobe uses its own four previews, distinct from all 100 placeable tiles', () => {
  const icons = Array.from({ length: 104 }, (_, i) => V.svg(i));
  assert.equal(new Set(icons).size, 104);
  for (let i = 100; i < 104; i++) {
    assert.ok(!L.fits({ i, x: 328, y: 392, r: 1 }));
    assert.doesNotMatch(icons[i], /undefined|NaN/);
  }
});
test('All encounter locations and both festival meeting points are walkable from every destination', () => {
  const points = [
    [441, 431],
    [685, 735],
    [336, 433],
    [188, 254],
    [848, 548],
    [296, 575],
    [648, 541],
    [916, 735],
    [536, 246],
    [780, 430],
    [705, 436],
    [188, 200],
    [312, 651],
    [898, 405],
    [602, 457],
  ];
  for (const a of T.places)
    for (const [x, y] of points) {
      const end = { x, y };
      assert.ok(T.free(x, y));
      assert.ok(T.distance(T.route(a.door, end).at(-1), end) < 1);
    }
});
test('Weather edges, meteor showers and reloading do not reroll or duplicate encounters', () => {
  const s = F.fresh(),
    m = F.guestOf(date);
  assert.deepEqual(F.events(s, date, 'night', 'rain'), [m, 6]);
  assert.equal(F.discover(s, date, 9, 'day', 'clear'), 0);
  assert.equal(F.discover(s, date, 8, 'day', 'clear'), 0);
  assert.ok(F.rain(s, date));
  assert.ok(!F.rain(s, date));
  for (const n of [7, 9, 8, 6, m]) {
    const time = n === 8 ? 'night' : 'day';
    assert.ok(F.discover(s, date, n, time, 'clear'));
    assert.equal(F.discover(F.validate(s), date, n, time, 'clear'), 0);
  }
  assert.equal(F.balance(s), 19);
  assert.ok(!F.events(s, date + 1, 'day', 'clear').includes(9));
});
test('All six festival stamps can be replayed. Invitation and party rewards are separate once per day', () => {
  const s = F.fresh();
  s.when = date;
  for (let i = 0; i < 6; i++) {
    s.replay = i;
    F.join(s, date, i, true);
    assert.ok(F.has(s, date, 21 + i));
  }
  assert.equal(F.balance(s), 8);
  assert.equal(F.join(s, date, 5, true), 0);
  assert.equal(F.join(s, date + 1, 3, true), 8);
  assert.equal(F.join(s, date, 5, true), 0);
});
test('Only funded unique shopping and once-per-friend treats go through, with no second debit on restore', () => {
  const s = F.fresh();
  assert.equal(F.buy(s, 60), false);
  F.join(s, date, 3, true);
  F.discover(s, date, 6, 'day', 'snow');
  assert.ok(F.buy(s, 101));
  assert.ok(!F.buy(s, 101));
  assert.equal(s.wear, 101);
  assert.ok(F.buy(s, 71));
  assert.ok(F.treat(s, date, 1));
  assert.ok(!F.treat(s, date, 1));
  assert.ok(!F.treat(s, date, 3));
  assert.equal(F.balance(s), 1);
  assert.deepEqual(F.merge(s, s), s);
  for (const bad of [
    { wear: 103 },
    { ledger: { 20260230: 1 } },
    { ledger: { 20261216: -8 } },
    { bought: [61, 61] },
    { bought: [100, 101, 102, 103] },
    { birthday: 1131 },
    { when: '20261216' },
  ])
    assert.equal(F.validate({ ...s, ...bad }), null);
  const a = F.fresh();
  F.join(a, date, 3);
  const b = F.validate(a);
  F.buy(a, 60);
  F.buy(b, 70);
  assert.equal(F.merge(a, b), null);
});
test('2.2 backup migration, no refund via old save, 2.3 backup fallback and owner isolation', () => {
  const db = storage(),
    v = L.vault('~', db),
    old = L.fresh('~');
  delete old.fair;
  old.hearts[0] = 13;
  old.layout = [{ x: 328, y: 392, i: 0, r: 1 }];
  const raw = JSON.stringify(old);
  db.setItem('snfx-world:2.2:~', raw);
  const s = v.load();
  assert.equal(s.hearts[0], 13);
  assert.equal(F.balance(s.fair), 0);
  F.join(s.fair, date, 3);
  F.buy(s.fair, 90);
  s.layout[0].i = 90;
  v.save(s);
  const backup = JSON.stringify(s);
  const merged = v.restore(raw);
  assert.equal(merged.layout[0].i, 0);
  assert.deepEqual(merged.fair.bought, [90]);
  assert.equal(F.balance(merged.fair), 2);
  assert.equal(F.join(merged.fair, date, 3), 0);
  assert.equal(v.restore(backup).layout[0].i, 90);
  assert.equal(L.vault('a', db).restore(backup), null);
  v.save(v.load());
  db.setItem('snfx-world:2.2:~', '{');
  assert.equal(v.load().layout[0].i, 90);
  assert.ok(v.recovered());
  assert.equal(v.restore(JSON.stringify({ ...old, fair: { ledger: {} } })), null);
});
test('100 unique pixel designs, four rotations and all translations', () => {
  const set = new Set();
  for (let i = 0; i < 100; i++) {
    for (const lang of ['ko', 'ja', 'en']) assert.ok(V.names(i, lang));
    for (let r = 0; r < 4; r++) {
      const a = V.tile(i, r);
      assert.ok(a.length >= 5);
      for (const [x, y, w, h, c] of a) {
        assert.ok(w > 0 && h > 0 && /^#[0-9a-f]{6}$/i.test(c), [i, x, y, w, h, c].join(' '));
        if (i >= 60) assert.ok(x >= 0 && y >= 0 && x + w <= 24 && y + h <= 26);
      }
    }
    set.add(V.svg(i));
  }
  assert.equal(set.size, 100);
});
test('High tile indices round trip with legacy 4-character coordinates and 100 placed items', () => {
  const layout = [];
  for (let y = 56; y < 752 && layout.length < 100; y += 8)
    for (let x = 32; x < T.W - 32 && layout.length < 100; x += 8) {
      const p = { i: layout.length, x, y, r: Math.floor(y / 32) % 4 };
      if (L.fits(p, layout)) layout.push(p);
    }
  assert.equal(layout.length, 100);
  const code = L.pack(layout);
  assert.equal(code.length, 400);
  assert.deepEqual(L.unpack(code), layout);
  assert.equal(L.unpack('25B4A6gu07By38BWv9ZW4AC4TAiOhDyu').length, 8);
  const url = '?visit=&preview=0&fair=1202&plan=' + code;
  assert.equal(G.context(url).plan, code);
  assert.equal(G.context(G.link(url, 'ja')).fair, '1202');
  assert.equal(G.context('?world=Paw&fair=1202').fair, '');
  assert.equal(G.context('?visit=&fair=1208').fair, '');
  T.decorate(layout.map(L.footprint));
  try {
    for (const a of T.places) assert.ok(T.distance(T.route(T.home, a.door).at(-1), a.door) < 1);
  } finally {
    T.decorate([]);
  }
});
test('Every festival postcard carries portable animation and no private ledger or scripts', () => {
  for (let theme = 0; theme < 6; theme++) {
    const svg = card({
      ...G.progress(G.demo()),
      name: 'Tea',
      source: 'demo',
      wear: 101,
      theme,
      ledger: 'secret',
      birthday: 1231,
    });
    assert.ok(svg.includes('id="festival-' + theme + '"'));
    assert.ok(svg.includes('prefers-reduced-motion'));
    assert.ok(svg.includes('drift'));
    assert.doesNotMatch(svg, /secret|<script|foreignObject|\sonload=|birthday|ledger/i);
  }
});
