// Terrain, blueprint codec, route graph and the local construction ledger.
// A city plan is pure data. All indices are tile indices. Actors are deliberately transient.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    F = node ? require('./field') : root.TrailField;
  const W = 96,
    H = 60,
    size = W * H,
    at = (x, y) => (x >= 0 && x < W && y >= 0 && y < H ? y * W + x : -1),
    X = (i) => i % W,
    Y = (i) => Math.floor(i / W),
    district = (i) => Math.floor(X(i) / 32) + 3 * Math.floor(Y(i) / 30);
  const start = at(12, 10),
    gate = at(1, 10),
    zone = (z) => at(12 + (z % 3) * 32, 10 + Math.floor(z / 3) * 30);
  const range = (n) => Array.from({ length: n }, (_, i) => i),
    int = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
  const ground = (t) => t % 10,
    path = (t) => Math.floor(t / 10) % 10,
    elevation = (t) => Math.floor(t / 100),
    wet = (t) => ground(t) >= 5;
  const validTile = (t) =>
    int(t, 397) && ground(t) < 8 && (!path(t) || (wet(t) ? [4, 6, 9].includes(path(t)) : path(t) !== 4));
  const home = 152,
    garden = home + 100,
    resident = (k) => (k - home) % 100,
    isBuilding = (k) => k < 52 || k >= home,
    tree = (k) => k >= 52 && k < 82,
    solid = (k) => isBuilding(k) || tree(k) || k >= 132;
  const offsets = [W, -1, -W, 1],
    front = (p) => p[1] + offsets[p[2]];
  function cells([k, i, r]) {
    if (!isBuilding(k)) return [i];
    const x = X(i),
      y = Y(i);
    return r % 2
      ? [-1, 0, 1].flatMap((d) => [at(x, y + d), at(x + (r === 1 ? 1 : -1), y + d)])
      : [-1, 0, 1].flatMap((d) => [at(x + d, y), at(x + d, y + (r === 0 ? -1 : 1))]);
  }
  const next = Array.from({ length: size }, (_, i) =>
    [at(X(i) + 1, Y(i)), at(X(i) - 1, Y(i)), at(X(i), Y(i) + 1), at(X(i), Y(i) - 1)].filter((p) => p >= 0),
  );
  const edge = (i, j, t) =>
    elevation(t[i]) === elevation(t[j]) || [i, j].some((n) => [3, 5].includes(path(t[n])));
  function initial() {
    const tiles = Array(size).fill(0),
      things = [],
      lines = [];
    for (let z = 0; z < 6; z++) {
      const a = (z % 3) * 32,
        b = Math.floor(z / 3) * 30;
      for (let v = 0; v < 30; v++)
        for (let u = 0; u < 32; u++) {
          let t = z === 3 ? 1 : z === 5 && v > 12 ? 2 : 0;
          if (z === 4 && u >= 14 && u < 31 && v <= 7) t = 100;
          if (z === 2 && (u - 21) ** 2 + (v - 20) ** 2 < 20) t = 6;
          if (z === 5 && v >= 19 && v <= 23 && u > 17 && u < 30) t = 5;
          if (v >= 14 && v <= 16) t = 5;
          if (u === 26 && v >= 14 && v <= 20 && z === 5) t = 5;
          if ([4, 13, 23].includes(u)) t = wet(t) ? 45 : t >= 100 ? 130 : 10 + (t % 10);
          if (v === 10) t = 10;
          if (v === 11) t = 20;
          if (v === 12) t = 70;
          if (v === 25) t = 80;
          if (v === 18) t = 90 + ground(t);
          if (v === 7 && z === 4 && u === 22) t = 130;
          if (v === 8 && z === 4 && u === 22) t = 30;
          if (z === 4 && u === 27 && v <= 14)
            t = v === 7 ? 107 : v < 7 ? 105 : v === 10 ? 45 : v === 11 ? 45 : v === 12 ? 45 : 5;
          if (u === 4 && [11, 12, 25].includes(v)) t = 10;
          tiles[at(a + u, b + v)] = t;
        }
      const seed = (k, x, y, c = k < 52 ? (k % 8) + 8 * ((k + 3) % 8) + 128 + 512 * (k % 8) : 0) =>
        things.push([k, at(a + x, b + y), 0, c, 0]);
      const themes = [
        [0, 1, 2, 3, 4],
        [5, 6, 7, 8, 9],
        [10, 11, 12, 13, 14],
        [15, 16, 17, 18, 19],
        [20, 21, 22, 23, 24],
        [25, 26, 27, 28, 29],
      ];
      const m = themes[z];
      seed(m[0], 8, 9);
      seed(m[1], 17, 9);
      seed(m[2], 20, 9);
      seed(m[3], 8, 22);
      seed(m[4], z === 2 ? 15 : 16, 22);
      for (const u of [2, 6, 11, 15, 18, 22, 25, 30])
        for (const v of [3, 6, 27]) {
          if ((z === 4 && u === 22) || (z === 4 && u === 25 && v < 8)) continue;
          seed(52 + ((u + z * 3 + v) % 18), u, v);
        }
      for (let n = 0; n < 38; n++) {
        const u = (n * 11 + z) % 32,
          v = [4, 13, 17, 24][n % 4],
          i = at(a + u, b + v);
        if (!wet(tiles[i]) && !path(tiles[i]) && !things.some((q) => q[1] === i))
          seed(82 + ((n + z) % 40), u, v);
      }
      for (const u of [6, 11, 18, 24, 29])
        if (!wet(tiles[at(a + u, b + 19)])) seed(u === 18 ? 146 : 142, u, 19);
      seed(143, 10, 9);
      seed(143, 22, 9);
      // Planted banks, small orchards and a windbreak leave buildable meadows open.
      const beds = [
        [2, 9],
        [5, 8],
        [6, 9],
        [14, 9],
        [15, 9],
        [24, 9],
        [26, 9],
        [29, 8],
        [30, 9],
        [1, 20],
        [3, 21],
        [5, 23],
        [11, 22],
        [19, 21],
        [28, 23],
        [29, 23],
        [27, 3],
        [27, 4],
        [29, 4],
        [30, 5],
        [2, 27],
        [5, 28],
        [20, 28],
        [27, 28],
      ];
      for (const [u, v] of beds) {
        const n = at(a + u, b + v);
        if (!path(tiles[n]) && !wet(tiles[n]) && !things.some((q) => q[1] === n))
          seed([59, 74, 58, 70, 52, 78][z] + (u % 2), u, v);
      }
      for (const v of [13, 17])
        for (const u of [1, 2, 5, 6, 7, 14, 15, 20, 21, 24, 25, 30]) {
          const n = at(a + u, b + v);
          if (!wet(tiles[n]) && !path(tiles[n]) && !things.some((q) => q[1] === n))
            seed(82 + ((z * 4 + u + v) % 20), u, v);
        }
    }
    for (const [mode, y] of [
      [0, 10],
      [1, 12],
      [2, 11],
      [3, 25],
      [4, 14],
      [5, 5],
    ]) {
      for (const x of [10, 42]) lines.push([mode, at(x, y), at(x + 32, y)]);
    }
    // Branches form a continuous electric bus loop through both banks.
    lines.push(
      [0, at(74, 10), at(74, 40)],
      [0, at(74, 40), at(10, 40)],
      [0, at(10, 40), at(10, 10)],
      [4, at(10, 44), at(74, 44)],
      [5, at(42, 35), at(74, 5)],
    );
    return { tiles, things, lines, names: Array(6).fill(''), stars: [] };
  }
  const base = initial(),
    freshPlan = () => structuredClone(base);
  const distance = (a, b) => Math.abs(X(a) - X(b)) + Math.abs(Y(a) - Y(b));
  function graph(plan) {
    const { tiles, things, lines } = plan,
      occupied = new Int16Array(size).fill(-1),
      block = new Uint8Array(size),
      doors = [],
      homes = new Set();
    const bad = (why, i) => ({ why, i });
    for (let i = 0; i < size; i++) {
      if (!validTile(tiles[i])) return bad('surface', i);
      if (wet(tiles[i]) && !path(tiles[i])) block[i] = 1;
    }
    for (let index = 0; index < things.length; index++) {
      const p = things[index],
        [k, i, r, color, age] = p;
      if (!int(k, 351) || !int(i, size - 1) || !int(r, 3) || !int(color, 4095) || !int(age, 1e9))
        return bad('bounds', i);
      if (k >= home) {
        if (homes.has(k)) return bad('overlap', i);
        homes.add(k);
      }
      for (const n of cells(p)) {
        if (
          n < 0 ||
          occupied[n] !== -1 ||
          (path(tiles[n]) && solid(k)) ||
          wet(tiles[n]) ||
          elevation(tiles[i]) !== elevation(tiles[n])
        )
          return bad('overlap', n);
        occupied[n] = index;
        if (solid(k)) block[n] = 1;
      }
      if (isBuilding(k)) {
        if (!int(front(p), size - 1) || distance(front(p), i) > 2 || !edge(front(p), i, tiles))
          return bad('door', i);
        doors.push(front(p));
      }
    }
    const seen = new Uint8Array(size),
      queue = new Int16Array(size);
    let a = 0,
      b = 0;
    if (block[gate]) return bad('door', gate);
    queue[b++] = gate;
    seen[gate] = 1;
    while (a < b) {
      const i = queue[a++];
      for (const n of next[i])
        if (!seen[n] && !block[n] && edge(i, n, tiles)) {
          seen[n] = 1;
          queue[b++] = n;
        }
    }
    for (const i of [start, ...range(6).map(zone), ...doors]) if (!seen[i]) return bad('door', i);
    const g = { seen, occupied, block, doors, tiles, links: [] };
    const used = new Set();
    for (const [m, x, y] of lines) {
      if (!int(m, 5) || !int(x, size - 1) || !int(y, size - 1) || x === y) return bad('line', x);
      const token = [m, Math.min(x, y), Math.max(x, y)].join('/');
      if (used.has(token)) return bad('line', x);
      used.add(token);
      const land = (i) => (m !== 4 ? i : next[i].find((n) => seen[n] && !wet(tiles[n])));
      const l = land(x),
        r = land(y);
      if (!seen[l] || !seen[r]) return bad('line', x);
      const route = find(g, x, y, m);
      if (!route.length) return bad('line', x);
      g.links.push({ m, l, r, route });
    }
    return g;
  }
  // Weighted search makes NPCs prefer actual roads and keeps wheels, boats and trams on compatible surfaces.
  function find(g, start, end, m = -1) {
    const t = g.tiles;
    const lanes = [
      [1, 4, 5, 6, 9],
      [7, 1, 4, 5, 9],
      [2, 4, 5, 8, 1],
      [8, 4, 5],
    ];
    const pass = (n) =>
      m === 4
        ? wet(t[n])
        : m === 5 ||
          (g.seen[n] &&
            (m < 0 ||
              lanes[m].includes(path(t[n])) ||
              (m === 3 && path(t[n]) === 1 && next[n].some((v) => path(t[v]) === 8))));
    if (!int(start, size - 1) || !int(end, size - 1) || !pass(start) || !pass(end)) return [];
    if (m === 5) {
      const len = Math.max(Math.abs(X(end) - X(start)), Math.abs(Y(end) - Y(start)));
      return range(len + 1).map((j) =>
        at(
          Math.round(X(start) + ((X(end) - X(start)) * j) / (len || 1)),
          Math.round(Y(start) + ((Y(end) - Y(start)) * j) / (len || 1)),
        ),
      );
    }
    const dist = new Int32Array(size).fill(1e7),
      prev = new Int16Array(size).fill(-1),
      heap = [];
    const put = (n, d) => {
      const e = [n, d + distance(n, end), d];
      let i = heap.length;
      while (i > 0 && e[1] < heap[(i - 1) >> 1][1]) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      heap[i] = e;
    };
    dist[start] = 0;
    put(start, 0);
    while (heap.length) {
      const [i, , d] = heap[0],
        e = heap.pop();
      if (heap.length) {
        let j = 0;
        while (j * 2 + 1 < heap.length) {
          let k = j * 2 + 1;
          if (k + 1 < heap.length && heap[k + 1][1] < heap[k][1]) k++;
          if (e[1] <= heap[k][1]) break;
          heap[j] = heap[k];
          j = k;
        }
        heap[j] = e;
      }
      if (d !== dist[i]) continue;
      if (i === end) {
        const out = [];
        for (let n = i; n !== -1; n = prev[n]) out.push(n);
        return out.reverse();
      }
      for (const n of next[i]) {
        if (!pass(n) || (m !== 4 && !edge(i, n, t))) continue;
        const cost = d + (m === -1 && !path(t[n]) ? 3 : 1);
        if (cost < dist[n]) {
          dist[n] = cost;
          prev[n] = i;
          put(n, cost);
        }
      }
    }
    return [];
  }

  // Delta-coded runs over a fixed seed, variable length integers and a checksum. No player identifiers.
  const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
  function hash(s) {
    let v = 2166136261;
    for (let i = 0; i < s.length; i++) v = Math.imul(v ^ s.charCodeAt(i), 16777619);
    return (v >>> 0).toString(36).padStart(7, '0');
  }
  const clean = (s) =>
    typeof s === 'string' && s.length <= 24 && !/[\x00-\x1f\x7f<>\u202a-\u202e\u2066-\u2069]/.test(s);
  function pack(p) {
    let code = 'C';
    const put = (n) => {
      if (!int(n, 1e9)) throw Error('range');
      while (n >= 32) {
        code += alphabet[(n % 32) + 32];
        n = Math.floor(n / 32);
      }
      code += alphabet[n];
    };
    let last = 0;
    for (let i = 0; i < size; ) {
      if (p.tiles[i] === base.tiles[i]) {
        i++;
        continue;
      }
      let j = i + 1;
      while (j < size && p.tiles[i] === p.tiles[j]) j++;
      put(1 + i - last);
      put(j - i);
      put(p.tiles[i]);
      i = j;
      last = j;
    }
    put(0);
    const seed = new Map(base.things.map((p, i) => [p.join('/'), i])),
      keep = new Set(),
      extra = [];
    for (const item of p.things) {
      const j = seed.get(item.join('/'));
      if (j === undefined) extra.push(item);
      else keep.add(j);
    }
    put(base.things.length - keep.size);
    base.things.forEach((_, i) => {
      if (!keep.has(i)) put(i);
    });
    put(extra.length);
    for (const item of extra) item.forEach(put);
    put(p.lines.length);
    for (const line of p.lines) line.forEach(put);
    for (const name of p.names) {
      const bytes = new TextEncoder().encode(name);
      put(bytes.length);
      bytes.forEach(put);
    }
    put(p.stars.length);
    p.stars.forEach(put);
    return code + hash(code);
  }
  const original = pack(base),
    memo = new Map();
  const unpack = (raw) => structuredClone(decode(raw));
  function decode(raw) {
    const key = raw === '' ? original : raw;
    if (memo.has(key)) return memo.get(key);
    if (
      typeof key !== 'string' ||
      key.length > 42000 ||
      key[0] !== 'C' ||
      key.slice(-7) !== hash(key.slice(0, -7))
    )
      return null;
    try {
      let i = 1;
      const read = (max = 1e9) => {
        let sum = 0,
          f = 1;
        for (let j = 0; j < 6; j++) {
          const v = alphabet.indexOf(key[i++]);
          if (v < 0 || i > key.length - 7) throw Error('truncated');
          sum += (v % 32) * f;
          if (sum > max) throw Error('overflow');
          if (v < 32) return sum;
          f *= 32;
        }
        throw Error('overflow');
      };
      const p = freshPlan();
      let last = 0;
      for (;;) {
        const d = read(size);
        if (!d) break;
        const a = last + d - 1,
          b = read(size);
        if (!b || a + b > size) return null;
        p.tiles.fill(read(397), a, a + b);
        last = a + b;
      }
      const drop = new Set(range(read(base.things.length)).map(() => read(base.things.length - 1)));
      p.things = p.things.filter((_, i) => !drop.has(i));
      for (let j = read(900); j > 0; j--)
        p.things.push([read(351), read(size - 1), read(3), read(4095), read()]);
      p.lines = range(read(32)).map(() => [read(5), read(size - 1), read(size - 1)]);
      p.names = range(6).map(() =>
        new TextDecoder('utf-8', { fatal: true }).decode(
          new Uint8Array(range(read(96)).map(() => read(255))),
        ),
      );
      p.stars = range(read(32)).map(() => read(size - 1));
      if (
        i !== key.length - 7 ||
        p.things.length > 900 ||
        !p.names.every(clean) ||
        graph(p).why ||
        pack(p) !== key
      )
        return null;
      if (memo.size >= 10) memo.delete(memo.keys().next().value);
      memo.set(key, p);
      return p;
    } catch {
      return null;
    }
  }
  const count = (p) => {
    const a = Array(home).fill(0);
    for (const [k] of p.things) if (k < home) a[k]++;
    return a;
  };
  const allowances = count(base).map((n, k) => n + (k < 52 ? (k < 30 ? 1 : 0) : 2));
  const publicPlan = (code) => {
    const p = unpack(code);
    if (!p || !code) return '';
    p.stars = [];
    return pack(p);
  };
  const fresh = () => ({
    version: 28,
    rev: 0,
    main: '',
    free: '',
    prior: '',
    sketch: '',
    stock: {},
    cash: 0,
    used: {},
    grants: 0,
    works: 0,
    opened: 1,
  });
  const net = (c) => (c ? range(4).reduce((n, k) => n + ((c.grants >> k) & 1) * 3, 0) - c.cash : 0);

  const earned = (p, c) => Math.max(c.opened, Math.min(6, 1 + Math.floor(development(p) / 2)));
  function development(p) {
    const seeds = new Set(base.things.map((t) => t.join('/')));
    return (
      p.things.reduce((n, t) => n + (seeds.has(t.join('/')) ? 0 : isBuilding(t[0]) ? 2 : 0.25), 0) +
      Math.max(0, p.lines.length - base.lines.length)
    );
  }
  const inventory = (c, p, k) =>
    k >= home ? 0 : Math.max(0, (c.stock[k] || 0) + allowances[k] - count(p)[k]);
  const tier = (k) => (k >= 30 && k < 52 ? Math.floor((k - 30) / 5) + 2 : k >= 148 && k < home ? k - 146 : 1);
  const cost = (k) => (k < 52 ? 2 : 1);
  function quote(c, p) {
    const stock = { ...c.stock };
    let total = 0;
    count(p).forEach((n, k) => {
      const extra = n - allowances[k] - (stock[k] || 0);
      if (extra > 0) {
        stock[k] = (stock[k] || 0) + extra;
        total += extra * cost(k);
      }
    });
    return { stock, total };
  }
  function available(c, p, free) {
    if (free) return true;
    for (let i = 0; i < size; i++) if (district(i) >= c.opened && p.tiles[i] !== base.tiles[i]) return false;
    const frozen = (p) =>
      p.things
        .filter((t) => cells(t).some((n) => district(n) >= c.opened))
        .map((t) => t.join('/'))
        .sort()
        .join('|');
    if (frozen(p) !== frozen(base)) return false;
    if (p.things.some((t) => tier(t[0]) > c.opened)) return false;
    return true;
  }
  function stats(p, pop) {
    const n = p.things.filter((q) => q[0] >= 52 && q[0] < home).length,
      shops = new Set(p.things.filter((q) => q[0] < 52).map((t) => t[0])).size;
    const env = Math.min(100, Math.round(n / 8 + p.tiles.filter(wet).length / 65)),
      transit = Math.min(100, p.lines.length * 4),
      tour = Math.min(100, shops * 2 + Math.floor(env / 6));
    return [
      pop,
      Math.min(100, Math.floor((env + transit + tour) / 3) + Math.min(15, pop)),
      env,
      transit,
      tour,
    ];
  }
  const validMap = (m, max, fn) =>
    !!m &&
    typeof m === 'object' &&
    !Array.isArray(m) &&
    Object.entries(m).every(([k, n]) => int(+k, max) && String(+k) === k && int(n, 1e7) && fn(+k, n));
  const materials = (i) => int(i, 343) && ((i >= 64 && i < 144) || i >= 244);
  function valid(c, field) {
    if (
      !c ||
      c.version !== 28 ||
      !int(c.rev, 1e9) ||
      !int(c.cash, 1e8) ||
      !int(c.grants, 15) ||
      !int(c.works, 15) ||
      !int(c.opened, 6) ||
      !c.opened
    )
      return false;
    if (
      !validMap(c.stock, 151, (_, n) => n <= 900) ||
      !validMap(c.used, 343, (i, n) => materials(i) && n <= (field.spent[i] || 0))
    )
      return false;
    const paid =
      Object.entries(c.stock).reduce((a, [k, n]) => a + cost(+k) * n, 0) +
      range(4).reduce((a, i) => a + ((c.works >> i) & 1) * 2, 0);
    if (paid !== c.cash + Object.values(c.used).reduce((a, b) => a + b, 0)) return false;
    for (const slot of ['main', 'prior', 'free', 'sketch']) {
      if (typeof c[slot] !== 'string') return false;
      const p = decode(c[slot]);
      if (!p || (['main', 'prior'].includes(slot) && (!available(c, p, false) || quote(c, p).total)))
        return false;
    }
    return true;
  }
  function merge(a, b) {
    const covers = (x, y) =>
      x.rev >= y.rev &&
      x.cash >= y.cash &&
      x.opened >= y.opened &&
      (x.works & y.works) === y.works &&
      (x.grants & y.grants) === y.grants &&
      ['stock', 'used'].every((k) => Object.entries(y[k]).every(([i, n]) => x[k][i] >= n));
    if (a.rev === b.rev && (a.main !== b.main || a.free !== b.free)) return null;
    return covers(a, b) ? a : covers(b, a) ? b : null;
  }
  function act(player, expected, op, balance) {
    const c = player.city;
    if (!c || expected !== c.rev) return false;
    const n = { ...c, rev: c.rev + 1 },
      free = op.free === true,
      slot = free ? 'free' : 'main',
      prior = free ? 'sketch' : 'prior';
    let f = player.field;
    if (op.type === 'grant') {
      const id = op.id;
      if (
        free ||
        !int(id, 3) ||
        c.grants & (1 << id) ||
        ![
          f.farm > 0,
          Object.keys(player.purchases).length > 0,
          f.voyage.visited > 0 || f.voyage.donated.length > 0,
          f.voyage.donated.length > 0,
        ][id]
      )
        return false;
      n.grants |= 1 << id;
    } else if (op.type === 'work') {
      const id = op.id;
      if (free || !int(id, 3) || c.works & (1 << id)) return false;
      n.works |= 1 << id;
      n.cash += 2;
      n.opened = Math.min(6, c.opened + 1);
      const p = unpack(c.main);
      let built = false;
      for (const i of range(32 * 30)) {
        const x = 2 + (i % 27),
          y = 6 + Math.floor(i / 27);
        if (y >= 29) break;
        const a = at(x, y);
        p.things.push([[1, 8, 20, 25][id], a, 0, 0, 0]);
        if (!op.avoid?.some((n) => cells(p.things.at(-1)).includes(n)) && !graph(p).why) {
          built = true;
          break;
        }
        p.things.pop();
      }
      if (!built) return false;
      const q = quote(c, p);
      n.stock = q.stock;
      n.cash += q.total;
      n.prior = c.main;
      n.main = pack(p);
    } else if (op.type === 'apply' || op.type === 'restore') {
      const code = op.type === 'restore' ? c[prior] : op.code;
      if (typeof code !== 'string' || code === c[slot]) return false;
      const p = unpack(code);
      if (!p || !available(c, p, free)) return false;
      if (!free) {
        if (
          p.things.some(
            ([k]) =>
              k >= home &&
              !player.neighbors.homes.includes(resident(k)) &&
              !decode(c.main).things.some((t) => t[0] === k),
          )
        )
          return false;
        const q = quote(c, p);
        n.stock = q.stock;
        n.cash += q.total;
        n.opened = earned(p, c);
        if (q.total && materials(op.item) && F.bag(f, op.item) > 0) {
          const result = F.trade(f, f.rev, 'build', { i: op.item });
          if (!result) return false;
          f = result.next;
          n.used = { ...c.used, [op.item]: (c.used[op.item] || 0) + 1 };
          n.cash--;
        }
      }
      n[prior] = c[slot];
      n[slot] = code;
    } else return false;
    const coins = net(n) - net(c);
    if (balance + coins < 0 || !valid(n, f)) return false;
    player.city = n;
    player.field = f;
    return { coins };
  }
  function stroke(a, b, r = 0, square = false) {
    const out = new Set(),
      steps = Math.max(1, distance(a, b));
    for (let k = 0; k <= steps; k++) {
      const x = Math.round(X(a) + ((X(b) - X(a)) * k) / steps),
        y = Math.round(Y(a) + ((Y(b) - Y(a)) * k) / steps);
      for (let u = -r; u <= r; u++)
        for (let v = -r; v <= r; v++) {
          const i = at(x + u, y + v);
          if (i >= 0 && (square || u * u + v * v <= r * r)) out.add(i);
        }
    }
    return [...out];
  }
  function paint(p, cells, tool) {
    for (const i of cells) {
      const t = p.tiles[i],
        h = elevation(t),
        k = ground(t),
        r = path(t);
      p.tiles[i] =
        tool < 8
          ? h * 100 + r * 10 + tool
          : tool < 18
            ? h * 100 + 10 * (tool - 8) + k
            : Math.max(0, Math.min(3, h + (tool === 18 ? 1 : -1))) * 100 + r * 10 + k;
    }
  }
  const api = {
    W,
    H,
    size,
    at,
    X,
    Y,
    district,
    start,
    gate,
    zone,
    range,
    ground,
    path,
    elevation,
    wet,
    home,
    garden,
    resident,
    isBuilding,
    tree,
    solid,
    front,
    cells,
    next,
    edge,
    freshPlan,
    distance,
    graph,
    find,
    pack,
    unpack,
    publicPlan,
    clean,
    original,
    fresh,
    net,
    earned,
    inventory,
    tier,
    cost,
    quote,
    available,
    stats,
    materials,
    valid,
    merge,
    act,
    stroke,
    paint,
  };
  if (node) module.exports = api;
  else root.City = api;
})(globalThis);
