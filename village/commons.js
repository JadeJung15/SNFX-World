// Local simulation. Sleeping and off-screen actors use the same walk graph as the player.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    T = node ? require('./town') : root.Town,
    N = node ? require('./neighbors') : root.Neighbors;
  const civic = (s, n) => T.plots[s.civic.indexOf(n)];
  const house = (s, i) => (N.present(s, i) ? T.plots[N.address(s, i) + 8] : null);
  const area = (p) =>
    p.x < T.west ? -1 : Math.min(2, Math.floor((p.x - T.west) / 576)) * 2 + Number(p.y >= 368);
  const door = (s, i) => house(s, i)?.door || civic(s, 4).door;
  const crossings = (s) =>
    T.districts.reduce((m, a) => m | ((N.built(s, 2) && !a.j) || s.streets[a.j] & 4 ? 1 << a.j : 0), 0);
  const ready = (s, n) => !({ 2: 1, 3: 0, 6: 3 }[n] !== undefined && !N.built(s, { 2: 1, 3: 0, 6: 3 }[n]));
  const station = (i) => [T.places[6].door, T.piers[0].door][i - 1];
  const spot = (p, i) => {
    // A small fan of viewing points around shared destinations keeps a crowd from stacking.
    if (i >= 40) {
      const seat = i - 40;
      for (let attempt = 0; attempt < 8; attempt++) {
        const k = (seat + attempt * 13) % 40,
          pt = { x: p.x + ((k % 9) - 4) * 32, y: p.y + Math.floor(k / 9) * 31 };
        if (T.free(pt.x, pt.y) && T.clear(p, pt)) return pt;
      }
    }
    for (const x of [(((i * 7) % 5) - 2) * 12, 18, -18, 0])
      for (const y of [6, 12, -5, 0]) {
        const pt = { x: p.x + x, y: p.y + y };
        if (T.free(pt.x, pt.y) && T.clear(p, pt)) return pt;
      }
    return { ...p };
  };
  const square = { x: 576, y: 451 };
  const phase = (state, t) =>
    state.time === 'night' ? 7 : state.time === 'sunset' ? 6 : Math.floor(t / 42) % 6;
  // Home, walk, work, shopping, food, reading, fishing, collecting, exercise, visit, museum, festival, sleep, escort.
  function plan(s, i, state, period, day, festival = false) {
    const r = N.rows[i],
      home = door(s, i),
      hall = (k) => civic(s, k).door;
    const work = [
      T.places[8].door,
      T.street[5].door,
      T.piers[0].door,
      hall(0),
      T.street[4].door,
      T.piers[1].door,
      hall(6),
      T.places[3].door,
      hall(1),
      hall(7),
    ];
    const outdoor = [T.places[3].door, T.places[7].door, T.places[6].door, hall(4)];
    const residents = s.homes.filter((n) => n >= 0),
      offset = period === 5 ? 1 : 0;
    if (offset && residents.length > 2) residents.push(residents.shift());
    const index = residents.indexOf(i);
    const peer = residents[index % 2 === 0 ? index + 1 : index - 1];
    const pair = index >= 0 && peer !== undefined;
    const at = (activity, p, other = -1) => ({ activity, p, other });
    if (period === 7) return at(12, home);
    if (period === 6) {
      if (state.weather === 'rain') return at(4, i % 2 ? T.places[5].door : hall(7));
      const zone = T.districts[house(s, i).region];
      return at(6, { x: zone.x + (i % 2 ? 254 : 322), y: zone.y + 54 + (index % 8 >> 1) * 64 });
    }
    if (period === 0) return i % 3 === 0 ? at(0, home) : at(1, i % 2 ? hall(5) : square);
    if (festival && period === 4) return at(11, square);
    if (period === 1) return at(2, work[r.job]);
    if (period === 2 && pair) return at(9, door(s, Math.min(i, peer)), peer);
    if (period === 3) return at(4, state.weather === 'rain' || i % 2 ? T.places[5].door : hall(7));
    if (period === 5 && pair) return at(8, hall(Math.floor(index / 2) % 2 && ready(s, 3) ? 3 : 5), peer);
    const q = (day + period + r.hobby + i + T.seasons.indexOf(state.season) + 1) % 6;
    if (q === 0 || state.weather === 'snow') return at(10, T.piers[1].door);
    if (state.weather === 'rain') return at(5, hall(2));
    return [
      at(10, T.piers[1].door),
      at(3, T.street[1 + (i % 5)].door),
      at(5, hall(2)),
      at(7, outdoor[i % 4]),
      at(8, hall(5)),
      at(6, T.piers[0].door),
    ][q];
  }
  function create(onMeet, hello) {
    const actors = new Map();
    let day = 0,
      signature = '',
      last = -100,
      until = 0,
      nextPair = 0,
      clock = 0,
      queue = 0,
      marker = '',
      friends = [];
    const all = () => friends;
    function sync(s, d, owner) {
      const tag =
        owner +
        '/' +
        d +
        '/' +
        s.homes.join() +
        ':' +
        s.civic.join() +
        ':' +
        s.call +
        ':' +
        s.friend +
        ':' +
        crossings(s);
      if (tag === signature) return;
      if (marker !== owner) {
        actors.clear();
        marker = owner;
      }
      signature = tag;
      day = d;
      T.setCrossings(crossings(s));
      const visitors = N.guests(s, d),
        members = s.homes.filter((n) => n >= 0),
        wanted = new Set([...members, ...visitors]);
      if (s.friend >= 0) wanted.add(s.friend);
      for (const i of actors.keys()) if (!wanted.has(i)) actors.delete(i);
      for (const i of wanted) {
        const guest = visitors.indexOf(i),
          base =
            guest < 0
              ? door(s, i)
              : guest === 0
                ? civic(s, 4).door
                : guest < 3
                  ? station(guest)
                  : { x: guest === 3 ? 495 : 660, y: 435 };
        let a = actors.get(i);
        if (!a || !T.free(a.x, a.y) || a.resident !== members.includes(i)) {
          a = {
            ...T.actor('neighbor-' + i, spot(base, i)),
            neighbor: i,
            activity: 0,
            wait: 0,
            hold: 0,
            acc: 0,
            other: -1,
            wave: 0,
          };
          actors.set(i, a);
        }
        a.resident = members.includes(i);
        a.visitor = guest;
        a.path = [];
        a.period = -1;
        a.wait = 0;
        a.inside = false;
      }
      friends = [...actors.values()];
    }
    function journey(a, s, state, slot, festival, player) {
      const i = a.neighbor;
      let target;
      if (i === s.friend) {
        a.activity = 13;
        a.other = -1;
        if (T.distance(a, player) > 440) {
          const near = spot(player, i);
          a.x = near.x;
          a.y = near.y;
        }
        if (T.distance(a, player) > 54) target = { x: player.x, y: player.y };
      } else if (!a.resident) {
        a.activity = festival && slot === 4 ? 11 : 1;
        const anchor =
          a.visitor === 0 ? civic(s, 4).door : a.visitor < 3 && a.visitor > 0 ? station(a.visitor) : square;
        const cycle = (a.round = (a.round || 0) + 1);
        target = spot(anchor, i + cycle);
        if (a.visitor >= 3)
          target = [
            { x: 486, y: 429 },
            { x: 544, y: 461 },
            { x: 655, y: 433 },
            { x: 626, y: 470 },
          ][(cycle + i) % 4];
      } else {
        const q = plan(s, i, state, slot, day, festival);
        a.activity = q.activity;
        a.other = q.other;
        target = spot(
          q.p,
          q.other < 0 && slot !== 6 && q.activity !== 12 && q.activity !== 0 ? 40 + N.address(s, i) : i,
        );
        if (slot === 6 && q.activity === 6 && T.free(q.p.x, q.p.y)) target = q.p;
        if (q.other >= 0) {
          const dx = i < q.other ? -18 : 18;
          const pos = slot === 5 ? Math.floor(Math.min(N.address(s, i), N.address(s, q.other)) / 2) : 0;
          const cx = q.p.x + dx,
            cy = q.p.y;
          for (const [x, y] of [
            [cx + ((pos % 5) - 2) * (slot === 5 ? 76 : 0), cy + (pos % 4) * 20],
            [cx, cy],
          ])
            if (T.free(x, y)) {
              target = { x, y };
              break;
            }
        }
        if (slot === 0 && i % 3 === 0 && a.period === 0)
          target = spot(q.p, i + (a.round = (a.round || 0) + 1));
      }
      a.period = slot;
      a.inside = false;
      a.path = target ? T.route(a, target) : [];
      a.wait = i === s.friend ? 0.35 : !a.resident ? 2 + (i % 4) : a.activity === 0 ? 3 : 7 + (i % 5);
    }
    function tick(dt, s, state, player, cam, view, festival) {
      clock += dt;
      const slot = phase(state, clock),
        n = friends.length;
      if (!n) return;
      // Stagger expensive route requests and limit distant animation to ten movement ticks/sec.
      const environment = [state.weather, state.season, festival].join();
      let routed = false;
      for (let k = 0; k < n; k++) {
        const a = friends[(queue + k) % n],
          i = a.neighbor;
        a.visible =
          a.x > cam.x - 60 &&
          a.x < cam.x + view.width + 60 &&
          a.y > cam.y - 25 &&
          a.y < cam.y + view.height + 90;
        a.acc += dt;
        if (!a.visible && a.acc < 0.099) continue;
        const elapsed = a.acc;
        a.acc = 0;
        a.hold -= elapsed;
        a.wait -= elapsed;
        a.wave = Math.max(0, a.wave - elapsed);
        const close = T.distance(a, player);
        if (a.hold > 0) {
          a.moving = false;
          continue;
        }
        if (a.visible && !a.inside && close < 60 && clock > until && i !== s.friend && T.clear(player, a)) {
          a.exchange = -1;
          a.wave = 2;
          until = clock + 14;
          hello?.(a);
        }
        if (i === s.friend && close < 37) {
          a.path = [];
          a.moving = false;
        }
        const refresh =
          a.period !== slot ||
          a.environment !== environment ||
          (!a.path.length && a.wait <= 0 && (i === s.friend || !a.resident || a.activity === 0));
        if (refresh && !routed && clock - last > 0.035) {
          a.environment = environment;
          journey(a, s, state, slot, festival, player);
          last = clock;
          routed = true;
        }
        let left = elapsed;
        while (left > 0) {
          T.advance(
            a,
            Math.min(0.1, left),
            0,
            0,
            false,
            i === s.friend ? 174 : a.resident ? 96 + (i % 6) : 53,
          );
          left -= 0.1;
        }
        a.inside = a.activity === 12 && !a.path.length && T.distance(a, door(s, i)) < 42;
      }
      queue = (queue + 1) % n;
      if (clock < nextPair) return;
      nextPair = clock + 1.3;
      for (const a of friends) {
        if (a.other < 0 || a.moving || a.inside || a.path.length) continue;
        const b = actors.get(a.other);
        if (!b || b.moving || b.other !== a.neighbor || a.neighbor > b.neighbor || T.distance(a, b) > 52)
          continue;
        const k = N.key(a.neighbor, b.neighbor),
          link = s.links[k],
          kind =
            (a.activity === 9 ? 0 : 1) + (link?.[1] === day && link[2] & (a.activity === 9 ? 1 : 2) ? 2 : 0);
        if (link && link[1] === day && link[2] & (1 << kind)) continue;
        if (onMeet?.(a.neighbor, b.neighbor, kind)) {
          a.wave = b.wave = 3;
          a.exchange = b.exchange = kind;
          a.dir = a.x < b.x ? 'right' : 'left';
          b.dir = a.dir === 'right' ? 'left' : 'right';
          break;
        }
      }
    }
    return { all, sync, tick, find: (i) => actors.get(i), phase: (state) => phase(state, clock) };
  }
  const api = { create, civic, phase, plan, area, door, house, crossings, ready };
  if (node) module.exports = api;
  else root.Commons = api;
})(globalThis);
