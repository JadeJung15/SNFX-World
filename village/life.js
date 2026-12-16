// Local-only journal with backwards-compatible 2.2 layouts. Public tour codes contain no saved friendships.
(function (root) {
  'use strict';
  const T = typeof module !== 'undefined' ? require('./town.js') : root.Town;
  const Field = typeof module !== 'undefined' ? require('./field.js') : root.TrailField;
  const Fair = typeof module !== 'undefined' ? require('./fair.js') : root.VillageFair;
  const ids = T.friends,
    stops = ['garden', 'cafe', 'farm', 'aquarium', 'train', 'sky', 'room'];
  const favorites = ['cake', 'flowers', 'carrot', 'cookie'],
    threshold = [0, 3, 8, 15, 24],
    limit = 100;
  const level = (n) => threshold.filter((t) => n >= t).length;
  const int = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
  const four = () => [0, 0, 0, 0];
  const fresh = (owner) => ({
    version: 22,
    fair: Fair.fresh(),
    owner,
    layout: [],
    best: 0,
    harvest: 0,
    hearts: four(),
    mem: four(),
    read: four(),
    days: Array(40).fill(0),
  });
  const need = (i) =>
    i < 10
      ? 0
      : i < 20
        ? i - 9
        : i < 40
          ? 12 + 2 * (i - 20)
          : i < 49
            ? 52 + 4 * (i - 40)
            : 100 + (i - 49) * 50;
  const unlocked = (s, i) =>
    Field.owns(s.fair.play.field, i, true)
      ? true
      : i >= 60
        ? s.fair.bought.includes(i)
        : i >= 56
          ? level(s.hearts[i - 56]) >= 3
          : s.best >= need(i);
  const count = (s) => Array.from({ length: limit }, (_, i) => unlocked(s, i)).filter(Boolean).length;
  const day = Fair.dateKey;
  // Cafe unlocks cookies at commit 2 and cake at 4. Farm harvests berries before carrots.
  function gift(place, i, total, harvest) {
    if (place === 'garden') return total >= 1 ? 'flowers' : '';
    if (place === 'cafe') return i === 0 && total >= 4 ? 'cake' : total >= 2 ? 'cookie' : '';
    if (place === 'farm') return i === 2 && harvest >= 2 ? 'carrot' : harvest >= 1 ? 'berry' : '';
    return '';
  }
  function meet(s, id, action, today = day(), total = 0) {
    const i = ids.indexOf(id),
      a = ['hello', 'talk', 'walk', ...stops].indexOf(action);
    if (i < 0 || a < 0) return 0;
    const j = 10 * i + a;
    if (s.days[j] >= today) return 0;
    const offered = gift(action, i, total, s.harvest);
    if (a >= 3 && a < 6 && !offered) return 0;
    if ((action === 'train' || action === 'aquarium') && total < 1) return 0;
    const points = a < 2 ? 1 : a === 2 ? 2 : offered ? (favorites[i] === offered ? 4 : 2) : 3;
    Fair.act(s.fair, today, action);
    s.days[j] = today;
    s.mem[i] |= 1 << a;
    s.hearts[i] = Math.min(99999, s.hearts[i] + points);
    return points;
  }
  function footprint(p) {
    const narrow = p.r % 2;
    const w = narrow ? 12 : 22,
      h = narrow ? 18 : 8;
    return { x: p.x - w / 2, y: p.y - h + 4, w, h };
  }
  function fits(p, others = [], actors = []) {
    if (
      !p ||
      !int(p.i, limit - 1) ||
      !int(p.x, T.west - 26) ||
      !int(p.y, T.H) ||
      !int(p.r, 3) ||
      p.x % 8 ||
      p.y % 8
    )
      return false;
    const b = footprint(p),
      l = b.x - 6,
      r = b.x + b.w + 6,
      u = b.y - 4,
      d = b.y + b.h + 4;
    // A continuous walkable ring lets any route go around this object.
    for (let y = u - 2; y <= d + 2; y++)
      for (let x = l - 2; x <= r + 2; x++) if (!T.fixedFree(x, y)) return false;
    if (T.roads.some(([x, y, X, Y]) => l < X + 6 && r > x - 6 && u < Y + 6 && d > y - 6)) return false;
    if (
      [...T.places, ...T.street].some(
        (a) =>
          (Math.abs(a.x - p.x) < 50 && p.y >= a.y - 10 && p.y <= a.y + 64) ||
          (Math.abs(a.x - p.x) < a.w * 0.52 && p.y < a.y && p.y > a.y - a.h),
      )
    )
      return false;
    if (T.trees.some(([x, y, k]) => p.y < y && p.y > y - 60 * k && Math.abs(p.x - x) < 24 * k)) return false;
    if ([T.home, ...actors].some((a) => a.x > l - 3 && a.x < r + 3 && a.y > u - 3 && a.y < d + 4))
      return false;
    return !others.some((q) => {
      const a = footprint(q);
      return q.i === p.i || (l < a.x + a.w + 14 && r > a.x - 14 && u < a.y + a.h + 12 && d > a.y - 12);
    });
  }
  function layoutOk(list) {
    if (!Array.isArray(list) || list.length > limit) return false;
    return list.every((p, i) => fits(p, list.slice(0, i)));
  }
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  function pack(list) {
    if (!layoutOk(list)) throw Error('layout');
    return list
      .map(({ i, x, y, r }) => {
        // X takes only eight bits. Reuse the spare bit for IDs 64–99 without changing old links.
        const bits = ((i >> 6) << 17) | ((x / 8) << 9) | ((y / 8) << 2) | r;
        return alphabet[i & 63] + alphabet[bits >> 12] + alphabet[(bits >> 6) & 63] + alphabet[bits & 63];
      })
      .join('');
  }
  function unpack(code) {
    if (typeof code !== 'string' || code.length > limit * 4 || code.length % 4 || /[^\w-]/.test(code))
      return [];
    const list = [];
    for (let j = 0; j < code.length; j += 4) {
      const [i, a, b, c] = Array.from(code.slice(j, j + 4), (ch) => alphabet.indexOf(ch));
      const bits = (a << 12) | (b << 6) | c;
      list.push({
        i: i + ((bits >> 17) << 6),
        x: ((bits >> 9) & 255) * 8,
        y: ((bits >> 2) & 127) * 8,
        r: bits & 3,
      });
    }
    return layoutOk(list) ? list : [];
  }
  function parse(raw, owner) {
    if (typeof raw !== 'string' || raw.length > 512000) return null;
    try {
      const s = JSON.parse(raw);
      if (!s || s.owner !== owner || s.version !== 22 || !int(s.best, 1e13) || !int(s.harvest, 1e10))
        return null;
      for (const [field, max] of [
        ['hearts', 99999],
        ['mem', 1023],
        ['read', 5],
        ['days', 99991231],
      ]) {
        if (
          !Array.isArray(s[field]) ||
          s[field].length !== (field === 'days' ? 40 : 4) ||
          s[field].some((n) => !int(n, max))
        )
          return null;
      }
      s.fair = s.fair === undefined ? Fair.fresh() : Fair.validate(s.fair);
      if (!s.fair || !layoutOk(s.layout) || s.layout.some((p) => !unlocked(s, p.i))) return null;
      return {
        ...fresh(owner),
        fair: s.fair,
        best: s.best,
        harvest: s.harvest,
        hearts: s.hearts,
        read: s.read,
        mem: s.mem,
        days: s.days,
        layout: unpack(pack(s.layout)),
      };
    } catch {
      return null;
    }
  }
  function vault(owner, storage) {
    const key = 'snfx-world:2.2:' + owner;
    let durable = true,
      recovered = false,
      local = null;
    function read(k) {
      try {
        return parse((storage ?? root.localStorage).getItem(k), owner);
      } catch {
        durable = false;
        return null;
      }
    }
    function load() {
      if (!durable && local) return local;
      const current = read(key);
      if (current) return current;
      const backup = read(key + ':backup');
      if (backup) recovered = true;
      return backup || local || fresh(owner);
    }
    function save(s) {
      if (!parse(JSON.stringify(s), owner)) throw Error('invalid save');
      local = s;
      try {
        const db = storage ?? root.localStorage,
          prior = read(key);
        db.setItem(key + ':backup', JSON.stringify(prior || read(key + ':backup') || s));
        db.setItem(key, JSON.stringify(s));
        return true;
      } catch {
        durable = false;
        return false;
      }
    }
    function restore(raw) {
      const s = parse(raw, owner);
      if (!s) return null;
      const now = load();
      for (const key of ['hearts', 'read', 'days', 'mem'])
        s[key] = s[key].map((n, i) => (key === 'mem' ? n | now[key][i] : Math.max(n, now[key][i])));
      const old = JSON.parse(raw);
      if (!old.fair?.play) s.fair.play = now.fair.play;
      const economy = Field.merge(now.fair.play.field, s.fair.play.field);
      if (!economy) return null;
      s.fair.play.field = economy;
      // Merge transactions with the live dates first, then restore the chosen cosmetic snapshot.
      s.fair.play.purchases = { ...s.fair.play.purchases, ...now.fair.play.purchases };
      s.fair = Fair.merge(old.fair ? s.fair : now.fair, now.fair);
      if (!s.fair) return null;
      // An explicit backup import restores city geometry, never past spending power.
      const archived = old.fair?.play?.city,
        live = s.fair.play.city;
      if (
        archived &&
        archived.rev < live.rev &&
        (archived.main !== live.main || archived.free !== live.free)
      ) {
        s.fair.play.city = {
          ...live,
          rev: live.rev + 1,
          prior: live.main,
          sketch: live.free,
          main: archived.main,
          free: archived.free,
        };
        if (!Fair.validate(s.fair)) return null;
      }
      s.best = Math.max(now.best, s.best);
      s.harvest = Math.max(now.harvest, s.harvest);
      save(s);
      return s;
    }
    return { load, save, restore, durable: () => durable, recovered: () => recovered };
  }
  function history(layout) {
    let past = [],
      future = [],
      current = layout;
    function change(next) {
      if (!layoutOk(next) || pack(next) === pack(current)) return false;
      past.push(current);
      if (past.length > 64) past.shift();
      current = next;
      future = [];
      return true;
    }
    return {
      get: () => current,
      change,
      undo() {
        if (!past.length) return false;
        future.push(current);
        current = past.pop();
        return true;
      },
      redo() {
        if (!future.length) return false;
        past.push(current);
        current = future.pop();
        return true;
      },
      back: () => !!past.length,
      ahead: () => !!future.length,
    };
  }
  const api = {
    ids,
    stops,
    gift,
    favorites,
    level,
    threshold,
    day,
    limit,
    fresh,
    need,
    unlocked,
    count,
    meet,
    footprint,
    fits,
    pack,
    unpack,
    parse,
    vault,
    history,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.VillageLife = api;
})(globalThis);
