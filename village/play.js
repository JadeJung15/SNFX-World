// Provider-free household save, inventory, placement and transaction rules.
(function (root) {
  'use strict';
  const CityData = typeof module !== 'undefined' ? require('./city') : root.City;
  const Residents = typeof module !== 'undefined' ? require('./neighbors') : root.Neighbors;
  const Field = typeof module !== 'undefined' ? require('./field.js') : root.TrailField;
  const int = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  const vector = (n, make) => Array.from({ length: n }, (_, i) => make(i));
  const count = (a, n) => Array.isArray(a) && a.length === n;
  const validDate = (d) => {
    if (!int(d, 99991231) || d < 10000101) return false;
    const m = Math.floor(d / 100) % 100;
    return m > 0 && m < 13 && d % 100 >= 1 && d % 100 <= new Date(Math.floor(d / 10000), m, 0).getDate();
  };
  const item = (i) => int(i, 83) || (i >= 100 && int(i, 203));
  const makeRooms = () => [
    [
      [100, 5, 3, 0],
      [118, 0, 3, 0],
      [111, 3, 2, 0],
      [116, 11, 5, 0],
      [119, 2, 4, 0],
      [110, 11, 0, 0],
      [103, 7, 0, 0],
      [104, 0, 0, 0],
      [105, 10, 1, 0],
      [106, 4, 0, 0],
      [107, 8, 4, 0],
      [108, 3, 4, 0],
      [101, 9, 2, 0],
      [102, 1, 5, 0],
    ],
    [],
    [],
    [],
    [],
  ];
  const blank = () => [0, 0, 0, 0, 0, 0];
  const fresh = () => ({
    version: 24,
    field: Field.fresh(),
    neighbors: Residents.fresh(),
    city: CityData.fresh(),
    look: vector(4, blank),
    favorites: vector(4, () => []),
    wish: [],
    rooms: makeRooms(),
    skin: vector(5, (i) => [i, 0, i % 3, i % 3, 0]),
    house: [0, 0, 0],
    purchases: {},
    lots: {},
    gifts: 0,
    welcome: 0,
  });
  const base = (i) => (i < 84 ? i % 14 < 2 : i >= 100 && i < 120);
  const gift = (i) => i >= 196 && i <= 199;
  const owns = (s, i) =>
    item(i) &&
    (base(i) ||
      (s.field && Field.owns(s.field, i)) ||
      Object.hasOwn(s.purchases, i) ||
      (gift(i) && !!(s.gifts & (1 << (i - 196)))));
  const styleItem = (slot, code) => slot * 14 + (code % 16) - 1;
  const season = (i) =>
    i < 84 && i % 14 >= 8 && i % 14 <= 11 ? (i % 14) - 8 : i >= 180 && i < 196 ? (i - 180) % 4 : -1;
  const rare = (i) => (i < 84 ? i % 14 === 12 : i >= 170 && i < 180);
  const bond = (i) => (i < 84 && i % 14 === 13 ? Math.floor(i / 14) % 4 : gift(i) ? i - 196 : -1);
  const shop = (i) => (i < 84 ? 0 : [1, 1, 1, 2, 1, 3, 2, 1, 1, 1, 2, 2, 1, 2, 1, 4, 3, 4, 3, 2][i % 20]);
  const stock = (k) => vector(200, (i) => i).filter((i) => item(i) && shop(i) === k && !gift(i));
  function picks(k, d) {
    const a = stock(k).filter((i) => !base(i) && bond(i) < 0);
    const seed = Math.imul(d + 31 * k, 2654435761) >>> 0;
    return vector(Math.min(a.length, 3), (j) => a[(seed + j) % a.length]);
  }
  function price(i, d) {
    if (i >= 200) return [6, 9, 12, 15][i - 200];
    if (base(i) || gift(i)) return 0;
    return Math.max(
      1,
      (rare(i) ? 9 : season(i) >= 0 ? 6 : 3 + (i % 4)) - (picks(shop(i), d).includes(i) ? 2 : 0),
    );
  }
  // A lot is born once per source and day. Its value is zero until sold, then its sale date.
  const rates = [5, 4, 6, 5, 4, 6];
  function records(p) {
    const a = [];
    if (p.welcome) a.push({ kind: 'welcome', day: p.welcome, n: 12 });
    for (const [key, day] of Object.entries(p.purchases)) {
      const i = Number(key);
      a.push({ kind: 'buy', day, i, n: -price(i, day) });
    }
    for (const [key, day] of Object.entries(p.lots)) {
      if (day) {
        const i = Number(key.slice(-1));
        a.push({ kind: 'sell', day, i: i % 3, n: rates[i] });
      }
    }
    return a.sort((a, b) => b.day - a.day);
  }
  const net = (p) =>
    CityData.net(p.city) +
    (p.neighbors ? Residents.net(p.neighbors) : 0) +
    Field.net(p.field) +
    records(p).reduce((total, r) => total + r.n, 0);
  const level = (p) =>
    1 +
    Math.floor(
      ([0, 1, 2, 3].reduce((n, g) => n + Field.medals(p.field, g), 0) +
        Object.keys(p.lots).length +
        Object.keys(p.purchases).length +
        [1, 2, 4, 8].filter((bit) => bit & p.gifts).length * 2) /
        5,
    );
  function claim(p, d) {
    if (p.welcome || !validDate(d)) return false;
    p.welcome = d;
    return true;
  }
  function produce(p, d, source) {
    if (!validDate(d) || !int(source, 5)) return false;
    const key = '' + d + source;
    if (Object.hasOwn(p.lots, key)) return false;
    p.lots[key] = 0;
    return true;
  }
  function inventory(p, i) {
    return Object.keys(p.lots)
      .filter((key) => Number(key.slice(-1)) % 3 === i && !p.lots[key])
      .sort();
  }
  function sell(p, i, d, lot) {
    if (!int(i, 2) || !validDate(d) || !inventory(p, i).includes(lot) || Number(lot.slice(0, 8)) > d)
      return false;
    p.lots[lot] = d;
    return true;
  }
  function buy(p, i, d, candy, hearts) {
    if (!item(i) || !validDate(d) || gift(i) || owns(p, i) || !Number.isFinite(candy) || price(i, d) > candy)
      return false;
    const friend = bond(i);
    if (friend >= 0 && !(hearts[friend] >= 3)) return false;
    p.purchases[i] = d;
    p.wish = p.wish.filter((n) => n !== i);
    return true;
  }
  function invite(p, i, hearts) {
    if (!int(i, 3) || !(hearts[i] >= 3) || p.gifts & (1 << i)) return false;
    p.gifts |= 1 << i;
    return true;
  }
  const W = 12,
    H = 7,
    start = 6 * W + 5;
  function size(i, r) {
    const k = i % 20;
    let w = [0, 1, 3, 4, 7, 9, 12, 14, 15].includes(k) ? 2 : 1,
      h = k === 1 ? 2 : 1;
    return r % 2 ? [h, w] : [w, h];
  }
  function cells([i, x, y, r]) {
    const [w, h] = size(i, r);
    return vector(w * h, (j) => x + (j % w) + W * (y + Math.floor(j / w)));
  }
  function adj(n) {
    return [n - W, n + W, ...(n % W ? [n - 1] : []), ...(n % W < W - 1 ? [n + 1] : [])].filter((i) =>
      int(i, W * H - 1),
    );
  }
  function flood(room, from = start) {
    const blocked = new Set(room.flatMap(cells)),
      prev = new Map(),
      q = [];
    if (int(from, W * H - 1) && !blocked.has(from)) {
      q.push(from);
      prev.set(from, null);
    }
    for (let j = 0; j < q.length; j++)
      for (const n of adj(q[j]))
        if (!blocked.has(n) && !prev.has(n)) {
          prev.set(n, q[j]);
          q.push(n);
        }
    return { prev, blocked };
  }
  function route(room, from, target) {
    const { prev } = flood(room, from);
    if (!prev.has(target)) return null;
    const path = [];
    for (let n = target; n !== from; n = prev.get(n)) path.push(n);
    return path.reverse();
  }
  function near(room, from, piece) {
    const candidates = cells(piece)
      .flatMap(adj)
      .map((n) => route(room, from, n))
      .filter(Boolean);
    return candidates.sort((a, b) => a.length - b.length)[0] || null;
  }
  function fits(room) {
    if (!Array.isArray(room) || room.length > 28) return false;
    const used = new Set([start, start + 1]);
    for (const p of room) {
      if (!count(p, 4)) return false;
      const [i, x, y, r] = p;
      if (!int(i, 199) || i < 100 || !int(x, W - 1) || !int(y, H - 1) || !int(r, 3)) return false;
      const [w, h] = size(i, r);
      if (x + w > W || y + h > H) return false;
      for (const n of cells(p)) {
        if (used.has(n)) return false;
        used.add(n);
      }
    }
    const { prev, blocked } = flood(room);
    return (
      prev.size + blocked.size === W * H &&
      room.every((p) => cells(p).some((n) => adj(n).some((a) => prev.has(a))))
    );
  }
  function okRooms(rooms) {
    if (!count(rooms, 5) || !rooms.every(fits)) return false;
    const ids = rooms.flat().map((p) => p[0]);
    return ids.length === new Set(ids).size;
  }
  function place(rooms, k, p) {
    const next = rooms.map((a) => a.filter((x) => x[0] !== p[0]));
    next[k].push(p);
    return okRooms(next) ? next : null;
  }
  function looks(row, ownsItem = () => true) {
    return (
      count(row, 6) &&
      row.every(
        (c, k) => c === 0 || (int(c, 142) && c % 16 >= 1 && c % 16 <= 14 && ownsItem(styleItem(k, c))),
      )
    );
  }
  const publicOk = (p) =>
    p &&
    count(p.look, 4) &&
    p.look.every((a) => looks(a)) &&
    count(p.house, 3) &&
    p.house.every((n) => int(n, 5)) &&
    count(p.skin, 5) &&
    p.skin.every((a) => count(a, 5) && a.every((n, i) => int(n, [5, 5, 3, 3, 3][i]))) &&
    okRooms(p.rooms);
  function validate(s) {
    if (s && s.field === undefined) s = { ...s, field: Field.fresh() };
    if (s?.field) s = { ...s, field: Field.migrate(s.field) };
    if (!Field.validate(s?.field)) return null;
    if (s.neighbors === undefined) s = { ...s, neighbors: Residents.fresh() };
    if (!Residents.valid(s.neighbors, s.field)) return null;
    if (s.city === undefined) s = { ...s, city: CityData.fresh() };
    if (!CityData.valid(s.city, s.field)) return null;
    if (
      !s ||
      s.version !== 24 ||
      !publicOk(s) ||
      !int(s.gifts, 15) ||
      (s.welcome !== 0 && !validDate(s.welcome))
    )
      return null;
    for (const field of ['purchases', 'lots']) {
      const obj = s[field];
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
      for (const [key, d] of Object.entries(obj)) {
        if (field === 'purchases') {
          const i = Number(key);
          if (String(i) !== key || !item(i) || base(i) || gift(i) || !validDate(d)) return null;
        } else if (
          !/^\d{8}[0-5]$/.test(key) ||
          !validDate(Number(key.slice(0, 8))) ||
          (d !== 0 && (!validDate(d) || d < Number(key.slice(0, 8))))
        )
          return null;
      }
    }
    if (
      !Array.isArray(s.wish) ||
      s.wish.length > 184 ||
      new Set(s.wish).size !== s.wish.length ||
      s.wish.some((i) => !item(i) || i >= 200 || gift(i) || owns(s, i))
    )
      return null;
    const ok = (row) => looks(row, (i) => owns(s, i));
    if (
      !s.look.every(ok) ||
      !count(s.favorites, 4) ||
      s.favorites.some((a) => !Array.isArray(a) || a.length > 4 || !a.every(ok))
    )
      return null;
    if (s.rooms.some((a, k) => (a.length && k && !owns(s, 199 + k)) || a.some((p) => !owns(s, p[0]))))
      return null;
    return Object.fromEntries(Object.keys(fresh()).map((k) => [k, s[k]]));
  }
  function merge(a, b) {
    const p = {
      ...a,
      gifts: a.gifts | b.gifts,
      welcome: a.welcome || b.welcome,
      purchases: { ...a.purchases },
      lots: { ...a.lots },
    };
    for (const k of ['lots', 'purchases'])
      for (const [id, date] of Object.entries(b[k])) {
        const v = p[k][id];
        p[k][id] = v || date;
      }
    p.neighbors = Residents.merge(a.neighbors, b.neighbors);
    if (!p.neighbors) return null;
    p.city = CityData.merge(a.city, b.city);
    if (!p.city) return null;
    p.field = Field.merge(a.field, b.field);
    if (!p.field) return null;
    p.wish = p.wish.filter((i) => !owns(p, i));
    return p;
  }
  // Only public styles, ownership of rooms, and positions. No journal or provider IDs.
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  function pack(p) {
    const open = p.open ?? p.rooms.map((_, j) => j === 0 || owns(p, 199 + j));
    let code = 'B' + alphabet[open.reduce((n, on, i) => n + (on ? 1 << i : 0), 0)];
    for (const x of p.look.flat()) code += alphabet[x >> 6] + alphabet[x & 63];
    for (const n of [...p.house, ...p.skin.flat()]) code += alphabet[n];
    for (const [k, room] of p.rooms.entries())
      for (const [i, x, y, r] of room) {
        const v = (((i - 100) * 5 + k) * 84 + x + 12 * y) * 4 + r;
        code += alphabet[v >> 12] + alphabet[(v >> 6) & 63] + alphabet[v & 63];
      }
    return code;
  }
  function unpack(code) {
    if (
      typeof code !== 'string' ||
      code.length < 78 ||
      code.length > 378 ||
      (code.length - 78) % 3 ||
      !/^B[\w-]+$/.test(code)
    )
      return null;
    const bytes = Array.from(code, (ch) => alphabet.indexOf(ch));
    const mask = bytes[1];
    if (!(mask & 1) || mask >= 32) return null;
    let offset = 2;
    const read = () => bytes[offset++];
    const look = vector(4, () => vector(6, () => read() * 64 + read())),
      house = vector(3, read),
      skin = vector(5, () => vector(5, read));
    const rooms = vector(5, () => []),
      open = vector(5, (i) => !!(mask & (1 << i)));
    while (offset < bytes.length) {
      let n = read() * 4096 + read() * 64 + read(),
        r = n % 4;
      n >>= 2;
      const t = n % 84;
      n = Math.floor(n / 84);
      const j = n % 5;
      if (!open[j]) return null;
      rooms[j].push([100 + Math.floor(n / 5), t % 12, Math.floor(t / 12), r]);
    }
    const p = { look, house, skin, rooms, open };
    return publicOk(p) ? p : null;
  }
  const api = {
    fresh,
    owns,
    base,
    bond,
    shop,
    stock,
    picks,
    rare,
    season,
    price,
    claim,
    produce,
    inventory,
    sell,
    rates,
    buy,
    invite,
    net,
    level,
    records,
    styleItem,
    blank,
    W,
    H,
    start,
    cells,
    size,
    route,
    near,
    place,
    fits,
    okRooms,
    validate,
    merge,
    pack,
    unpack,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.VillagePlay = api;
})(globalThis);
