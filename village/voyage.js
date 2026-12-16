// Identity-free expedition rules. Stable IDs 0..119 wildlife, 120..155 materials,
// 156..179 camp recipes, 180..263 references to a shared 2.5 fish or mineral.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    C = node ? require('./catalog') : root.TrailCatalog;
  const ids = (n) => Array.from({ length: n }, (_, i) => i);
  const valid = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
  const species = ids(120),
    items = ids(264),
    zones = ids(12);
  const category = (i) =>
    i < 120
      ? [1, 1, 1, 0, 0, 0, 2, 2, 6, 6][i % 10]
      : i < 156
        ? [0, 3, i % 6 === 2 ? 4 : 5][(i - 120) % 3]
        : i < 180
          ? -1
          : i < 244
            ? 2
            : 3;
  const halls = ids(7).map((h) => items.filter((i) => category(i) === h));
  const old = (i) => (i < 180 ? -1 : i < 244 ? i - 180 : i - 120);
  const origin = (i) =>
    i < 120 ? Math.floor(i / 10) : i < 156 ? Math.floor((i - 120) / 3) : i < 180 ? (i - 156) % 12 : -1;
  const rarity = (i) => [0, 0, 1, 0, 1, 1, 0, 2, 2, 3][i % 10];
  const price = (i) =>
    i < 120 ? [2, 3, 5, 9][rarity(i)] : i < 156 ? [1, 2, 6][(i - 120) % 3] : i < 180 ? 6 : C.cost(old(i));
  const need = (i) => [120 + origin(i) * 3 + (i >= 168 ? 1 : 0), i >= 168 ? 69 : 90];
  const conditions = (i) => [0, 0, 1, 0, 2, 3 + (origin(i) % 4), 0, 7, 8, 9][i % 10];
  const seasons = ['spring', 'summer', 'autumn', 'winter'];
  const appears = (i, state, solved) => {
    const n = conditions(i);
    return (
      n === 0 ||
      (n === 1 && state.time === 'night') ||
      (n === 2 && state.time === 'day') ||
      (n >= 3 && n <= 6 && seasons[n - 3] === state.season) ||
      (n === 7 && state.time !== 'day') ||
      (n === 8 && state.weather !== 'clear') ||
      (n === 9 && solved)
    );
  };
  const fresh = () => ({
    version: 26,
    visited: 0,
    seals: 0,
    chests: 0,
    crew: [0, 0, 0, 0],
    boat: [0, 0],
    outfit: 0,
    found: {},
    sold: {},
    best: {},
    colors: {},
    donated: [],
    album: [],
    orders: [0, 0, 0, 0],
    eaten: {},
    log: [],
  });
  const bits = (n) => n.toString(2).split('1').length - 1;
  const qty = (v, i) =>
    (v.found[i] || 0) -
    (v.sold[i] || 0) -
    Number(v.donated.includes(i)) -
    (i >= 120 && i < 156
      ? ((i - 120) % 3 === 0
          ? v.found[156 + origin(i)]
          : (i - 120) % 3 === 1
            ? v.found[168 + origin(i)]
            : 0) || 0
      : 0) -
    (v.eaten[i] || 0);
  const available = (f, i, bag) => (i >= 180 ? bag(f, old(i)) : qty(f.voyage, i));
  const count = (v) => species.filter((i) => v.found[i]).length;
  const xp = (v) =>
    Object.values(v.found).reduce((a, n) => a + n, 0) +
    bits(v.visited) * 2 +
    bits(v.chests) * 4 +
    v.donated.length;
  const rank = (v) => [0, 6, 18, 40, 85, 160].filter((n) => xp(v) >= n).length;
  const complete = (v, h) => halls[h].every((i) => v.donated.includes(i));
  const size = (v) => 1 + [1, 7, 21, 50, 100].filter((n) => v.donated.length >= n).length;
  const reward = (v) =>
    bits(v.chests) * 5 +
    v.orders.reduce((x, n) => x + n * 4, 0) +
    halls.reduce((x, _, h) => x + (complete(v, h) ? 15 : 0), 0) +
    [1, 5, 15, 35, 70, 120, 180, 240].filter((n) => v.donated.length >= n).length * 4 +
    (count(v) === 120 ? 25 : 0);
  const net = (v) => Object.entries(v.sold).reduce((x, [k, n]) => x + n * price(+k), reward(v));
  const order = (v, j) => ((j * 3 + v.orders[j]) % 12) * 10 + [0, 1, 3, 6][v.orders[j] % 4];
  const full = (v, z) =>
    10 * Number(!!(v.visited & (1 << z))) +
    10 * Number(!!(v.chests & (1 << z))) +
    species.filter((i) => origin(i) === z && v.found[i]).length * 8;
  const code = (z) => [z % 3, (z + 1 + (z % 2)) % 3, (z + 2 - (z % 2)) % 3];
  const skin = (v, i) => (v.colors[i] ? 31 - Math.clz32(v.colors[i]) : 0);
  function measure(i, friend, random = Math.random) {
    const roll = random(),
      variant = roll < (friend === 1 ? 0.15 : 0.08) ? 2 : roll < 0.36 ? 1 : 0;
    const mm = Math.round(
      [35, 23, 9, 207, 134, 94, 83, 159, 42, 210][i % 10] * (1 + origin(i) * 0.03 + random() * 1.65),
    );
    return { mm, variant };
  }
  // Recompute earnings from totals so that replaying a save cannot award them twice.
  function apply(f, action, friend, bag) {
    if (!action || !valid(friend, 3)) return null;
    const { op, i, z, mm, variant, state, boat, outfit, answer, photo } = action;
    const v = JSON.parse(JSON.stringify(f.voyage)),
      was = reward(v);
    let points = 0;
    const add = (m, k) => (m[k] = (m[k] || 0) + 1);
    const has = (m, n) => !!(m & (1 << n)),
      zone = valid(z, 11) && has(v.visited, z);
    const specimen = valid(i, 263),
      local = specimen && zone && origin(i) === z;
    const take = (j) => {
      if (bag(f, j) < 1) return false;
      add(f.spent, j);
      return true;
    };
    switch (op) {
      case 'visit':
        if (!valid(z, 11)) return null;
        if (!has(v.crew[friend], z)) points = 1;
        v.visited |= 1 << z;
        v.crew[friend] |= 1 << z;
        break;
      case 'style':
        if (!Array.isArray(boat) || boat.length !== 2 || !boat.every((n) => valid(n, 5)) || !valid(outfit, 3))
          return null;
        v.boat = boat.slice();
        v.outfit = outfit;
        break;
      case 'unlock':
        if (
          !zone ||
          has(v.seals, z) ||
          !Array.isArray(answer) ||
          answer.length !== 3 ||
          !code(z).every((a, j) => answer[j] === a)
        )
          return null;
        v.seals |= 1 << z;
        break;
      case 'chest':
        if (!zone || !has(v.seals, z) || has(v.chests, z)) return null;
        v.chests |= 1 << z;
        add(v.found, 122 + z * 3);
        points = 2;
        break;
      case 'find':
        if (!local || i < 120 || i >= 156 || ((i - 120) % 3 === 2 && !has(v.chests, z))) return null;
        add(v.found, i);
        break;
      case 'record':
        if (
          !local ||
          i >= 120 ||
          !state ||
          !appears(i, state, has(v.seals, z)) ||
          !valid(mm, 2000) ||
          mm === 0 ||
          !valid(variant, 2)
        )
          return null;
        if (!v.found[i]) points = rarity(i) >= 2 ? 3 : 1;
        add(v.found, i);
        v.best[i] = Math.max(mm, v.best[i] || 0);
        v.colors[i] = (v.colors[i] || 0) | (1 << variant);
        if (photo) {
          if (
            !Array.isArray(photo) ||
            photo.length !== 5 ||
            !photo.every((n, j) => valid(n, [3, 3, 2, 2, 3][j]))
          )
            return null;
          v.album = [[i, friend, variant, mm, ...photo], ...v.album.filter((row) => row[0] !== i)].slice(
            0,
            120,
          );
        }
        break;
      case 'donate':
        if (!specimen || category(i) < 0 || v.donated.includes(i)) return null;
        if (i >= 180 ? !take(old(i)) : qty(v, i) < 1) return null;
        v.donated.push(i);
        break;
      case 'sell':
        if (!specimen || i >= 180 || qty(v, i) < 1) return null;
        add(v.sold, i);
        break;
      case 'make': {
        if (!specimen || i < 156 || i >= 180) return null;
        const [material, base] = need(i);
        if (!qty(v, material) || !take(base)) return null;
        add(v.found, i);
        points = 1;
        break;
      }
      case 'share':
        if (!specimen || i < 156 || i >= 180 || qty(v, i) < 1) return null;
        add(v.eaten, i);
        points = 3;
        break;
      case 'order':
        if (v.orders[friend] >= 12 || i !== order(v, friend) || !v.found[i]) return null;
        // Research reports use the notebook entry, never a live animal.
        v.orders[friend]++;
        points = 2;
        break;
      default:
        return null;
    }
    const delta = net(v) - net(f.voyage);
    if (delta)
      v.log = [
        [op === 'sell' ? 0 : op === 'order' ? 1 : op === 'chest' ? 2 : 3, op === 'chest' ? z : i, delta],
        ...v.log,
      ].slice(0, 16);
    f.voyage = v;
    return { points, award: reward(v) - was };
  }

  function validate(f) {
    const v = f.voyage;
    if (
      !v ||
      v.version !== 26 ||
      !valid(v.outfit, 3) ||
      !['visited', 'seals', 'chests'].every((k) => valid(v[k], 4095)) ||
      v.seals & ~v.visited ||
      v.chests & ~v.seals
    )
      return false;
    const list = (a, n, max) => Array.isArray(a) && a.length === n && a.every((x) => valid(x, max));
    if (
      !list(v.boat, 2, 5) ||
      !list(v.crew, 4, 4095) ||
      v.crew.reduce((m, n) => m | n, 0) !== v.visited ||
      !list(v.orders, 4, 12)
    )
      return false;
    for (const key of ['found', 'sold', 'eaten', 'best', 'colors']) {
      const m = v[key];
      if (!m || typeof m !== 'object' || Array.isArray(m)) return false;
      for (const [k, n] of Object.entries(m)) {
        const i = +k;
        if (
          String(i) !== k ||
          !valid(i, ['best', 'colors'].includes(key) ? 119 : 179) ||
          !n ||
          !valid(n, key === 'best' ? 2000 : key === 'colors' ? 7 : 1e8) ||
          (key === 'eaten' && i < 156)
        )
          return false;
        if (key === 'found' && !(v.visited & (1 << origin(i)))) return false;
      }
    }
    if (
      !Array.isArray(v.donated) ||
      new Set(v.donated).size !== v.donated.length ||
      v.donated.some((i) => !valid(i, 263) || category(i) < 0)
    )
      return false;
    if (!Array.isArray(v.log) || v.log.length > 16 || v.log.some((a) => !list(a, 3, 263) || a[0] > 3))
      return false;
    if (
      !Array.isArray(v.album) ||
      v.album.length > 120 ||
      new Set(v.album.map((a) => a?.[0])).size !== v.album.length ||
      v.album.some(
        (a) =>
          !list(a, 9, 2000) ||
          a.some((n, j) => n > [119, 3, 2, 2000, 3, 3, 2, 2, 3][j]) ||
          !(v.colors[a[0]] & (1 << a[2])) ||
          !a[3] ||
          a[3] > v.best[a[0]],
      )
    )
      return false;
    if (species.some((i) => !!v.found[i] !== !!v.best[i] || !!v.found[i] !== !!v.colors[i])) return false;
    for (const z of zones)
      if (
        !!v.found[122 + 3 * z] !== !!(v.chests & (1 << z)) ||
        (v.found[z * 10 + 9] && !(v.seals & (1 << z)))
      )
        return false;
    if (items.some((i) => i < 180 && qty(v, i) < 0)) return false;
    for (let j = 0; j < 4; j++)
      for (let n = 0; n < v.orders[j]; n++) if (!v.found[order({ orders: { [j]: n } }, j)]) return false;
    return true;
  }
  function required(v, spent) {
    for (const i of v.donated) if (i >= 180) spent[old(i)] = (spent[old(i)] || 0) + 1;
    for (let i = 156; i < 180; i++)
      if (v.found[i]) {
        const j = need(i)[1];
        spent[j] = (spent[j] || 0) + v.found[i];
      }
  }
  function covers(a, b) {
    return (
      b.donated.every((i) => a.donated.includes(i)) &&
      ['visited', 'seals', 'chests'].every((k) => (a[k] & b[k]) === b[k]) &&
      ['crew', 'colors'].every((k) => Object.entries(b[k]).every(([i, m]) => (a[k][i] & m) === m)) &&
      ['found', 'sold', 'eaten', 'orders', 'best'].every((k) =>
        Object.entries(b[k]).every(([i, n]) => (a[k][i] || 0) >= n),
      )
    );
  }
  // Public fixed-length bitmap, without identity, stock, photos or visit times.
  const letters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  function pack(v) {
    let s = 'A' + v.boat.join('');
    for (let j = 0; j < 264; j += 6) {
      let m = 0;
      for (let k = 0; k < 6; k++) if (v.donated.includes(j + k)) m |= 1 << k;
      s += letters[m];
    }
    return s;
  }
  function unpack(code) {
    const v = fresh();
    if (typeof code !== 'string' || !/^A[0-5]{2}[\w-]{44}$/.test(code)) return v;
    v.boat = [+code[1], +code[2]];
    for (const i of items)
      if (letters.indexOf(code[3 + Math.floor(i / 6)]) & (1 << i % 6) && category(i) >= 0) v.donated.push(i);
    return v;
  }
  const api = {
    fresh,
    category,
    halls,
    origin,
    old,
    items,
    species,
    zones,
    rarity,
    price,
    need,
    conditions,
    appears,
    seasons,
    bits,
    qty,
    available,
    count,
    xp,
    rank,
    size,
    complete,
    reward,
    net,
    order,
    full,
    code,
    skin,
    measure,
    apply,
    validate,
    required,
    covers,
    pack,
    unpack,
  };
  if (node) module.exports = api;
  else root.Voyage = api;
})(globalThis);
