'use strict';
const { test } = require('node:test'),
  assert = require('node:assert/strict');
const P = require('./play'),
  L = require('./life'),
  T = require('./town'),
  F = require('./fair'),
  G = require('./goods'),
  A = require('./atelier'),
  I = require('./interior'),
  World = require('./growth'),
  card = require('./postcard');
const day = 20261216;
function database() {
  const rows = new Map();
  return { rows, getItem: (k) => rows.get(k), setItem: (k, v) => rows.set(k, v) };
}
test('84 named looks and 100 furniture pieces all render distinct patterns in three locales', () => {
  const clothing = P.stock(0),
    furniture = Array.from({ length: 100 }, (_, i) => 100 + i);
  assert.equal(clothing.length, 84);
  for (const lang of ['ko', 'en', 'ja']) {
    const names = [...clothing, ...furniture].map((i) => G.name(i, lang));
    assert.ok(names.every(Boolean));
    assert.equal(new Set(names).size, 184);
  }
  for (let who = 0; who < 4; who++) {
    const pictures = clothing.map((i) => {
      const code = P.blank();
      code[Math.floor(i / 14)] = 1 + (i % 14);
      return G.svg(G.outfit(code, who));
    });
    assert.equal(new Set(pictures).size, 84);
  }
  assert.equal(new Set(furniture.map((i) => G.svg(A.furniture(i)))).size, 100);
  for (let i of furniture)
    for (let r = 0; r < 4; r++)
      assert.ok(A.furniture(i, r).every((row) => row.slice(0, 4).every(Number.isFinite)));
  assert.equal(new Set(T.street.map((a) => G.svg(A.facade(a.shop, [0, 0, 0])))).size, 6);
});
test('Public village keeps the nine old doors plus all six new doors walkable', () => {
  assert.equal(T.places.length, 9);
  assert.equal(T.street.length, 6);
  for (const a of [...T.places, ...T.street]) {
    assert.equal(T.entrance(a.door), a);
    assert.ok(!T.free(a.x, a.y - 12));
    const path = T.route(T.home, a.door);
    assert.ok(path.length && T.distance(path.at(-1), a.door) < 1, JSON.stringify(a));
    let prev = T.home;
    for (const point of path) {
      assert.ok(T.clear(prev, point));
      prev = point;
    }
  }
});
test('Existing and east-side decor survive compact encoding', () => {
  const valid = [];
  for (let x = 1224; x < 1680 && !valid.length; x += 8)
    for (let y = 272; y < 360; y += 8) {
      const obj = { i: 93, x, y, r: 2 };
      if (L.fits(obj, [])) {
        valid.push(obj);
        break;
      }
    }
  assert.ok(valid.length);
  assert.deepEqual(L.unpack(L.pack(valid)), valid);
});
test('Footprints reserve exits, avoid trapping a player or isolating an object, furniture moves between rooms', () => {
  let p = P.fresh();
  assert.ok(P.validate(p));
  for (const obj of [
    [109, 5, 6, 0],
    [109, 6, 6, 0],
    [109, 0, 0, 0],
    [109, 11, 4, 0],
    [109, 2, 6, 1],
  ])
    assert.equal(P.place(p.rooms, 0, obj), null);
  assert.equal(
    P.fits([
      [111, 1, 0, 0],
      [113, 0, 1, 0],
    ]),
    false,
  );
  assert.equal(
    P.fits([
      [111, 1, 0, 0],
      [113, 0, 1, 0],
      [105, 0, 0, 1],
    ]),
    false,
  );
  for (const obj of p.rooms[0]) assert.ok(P.near(p.rooms[0], P.start, obj));
  assert.equal(P.route(p.rooms[0], P.start, 0), null);
  for (let n = 0; n < 84; n++) assert.equal(I.cell(...I.xy(n)), n);
  p.rooms = P.place(p.rooms, 1, [101, 0, 1, 1]);
  assert.equal(P.validate(p), null);
  assert.ok(P.buy(p, 200, day, 12, []));
  assert.ok(P.validate(p));
  assert.equal(p.rooms.flat().filter((o) => o[0] === 101).length, 1);
});
test('One inventory lot per local day and source. Replays cannot sell a different batch', () => {
  const p = P.fresh();
  assert.equal(P.level(p), 1);
  for (let i = 0; i < 6; i++) {
    assert.ok(P.produce(p, day, i));
    assert.equal(P.produce(p, day, i), false);
  }
  assert.equal(P.net(p), 0);
  for (let j = 0; j < 3; j++) {
    const [a, b] = P.inventory(p, j);
    assert.ok(a && b);
    assert.equal(P.sell(p, (j + 1) % 3, day, a), false);
    assert.ok(P.sell(p, j, day, a));
    assert.equal(P.sell(p, j, day, a), false);
    assert.deepEqual(P.inventory(p, j), [b]);
    assert.ok(P.sell(p, j, day + 1, b));
  }
  assert.equal(P.net(p), 30);
  assert.ok(P.level(p) > 1);
  assert.ok(P.produce(p, day + 1, 0));
  assert.ok(P.validate(p));
  assert.ok(!P.produce(p, 20260229, 1));
  assert.ok(!P.produce(p, day, 6));
});
test('Purchases and quests draw on one balance, with stable rotating shelves', () => {
  const s = F.fresh(),
    p = s.play;
  assert.equal(F.balance(s), 0);
  assert.ok(P.claim(p, day));
  assert.ok(!P.claim(p, day + 1));
  for (let k = 0; k < 5; k++) {
    const picks = P.picks(k, day);
    assert.equal(new Set(picks).size, 3);
    assert.deepEqual(picks, P.picks(k, day));
    assert.notDeepEqual(picks, P.picks(k, day + 1));
    assert.ok(picks.every((i) => P.shop(i) === k));
  }
  const i = P.picks(0, day)[0];
  p.wish.push(i);
  assert.ok(P.buy(p, i, day, F.balance(s), []));
  assert.ok(!p.wish.length);
  assert.equal(F.balance(s), 12 - P.price(i, day));
  assert.ok(!P.buy(p, i, day, F.balance(s), []));
  assert.equal(P.buy(p, 203, day, F.balance(s), []), false);
  const cash = F.balance(s);
  assert.ok(F.buy(s, 60));
  assert.equal(F.balance(s), cash - F.price(60));
  assert.ok(F.validate(s));
});
test('Friendship, first visit unlock, dye and outfit ownership checks', () => {
  const p = P.fresh();
  const h = [0, 0, 0, 0];
  for (let j = 0; j < 4; j++) {
    const id = 14 * j + 13;
    assert.equal(P.buy(p, id, day, 20, h), false);
    assert.equal(P.invite(p, j, h), false);
    h[j] = 3;
    assert.ok(P.buy(p, id, day, 20, h));
    assert.ok(P.invite(p, j, h));
    assert.ok(!P.invite(p, j, h));
    assert.ok(P.owns(p, 196 + j));
    p.look[j][j] = 14 + 16 * 8;
    p.favorites[j].push(p.look[j]);
    assert.ok(P.validate(p));
  }
  p.look[0][0] = 3;
  assert.equal(P.validate(p), null);
});
test('Owner isolation, old backups, recovery of a damaged save, stale export cannot reissue income', () => {
  const db = database(),
    vault = L.vault('~', db),
    s = vault.load(),
    p = s.fair.play;
  const old = structuredClone(s);
  delete old.fair.play;
  const older = structuredClone(old);
  delete older.fair;
  assert.ok(P.claim(p, day));
  P.produce(p, day, 1);
  const pre = JSON.stringify(s);
  P.sell(p, 1, day, P.inventory(p, 1)[0]);
  P.buy(p, 200, day, 16, []);
  p.house[0] = 2;
  p.rooms = P.place(p.rooms, 1, [101, 0, 0, 0]);
  vault.save(s);
  assert.equal(F.balance(s.fair), 10);
  for (let raw of [JSON.stringify(older), JSON.stringify(old)]) {
    const cur = vault.restore(raw);
    assert.equal(cur.fair.play.house[0], 2);
    assert.equal(cur.fair.play.rooms[1].length, 1);
  }
  for (let j = 0; j < 3; j++) {
    const cur = vault.restore(pre);
    assert.equal(F.balance(cur.fair), 10);
    assert.equal(P.inventory(cur.fair.play, 1).length, 0);
    assert.ok(P.owns(cur.fair.play, 200));
  }
  assert.equal(L.vault('user', db).restore(pre), null);
  assert.equal(vault.restore('{'), null);
  db.rows.set('snfx-world:2.2:~', '{');
  const v = L.vault('~', db);
  assert.equal(F.balance(v.load().fair), 10);
  assert.ok(v.recovered());
});
test('Invalid household or overdrawn merged backups leave the live save unchanged', () => {
  const db = database(),
    vault = L.vault('~', db),
    s = vault.load(),
    p = s.fair.play;
  P.claim(p, day);
  P.buy(p, 202, day, 12, []);
  vault.save(s);
  const raw = JSON.stringify(s);
  for (const mod of [
    { version: 25 },
    { rooms: [] },
    { look: [[1]] },
    { lots: { 202612166: 0 } },
    { lots: { 202612161: day - 1 } },
    { purchases: { 201: day } },
    { purchases: { 203: day } },
  ]) {
    const q = JSON.parse(raw);
    Object.assign(q.fair.play, mod);
    assert.equal(vault.restore(JSON.stringify(q)), null);
    assert.deepEqual(vault.load(), s);
  }
});
test('Public code carries styles and rooms only and survives editor return links', () => {
  const p = P.fresh();
  P.claim(p, day);
  P.buy(p, 200, day, 12, []);
  p.look[2][0] = 129;
  p.skin[2][0] = 4;
  p.house[1] = 5;
  p.wish = [3];
  const code = P.pack(p),
    q = P.unpack(code);
  assert.equal(P.pack(q), code);
  assert.deepEqual(q.open, [true, true, false, false, false]);
  assert.deepEqual(q.look, p.look);
  assert.deepEqual(q.rooms, p.rooms);
  assert.deepEqual(Object.keys(q).sort(), ['house', 'look', 'open', 'rooms', 'skin']);
  const tail = '?visit=&preview=15&house=' + code;
  assert.equal(World.context(World.link(tail, 'ja')).house, code);
  assert.equal(World.context('?house=' + code).house, '');
  for (let broken of [
    code + 'a',
    'B0' + code.slice(2),
    'B1__' + code.slice(4),
    code + '___',
    null,
    'x'.repeat(400),
  ])
    assert.equal(P.unpack(broken), null);
});
test('House, portrait and village exports are inline and contain no ledger', () => {
  const p = P.fresh();
  p.look[0] = [1, 1, 2, 0, 0, 0];
  p.welcome = day;
  const village = card({ ...World.progress(World.demo()), home: p, source: 'demo', name: 'Town' });
  assert.match(village, /id="cottage"/);
  assert.match(village, /id="look-0"/);
  for (const svg of [
    village,
    I.exportArt(I.scene({ p, friend: 2, rest: 100, tea: true })),
    I.exportArt(I.scene({ p, pose: p.look[0] })),
  ]) {
    assert.match(svg, /prefers-reduced-motion/);
    assert.doesNotMatch(svg, /20261216|<script|foreignObject|ledger|<image|onload=|purchases/);
  }
});
