'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'),
  vm = require('node:vm');
const T = require('./town.js');

test('Every door can be reached from the fountain and from the eight other doors', () => {
  assert.equal(new Set(T.places.map((p) => p.key)).size, 9);
  const origins = [...T.places, { door: T.home, name: 'Plaza' }];
  for (const hz of [15, 60, 144]) {
    let trips = 0;
    for (const start of origins)
      for (const end of T.places) {
        if (start === end) continue;
        const hero = T.actor('fox', start.door);
        hero.path = T.route(hero, end.door);
        const context = start.name + ' to ' + end.name + ' at ' + hz + ' Hz';
        for (let f = 0; hero.path.length && f < 25 * hz; f++) {
          T.advance(hero, 1 / hz, 0, 0, hz !== 60);
          assert.ok(T.free(hero.x, hero.y), context);
        }
        assert.ok(T.distance(hero, end.door) < 0.01, context);
        assert.equal(T.entrance(hero), end, context);
        trips++;
      }
    assert.equal(trips, 81);
  }
});

test('Bridges cross the water and the path never crosses a blocked riverbank', () => {
  for (const y of T.bridges) assert.ok(T.clear({ x: 757, y }, { x: 833, y }));
  const start = { x: 756, y: 258 },
    end = { x: 858, y: 258 };
  assert.ok(T.free(start.x, start.y) && T.free(end.x, end.y));
  assert.ok(!T.clear(start, end));
  const p = T.actor('puppy', start);
  p.path = T.route(start, end);
  let crossed = false;
  for (let i = 0; p.path.length && i < 400; i++) {
    T.advance(p, 0.05);
    if (p.x > 765 && p.x < 825) {
      assert.ok(T.bridges.some((y) => Math.abs(p.y - y) <= 18));
      crossed = true;
    }
  }
  assert.ok(crossed);
  assert.ok(T.distance(p, end) < 0.01);
});

test('Manual running stops at the fountain, all buildings, water, trees and the railway', () => {
  const checks = [
    [T.home, 0, -1, 418],
    ...T.places.map((a) => [a.door, 0, -1, a.y]),
    [{ x: 742, y: 582 }, 1, 0, 765],
    [{ x: 334, y: 510 }, 0, -1, 483],
    [{ x: 645, y: 734 }, 0, 1, 763],
  ];
  for (const [spot, dx, dy, bound] of checks) {
    const a = T.actor('rabbit', spot);
    assert.ok(T.free(a.x, a.y), JSON.stringify(spot));
    for (let i = 0; i < 80; i++) T.advance(a, 1, dx, dy, true);
    assert.ok(T.free(a.x, a.y) && !a.moving);
    const offset = (bound - (dx ? a.x : a.y)) * (dx || dy);
    assert.ok(offset > 0 && offset < 10, JSON.stringify({ spot, bound, offset }));
  }
});

test('All four actors turn, walk, run, idle and cancel click navigation without diagonal speed boosts', () => {
  for (const id of T.friends)
    for (const [dx, dy, dir] of [
      [1, 0, 'right'],
      [-1, 0, 'left'],
      [0, -1, 'up'],
      [0, 1, 'down'],
      [1, 1, 'down'],
    ]) {
      const p = T.actor(id, T.home);
      p.path = T.route(p, T.places[1].door);
      T.advance(p, 0.05, dx, dy);
      assert.equal(p.path.length, 0);
      assert.ok(p.moving && !p.running && p.phase > 0);
      assert.ok(Math.abs(T.distance(T.home, p) - 4.4) < 0.001);
      if (!dx || !dy) assert.equal(p.dir, dir);
      T.advance(p, 0.05, dx, dy, true);
      assert.ok(p.running);
      assert.ok(Math.abs(T.distance(T.home, p) - 12.6) < 0.001);
      T.advance(p, 0.05);
      assert.ok(!p.moving && !p.running);
    }
});

test('Blocked and invalid clicks never put an actor in an obstacle', () => {
  for (const p of [
    { x: 576, y: 389 },
    { x: 806, y: 386 },
    { x: 0, y: 36 },
    { x: 9999, y: 9999 },
    { x: Infinity, y: NaN },
    null,
  ]) {
    const a = T.actor('cat', T.home);
    a.path = T.route(a, p);
    for (let i = 0; i < 500 && a.path.length; i++) T.advance(a, 0.08);
    assert.ok(T.free(a.x, a.y));
    assert.equal(a.path.length, 0);
  }
});

test('Restore only trusted fields and use the plaza when an old save falls inside scenery', () => {
  for (const s of [
    null,
    {},
    { x: 575, y: 384 },
    { x: 22, y: 0 },
    { x: 780, y: 300 },
    { x: { toString: 2 }, y: 9 },
    { x: '552', y: 410 },
    { x: 1e9, y: NaN },
  ]) {
    assert.deepEqual(T.restore(s), T.restore());
  }
  for (const lang of ['ko', 'en', 'ja'])
    for (const id of T.friends)
      for (const season of T.seasons)
        for (const time of T.times)
          for (const weather of T.skies) {
            const save = {
              ...T.places[4].door,
              id,
              season,
              time,
              weather,
              lang,
              music: true,
              effects: false,
              run: true,
            };
            assert.deepEqual(T.restore({ ...save, account: 'other', token: 'discard' }), save);
          }
  assert.deepEqual(
    T.restore({
      id: 'missing',
      season: 'other',
      time: 3,
      lang: 'fake',
      weather: 'none',
      music: 'on',
      run: 1,
      effects: 'false',
    }),
    T.restore(),
  );
});

test('The public village works without an account and preserves every existing deep link', () => {
  const home = fs.readFileSync(__dirname + '/../index.html', 'utf8');
  const script = fs.readFileSync(__dirname + '/../world.js', 'utf8');
  assert.doesNotMatch(script, /fetch\(|XMLHttpRequest|localStorage\.(?:clear|removeItem)/);
  for (const p of T.places) {
    assert.ok(home.includes('href="' + p.key + '/index.html"'));
    assert.ok(fs.existsSync(__dirname + '/../' + p.key + '/index.html'));
    assert.ok(fs.existsSync(__dirname + '/../art/' + p.key + '.svg'));
    assert.ok(script.includes("'" + p.name + "'"));
  }
});

test('The music clock and footsteps can be muted independently, and stop when hidden', () => {
  const played = [];
  class MockAudio {
    currentTime = 0;
    state = 'running';
    createGain() {
      return {
        gain: { setTargetAtTime() {}, setValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect() {
          return this;
        },
      };
    }
    createOscillator() {
      return {
        frequency: {},
        connect(bus) {
          return bus;
        },
        start() {
          played.push(this.type);
        },
        stop() {},
      };
    }
    async suspend() {
      this.state = 'suspended';
    }
    async resume() {
      this.state = 'running';
    }
  }
  const host = { AudioContext: MockAudio };
  vm.runInNewContext(fs.readFileSync(__dirname + '/sound.js', 'utf8'), host);
  const prefs = { music: false, effects: true };
  const audio = host.VillageSound.create(prefs);
  audio.tick();
  assert.deepEqual(played, []);
  audio.wake();
  audio.tick();
  audio.sound('walk');
  assert.deepEqual(played, ['triangle']);
  prefs.effects = false;
  prefs.music = true;
  audio.levels();
  audio.sound('enter');
  audio.tick();
  assert.deepEqual(played.slice(1), ['sine', 'sine', 'sine', 'sine']);
  prefs.effects = true;
  audio.pause(true);
  audio.sound('greet');
  assert.equal(played.length, 5);
  audio.pause(false);
  audio.sound('greet');
  assert.equal(played.length, 8);
});

test('All walkable pixels are connected to the plaza, including narrow shorelines', () => {
  const seen = new Uint8Array(T.W * T.H),
    queue = new Uint32Array(seen.length);
  let head = 0,
    tail = 0;
  seen[T.home.y * T.W + T.home.x] = 1;
  queue[tail++] = T.home.y * T.W + T.home.x;
  while (head < tail) {
    const n = queue[head++];
    for (const i of [n - 1, n + 1, n + T.W, n - T.W])
      if (!seen[i] && T.free(i % T.W, Math.floor(i / T.W))) {
        seen[i] = 1;
        queue[tail++] = i;
      }
  }
  for (let x = 0; x < T.W; x++)
    for (let y = 0; y < T.H; y++)
      if (T.free(x, y) && !seen[y * T.W + x]) assert.fail('Isolated pixel at ' + x + ', ' + y);
  for (const spot of [
    { x: 758, y: 260 },
    { x: 850, y: 148 },
    { x: 1074, y: 530 },
    { x: 754, y: 670 },
  ]) {
    assert.ok(T.free(spot.x, spot.y));
    const hero = T.actor('cat', spot);
    hero.path = T.route(hero, T.home);
    for (let j = 0; j < 500 && hero.path.length; j++) T.advance(hero, 0.08, 0, 0, true);
    assert.ok(T.distance(hero, T.home) < 0.1);
  }
});
