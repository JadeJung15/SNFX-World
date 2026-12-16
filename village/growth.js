// A single public snapshot travels with the village. Editors never need to refetch it.
(function (root) {
  'use strict';
  const prefix = 'snfx-world:2.1:',
    ttl = 15 * 60 * 1000;
  const valid = (s) => typeof s === 'string' && /^[a-z0-9](?:[a-z0-9]|-(?=[a-z0-9])){0,38}$/i.test(s);
  const clean = (s, n) =>
    typeof s === 'string'
      ? Array.from(s.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim())
          .slice(0, n)
          .join('')
      : '';
  const number = (n) => Number.isSafeInteger(n) && n >= 0 && n <= 1e10;
  const repoName = (s) => typeof s === 'string' && /^[\w.-]{1,100}$/.test(s) && s !== '.' && s !== '..';
  const pet = () => (typeof module !== 'undefined' ? require('../pet/pet.js') : root.Pet);
  function checked(s, user) {
    if (
      !valid(s?.user) ||
      s.user.toLowerCase() !== user.toLowerCase() ||
      !number(s.total) ||
      !number(s.count) ||
      !Number.isSafeInteger(s.at) ||
      s.at <= 0 ||
      s.at > Date.now() + 60000 ||
      !Number.isSafeInteger(s.id) ||
      s.id < 1 ||
      (s.total ? !Number.isFinite(s.last) || s.last <= 0 : s.last !== null) ||
      !Array.isArray(s.repos) ||
      s.repos.length > 500 ||
      s.repos.length !== Math.min(s.count, 500) ||
      new Set(s.repos.map((r) => r?.name)).size !== s.repos.length ||
      s.repos.some(
        (r) =>
          !repoName(r?.name) ||
          !number(r.stars) ||
          typeof r.fork !== 'boolean' ||
          typeof r.archived !== 'boolean',
      )
    )
      return null;
    const repos = s.repos.map((r) => ({
      name: r.name,
      stars: r.stars,
      language: clean(r.language, 48),
      description: clean(r.description, 160),
      fork: r.fork,
      archived: r.archived,
    }));
    const eligible = repos.slice(0, 100).filter((r) => !r.archived && !r.fork);
    return {
      user: s.user,
      id: s.id,
      display: clean(s.display, 50),
      at: s.at,
      total: s.total,
      last: s.last,
      count: s.count,
      repos,
      stars: repos.reduce((n, r) => n + r.stars, 0),
      profile: {
        user: s.user,
        count: eligible.length,
        stars: eligible.reduce((n, r) => n + r.stars, 0),
        names: eligible.slice(0, 6).map((r) => r.name),
      },
    };
  }
  async function lookup(input, signal, request = fetch) {
    const name = pet().login(input),
      url = 'https://api.github.com/users/' + name;
    const options = {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
      signal,
      headers: { Accept: 'application/vnd.github+json' },
    };
    async function read(response) {
      if ([429, 403].includes(response.status)) throw Error('limit');
      if ([404, 422].includes(response.status)) throw Error('unknown');
      if (!response.ok) throw Error('network');
      return response.json();
    }
    const profile = await read(await request(url, options));
    if (
      !valid(profile?.login) ||
      profile.login.toLowerCase() !== name.toLowerCase() ||
      !number(profile.public_repos)
    )
      throw Error('data');
    const user = profile.login,
      count = profile.public_repos;
    // Pet verifies the existence of zero-commit users. Reuse the profile already fetched above.
    const commits = pet().lookup(user, signal, (path, init) =>
      path === 'https://api.github.com/users/' + user
        ? Promise.resolve({ ok: true, status: 200, json: async () => profile })
        : request(path, { ...init, redirect: 'error', referrerPolicy: 'no-referrer' }),
    );
    async function repositories() {
      const repos = [],
        seen = new Set();
      for (let page = 1; (page - 1) * 100 < Math.min(count, 500); page++) {
        const rows = await read(
          await request(
            url + '/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=' + page,
            options,
          ),
        );
        if (!Array.isArray(rows) || rows.length > 100) throw Error('data');
        for (const r of rows) {
          if (
            r?.private !== false ||
            (r.visibility && r.visibility !== 'public') ||
            r.owner?.login?.toLowerCase() !== user.toLowerCase() ||
            !repoName(r.name) ||
            seen.has(r.name)
          )
            continue;
          seen.add(r.name);
          repos.push({
            name: r.name,
            stars: r.stargazers_count,
            language: r.language,
            description: r.description,
            fork: !!r.fork,
            archived: !!r.archived,
          });
        }
        if (rows.length < 100) break;
      }
      return repos;
    }
    const [c, repos] = await Promise.all([commits, repositories()]);
    if (signal?.aborted) throw Error('network');
    const s = checked(
      {
        user,
        id: profile.id,
        display: profile.name,
        at: Date.now(),
        count,
        repos,
        total: c.total,
        last: c.last,
      },
      user,
    );
    if (!s || repos.length !== Math.min(count, 500)) throw Error('data');
    return s;
  }
  function demo(n = 42) {
    const total = number(n) ? Math.min(n, 10000) : 42;
    const repos = ['fox-studio', 'music-box', 'star-garden', 'mochi-cafe', 'meadow-express', 'sky-diary']
      .slice(0, Math.min(6, Math.ceil(total / 14)))
      .map((name, i) => ({
        name,
        stars: i === 0 ? Math.floor(total / 5) : 0,
        description: '',
        language: '',
      }));
    const stars = Math.floor(total / 5);
    return {
      user: '',
      display: '',
      count: repos.length,
      total,
      stars,
      repos,
      last: total ? Date.now() : null,
      profile: { count: repos.length, names: repos.map((r) => r.name), stars },
    };
  }
  const thresholds = [0, 1, 5, 12, 25, 50, 100, 200, 400, 800];
  const placeKeys = ['profile', 'pet', 'room', 'garden', 'aquarium', 'cafe', 'train', 'sky', 'farm'];
  function progress(data) {
    const { total: n, count, stars } = data,
      xp = n + count * 3 + stars * 2;
    const level = thresholds.filter((t) => xp >= t).length + Math.max(0, Math.floor((xp - 800) / 500));
    const threshold = (l) => thresholds[l - 1] ?? 800 + (l - 10) * 500;
    const next = threshold(level + 1),
      floor = threshold(level);
    const hits = (arr) => arr.filter((t) => n >= t).length;
    const values = [
      data.profile.count,
      Math.floor((1 + Math.sqrt(1 + 1.6 * n)) / 2),
      hits([1, 5, 10, 20, 30, 50]),
      n,
      n,
      hits([1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 30]),
      n * 10,
      hits([0, 1, 3, 4, 7, 9, 12, 16, 25]),
      hits([4, 9, 12, 18, 24]),
    ];
    const limits = [6, 6, 6, 24, 12, 12, 340, 9, 5];
    const places = Object.fromEntries(
      placeKeys.map((key, i) => [
        key,
        { value: values[i], rank: Math.min(3, Math.ceil((3 * values[i]) / limits[i])) },
      ]),
    );
    const stage = [1, 3, 5, 7, 9].filter((l) => level >= l).length;
    const badges = [n >= 1, n >= 10, n >= 50, n >= 200, count >= 1, count >= 5, stars >= 1, level >= 9];
    const collection = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((l) => level >= l);
    return { xp, level, next, floor, stage, places, badges, collection, visitor: level >= 4 };
  }
  function changes(prev, current) {
    const a = progress(prev || demo(0)),
      b = progress(current);
    return {
      levels: Math.max(0, b.level - a.level),
      repos: Math.max(0, current.count - (prev?.count || 0)),
      stars: Math.max(0, current.stars - (prev?.stars || 0)),
      commits: Math.max(0, current.total - (prev?.total || 0)),
      places: placeKeys.filter((k) => b.places[k].rank > a.places[k].rank),
      items: b.collection.flatMap((yes, i) => (yes && !a.collection[i] ? [i] : [])),
      badges: b.badges.flatMap((yes, i) => (yes && !a.badges[i] ? [i] : [])),
    };
  }
  function context(search = '', fragment = root.location?.hash || '') {
    const query = new URLSearchParams(search),
      guest = query.has('visit');
    const name = query.get(guest ? 'visit' : 'world') || '';
    const city = guest && /^#city=C[\w-]{8,41999}$/.test(fragment) ? fragment.slice(6) : '';
    const town = clean(query.get('town'), 18);
    const params = new URLSearchParams();
    const raw = query.get(guest ? 'preview' : 'sample');
    const sample = !name && /^\d{1,5}$/.test(raw) ? Math.min(10000, Number(raw)) : null;
    const house = guest && /^[\w-]{78,378}$/.test(query.get('house')) ? query.get('house') : '';
    const neighbors = guest && /^N[\w-]{99}$/.test(query.get('neighbors')) ? query.get('neighbors') : '';
    const museum = guest && /^A[0-5]{2}[\w-]{44}$/.test(query.get('museum')) ? query.get('museum') : '';
    const display =
      guest && /^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(query.get('display')) ? query.get('display') : '';
    const rawPlan = query.get('plan');
    const plan = guest && rawPlan && /^[\w-]{1,400}$/.test(rawPlan) ? rawPlan : '';
    const sky = query.get('fair');
    const fair = guest && /^[0-5][0-2][0-2][0-4]$/.test(sky) ? sky : '';
    if (guest) {
      if (fair) params.set('fair', fair);
      params.set('visit', valid(name) ? name : '');
      if (town) params.set('town', town);
      if (display) params.set('display', display);
      if (museum) params.set('museum', museum);
      if (neighbors) params.set('neighbors', neighbors);
      if (house) params.set('house', house);
      if (plan) params.set('plan', plan);
      if (sample !== null) params.set('preview', sample);
    } else if (valid(name)) params.set('world', name);
    else if (sample !== null) params.set('sample', sample);
    return {
      guest,
      house,
      museum,
      neighbors,
      city,
      display,
      plan,
      fair,
      sample,
      user: valid(name) ? name : '',
      town,
      tail: params.size ? '&' + params.toString() + (city ? '#city=' + city : '') : '',
    };
  }
  function store(guest, storage) {
    let durable = true;
    function db() {
      return storage ?? (guest ? root.sessionStorage : root.localStorage);
    }
    const base = prefix + (guest ? 'visit:' : 'home:');
    function read(key) {
      try {
        const value = db().getItem(base + key);
        try {
          return JSON.parse(value);
        } catch {
          return null;
        }
      } catch {
        durable = false;
        return null;
      }
    }
    function save(key, value) {
      try {
        db().setItem(base + key, JSON.stringify(value));
        return true;
      } catch {
        durable = false;
        return false;
      }
    }
    function cached(user) {
      if (!valid(user)) return null;
      const key = 'activity:' + user.toLowerCase();
      return checked(read(key), user) || checked(read(key + ':backup'), user);
    }
    function remember(data) {
      const key = 'activity:' + data.user.toLowerCase();
      const old = cached(data.user);
      if (old) save(key + ':backup', old);
      const ok = save(key, data);
      if (!old && ok) save(key + ':backup', data);
      return ok;
    }
    // Keep a small baseline for one day so friends remember the news across round trips.
    function mailKey(user) {
      return 'mail:' + user.toLowerCase();
    }
    function post(data, prev) {
      if (!data.user) return;
      const baseline = prev || demo(0);
      save(mailKey(data.user), {
        at: data.at,
        total: baseline.total,
        count: baseline.count,
        stars: baseline.stars,
        houses: baseline.profile.count,
      });
    }
    function mail(data) {
      if (!data.user) return null;
      const note = read(mailKey(data.user));
      if (
        !number(note?.total) ||
        !number(note.count) ||
        !number(note.stars) ||
        !number(note.houses) ||
        !Number.isSafeInteger(note.at) ||
        note.at > data.at ||
        Date.now() - note.at > 86400000
      )
        return null;
      return changes({ ...note, profile: { count: note.houses } }, data);
    }
    const active = () => {
      const name = read('active');
      return !guest && valid(name) ? name : '';
    };
    return { read, save, cached, remember, active, mail, post, durable: () => durable };
  }
  function entry(key, search = root.location.search, storage) {
    const ctx = context(search);
    const data = ctx.sample !== null ? demo(ctx.sample) : store(ctx.guest, storage).cached(ctx.user);
    if (!data) return null;
    if (key === 'profile') return data.profile;
    if (key === 'train') return { ...data, repos: data.profile.names };
    if (key === 'sky') return { ...data, repos: data.repos.slice(0, 100) };
    return data;
  }
  function link(search, lang) {
    const ctx = context(search);
    const q = new URLSearchParams({ lang });
    return '?' + q + (ctx.guest ? ctx.tail : '');
  }
  // Translate provider data once. A trial snapshot has no verified activity.
  function activity(data) {
    const connected = !!data.user;
    return { connected, workAt: connected && data.total > 0 ? data.last : null };
  }
  const api = {
    activity,
    store,
    lookup,
    checked,
    valid,
    clean,
    demo,
    progress,
    changes,
    context,
    entry,
    placeKeys,
    ttl,
    link,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VillageGrowth = api;
})(globalThis);
