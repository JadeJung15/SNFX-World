// Local social rules, independent of a browser, network transport, or login provider.
// A writer always works on a transaction-local copy. Nothing is saved after a failed command.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const C = node ? require('./city') : root.City,
    P = node ? require('./play') : root.VillagePlay,
    V = node ? require('./voyage') : root.Voyage,
    N = node ? require('./neighbors') : root.Neighbors,
    L = node ? require('./life') : root.VillageLife;
  const sequence = (n) => Array.from({ length: n }, (_, i) => i);
  const int = (n, to = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n) && n >= 0 && n <= to;
  const id = (k) => typeof k === 'string' && /^P[A-Z2-9]{7}$/.test(k);
  const kind = (s, n) =>
    typeof s === 'string' &&
    s.trim() === s &&
    s.length > 0 &&
    s.length <= n &&
    !/[<>\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(s);
  const requireRule = (ok, why = 'invalid') => {
    if (!ok) throw new Error(why);
  };
  const member = (s, i) => (id(i) && Object.hasOwn(s.people, i) ? s.people[i] : null);
  const newState = () => ({ version: 29, rev: 0, people: {}, seats: [], gifts: [], board: [], reports: [] });
  function publicView(play, layout = [], state = {}) {
    return {
      home: P.pack(play),
      city: C.publicPlan(play.city.main),
      museum: V.pack(play.field.voyage),
      neighbors: N.pack(play.neighbors),
      plan: L.pack(layout),
      season: ['spring', 'summer', 'autumn', 'winter'].includes(state.season) ? state.season : 'spring',
      time: ['day', 'sunset', 'night'].includes(state.time) ? state.time : 'day',
    };
  }
  function validView(v) {
    if (
      !v ||
      !P.unpack(v.home) ||
      !['day', 'sunset', 'night'].includes(v.time) ||
      !['spring', 'summer', 'autumn', 'winter'].includes(v.season)
    )
      return false;
    return (
      !!C.unpack(v.city) &&
      C.publicPlan(v.city) === v.city &&
      N.pack(N.unpack(v.neighbors)) === v.neighbors &&
      V.pack(V.unpack(v.museum)) === v.museum &&
      L.pack(L.unpack(v.plan)) === v.plan
    );
  }
  const scenes = [
    'plaza',
    'city',
    'house',
    'museum',
    'fish',
    'gather',
    'cook',
    'tea',
    'flower',
    'crop',
    'island',
    'forest',
    'cave',
    'stars',
    'festival',
    'bench',
    'bus',
    'train',
    'boat',
    'picnic',
  ];
  const recipes = [null, null, null, null, [1, 1], [2, 2], [0, 2], [1, 3], [0, 0, 1]];
  const supplies = [0, 2, 2, 0, 3, 2];
  const places = [0, 1, 2, 3, 3, 2, 1, 0, 0, 1, 3, 2, 2, 0, 0, 1, 2, 0, 3, 1];
  const giftLimit = 400,
    photoLimit = 24;
  function register(s, code, avatar, name) {
    requireRule(id(code) && !s.people[code] && int(avatar, 3) && kind(name, 16) && s.seats.length < 12);
    s.seats.push(code);
    const p = {
      code,
      avatar,
      name,
      seq: 0,
      access: 0,
      online: true,
      at: code,
      blocked: [],
      friends: [],
      requests: [],
      fav: [],
      recent: [],
      book: [],
      notes: [],
      album: [],
      wins: 0,
      stamps: {},
      souvenirs: 0,
      bag: [4, 4, 5, 2, 1, 1, 1, 0, 0],
      view: publicView(P.fresh()),
      scene: 0,
      epoch: 0,
      began: 0,
      goal: 0,
      round: 0,
      last: '',
      helpers: [],
      works: sequence(6).map(() => []),
      likes: [],
      banner: 0,
    };
    s.people[code] = p;
    s.rev++;
    return p;
  }
  const denied = (a, b) => !a || !b || a.blocked.includes(b.code) || b.blocked.includes(a.code);
  const friends = (a, b) => !denied(a, b) && a.friends.includes(b.code) && b.friends.includes(a.code);
  const canVisit = (a, b) =>
    !!a && !!b && (a === b || (!denied(a, b) && (b.access === 2 || (b.access === 1 && friends(a, b)))));
  const room = (s, a) => (canVisit(a, member(s, a.at)) ? s.people[a.at] : a);
  const push = (a, x, n = 48) => {
    a.unshift(x);
    if (a.length > n) a.length = n;
  };
  const clear = (a, x) => a.filter((v) => v !== x);
  const note = (a, from, k, j, when) => push(a.notes, { from, k, j, when });
  const projectFlags = (h) => h.works.reduce((n, r, j) => (r.length >= 2 ? n | (1 << j) : n), 0);
  const visible = (s, a, post) => {
    const owner = member(s, post.by),
      host = member(s, post.host);
    return (
      (a === owner || friends(a, owner) || owner?.access === 2) &&
      !denied(a, owner) &&
      canVisit(a, host) &&
      !s.reports.some((q) => q.by === a.code && q.post === post.id) &&
      (!post.photo || post.photo.crew.every((c) => !denied(a, member(s, c.code))))
    );
  };
  function photoOk(img, s) {
    return (
      img &&
      int(img.scene, scenes.length - 1) &&
      int(img.pairs ?? 0) &&
      int(img.flags, 63) &&
      int(img.when) &&
      int(img.phase, 59999) &&
      Array.isArray(img.crew) &&
      img.crew.length >= 1 &&
      img.crew.length <= 12 &&
      img.crew.every(
        (c) => member(s, c.code) && int(c.avatar, 3) && int(c.x, 4000) && int(c.y, 2000) && int(c.emote, 5),
      ) &&
      validView(img.view)
    );
  }
  function refund(s, g) {
    const a = member(s, g.from);
    a.bag[g.item]++;
    g.status = 2;
  }
  const day = (t) => Math.floor(t / 86400000);
  function apply(s, who, cmd, now = Date.now()) {
    const a = member(s, who),
      b = member(s, cmd.to),
      h = a && room(s, a),
      j = cmd.j;
    requireRule(a && cmd.seq === a.seq && int(now), 'stale');
    const target = () => requireRule(b && b !== a && !denied(a, b), 'denied');
    const here = () => requireRule(cmd.host === h.code && a.at === h.code && cmd.epoch === h.epoch, 'moved');
    const add = (i, n = 1) => {
      requireRule(int(i, 8) && int(a.bag[i] + n, 99999), 'stock');
      a.bag[i] += n;
    };
    const restart = () => {
      a.outing = '';
      a.pairs = 0;
      a.epoch++;
      a.began = now;
      a.goal = 0;
      a.helpers = [];
      a.last = '';
      a.round++;
    };
    const unlink = () => {
      s.board = s.board.filter((z) => {
        if (!z.photo) return true;
        const other = z.by === who ? b.code : z.by === b.code ? who : null;
        return !other || !z.photo.crew.some((c) => c.code === other);
      });
      a.friends = clear(a.friends, b.code);
      b.friends = clear(b.friends, who);
      a.requests = clear(a.requests, b.code);
      b.requests = clear(b.requests, who);
      a.fav = clear(a.fav, b.code);
      b.fav = clear(b.fav, who);
      for (const g of s.gifts)
        if (!g.status && ((g.from === who && g.to === b.code) || (g.from === b.code && g.to === who)))
          refund(s, g);
    };
    switch (cmd.type) {
      case 'profile':
        requireRule(kind(cmd.name, 16) && int(j, 3));
        a.avatar = j;
        a.name = cmd.name;
        break;
      case 'visibility':
        a.online = !a.online;
        break;
      case 'access':
        requireRule(int(j, 2));
        a.access = j;
        if (j === 0) {
          a.view = publicView(P.fresh());
          a.scene = 0;
          s.board = s.board.filter((p) => p.host !== who);
        } else if (cmd.view) {
          requireRule(validView(cmd.view));
          a.view = cmd.view;
        }
        restart();
        break;
      case 'request':
        target();
        requireRule(!friends(a, b) && !b.requests.includes(who) && !a.requests.includes(b.code), 'duplicate');
        b.requests.push(who);
        note(b, who, 0, 0, now);
        break;
      case 'accept':
        target();
        requireRule(a.requests.includes(b.code), 'stale');
        a.requests = clear(a.requests, b.code);
        a.friends.push(b.code);
        b.friends.push(who);
        note(b, who, 1, 0, now);
        break;
      case 'decline':
        target();
        a.requests = clear(a.requests, b.code);
        break;
      case 'remove':
        target();
        unlink();
        break;
      case 'block':
        requireRule(b && b !== a);
        unlink();
        if (!a.blocked.includes(b.code)) a.blocked.push(b.code);
        break;
      case 'unblock':
        requireRule(b);
        a.blocked = clear(a.blocked, b.code);
        break;
      case 'enter':
        target();
        requireRule(canVisit(a, b), 'denied');
        requireRule(!Object.values(s.people).some((p) => p.at === b.code && denied(a, p)), 'denied');
        if (a.at === b.code) break;
        a.at = b.code;
        a.recent = [b.code, ...clear(a.recent, b.code)].slice(0, 10);
        if (a.stamps[b.code] !== day(now)) {
          note(b, who, a.stamps[b.code] === undefined ? 2 : 3, 0, now);
          a.stamps[b.code] = day(now);
        }
        break;
      case 'leave':
        a.at = who;
        break;
      case 'favorite':
        target();
        requireRule(canVisit(a, b), 'denied');
        a.fav = a.fav.includes(b.code) ? clear(a.fav, b.code) : [...a.fav, b.code];
        break;
      case 'sign':
        here();
        requireRule(h !== a && int(j, 5));
        requireRule(!h.book.some((x) => x.from === who && day(x.when) === day(now)), 'duplicate');
        push(h.book, { from: who, j, when: now });
        note(h, who, 4, j, now);
        break;
      case 'like':
        target();
        requireRule(canVisit(a, b), 'denied');
        b.likes = b.likes.includes(who) ? clear(b.likes, who) : [...b.likes, who];
        break;
      case 'letter':
        target();
        requireRule(friends(a, b) && int(j, 5), 'denied');
        note(b, who, 5, j, now);
        break;
      case 'scene':
        here();
        requireRule(a === h && int(j, scenes.length - 1), 'denied');
        if (j >= 16 && j <= 18)
          requireRule(
            C.unpack(h.view.city).lines.some((e) => e[0] === j - 16 + (j === 16 ? 0 : 2)),
            'route',
          );
        a.scene = j;
        restart();
        break;
      case 'together': {
        here();
        requireRule((h.outing || '') === (cmd.partner || '') && (h.pairs || 0) === cmd.pairs, 'stale');
        requireRule(h.outing !== who, 'turn');
        const other = member(s, h.outing);
        if (h.scene === 6 && other) add(1, -1);
        if (h.scene === 6 && !other) requireRule(a.bag[1] > 0, 'stock');
        if (!other) h.outing = who;
        else {
          requireRule(other.at === h.code && canVisit(other, h) && !denied(other, a), 'denied');
          if (h.scene === 6) {
            requireRule(other.bag[1] > 0, 'stock');
            other.bag[1]--;
          }
          const reward = h.scene === 6 ? 4 : places[h.scene];
          for (const p of [a, other]) {
            requireRule(p.bag[reward] < 99999, 'stock');
            p.bag[reward]++;
            note(p, p === a ? other.code : who, 12, h.scene, now);
          }
          h.outing = '';
          h.pairs = (h.pairs || 0) + 1;
        }
        break;
      }
      case 'withdraw':
        here();
        requireRule(h.outing === who, 'stale');
        h.outing = '';
        break;
      case 'gather':
        here();
        requireRule([4, 5, 8, 9, 10, 11, 12].includes(h.scene));
        add(places[h.scene]);
        break;
      case 'make':
        requireRule(int(j, 8) && recipes[j]);
        for (const i of recipes[j]) add(i, -1);
        add(j);
        break;
      case 'serve':
        here();
        requireRule([6, 7, 19].includes(h.scene));
        add(4, -1);
        for (const p of Object.values(s.people))
          if (p.at === h.code && canVisit(p, h) && !denied(a, p)) note(p, who, 6, 4, now);
        break;
      case 'hit':
        here();
        requireRule(h.last !== who, 'turn');
        requireRule(cmd.round === h.round && cmd.goal === h.goal, 'stale');
        h.goal++;
        h.last = who;
        if (!h.helpers.includes(who)) h.helpers.push(who);
        if (h.goal === 4) {
          for (const i of h.helpers) {
            const p = member(s, i);
            requireRule(p.bag[places[h.scene]] < 99999, 'stock');
            p.wins++;
            p.bag[places[h.scene]]++;
            note(p, h.code, 7, h.scene, now);
          }
          h.goal = 0;
          h.helpers = [];
          h.last = '';
          h.round++;
        }
        break;
      case 'build': {
        here();
        requireRule(int(j, 5) && !h.works[j].includes(who) && h.works[j].length < 2, 'duplicate');
        add(supplies[j], -1);
        h.works[j].push(who);
        if (h.works[j].length === 2)
          for (const i of h.works[j]) {
            const p = s.people[i];
            p.souvenirs |= 1 << j;
            note(p, h.code, 8, j, now);
          }
        break;
      }
      case 'send':
        target();
        requireRule(friends(a, b), 'denied');
        requireRule(int(cmd.wrap, 3) && int(cmd.card, 5) && int(j, 8));
        requireRule(s.gifts.filter((g) => !g.status).length < 100, 'full');
        add(j, -1);
        if (s.gifts.length >= giftLimit)
          s.gifts.splice(
            s.gifts.findIndex((g) => g.status),
            1,
          );
        s.gifts.push({
          id: s.rev + 1,
          from: who,
          to: b.code,
          item: j,
          wrap: cmd.wrap,
          card: cmd.card,
          when: now,
          status: 0,
        });
        note(b, who, 9, j, now);
        break;
      case 'cancel':
      case 'receive': {
        const g = s.gifts.find((o) => o.id === cmd.gift);
        requireRule(g && g.status === 0, 'duplicate');
        if (cmd.type === 'cancel') {
          requireRule(g.from === who, 'denied');
          refund(s, g);
          note(s.people[g.to], who, 10, g.item, now);
        } else {
          requireRule(g.to === who && friends(a, s.people[g.from]), 'denied');
          add(g.item);
          g.status = 1;
          note(s.people[g.from], who, 11, g.item, now);
        }
        break;
      }
      case 'photo': {
        here();
        requireRule(
          Array.isArray(cmd.crew) &&
            cmd.crew.length > 0 &&
            cmd.crew.length <= 12 &&
            new Set(cmd.crew.map((c) => c.code)).size === cmd.crew.length &&
            cmd.crew.some((c) => c.code === who),
        );
        const crew = cmd.crew.map((c) => {
          const p = member(s, c.code);
          requireRule(
            p &&
              p.at === h.code &&
              canVisit(p, h) &&
              !denied(a, p) &&
              int(c.x, 4000) &&
              int(c.y, 2000) &&
              int(c.emote, 5),
          );
          return { code: c.code, avatar: p.avatar, x: c.x, y: c.y, emote: c.emote };
        });
        push(
          a.album,
          {
            id: s.rev + 1,
            host: h.code,
            scene: h.scene,
            when: now,
            phase: Math.max(0, now - h.began) % 60000,
            crew,
            pairs: h.pairs || 0,
            flags: projectFlags(h),
            view: h.view,
          },
          photoLimit,
        );
        break;
      }
      case 'publish': {
        requireRule(a.access > 0, 'denied');
        const photo = cmd.photo ? a.album.find((x) => x.id === cmd.photo) : null;
        if (cmd.photo)
          requireRule(
            photo &&
              photo.host === who &&
              photo.crew.every(
                (c) => c.code === who || (friends(a, s.people[c.code]) && s.people[c.code].banner),
              ),
            'consent',
          );
        requireRule(
          !s.board.some(
            (p) => p.by === who && (photo ? p.photo?.id === photo.id : !p.photo && p.plan === a.view.city),
          ),
          'duplicate',
        );
        push(
          s.board,
          {
            id: s.rev + 1,
            when: now,
            by: who,
            host: who,
            photo,
            plan: photo ? '' : a.view.city,
            stickers: {},
          },
          32,
        );
        break;
      }
      case 'consent':
        a.banner = a.banner ? 0 : 1;
        if (!a.banner)
          s.board = s.board.filter((p) => p.by === who || !p.photo?.crew.some((c) => c.code === who));
        break;
      case 'unpost':
        s.board = s.board.filter((o) => o.id !== cmd.post || o.by !== who);
        break;
      case 'cheer':
      case 'report': {
        const post = s.board.find((o) => o.id === cmd.post);
        requireRule(post && post.by !== who && visible(s, a, post) && int(j, 5), 'denied');
        if (cmd.type === 'report') push(s.reports, { by: who, post: post.id, reason: j, when: now }, 100);
        else post.stickers[who] = j;
        break;
      }
      default:
        throw new Error('invalid');
    }
    for (const p of Object.values(s.people))
      if (
        !canVisit(p, s.people[p.at]) ||
        (p.at !== p.code && Object.values(s.people).some((o) => o.at === p.at && denied(o, p)))
      )
        p.at = p.code;
    for (const p of Object.values(s.people)) {
      if (p.outing && member(s, p.outing)?.at !== p.code) p.outing = '';
      if (p.helpers.some((i) => member(s, i)?.at !== p.code)) {
        p.round++;
        p.helpers = [];
        p.goal = 0;
        p.last = '';
      }
    }
    s.rev++;
    a.seq++;
    return s;
  }

  function valid(s) {
    try {
      if (
        s.version !== 29 ||
        !int(s.rev) ||
        !Array.isArray(s.seats) ||
        s.seats.length > 12 ||
        new Set(s.seats).size !== s.seats.length ||
        Object.keys(s.people).length !== s.seats.length
      )
        return false;
      const list = (l, n, check) => Array.isArray(l) && l.length <= n && l.every(check);
      const known = (k) => !!member(s, k);
      const ids = (l) => list(l, 12, known) && new Set(l).size === l.length;
      const log = (m) => known(m.from) && int(m.when) && int(m.j, 19) && int(m.k ?? 0, 12);
      const photo = (v) => photoOk(v, s) && known(v.host) && int(v.id, s.rev);
      for (const k of s.seats) {
        const p = member(s, k);
        if (
          !p ||
          p.code !== k ||
          !kind(p.name, 16) ||
          !int(p.avatar, 3) ||
          !int(p.access, 2) ||
          typeof p.online !== 'boolean' ||
          !validView(p.view) ||
          (p.outing && !known(p.outing)) ||
          !int(p.pairs ?? 0) ||
          !int(p.scene, 19) ||
          !int(p.goal, 3) ||
          !int(p.banner, 1) ||
          !int(p.souvenirs, 63) ||
          ![p.seq, p.epoch, p.began, p.wins, p.round].every((v) => int(v)) ||
          ![p.likes, p.requests, p.friends, p.blocked, p.fav, p.recent, p.helpers].every(ids) ||
          !p.friends.every((i) => i !== k && friends(p, s.people[i])) ||
          !canVisit(p, member(s, p.at)) ||
          !(p.last === '' || known(p.last)) ||
          !Object.entries(p.stamps).every(([c, n]) => known(c) && int(n)) ||
          !list(p.album, photoLimit, photo) ||
          !list(p.notes, 48, log) ||
          !list(p.book, 48, (m) => log(m) && int(m.j, 5)) ||
          p.bag.length !== 9 ||
          !list(p.bag, 9, (i) => int(i, 100100)) ||
          p.works.length !== 6 ||
          !list(p.works, 6, (w) => ids(w) && w.length <= 2)
        )
          return false;
      }
      return (
        list(
          s.gifts,
          giftLimit,
          (g) =>
            int(g.id, s.rev) &&
            known(g.from) &&
            known(g.to) &&
            g.from !== g.to &&
            int(g.item, 8) &&
            int(g.wrap, 3) &&
            int(g.card, 5) &&
            int(g.status, 2) &&
            int(g.when),
        ) &&
        new Set(s.gifts.map((g) => g.id)).size === s.gifts.length &&
        list(
          s.board,
          32,
          (z) =>
            known(z.by) &&
            z.host === z.by &&
            int(z.id, s.rev) &&
            int(z.when) &&
            (z.photo ? photo(z.photo) : C.unpack(z.plan) && C.publicPlan(z.plan) === z.plan) &&
            Object.entries(z.stickers).every(([k, j]) => known(k) && int(j, 5)),
        ) &&
        list(s.reports, 100, (z) => known(z.by) && int(z.post, s.rev) && int(z.reason, 5) && int(z.when))
      );
    } catch {
      return false;
    }
  }
  // Corruption check, not authentication. A portable local save cannot establish ownership.
  function sum(text) {
    let v = 0;
    for (let i = 0; i < text.length; i++) v = (Math.imul(v, 31) + text.charCodeAt(i)) >>> 0;
    return v.toString(36);
  }
  function backup(s) {
    requireRule(valid(s));
    const data = JSON.stringify(s);
    return 'SNFX29.' + sum(data) + '.' + data;
  }
  function parse(text, prev) {
    requireRule(typeof text === 'string' && text.length < 8000000);
    const i = text.indexOf('.', 7),
      data = text.slice(i + 1);
    requireRule(text.slice(0, i) === 'SNFX29.' + sum(data));
    const s = JSON.parse(data);
    requireRule(valid(s) && s.seats.length);
    if (prev?.seats.length) {
      if (prev.rev === s.rev) requireRule(JSON.stringify(prev) === data, 'stale');
      requireRule(
        prev.rev <= s.rev &&
          prev.seats.every((k, j) => s.seats[j] === k && s.people[k].seq >= prev.people[k].seq),
        'stale',
      );
      for (const g of prev.gifts)
        if (g.status) {
          const other = s.gifts.find((o) => o.id === g.id);
          requireRule(!other || other.status === g.status, 'stale');
        }
    }
    return s;
  }
  const api = {
    newState,
    register,
    id,
    apply,
    canVisit,
    friends,
    room,
    visible,
    denied,
    valid,
    backup,
    parse,
    publicView,
    validView,
    projectFlags,
    recipes,
    supplies,
    scenes,
    places,
  };
  if (node) module.exports = api;
  else root.Social = api;
})(globalThis);
