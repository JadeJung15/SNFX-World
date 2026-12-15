'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const pet = require('./pet.js');
const { runInNewContext } = require('node:vm');
require('./zip.js');

const time = Date.UTC(2026, 11, 15);
const data = { user: 'JadeJung15', total: 19, last: time };
const opts = { name: '보리', color: 1, lang: 'ko' };
const response = (body, status = 200) => ({ status, ok: status === 200, json: async () => body });
test('commit thresholds and XP progress', () => {
  for (const [n, level, earned, next] of [
    [0, 1, 0, 5],
    [4, 1, 4, 5],
    [5, 2, 0, 15],
    [15, 3, 0, 30],
    [19, 3, 4, 30],
    [30, 4, 0, 50],
    [50, 5, 0, 75],
  ]) {
    const p = pet.progress(n);
    assert.deepEqual([p.level, p.earned, p.next], [level, earned, next]);
    assert.ok(p.need > p.earned);
  }
  for (const bad of [NaN, Infinity, null, -1, 2.5, '5']) assert.throws(() => pet.progress(bad));
});
test('feeding, exploring and sleep by elapsed time, including exact boundaries', () => {
  for (const [h, expected] of [
    [0, 'eat'],
    [23.99, 'eat'],
    [24, 'play'],
    [47.99, 'play'],
    [48, 'sleep'],
    [210, 'sleep'],
  ]) {
    assert.equal(pet.mood(data, time + 3600000 * h), expected);
  }
  assert.equal(pet.mood({ total: 0, last: null }, time), 'sleep');
});
test('username is one GitHub login, never a search expression', () => {
  assert.equal(pet.login(' @JadeJung15 '), 'JadeJung15');
  for (const input of [
    '-fox',
    'fox-',
    'x--y',
    'fox is:private',
    'a/b',
    'x?',
    'a'.repeat(40),
    '',
    '@',
    'foo@example.com',
  ])
    assert.throws(() => pet.login(input));
});
test('anonymous public lookup returns only the count and latest authored timestamp', async () => {
  const got = await pet.lookup(data.user, undefined, async (url, opts) => {
    const u = new URL(url);
    assert.equal(u.origin + u.pathname, 'https://api.github.com/search/commits');
    assert.match(u.searchParams.get('q'), /^author:JadeJung15 is:public author-date:<=/);
    assert.equal(u.searchParams.get('sort'), 'author-date');
    assert.equal(u.searchParams.get('order'), 'desc');
    assert.equal(u.searchParams.get('per_page'), '1');
    assert.equal(opts.credentials, 'omit');
    assert.deepEqual(Object.keys(opts.headers), ['Accept']);
    return response({
      total_count: 19,
      items: [{ commit: { author: { date: new Date(time).toISOString() } } }],
    });
  });
  assert.deepEqual(got, data);
});
test('zero public commits distinguished from missing user', async () => {
  const zero = response({ total_count: 0, items: [] });
  const got = await pet.lookup('Fox', null, async (url) =>
    url.includes('search/') ? zero : response({ login: 'fox' }),
  );
  assert.deepEqual(got, { user: 'Fox', total: 0, last: null });
  await assert.rejects(
    pet.lookup('Fox', null, async (url) => (url.includes('search/') ? zero : response({}, 404))),
    /unknown/,
  );
});
test('partial results, limit and error responses cannot replace good data', async () => {
  for (const [body, status, reason] of [
    [{ incomplete_results: true, items: [], total_count: 0 }, 200, /data/],
    [{ total_count: 1, items: [] }, 200, /data/],
    [{}, 403, /limit/],
    [{}, 429, /limit/],
    [{}, 422, /unknown/],
    [{}, 503, /network/],
  ]) {
    await assert.rejects(
      pet.lookup('fox', null, async () => response(body, status)),
      reason,
    );
  }
});
test('cards are deterministic standalone SVG, honor motion preference and escape names', () => {
  const a = pet.card(data, opts, time);
  assert.equal(a, pet.card(data, opts, time));
  assert.match(a, /보리 · Lv.3 · 냠냠 · 19/);
  assert.match(a, /#ff678d/);
  assert.match(a, /@media \(prefers-reduced-motion:no-preference\)/);
  assert.match(pet.card(data, opts, time + 48 * 3600000), /꿈나라/);
  const b = pet.card(data, { ...opts, name: '<script>&"\'' }, time);
  assert.doesNotMatch(b, /<script|href=|onload=|foreignObject|url\(http/i);
  assert.match(b, /&lt;script&gt;&amp;&quot;&apos;/);
  assert.throws(() => pet.nickname('     '));
  assert.throws(() => pet.nickname('a'.repeat(13)));
});
test('exported updater can be parsed and writes only its sibling SVG on success', async () => {
  const written = [];
  const fn = pet.updater(data.user, { ...opts, name: "a';return//" });
  const context = {
    module: { exports: {} },
    console,
    AbortSignal,
    URLSearchParams,
    __dirname: __dirname,
    fetch: async () =>
      response({ total_count: 19, items: [{ commit: { author: { date: new Date().toISOString() } } }] }),
    require: (id) =>
      id === 'node:fs'
        ? { lstatSync: () => undefined, writeFileSync: (file, s) => written.push([file, s]) }
        : require(id),
  };
  await runInNewContext(fn, context);
  assert.equal(written.length, 1);
  assert.equal(written[0][0], require('node:path').join(__dirname, 'snfx-pet.svg'));
  assert.match(written[0][1], /19 공개 커밋/);
});
test('ZIP writer rejects traversal and outputs an archive for valid paths', async () => {
  assert.throws(() => petZip({ '../x': 'x' }));
  const bytes = new Uint8Array(await petZip({ 'snippet.md': '보리' }).arrayBuffer());
  assert.deepEqual(Array.from(bytes.slice(0, 4)), [80, 75, 3, 4]);
});
test('README example agrees with the shipped renderer', () => {
  assert.equal(
    fs.readFileSync(__dirname + '/example.svg', 'utf8'),
    pet.card(data, { name: 'Bori', color: 0, lang: 'en' }, time),
  );
});
test('portable copy includes local assets and only the necessary public stats', () => {
  const build = require('./snapshot.cjs');
  const html = build({ ...data, privateField: 'never-render-this' }, time);
  assert.match(html, /window.savedPet = \{"user":"JadeJung15","total":19/);
  assert.match(html, /data:font\/woff2;base64,/);
  assert.doesNotMatch(html, /never-render-this|<script[^>]+src=|href="style.css"|src="icon.svg"/);
  assert.throws(() => build({ ...data, user: 'bad name' }, time));
});
test('retry a partial search once and never save the partial total', async () => {
  let calls = 0;
  const result = await pet.lookup(data.user, null, async () => {
    calls++;
    if (calls === 1) return response({ incomplete_results: true, total_count: 2, items: [] });
    return response({
      total_count: 19,
      items: [{ commit: { author: { date: new Date(time).toISOString() } } }],
    });
  });
  assert.equal(calls, 2);
  assert.deepEqual(result, data);
});
test('illustrated poses and the app icon stay in sync with the card renderer', () => {
  assert.equal(fs.readFileSync(__dirname + '/icon.svg', 'utf8'), pet.icon());
  const scenes = ['eat', 'play', 'love', 'sleep'].map((pose) => pet.scene(data, opts, pose));
  assert.equal(new Set(scenes).size, 4);
  for (const scene of scenes) {
    const ids = [...scene.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, new Set(ids).size);
    for (const ref of scene.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(ref[1]));
    assert.doesNotMatch(scene, /NaN|undefined|<script|<image |foreignObject|href=/);
  }
});
test('profile set uses a shared banner and a clickable, public-only village', () => {
  const row = (name, extra = {}) => ({ name, owner: { login: data.user }, stargazers_count: 1, ...extra });
  const profile = pet.snapshot(data.user, [
    row('alpha'),
    row('private-project', { private: true }),
    row('beta'),
    row('old', { archived: true }),
    row('someone-else', { owner: { login: 'Other' } }),
    row('fork', { fork: true }),
    row('alpha'),
  ]);
  assert.deepEqual(profile.names, ['alpha', 'beta']);
  assert.equal(profile.stars, 2);
  const kit = pet.profileSet(data, opts, profile, time);
  assert.deepEqual(Object.keys(kit.files), ['snfx/profile.svg', 'snfx/home-1.svg', 'snfx/home-2.svg']);
  for (const name of Object.keys(kit.files)) assert.ok(kit.text.includes('./' + name));
  for (const name of profile.names)
    assert.ok(kit.text.includes('https://github.com/' + data.user + '/' + name + '"'));
  assert.doesNotMatch(JSON.stringify(kit), /private-project|someone-else/);
  assert.match(kit.files['snfx/profile.svg'], /width="1200" height="474" viewBox="0 0 400 158"/);
  assert.match(kit.files['snfx/profile.svg'], /PET XP/);
  assert.match(kit.files['snfx/profile.svg'], /shape-rendering="crispEdges"/);
});
test('all seasons, six scarf colors and a safe empty village', () => {
  const profile = pet.snapshot(data.user, []);
  assert.equal(pet.tones.length, 6);
  const result = pet.profileSet(data, opts, profile, time);
  assert.deepEqual(Object.keys(result.files), ['snfx/profile.svg']);
  assert.doesNotMatch(result.text, /home-/);
  const banners = new Set();
  for (const season of ['spring', 'summer', 'autumn', 'winter']) {
    for (const [color, tone] of pet.tones.entries()) {
      const banner = pet.card(data, { ...opts, season, color }, time);
      assert.ok(banner.includes('#' + tone));
      assert.doesNotMatch(banner, /NaN|undefined|foreignObject|<script/);
      banners.add(banner);
    }
  }
  assert.equal(banners.size, 24);
  assert.throws(() => pet.publicProfile(data, { ...profile, user: 'other' }));
  assert.throws(() => pet.publicProfile(data, { ...profile, count: 1, names: ['../secret'] }));
});
test('a saved profile includes only allowlisted fields and no repository descriptions', () => {
  const build = require('./snapshot.cjs');
  const html = build(data, time, {
    user: data.user,
    count: 1,
    stars: 3,
    names: ['foo'],
    description: 'skip-this-field',
  });
  assert.match(html, /"names":\["foo"\]/);
  assert.doesNotMatch(html, /skip-this-field/);
});

test('the four SNFX buddies have distinct faces, silhouettes and poses, including at level one', () => {
  assert.deepEqual(pet.buddies, ['fox', 'cat', 'rabbit', 'puppy']);
  const shape = (svg) => svg.replaceAll(/#[0-9a-f]{6}/gi, '#ffffff');
  const portraits = pet.buddies.map((key) => shape(pet.icon(key)));
  assert.equal(new Set(portraits).size, 4);
  for (const total of [0, 19, 100]) {
    for (const pose of ['eat', 'play', 'love', 'sleep']) {
      const drawings = pet.buddies.map((key) => {
        const scene = pet.scene({ ...data, total }, { ...opts, pet: key }, pose);
        assert.doesNotMatch(scene, /undefined|NaN|<script|foreignObject|href=/);
        return shape(scene);
      });
      assert.equal(new Set(drawings).size, 4);
    }
  }
});

test('both README editions use the selected buddy and handle older settings', () => {
  const profile = pet.snapshot(data.user, []);
  for (const key of pet.buddies) {
    const prefs = { ...opts, pet: key, season: 'winter' };
    const kit = pet.profileSet(data, prefs, profile, time);
    assert.equal(kit.files['snfx/profile.svg'], pet.card(data, { ...prefs, profile }, time));
    if (key !== 'fox') {
      assert.notEqual(pet.card(data, prefs, time), pet.card(data, { ...prefs, pet: 'fox' }, time));
      assert.notEqual(
        kit.files['snfx/profile.svg'],
        pet.profileSet(data, { ...prefs, pet: 'fox' }, profile, time).files['snfx/profile.svg'],
      );
    }
  }
  for (const bad of [undefined, 'unknown', 'toString', '__proto__', '<script>', ['cat']]) {
    assert.equal(pet.icon(bad), pet.icon('fox'));
    assert.equal(pet.card(data, { ...opts, pet: bad }, time), pet.card(data, opts, time));
  }
});

test('portable updater preserves the chosen pet, nickname and scarf', async () => {
  const now = Date.now();
  for (const key of pet.buddies) {
    const prefs = { ...opts, pet: key, name: '하루', color: 4, season: 'summer' };
    const written = [];
    await runInNewContext(pet.updater(data.user, prefs), {
      module: { exports: {} },
      console,
      AbortSignal,
      URLSearchParams,
      __dirname,
      fetch: async () =>
        response({ total_count: 19, items: [{ commit: { author: { date: new Date(now).toISOString() } } }] }),
      require: (id) =>
        id === 'node:fs'
          ? { lstatSync: () => undefined, writeFileSync: (file, s) => written.push(s) }
          : require(id),
    });
    assert.equal(written.length, 1);
    assert.equal(written[0], pet.card({ ...data, last: now }, prefs, now));
  }
});

test('the published README opens all four pets with matching portraits', () => {
  const readme = fs.readFileSync(__dirname + '/README.md', 'utf8');
  for (const petKey of pet.buddies) {
    const asset = 'assets/' + petKey + '.svg';
    assert.equal(fs.readFileSync(__dirname + '/' + asset, 'utf8'), pet.icon(petKey));
    assert.ok(
      readme.includes(
        'href="https://jadejung15.github.io/SNFX-World/pet/?pet=' + petKey + '"><img src="' + asset + '"',
      ),
    );
  }
});
