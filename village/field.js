// Pure, device-local expedition ledger. No accounts, clock, network, DOM or mutable wallet.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    C = node ? require('./catalog.js') : root.TrailCatalog;
  const V = node ? require('./voyage') : root.Voyage;
  const valid = (i, n = 343) => Number.isSafeInteger(i) && i >= 0 && i <= n;
  const fresh = () => ({
    version: 25,
    voyage: V.fresh(),
    training: [0, 0, 0, 0],
    rev: 0,
    got: {},
    spent: {},
    sold: {},
    box: {},
    best: {},
    pins: [],
    installed: [],
    display: [-1, -1, -1],
    requests: [0, 0, 0, 0],
    memories: [0, 0, 0, 0],
    farm: 0,
    secrets: 0,
    visited: 0,
    gear: [0, 0],
    recent: [],
  });
  const kit = { 64: 2, 65: 1, 69: 2, 70: 1, 74: 2, 90: 2, 104: 1 };
  const bag = (s, i) =>
    (s.got[i] || 0) +
    (kit[i] || 0) -
    (s.spent[i] || 0) -
    (s.sold[i] || 0) -
    (s.box[i] || 0) -
    (s.display.includes(i) ? 1 : 0);
  const ids = Array.from({ length: 344 }, (_, i) => i);
  const groups = [0, 1, 2, 3].map((g) => Object.freeze(ids.filter((i) => C.group(i) === g)));
  const all = (g) => groups[g];
  const count = (s, g) => all(g).filter((i) => s.got[i]).length;
  const xp = (s, g) => s.training[g] + all(g).reduce((n, i) => n + (s.got[i] || 0), 0);
  const thresholds = [0, 2, 6, 12, 20],
    rank = (s, g) => thresholds.filter((n) => xp(s, g) >= n).length;
  const milestones = [1, 5, 15, 30, 50];
  function medals(s, g) {
    const total = count(s, g);
    return milestones.filter((n) => total >= n).length + Number(total === all(g).length);
  }
  const bonus = (s) => [0, 1, 2, 3].reduce((n, g) => n + medals(s, g) * 3, 0);
  const net = (s) =>
    V.net(s.voyage) +
    bonus(s) +
    Object.entries(s.sold).reduce((n, [i, q]) => n + q * C.cost(Number(i)), 0) +
    s.requests.reduce((n, j) => n + j * 3, 0);
  const gear = (s, k) =>
    Math.max(0, ...s.installed.filter((i) => i >= 314 && C.craftTarget(i) === k).map(C.tier));
  const equipped = (s, k) => (k < 2 ? s.gear[k] : gear(s, k));
  const owns = (s, i, outdoor = false) =>
    s.installed.some((j) => (outdoor ? j >= 294 && j < 314 : j < 294) && C.craftTarget(j) === i);
  const unlocked = (s, i) => i >= 144 && valid(i) && rank(s, C.group(i)) >= C.tier(i);
  function ingredients(s, i, fishId) {
    const select =
      fishId ?? ids.find((j) => C.fish(j) && C.tier(j) === 1 && bag(s, j) > 0 && !s.pins.includes(j));
    return C.recipe(i).map((j) => (j === -1 && C.fish(select) ? select : j));
  }
  const canMake = (s, i, f) => unlocked(s, i) && ingredients(s, i, f).every((j) => j >= 0 && bag(s, j) > 0);
  const orders = [
    [144, 64, 154, 66],
    [65, 145, 84, 155],
    [87, 146, 85, 90],
    [104, 154, 69, 144],
  ];
  const request = (s, j) => orders[j][s.requests[j] % 4];
  const liked = (i, j) => i >= 144 && i < 244 && [0, 1, 6, 2][j] === (i - 144) % 10;
  function catchAt(s, zone, state, random = Math.random) {
    const rod = equipped(s, 0),
      bait = equipped(s, 1),
      skill = rank(s, 0);
    const roll = random(),
      season = ['spring', 'summer', 'autumn', 'winter'].indexOf(state.season);
    const tide =
      season * 3 +
      (state.time === 'night' ? 7 : state.time === 'sunset' ? 4 : 0) +
      (state.weather === 'rain' ? 3 : state.weather === 'snow' ? 5 : 0);
    const chance = 0.02 + 0.008 * skill + 0.014 * bait + (state.time === 'night' ? 0.024 : 0);
    const index =
      roll < chance
        ? 15
        : roll < 0.18 + chance + 0.014 * rod
          ? 12 + Math.floor(random() * 3)
          : roll < 0.52
            ? (((tide + Math.floor(random() * 4) + bait) % 12) + 12) % 12
            : Math.floor(random() * 12);
    const i = zone * 16 + index,
      mm = Math.round((55 + random() * (140 + index * 33)) * (1 + 0.08 * rod) * (index === 15 ? 4 : 1));
    return { i, mm };
  }
  function forage(s, z, state, n, secret, wet, random = Math.random) {
    const base = 64 + z * 20,
      skill = rank(s, 1),
      turn = xp(s, 1);
    if (secret) return base + 16 + ((turn + n) % 4);
    if (
      n === 5 &&
      ((z === 0 && (wet || state.weather === 'rain')) ||
        (z === 1 && state.time === 'night') ||
        z === 2 ||
        (z === 3 && state.weather === 'snow'))
    )
      return base + 17;
    const season = ['spring', 'summer', 'autumn', 'winter'].indexOf(state.season);
    if (n === 4 && random() < 0.15 + skill * 0.055 + gear(s, 2) * 0.05)
      return base + 16 + Math.floor(random() * 4);
    return base + ((turn * 5 + n * 3 + Math.max(0, season) * 2 + Math.floor(random() * 3)) % 16);
  }
  function validDisplay(a) {
    return (
      Array.isArray(a) &&
      a.length === 3 &&
      a.every((i, j) => i === -1 || (valid(i) && C.group(i) === [0, 2, 3][j]))
    );
  }
  const pack = (s) => s.display.map((i) => i + 1).join('.');
  function unpack(code) {
    if (!/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(code)) return null;
    const a = code.split('.').map((n) => Number(n) - 1);
    return validDisplay(a) ? a : null;
  }
  function validate(s) {
    if (
      !s ||
      s.version !== 25 ||
      !V.validate(s) ||
      !valid(s.rev, 1e9) ||
      !valid(s.farm, 1e10) ||
      !valid(s.secrets, 15) ||
      !valid(s.visited, 15) ||
      !validDisplay(s.display)
    )
      return false;
    for (const k of ['got', 'spent', 'sold', 'box', 'best']) {
      const m = s[k];
      if (!m || typeof m !== 'object' || Array.isArray(m)) return false;
      for (const [key, v] of Object.entries(m))
        if (
          !valid(+key, k === 'best' ? 63 : 343) ||
          String(+key) !== key ||
          !valid(v, k === 'best' ? 10000 : 1e8)
        )
          return false;
    }
    for (const k of ['pins', 'installed'])
      if (
        !Array.isArray(s[k]) ||
        new Set(s[k]).size !== s[k].length ||
        s[k].some((i) => !valid(i) || (k === 'installed' && (i < 244 || !s.spent[i])))
      )
        return false;
    for (const [k, length, max] of [
      ['training', 4, 1e9],
      ['gear', 2, 5],
      ['memories', 4, 63],
      ['requests', 4, 1e7],
    ])
      if (!Array.isArray(s[k]) || s[k].length !== length || s[k].some((n) => !valid(n, max))) return false;
    if (s.training.some((n, g) => n > (g < 2 ? 0 : all(g).reduce((q, i) => q + (s.got[i] || 0) * 6, 0))))
      return false;
    if (!s.gear.every((n, k) => !n || s.installed.includes(313 + 5 * k + n))) return false;
    if (
      !Array.isArray(s.recent) ||
      s.recent.length > 16 ||
      s.recent.some(
        (a) => !Array.isArray(a) || a.length !== 3 || !valid(a[0], 4) || !valid(a[1]) || !valid(a[2], 1e8),
      )
    )
      return false;
    if (ids.some((i) => bag(s, i) < 0 || (i < 64 && !!s.best[i] !== !!s.got[i]))) return false;
    const required = {};
    V.required(s.voyage, required);
    let fish = 0;
    s.requests.forEach((n, j) =>
      orders[j].forEach((i, k) => {
        required[i] = (required[i] || 0) + Math.floor((n + 3 - k) / 4);
      }),
    );
    for (const i of s.installed) required[i] = (required[i] || 0) + 1;
    for (const i of ids)
      if (i >= 144 && s.got[i])
        for (const j of C.recipe(i)) {
          if (j < 0) fish += s.got[i];
          else required[j] = (required[j] || 0) + s.got[i];
        }
    if (
      Object.keys(required).some((j) => required[j] > (s.spent[j] || 0)) ||
      fish >
        all(0)
          .filter(C.fish)
          .reduce((n, j) => n + (s.spent[j] || 0), 0)
    )
      return false;
    return true;
  }
  // Never splice counters from independent saves. A stale branch must not resurrect sold or consumed goods.
  function covers(a, b) {
    return (
      a.rev >= b.rev &&
      V.covers(a.voyage, b.voyage) &&
      a.farm >= b.farm &&
      b.installed.every((i) => a.installed.includes(i)) &&
      ['got', 'spent', 'sold', 'best', 'training', 'requests'].every((k) =>
        Object.entries(b[k]).every(([i, v]) => (a[k][i] || 0) >= v),
      )
    );
  }
  function merge(live, incoming) {
    if (covers(live, incoming)) return live;
    if (covers(incoming, live)) return incoming;
    return null;
  }
  function trade(
    s,
    rev,
    op,
    { i, q = 1, list, friend, mm, fishId, picked, zone, action, secret = false } = {},
  ) {
    if (!s || s.rev !== rev || !valid(q, 99999) || !q || !valid(i)) return null;
    const next = { ...s, rev: s.rev + 1 };
    for (const k of [
      'got',
      'spent',
      'box',
      'best',
      'sold',
      'gear',
      'requests',
      'training',
      'memories',
      'installed',
      'pins',
      'display',
      'recent',
    ])
      next[k] = Array.isArray(s[k]) ? [...s[k]] : { ...s[k] };
    const add = (k, j, n = 1) => {
      next[k][j] = (next[k][j] || 0) + n;
      if (!next[k][j]) delete next[k][j];
    };
    let extra = 0,
      points = 0,
      record = false;
    function remember(bit) {
      if (!valid(friend, 3)) return;
      const mask = 1 << bit;
      if (!(next.memories[friend] & mask)) points += 2;
      next.memories[friend] |= mask;
    }
    switch (op) {
      case 'voyage': {
        const r = V.apply(next, action, friend, bag);
        if (!r) return null;
        points = r.points;
        extra = r.award;
        break;
      }
      case 'catch':
      case 'gather': {
        if (!valid(zone, 3) || C.zone(i) !== zone || C.group(i) !== (op === 'catch' ? 0 : 1)) return null;
        if (op === 'catch') {
          if (!valid(mm, 10000) || !mm) return null;
          record = mm > (s.best[i] || 0);
          next.best[i] = Math.max(mm, s.best[i] || 0);
        } else if (secret) next.secrets |= 1 << zone;
        next.visited |= 1 << zone;
        add(
          'got',
          i,
          op === 'gather' && gear(s, 3) > 0 && (xp(s, 1) + 1) % Math.max(2, 7 - gear(s, 3)) === 0 ? 2 : 1,
        );
        remember(C.group(i));
        break;
      }
      case 'farm':
        if (!valid(picked, 1e10) || picked <= s.farm || i !== [64, 87, 88, 89, 86, 85][(picked - 1) % 6])
          return null;
        add('got', i);
        next.farm = picked;
        break;
      case 'make':
        if (!canMake(s, i, fishId)) return null;
        for (const j of ingredients(s, i, fishId)) add('spent', j);
        add('got', i);
        {
          const g = C.group(i);
          next.training[g] += Number(friend === (g === 2 ? 0 : 3)) + gear(s, g + 2);
          remember(g);
        }
        break;
      case 'install':
        if (i < 244 || bag(s, i) < 1 || s.installed.includes(i)) return null;
        add('spent', i);
        next.installed.push(i);
        if (i >= 314 && C.craftTarget(i) < 2) next.gear[C.craftTarget(i)] = C.tier(i);
        break;
      case 'equip':
        if (i > 1 || q > 6 || (q > 1 && !s.installed.includes(312 + 5 * i + q))) return null;
        next.gear[i] = q - 1;
        break;
      case 'pin':
        next.pins = s.pins.includes(i) ? s.pins.filter((j) => j !== i) : [...s.pins, i];
        break;
      case 'store':
      case 'take':
        if ((op === 'store' ? bag(s, i) : s.box[i] || 0) < q) return null;
        add('box', i, op === 'store' ? q : -q);
        break;
      case 'show': {
        const slot = [0, 2, 3].indexOf(C.group(i));
        if (slot < 0) return null;
        if (s.display[slot] === i) next.display[slot] = -1;
        else if (bag(s, i) > 0) next.display[slot] = i;
        else return null;
        break;
      }
      case 'sell':
        if (!Array.isArray(list) || !list.length || list.length > 344) return null;
        for (const row of list) {
          if (!Array.isArray(row) || row.length !== 2) return null;
          const [j, n] = row;
          if (!valid(j) || !valid(n, 1e8) || !n || bag(next, j) < n) return null;
          add('sold', j, n);
        }
        break;
      case 'build':
      case 'neighbor':
        if (bag(s, i) < 1) return null;
        add('spent', i);
        break;
      case 'gift':
      case 'eat':
      case 'order':
        if (!valid(friend, 3) || bag(s, i) < 1) return null;
        if (op === 'order') {
          if (request(s, friend) !== i) return null;
          next.requests[friend]++;
        }
        if (op === 'eat' && C.group(i) !== 2) return null;
        add('spent', i);
        remember(op === 'eat' ? 4 : 5);
        points += liked(i, friend) ? 4 : 2;
        break;
      default:
        return null;
    }
    const coins = net(next) - net(s),
      award = extra + bonus(next) - bonus(s);
    if (coins && op !== 'voyage')
      next.recent = [
        [op === 'sell' ? 4 : C.group(i), op === 'sell' ? list[0][0] : i, coins],
        ...s.recent,
      ].slice(0, 16);
    return validate(next) ? { next, coins, points, award, record } : null;
  }
  const api = {
    migrate: (s) => (s && s.voyage === undefined ? { ...s, voyage: V.fresh() } : s),
    fresh,
    ids,
    kit,
    bag,
    all,
    count,
    xp,
    thresholds,
    rank,
    medals,
    bonus,
    net,
    gear,
    equipped,
    owns,
    unlocked,
    ingredients,
    canMake,
    request,
    liked,
    catchAt,
    forage,
    pack,
    unpack,
    validate,
    merge,
    trade,
  };
  if (node) module.exports = api;
  else root.TrailField = api;
})(globalThis);
