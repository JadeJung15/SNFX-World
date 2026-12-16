const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('./growth.js');
const Pet = require('../pet/pet.js');
const Farm = require('../farm/farm.js');
const postcard = require('./postcard.js');

function api(total = 0, count = 0, partial = false) {
  const calls = [];
  const request = async (path, options) => {
    const url = new URL(path);
    calls.push(url);
    assert.equal(options.credentials, 'omit');
    assert.equal(options.referrerPolicy, 'no-referrer');
    assert.equal(url.hostname, 'api.github.com');
    const json = async () => {
      if (url.pathname === '/users/Paw')
        return { login: 'Paw', id: 77, public_repos: count, name: 'Paw Prints' };
      if (url.pathname === '/search/commits') {
        assert.match(url.searchParams.get('q'), /^author:Paw is:public /);
        return {
          total_count: total,
          incomplete_results: partial,
          items: total ? [{ commit: { author: { date: '2026-01-01T00:00:00Z' } } }] : [],
        };
      }
      assert.equal(url.pathname, '/users/Paw/repos');
      const start = (Number(url.searchParams.get('page')) - 1) * 100;
      return Array.from({ length: Math.min(100, count - start) }, (_, i) => ({
        owner: { login: 'Paw' },
        name: 'r' + (i + start),
        private: false,
        visibility: 'public',
        stargazers_count: 2,
        fork: i === 1,
        archived: i === 2,
      }));
    };
    return { ok: true, status: 200, json };
  };
  return { calls, request };
}
const sample = (total, count) => G.lookup('Paw', undefined, api(total, count).request);
function storage() {
  const data = new Map();
  return { data, getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
}
test('An empty account is real, needs two calls and stays distinct from a trial', async () => {
  const { calls, request } = api();
  const fresh = await G.lookup('Paw', undefined, request);
  assert.equal(calls.length, 2);
  assert.equal(fresh.user, 'Paw');
  assert.equal(G.demo(0).user, '');
  assert.equal(fresh.last, null);
  assert.equal(G.progress(fresh).level, 1);
  const next = await sample(1, 0);
  assert.equal(G.progress(next).level, 2);
  assert.deepEqual(G.changes(fresh, next).items, [1]);
  assert.equal(G.changes(next, next).commits, 0);
});
test('One snapshot feeds all nine places, with editor-specific repository filters', async () => {
  const { calls, request } = api(41, 3),
    db = storage();
  const data = await G.lookup('Paw', undefined, request);
  const home = G.store(false, db);
  home.remember(data);
  for (const key of G.placeKeys) {
    const result = G.entry(key, '?world=paw', db);
    assert.equal(result.user, 'Paw');
    if (key !== 'profile') assert.equal(result.total, 41);
    assert.equal(G.entry(key, '', db), null);
  }
  assert.equal(calls.length, 3);
  assert.equal(data.stars, 6);
  assert.equal(G.progress(data).xp, 62);
  assert.equal(G.entry('sky', '?world=Paw', db).repos.length, 3);
  assert.deepEqual(G.entry('train', '?world=Paw', db).repos, ['r0']);
  assert.equal(G.entry('profile', '?world=Paw', db).count, 1);
  assert.equal(G.entry('garden', '?sample=0', db).total, 0);
  assert.equal(G.entry('garden', '?world=Paw&sample=4', db).total, 41);
  assert.equal(G.ttl, 15 * 60 * 1000);
});
test('Large accounts have bounded pagination and a full public repository count', async () => {
  const { calls, request } = api(35000, 501);
  const data = await G.lookup('Paw', undefined, request);
  assert.equal(calls.length, 7);
  assert.equal(data.count, 501);
  assert.equal(data.repos.length, 500);
  assert.equal(data.stars, 1000);
  assert.equal(data.profile.count, 98);
  const p = G.progress(data);
  assert.ok(p.next > p.xp && p.floor <= p.xp);
  assert.ok(p.level > 10);
});
test('Zero-star activity unlocks every decoration and matches all editor thresholds', () => {
  const g = (n) => G.progress({ ...G.demo(0), total: n });
  for (const n of [...Array.from({ length: 111 }, (_, i) => i), 200, 400, 800, 1299, 1300, 14500]) {
    const p = g(n);
    const expected = [
      0,
      Pet.progress(n).level,
      require('../room/room.js').gifts.filter((t) => n >= t).length,
      require('../garden/garden.js').growth(n).total,
      require('../aquarium/aquarium.js').school(n).total,
      require('../cafe/cafe.js').service(n).unlocked,
      require('../train/train.js').journey({ total: n }).km,
      require('../sky/sky.js').chart({ total: n }).found.filter(Boolean).length,
      Farm.farm({ total: n }).found.filter((k) => Farm.groups[3].includes(k)).length,
    ];
    assert.deepEqual(
      G.placeKeys.map((k) => p.places[k].value),
      expected,
      'commits ' + n,
    );
    assert.ok(p.floor <= n && p.next > n);
  }
  assert.equal(g(11).visitor, false);
  assert.equal(g(12).visitor, true);
  assert.ok(g(800).collection.every(Boolean));
  assert.equal(g(1300).level, 11);
});
test('Rate limits, unknown users, incomplete searches and partial repo results cannot replace activity', async () => {
  const db = storage(),
    home = G.store(false, db);
  home.remember(await sample(1, 1));
  const update = async (request) => home.remember(await G.lookup('Paw', undefined, request));
  for (const [status, error] of [
    [404, /unknown/],
    [403, /limit/],
    [429, /limit/],
    [503, /network/],
  ]) {
    await assert.rejects(
      update(async () => ({ ok: false, status })),
      error,
    );
  }
  await assert.rejects(
    update(async () => {
      throw new Error('offline');
    }),
    /offline/,
  );
  const { request, calls } = api(50, 1, true);
  await assert.rejects(update(request), /data/);
  assert.equal(calls.filter((u) => u.pathname === '/search/commits').length, 2);
  const original = api(3, 1).request;
  await assert.rejects(
    update(async (...args) =>
      args[0].includes('/repos?') ? { ok: true, json: async () => [] } : original(...args),
    ),
    /data/,
  );
  assert.equal(home.cached('Paw').total, 1);
});
test('Corrupt current records recover their prior snapshot and never leak another account', async () => {
  const db = storage(),
    home = G.store(false, db),
    key = 'snfx-world:2.1:home:activity:paw';
  home.remember(await sample(12, 2));
  home.remember(await sample(25, 2));
  assert.equal(home.cached('Paw').total, 25);
  db.setItem(key, '{broken');
  assert.equal(home.cached('Paw').total, 12);
  db.setItem(key, JSON.stringify({ ...(await sample(4, 1)), user: 'other' }));
  assert.equal(home.cached('Paw').total, 12);
  db.setItem(key + ':backup', 'null');
  assert.equal(home.cached('Paw'), null);
  const denied = G.store(false, {
    getItem() {
      throw new Error();
    },
    setItem() {
      throw new Error();
    },
  });
  assert.equal(denied.cached('Paw'), null);
  assert.equal(denied.save('active', 'Paw'), false);
  assert.equal(denied.durable(), false);
});
test('Visits isolate owner records, even in a shared storage mock and with a malformed link', async () => {
  const db = storage(),
    home = G.store(false, db),
    visit = G.store(true, db);
  home.save('active', 'Paw');
  home.remember(await sample(43, 2));
  const query = '?visit=Paw&world=other&sample=777&town=' + encodeURIComponent('별빛 산책길');
  assert.equal(G.entry('farm', query, db), null);
  visit.remember(await sample(11, 1));
  assert.equal(G.entry('farm', query, db).total, 11);
  assert.equal(home.cached('Paw').total, 43);
  assert.equal(home.active(), 'Paw');
  assert.equal(visit.active(), '');
  assert.equal(G.context('?visit=../../&sample=1').guest, true);
  assert.equal(G.context('?visit=../../&sample=1').user, '');
  assert.equal(G.entry('pet', '?visit=../../&sample=1', db), null);
  assert.equal(G.context(G.link(query, 'ja')).town, '별빛 산책길');
  assert.equal(G.link('?world=Paw', 'ko'), '?lang=ko');
});
test('Friends can report new commits, repositories and stars on return without repeating the celebration', async () => {
  const db = storage(),
    home = G.store(false, db);
  const before = await sample(5, 1),
    now = await sample(13, 3);
  home.remember(now);
  home.post(now, before);
  const back = G.store(false, db),
    mail = back.mail(back.cached('Paw'));
  assert.equal(mail.commits, 8);
  assert.equal(mail.stars, 4);
  assert.equal(mail.repos, 2);
  assert.ok(mail.items.includes(4));
  assert.equal(back.mail(G.demo()), null);
  assert.equal(G.store(true, db).mail(now), null);
  home.post({ ...now, at: Date.now() - 86400001 }, before);
  assert.equal(back.mail(now), null);
});
test('README postcard embeds nine distinct landmarks and four pets without external assets', () => {
  const scene = { ...G.progress(G.demo()), name: '<script>&', source: '@Paw' };
  const svg = postcard(scene);
  const ids = Array.from(svg.matchAll(/ id="([^"]+)"/g), (m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const key of [...G.placeKeys, ...Pet.buddies]) assert.ok(ids.includes(key), key);
  assert.match(svg, /&lt;script&gt;&amp;/);
  assert.doesNotMatch(svg, /<script|<image|href="https?:|onload=/i);
  assert.match(svg, /prefers-reduced-motion/);
  assert.notEqual(svg, postcard({ ...scene, time: 'night', season: 'winter' }));
});
