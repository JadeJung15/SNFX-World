// A single physical network drives commuters, user rides and traffic in the distance.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    C = node ? require('./city') : root.City;
  const { X, Y, at, distance, find, district, path, next, front } = C;
  const speeds = [5, 4, 6, 8, 4, 5],
    reverse = (e) => ({ ...e, l: e.r, r: e.l, route: e.route.slice().reverse() });
  function routes(g) {
    return g.links.flatMap((e) => [e, reverse(e)]);
  }
  function point(i) {
    return { x: X(i), y: Y(i), i };
  }
  function direction(a, b) {
    return Math.abs(b.x - a.x) > Math.abs(b.y - a.y)
      ? b.x < a.x
        ? 'left'
        : 'right'
      : b.y < a.y
        ? 'up'
        : 'down';
  }
  function step(a, dt, speed, allowed) {
    a.moving = false;
    let budget = dt * speed;
    while (budget > 0 && a.walk.length) {
      const n = a.walk[0];
      if (allowed && !allowed(n)) break;
      const p = point(n),
        d = Math.hypot(p.x - a.x, p.y - a.y);
      if (d < 0.0001) {
        Object.assign(a, p);
        a.walk.shift();
        continue;
      }
      const q = Math.min(d, budget);
      a.face = direction(a, p);
      a.x += ((p.x - a.x) * q) / d;
      a.y += ((p.y - a.y) * q) / d;
      a.moving = true;
      budget -= q;
      if (d <= q) {
        Object.assign(a, p);
        a.walk.shift();
      }
    }
  }
  function create(plan, g, ids, start = C.start) {
    let time = 0,
      queue = 0;
    const stops = routes(g);
    const actor = (id, i) => ({
      ...point(i),
      id,
      walk: [],
      face: 'down',
      wait: 0,
      ride: null,
      trip: null,
      activity: 'walk',
      stamp: -1,
    });
    const player = actor(-1, g.seen[start] ? start : C.start);
    const attractions = plan.things.filter((q) => q[0] < 52);
    const houses = new Map(
      plan.things.filter((t) => t[0] >= C.home && t[0] < C.garden).map((t) => [t[0] - C.home, front(t)]),
    );
    const gardens = new Map(
      plan.things.filter((t) => t[0] >= C.garden).map((t) => [C.resident(t[0]), front(t)]),
    );
    const residents = ids.map((id, k) =>
      actor(
        id,
        houses.get(id) ?? front(attractions[k % Math.max(1, attractions.length)] || [0, C.start - C.W, 0]),
      ),
    );
    const cars = g.links.map((e, j) => {
      let route = e.route.concat(e.route.slice(1, -1).reverse());
      if (
        !j &&
        g.links.length >= 15 &&
        [0, 1, 12, 13, 14].every(
          (n, k, a) => g.links[n].m === 0 && g.links[n].r === g.links[a[(k + 1) % 5]].l,
        )
      ) {
        route = [0, 1, 12, 13, 14].flatMap((n) => g.links[n].route.slice(0, -1));
      }
      const pos = Math.floor((route.length * ((j % 5) + 1)) / 7);
      return { ...point(route[pos]), route, walk: [], pos, m: e.m, wait: 0, face: 'right', paused: false };
    });
    function send(a, n) {
      const route = find(g, a.i, n);
      if (!route.length) return false;
      a.walk = route;
      a.trip = null;
      a.activity = 'walk';
      a.goal = n;
      return true;
    }
    function embark(a, e, goal = e.r) {
      if (a.ride || !send(a, e.l)) return false;
      a.trip = e;
      a.goal = goal;
      a.wait = 1;
      a.activity = 'wait';
      return true;
    }
    function choose(a, state, period) {
      const home =
        houses.get(a.id) ??
        front(attractions[a.id % Math.max(1, attractions.length)] || [0, C.start - C.W, 0]);
      if (state.time === 'night') {
        a.activity = 'rest';
        send(a, home);
        a.activity = 'rest';
        return;
      }
      let candidates = attractions;
      const parks = attractions.filter((q) => [1, 3, 4, 10, 11, 13, 18, 23, 29, 30, 31].includes(q[0]));
      const pair = Math.floor(a.id / 2);
      let act = ['shop', 'work', 'music', 'picnic', 'photo', 'rest'][(pair + period) % 6];
      if (state.theme >= 0 && pair % 4 === 1) act = 'music';
      if (state.weather === 'rain' || state.weather === 'snow') act = 'shop';
      if (act === 'shop')
        candidates = attractions.filter((q) => [5, 6, 7, 8, 9, 12, 19, 22, 25, 26, 35, 37].includes(q[0]));
      if (['picnic', 'music', 'rest'].includes(act) && parks.length) candidates = parks;
      if (!candidates.length) candidates = attractions;
      const added = candidates.filter((q) => !seed.has(q[0] + '/' + q[1]));
      let venue =
        added.length && (period + a.id) % 3 === 0
          ? added[(a.id + period) % added.length]
          : candidates[(a.id * 7 + period) % candidates.length];
      if (['music', 'picnic', 'photo'].includes(act) && candidates.length)
        venue = candidates[(pair + period) % candidates.length];
      let n = venue ? front(venue) : home;
      // Queue at a counter, take a seat in the park or pose together by a garden.
      if (act === 'shop') for (let k = 0; k < a.id % 3; k++) if (g.seen[n + C.W]) n += C.W;
      if (act === 'rest' || act === 'photo') {
        const bench = plan.things.filter((t) => (act === 'rest' ? t[0] === 146 : t[0] >= 82 && t[0] < 132));
        if (bench.length) {
          const b = bench[(pair + period) % bench.length][1];
          const seat = next[b].find((i) => g.seen[i]);
          if (seat !== undefined) n = seat;
        }
      }
      if (a.id % 2 && ['music', 'photo', 'picnic'].includes(act)) n = next[n].find((i) => g.seen[i]) ?? n;
      if (gardens.has(a.id) && period % 2 === 0 && state.weather === 'clear') {
        n = gardens.get(a.id);
        act = 'garden';
      }
      let best = null,
        score = distance(a.i, n);
      for (const e of stops) {
        const cost = distance(a.i, e.l) + distance(e.r, n) + e.route.length * 0.28;
        if (cost + 2 < score) {
          score = cost;
          best = e;
        }
      }
      if (stops.length && a.id % 5 === period % 5) best = stops[(a.id + period) % stops.length];
      if (best) embark(a, best, n);
      else send(a, n);
      a.activity = act;
      a.venue = venue?.[0];
    }
    const seed = new Set(
      C.freshPlan()
        .things.filter((q) => q[0] < 52)
        .map((q) => q[0] + '/' + q[1]),
    );
    function advance(a, dt, local) {
      if (a.ride) {
        const v = a.ride;
        step(v, dt, speeds[v.m]);
        a.x = v.x;
        a.y = v.y;
        a.face = v.face;
        if (!v.walk.length) {
          Object.assign(a, point(v.r));
          a.ride = null;
          a.walk = find(g, a.i, a.goal);
          a.wait = 0;
          if (local) a.activity = 'arrive';
        }
        return;
      }
      if (a.walk.length) {
        step(a, dt, local ? 5.2 : 2.35);
        return;
      }
      a.moving = false;
      if (a.trip) {
        a.wait -= dt;
        if (a.wait <= 0) {
          const e = a.trip;
          a.trip = null;
          a.ride = { ...point(e.route[0]), m: e.m, r: e.r, face: 'right', walk: e.route.slice(1) };
          a.activity = local ? 'ride' : a.activity;
        }
      }
    }
    function move(n) {
      if (player.ride || !g.seen[n]) return false;
      return send(player, n);
    }
    function walk(dx, dy) {
      if (player.ride || player.trip || player.walk.length) return;
      const n = at(X(player.i) + dx, Y(player.i) + dy);
      if (g.seen[n] && C.edge(player.i, n, plan.tiles)) {
        player.walk = [n];
        player.activity = 'walk';
      }
    }
    function tick(dt, state, view) {
      time += dt;
      const period = Math.floor(time / 31);
      const crossing = new Set();
      for (const a of [player, ...residents])
        if (!a.ride) {
          for (const n of [a.i, a.walk[0]])
            if (
              n !== undefined &&
              (a === player ||
                (a.walk.length && path(g.tiles[n]) && next[n].filter((t) => path(g.tiles[t])).length > 2))
            )
              crossing.add(n);
        }
      for (const a of cars) {
        const n = a.route[(a.pos + 1) % a.route.length];
        a.paused = a.m < 4 && crossing.has(n);
        a.wait -= dt;
        if (a.paused || a.wait > 0) continue;
        if (!a.walk.length) a.walk.push(n);
        step(a, dt, speeds[a.m] * 0.72);
        if (!a.walk.length) {
          a.pos = (a.pos + 1) % a.route.length;
          if (g.links.some((e) => e.m === a.m && (e.route[0] === n || e.route.at(-1) === n))) a.wait = 1.2;
        }
      }
      advance(player, dt, true);
      const count = residents.length,
        stamp = period + '/' + state.time + '/' + state.weather;
      let routed = false;
      for (let k = 0; k < count; k++) {
        const a = residents[(queue + k) % count];
        a.elapsed = (a.elapsed || 0) + dt;
        if (view && !view(a) && a.elapsed < 0.25) continue;
        if (!routed && a.stamp !== stamp && !a.ride && !a.trip) {
          a.stamp = stamp;
          choose(a, state, period);
          routed = true;
        }
        advance(a, a.elapsed, false);
        a.elapsed = 0;
      }
      queue = (queue + 1) % Math.max(1, count);
    }
    return {
      player,
      residents,
      cars,
      stops,
      tick,
      move,
      walk,
      ride: (e) => stops.includes(e) && embark(player, e),
      time: () => time,
    };
  }
  const api = { create, routes, speeds };
  if (node) module.exports = api;
  else root.CityRoutes = api;
})(globalThis);
