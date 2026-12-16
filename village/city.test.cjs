const { test } = require('node:test');
const assert = require('node:assert/strict');
const C = require('./city'),
  R = require('./routes'),
  A = require('./avenue'),
  L = require('./life'),
  P = require('./play'),
  G = require('./growth'),
  postcard = require('./postcard'),
  F = require('./field');
const { at, range, freshPlan, graph, find, pack, unpack } = C;
const spring = { time: 'day', season: 'spring', weather: 'clear' };
function place(p, k = 2, x = 8, y = 6, r = 0) {
  p.things.push([k, at(x, y), r, 298, 0]);
  return p;
}
const apply = (player, plan, free = false, item = -1, balance = 99) =>
  C.act(player, player.city.rev, { type: 'apply', code: pack(plan), free, item }, balance);
test('Six regions, 52 facilities and 100 different hand-drawn nature and garden items', () => {
  const p = freshPlan(),
    g = graph(p);
  assert.equal(g.why, undefined);
  assert.ok(range(6).every((i) => g.seen[C.zone(i)]));
  assert.equal(A.names.length, 152);
  assert.ok(A.names.every((n) => n.split('|').filter(Boolean).length === 3));
  assert.equal(new Set(range(152).map((i) => JSON.stringify(A.object(i, 0, 0, spring)))).size, 152);
  assert.notDeepEqual(A.object(59, 0, 0, spring), A.object(59, 0, 0, { ...spring, season: 'winter' }));
  assert.notDeepEqual(A.object(70, 0, 0, spring, 0, 0), A.object(70, 0, 0, spring, 0, 2));
  assert.notDeepEqual(A.object(2, 0, 0, spring), A.object(2, 0, 4095, spring));
});
test('Brush interpolates and deduplicates tiles, clips edges and supports stepped slopes', () => {
  const p = freshPlan(),
    i = at(8, 6);
  assert.equal(C.stroke(i, i, 2, true).length, 25);
  assert.equal(C.stroke(i, i, 2).length, 13);
  assert.equal(C.stroke(0, 0, 1, true).length, 4);
  const line = C.stroke(at(6, 6), at(11, 6));
  assert.equal(line.length, 6);
  C.paint(p, [i], 18);
  assert.equal(C.elevation(p.tiles[i]), 1);
  assert.equal(graph(p).seen[i], 0);
  C.paint(p, [i], 11);
  assert.equal(graph(p).seen[i], 1);
  C.paint(p, [i], 19);
  assert.equal(p.tiles[i], 30);
  C.paint(p, [i], 7);
  assert.equal(graph(p).why, 'surface');
  C.paint(p, [i], 14);
  assert.equal(graph(p).seen[i], 1);
});
test('Footprint in all four orientations, blocked entrances, existing stops and broken bridges are checked', () => {
  for (const r of range(4)) {
    const p = place(freshPlan(), 2, 8, 6, r),
      q = p.things.at(-1),
      g = graph(p);
    assert.ok(g.seen[C.front(q)]);
    assert.equal(C.cells(q).filter((i) => g.block[i]).length, 6);
    C.paint(p, [C.front(q)], 6);
    assert.equal(graph(p).why, 'door');
  }
  assert.equal(graph(place(freshPlan(), 2, 8, 9)).why, 'overlap');
  const p = freshPlan();
  C.paint(p, [at(10, 12)], 8);
  assert.equal(graph(p).why, 'line');
  const q = freshPlan();
  C.paint(q, [C.gate], 8);
  C.paint(q, [C.gate], 5);
  assert.equal(graph(q).why, 'door');
});
test('Road edits and a bridge reroute a pedestrian and a commuter, new stops require compatible roads', () => {
  const p = freshPlan(),
    a = at(12, 13),
    b = at(12, 17),
    g = graph(p);
  const before = find(g, a, b);
  assert.ok(before.length > 5);
  C.paint(p, C.stroke(at(12, 14), at(12, 16)), 12);
  const after = find(graph(p), a, b);
  assert.deepEqual(after, C.stroke(a, b));
  C.paint(p, [a, b], 9);
  p.lines.push([0, a, b]);
  const next = graph(p);
  assert.deepEqual(next.links.at(-1).route, after);
  const sim = R.create(p, next, [0], a);
  assert.ok(sim.move(b));
  assert.deepEqual(sim.player.walk, after);
  p.lines.push([0, b, a]);
  assert.equal(graph(p).why, 'line');
});
test('Passengers walk to stops, board each of six vehicles, follow the route and disembark', () => {
  const p = freshPlan(),
    g = graph(p);
  for (const mode of range(6)) {
    const sim = R.create(p, g, []),
      e = sim.stops.find((t) => t.m === mode);
    assert.ok(sim.ride(e));
    let aboard = false;
    for (let i = 0; i < 900; i++) {
      sim.tick(0.05, spring);
      if (sim.player.ride) {
        aboard = true;
        assert.ok(e.route.includes(sim.player.ride.i));
        assert.equal(sim.move(C.start), false);
      }
      if (sim.player.activity === 'arrive') break;
    }
    assert.ok(aboard);
    assert.equal(sim.player.i, e.r);
    assert.equal(sim.player.activity, 'arrive');
  }
});
test('100 simulated actors, lazy distant updates, new facilities, paired outings and rain', () => {
  const p = place(freshPlan(), 5),
    g = graph(p),
    sim = R.create(p, g, range(100));
  let riders = 0,
    attraction = false;
  const clock = performance.now();
  for (let i = 0; i < 4200; i++) {
    sim.tick(1 / 60, spring, (a) => a.x < 16);
    if (i % 30 === 0) {
      riders = Math.max(riders, sim.residents.filter((a) => a.ride).length);
      attraction ||= sim.residents.some((a) => a.goal === C.front(p.things.at(-1)));
    }
  }
  console.log('100 actors / 4200 simulation steps (ms)', Math.round(performance.now() - clock));
  assert.ok(riders > 0);
  assert.ok(attraction);
  assert.ok(sim.residents.every((a) => a.ride || g.seen[a.i]));
  for (let i = 0; i < 600; i++) sim.tick(0.05, { ...spring, weather: 'rain' });
  assert.ok(sim.residents.filter((a) => a.activity === 'shop').length >= 50);
});
test('Compressed plan names, rotation and favorites round trip. Public visits accept only the fragment', () => {
  const p = place(freshPlan(), 2, 8, 6, 2);
  p.names[0] = '별🌙 桜';
  p.stars = [C.start, at(6, 11)];
  const code = pack(p);
  assert.ok(code.length < 300);
  assert.deepEqual(unpack(code), p);
  const copy = unpack(code);
  copy.names[0] = 'no';
  assert.equal(unpack(code).names[0], p.names[0]);
  assert.equal(unpack(code + '0'), null);
  assert.equal(unpack('C'.repeat(42001)), null);
  p.names[0] = '<x>';
  assert.equal(unpack(pack(p)), null);
  const shared = unpack(C.publicPlan(code));
  assert.deepEqual(shared.stars, []);
  assert.equal(shared.names[0], '별🌙 桜');
  const guest = G.context('?visit=&preview=20', '#city=' + code);
  assert.ok(guest.guest);
  assert.equal(guest.city, code);
  assert.ok(guest.tail.endsWith('#city=' + code));
  assert.equal(G.context('?sample=1', '#city=' + code).city, '');
});
test('Creative and normal storage never share funds, building stock, unlocks or materials', () => {
  const p = P.fresh(),
    q = place(place(freshPlan()), 2, 20, 6);
  const locked = place(freshPlan(), 51, 40, 6);
  assert.equal(apply(p, locked), false);
  const before = structuredClone(p.field);
  assert.deepEqual(apply(p, locked, true, 64, 0), { coins: 0 });
  assert.equal(p.city.main, '');
  assert.deepEqual(p.field, before);
  assert.equal(p.city.opened, 1);
  assert.equal(apply(p, q, false, 64, 0), false);
  assert.equal(p.field.rev, 0);
  assert.deepEqual(apply(p, q, false, 64, 1), { coins: -1 });
  assert.equal(F.bag(p.field, 64), 1);
  assert.equal(C.net(p.city), -1);
  assert.equal(p.city.opened, 3);
  assert.ok(P.validate(p));
  assert.equal(apply(p, q), false);
  assert.equal(C.act(p, 0, { type: 'restore' }, 50), false);
  assert.deepEqual(C.act(p, 2, { type: 'restore' }, 0), { coins: 0 });
  assert.equal(p.city.main, '');
  assert.deepEqual(apply(p, q), { coins: 0 });
  assert.equal(p.city.free, pack(locked));
  assert.equal(C.net(p.city), -1);
  assert.equal(F.bag(p.field, 64), 1);
});
test('Civic proposals and activity grants are one-off, insufficient funds and stale saves do not change balances', () => {
  const p = P.fresh();
  assert.equal(C.act(p, 0, { type: 'work', id: 1 }, 1), false);
  assert.equal(C.act(p, 0, { type: 'grant', id: 1 }, 0), false);
  p.purchases[0] = 20261216;
  assert.deepEqual(C.act(p, 0, { type: 'grant', id: 1 }, 0), { coins: 3 });
  assert.equal(C.act(p, 1, { type: 'grant', id: 1 }, 3), false);
  assert.deepEqual(C.act(p, 1, { type: 'work', id: 0 }, 3), { coins: -2 });
  assert.equal(C.act(p, 2, { type: 'work', id: 0 }, 3), false);
  assert.equal(C.net(p.city), 1);
  assert.equal(unpack(p.city.main).things.length, freshPlan().things.length + 1);
  const alt = { ...p.city, main: '' };
  assert.equal(C.merge(p.city, alt), null);
});
test('Resident houses are unique. In normal play only an invited resident can move', () => {
  const p = P.fresh(),
    q = place(freshPlan(), C.home + 2);
  assert.equal(apply(p, q), false);
  p.neighbors.homes[0] = 2;
  place(q, C.garden + 2, 8, 2);
  assert.ok(apply(p, q));
  const sim = R.create(q, graph(q), [2]);
  sim.tick(0.05, spring);
  assert.equal(sim.residents[0].goal, C.front(q.things.at(-1)));
  assert.equal(sim.residents[0].activity, 'garden');
  assert.equal(graph(place(q, C.home + 2, 20, 6)).why, 'overlap');
});
test('2.7 migration, independent owner, fallback after checksum failure and explicit older backup restoration', () => {
  const data = new Map(),
    db = { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) };
  const v = L.vault('~', db),
    old = L.fresh('~');
  delete old.fair.play.city;
  const s = L.parse(JSON.stringify(old), '~');
  assert.deepEqual(s.fair.play.city, C.fresh());
  const q = place(freshPlan());
  assert.ok(apply(s.fair.play, q));
  v.save(s);
  const backup = JSON.stringify(s);
  q.names[0] = 'Dawn';
  assert.ok(apply(s.fair.play, q));
  v.save(s);
  const key = 'snfx-world:2.2:~',
    corrupt = JSON.parse(data.get(key));
  corrupt.fair.play.city.main += 'x';
  data.set(key, JSON.stringify(corrupt));
  assert.equal(v.load().fair.play.city.rev, 1);
  assert.ok(v.recovered());
  assert.equal(v.restore(data.get(key)), null);
  assert.equal(L.parse(backup, 'Another'), null);
  v.save(s);
  const restored = v.restore(backup);
  assert.equal(unpack(restored.fair.play.city.main).names[0], '');
  assert.ok(restored.fair.play.city.rev > 2);
});
test('Standalone district, city and integrated postcard exports have no remote dependencies or private data', () => {
  const home = P.fresh(),
    q = place(freshPlan());
  q.names[0] = 'PrivateName';
  assert.ok(apply(home, q));
  const site = postcard({ ...G.progress(G.demo()), source: 'Demo', name: 'River', home });
  assert.match(site, /id="city-plan"/);
  for (const xml of [
    site,
    A.svg(q, spring, 0, [0, 1]),
    A.svg(q, { ...spring, time: 'night' }, -1, range(40)),
  ]) {
    assert.ok(xml.startsWith('<svg'));
    assert.ok(xml.endsWith('</svg>'));
    assert.doesNotMatch(xml, /NaN|undefined|PrivateName|<script|href="https?:/);
    const ids = Array.from(xml.matchAll(/ id="([^"]+)"/g), (m) => m[1]);
    assert.equal(new Set(ids).size, ids.length);
  }
});
