// Pixel diorama and the shared walkable city. Snapshots are rebuilt from bounded game data.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    A = node ? require('./avenue') : root.Avenue,
    C = node ? require('./city') : root.City,
    G = node ? require('./goods') : root.VillageGoods,
    P = node ? require('./play') : root.VillagePlay,
    I = node ? require('./interior') : root.VillageInterior,
    V = node ? require('./voyage') : root.Voyage,
    E = node ? require('./voyage-art') : root.VoyageArt,
    N = node ? require('./neighbors') : root.Neighbors,
    R = node ? require('./porch') : root.Porch,
    L = node ? require('./life') : root.VillageLife,
    T = node ? require('./tiles') : root.VillageTiles;
  const W = 400,
    H = 240,
    ink = '#503b56',
    white = '#fff6d6',
    pink = '#ff8299',
    gold = '#ffbf52',
    mint = '#89e0ba';
  const riding = (k) => k >= 16 && k <= 18,
    city = (k) => k === 1 || riding(k);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const tile = (i) => [C.X(i) * 24 + 12, C.Y(i) * 24 + 12];
  let cached;
  function map(view) {
    if (cached?.code === view.city) return cached;
    const p = C.unpack(view.city),
      g = C.graph(p);
    return (cached = { p, g, code: view.city, tiles: new Map() });
  }
  function spawn(k, n, view) {
    if (city(k)) {
      const { g } = map(view);
      return tile(
        [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6].map((j) => C.start + j).filter((i) => g.seen[i])[n] ??
          C.start,
      );
    }
    return (
      [
        [169, 183],
        [231, 183],
        [110, 181],
        [290, 181],
      ][n] || [200, 145]
    );
  }
  function move(k, view, x, y, u, v) {
    if (riding(k)) return [x, y];
    if (k !== 1) return [clamp(u, 18, 382), clamp(v, k === 2 ? 105 : 130, k === 4 ? 184 : 218)];
    const { p, g } = map(view);
    const cell = (x, y) => C.at(Math.floor(x / 24), Math.floor(y / 24));
    const pass = (a, b) => g.seen[b] && (a === b || C.edge(a, b, p.tiles));
    if (pass(cell(x, y), cell(u, y))) x = u;
    if (pass(cell(x, y), cell(x, v))) y = v;
    return [x, y];
  }
  const heart = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'];
  function emoji(B, x, y, e, t) {
    const { b, f, o, dot } = B;
    y += Math.round(1.5 * Math.sin(t * 5));
    f(x - 12, y - 12, 25, 23, white);
    b(x - 2, y + 10, 5, 3, white);
    b(x, y + 12, 2, 3, ink);
    if (e === 2)
      heart.forEach((s, j) =>
        [...s].forEach((c, i) => {
          if (c === '1') b(x - 7 + i * 2, y - 6 + j * 2, 2, 2, '#ed506d');
        }),
      );
    if (e === 1 || e === 4)
      for (let i = 0; i < e; i += 3) {
        const u = x + (i ? 3 : -3) + Math.sin(t * 16 + i) * 2;
        o(u - 3, y - 2, 9, 8, gold);
        for (let j = 0; j < 3; j++) b(u - 3 + 3 * j, y - 6 + (j % 2), 2, 6, gold);
        dot(u + 5, y - 6, pink);
      }
    if (e === 3) {
      o(x - 8, y - 9, 17, 17, gold);
      for (const j of [-1, 1]) b(x + j * 4 - 1, y - 4, 3, 3, ink);
      o(x - 3, y + 1, 7, 4, ink);
    }
    if (e === 5) {
      for (const j of [-1, 1]) {
        b(x + j * 4, y - 7, 2, 11, ink);
        o(x + j * 4 - 4, y + 2, 6, 5, pink);
      }
      b(x - 4, y - 7, 10, 3, ink);
    }
  }
  function landscape(B, k, v, t, flags, frame, goal) {
    const { b, f, o, dot, add } = B;
    const dusk = k === 4 || k === 19 || v.time === 'sunset',
      night = k === 12 || k === 13 || k === 14 || (v.time === 'night' && k !== 4);
    const winter = v.season === 'winter',
      sky = night
        ? ['#322e67', '#534987', '#8262a1', '#be83aa']
        : dusk
          ? ['#c596cd', '#f09ca3', '#ffbf86', '#ffe6a5']
          : ['#74bde5', '#8bd5ee', '#a5e4ef', '#ffebbd'];
    for (let i = 0; i < 4; i++) b(0, i * 22, 400, 23, sky[i]);
    const sunX = night ? 245 : 301,
      sunY = night ? 25 : 35;
    for (let j = -16; j <= 16; j += 2) {
      const width = Math.round(Math.sqrt(17 * 17 - j * j));
      const gap =
        night && Math.abs(j + 6) < 15
          ? Math.min(width, Math.round(Math.sqrt(225 - (j + 6) ** 2)) - 6)
          : -width;
      b(sunX + Math.max(-width, gap), sunY + j, width - Math.max(-width, gap), 2, white);
    }
    for (let i = 0; i < 40; i++) {
      let x = ((i * 79 + t * 2) % 460) - 30,
        y = ((i * i) % 59) + 4;
      if (night) {
        if ((i + frame) % 4) dot(x, y, i % 2 ? white : gold, i % 3 ? 1 : 2);
      } else if (i % 5 === 0) {
        o(x, y, 41, 5, white);
        o(x + 5, y - 4, 11, 8, white);
        o(x + 12, y - 8, 17, 13, white);
      }
    }
    for (let j = 0; j < 2; j++)
      for (let x = 0; x < 400; x += 4) {
        const y = 74 + j * 8 + Math.sin(x / 32 + j * 4) * 12 + Math.cos(x / 16) * 4;
        b(
          x,
          y,
          4,
          50,
          night ? ['#474875', '#383b66'][j] : dusk ? ['#b7819d', '#8c7893'][j] : ['#76b8bd', '#589995'][j],
        );
      }
    const water = night ? '#505697' : dusk ? '#cc8298' : '#45abbf';
    const pool = (y, h) => {
      b(0, y, 400, h, water);
      for (let j = 0; j < 70; j++)
        b(
          ((j * 79 + t * 7) % 426) - 24,
          y + ((j * 11) % h),
          4 + (j % 19),
          2,
          j % 3 ? white + '66' : gold + 'bb',
        );
    };
    pool(92, 45);
    for (let r = 0; r < 9; r++) {
      const w = 7 + r * 2;
      b(sunX - w / 2 + Math.sin(t * 3 + r) * 7, 94 + 4 * r, w, 2, night ? '#ffeccc85' : '#ffeda8');
    }
    for (let j = 0; j < 14; j++) {
      const x = 6 + j * 30,
        y = 71 + ((j * j) % 13);
      b(x, y, 21, 93 - y, night ? ink : '#ce8593');
      for (let r = 0; r < 4; r++) b(x - 2 + r * 2, y - r * 2, 25 - 4 * r, 2, night ? '#393765' : '#7a6480');
      for (let q = 0; q < 3; q++) b(x + 3 + q * 6, y + 4, 3, 5, white);
    }
    const color = night ? '#485d76' : winter ? '#dff6ff' : v.season === 'autumn' ? '#d6a659' : '#89c978';
    b(0, 129, 400, 111, color);
    b(0, 130, 400, 6, night ? '#6d7285' : '#ffea9a');
    b(0, 148, 400, 55, night ? '#857286' : '#edc28b');
    for (let i = 0; i < 127; i++)
      o((i * 113) % 400, 151 + ((i * 59) % 50), 6 + (i % 8), 3, i % 2 ? '#fff6c738' : '#894a5230');
    const object = (a, x, y, s = 1) =>
      add(A.object(a, 0, a * 77, { ...v, time: night ? 'night' : 'day' }, frame), x, y, s);
    if (k === 12) {
      b(0, 0, 400, 137, '#302d5b');
      for (let i = 0; i < 45; i++) {
        const x = (i * 73) % 400;
        o(x, 0, 22, 18 + ((i * i) % 46), '#4c4279');
        o(x, 138 - ((i * i) % 45), 21, 44, '#635390');
        f(x, 115 - ((i * i) % 55), 7, 24 + (i % 25), i % 2 ? '#91e5ed' : '#bd93fc');
        if ((i + frame) % 4 === 0) dot(x, 110 - ((i * i) % 55), white);
      }
    } else if (k === 3) {
      b(0, 0, 400, 142, '#8a5e6d');
      for (let i = 0; i < 5; i++) {
        const x = i * 79 + 4;
        f(x, 9, 76, 121, '#b98666');
        f(x + 4, 15, 68, 88, '#42737c');
        b(x + 6, 17, 64, 4, '#89c6c4');
        b(x + 29, 112, 19, 8, gold);
      }
      const exhibits = V.unpack(v.museum).donated;
      for (let i = 0; i < Math.min(10, exhibits.length); i++)
        add(
          E.icon(exhibits[(i + Math.floor(t / 6) * 10) % exhibits.length], 0, frame),
          42 + (i % 5) * 79,
          47 + Math.floor(i / 5) * 39 + Math.sin(i + t) * 3,
          1.4,
        );
      if (!exhibits.length) add(E.museum(true), 200, 103, 1.3);
    } else if (k === 6 || k === 7) {
      b(0, 0, 400, 145, '#bb7064');
      for (let i = 0; i < 5; i++) {
        const x = 10 + 79 * i;
        f(x, 12, 66, 96, sky[1]);
        b(x + 31, 12, 4, 90, white);
        b(x, 55, 66, 4, white);
        o(x + 13, 66, 16, 12, color);
        b(x + 11, 77, 19, 15, '#ea965f');
      }
      for (let i = 0; i < 16; i++) f(i * 25 - 1, 0, 27, 22, i % 2 ? pink : white);
      f(0, 98, 400, 42, '#915662');
      b(0, 100, 400, 8, '#ffe0a0');
      for (let i = 0; i < 7; i++) {
        let x = 20 + i * 56;
        f(x, 86, 19, 15, white);
        b(x + 2, 87, 15, 3, ink);
        for (let j = 0; j < 4; j++) b(x + 9 + Math.sin(j + t * 4) * 3, 80 - j * 4, 3, 3, white);
      }
    } else {
      if (k === 5 || k === 11 || (flags & 32 && k === 0))
        for (let i = 0; i < 14; i++) object(56 + (i % 8), i * 31, 118 + (i % 3) * 4, 1.5);
      if (k === 10) {
        pool(55, 80);
        add(E.boat(V.unpack(v.museum).boat), 200, 112, 1);
      }
      if (k === 0 || k === 14 || k === 15 || k === 19) {
        object(5, 60, 136, 1.25);
        object(15, 340, 127, 1.3);
      }
      if (k === 13) object(20, 72, 129, 1.5);
      if (k === 4 || (flags & 1 && k === 0)) {
        for (let x = 104; x <= 285; x += 9) {
          b(x, 117, 6, 15, '#68455a');
          f(x, 111, 10, 7, '#f6bd77');
          b(x, 101, 3, 12, ink);
          b(x, 101, 10, 2, ink);
        }
      }
      if (flags & 4 && k === 0) object(10, 119, 129);
      for (const x of [18, 383]) object(k === 10 ? 63 : 59, x + Math.sin(t) * 2, 155, 1.8);
      if (k === 14 || (flags & 16 && k === 0))
        for (let j = 0; j < 3; j++) {
          const age = ((t + j * 0.9) % 2.5) / 2.5,
            radius = Math.sqrt(age) * 34;
          for (let i = 0; i < 15; i++) {
            const a = (2 * Math.PI * i) / 15,
              hue = [pink, white, mint][j],
              x = 72 + j * 117,
              y = 31 + age * age * 13;
            for (let n = 1; n <= 3; n++) {
              const r = radius * (1 - n * 0.11);
              b(x + r * Math.cos(a), y + r * Math.sin(a), 2, 2, hue + ['', 'bb', '77', '44'][n]);
            }
            if (age < 0.8 || i % 2)
              dot(x + radius * Math.cos(a), y + radius * Math.sin(a), hue, age < 0.7 ? 2 : 1);
          }
        }
      if (k === 5 || k === 11)
        for (let i = 0; i < 16; i++) {
          const x = ((i * 73) % 380) + 5;
          o(x, 140 + ((i * i) % 69), 9, 6, k === 11 ? '#fa9361' : '#cf5074');
          b(x + 3, 138 + ((i * i) % 69), 4, 3, mint);
        }
      if (k === 13)
        for (let i = 0; i < 46; i++)
          dot(150 + i * 4, 26 + Math.sin(i / 9) * 10 + Math.cos(i) * 5, white, i % 8 === 0 ? 3 : 1);
    }
    if (k === 19 || k === 6 || k === 7 || k === 15 || (flags & 2 && k === 0)) {
      f(134, 171, 133, 28, k === 15 ? '#ad6258' : pink);
      for (let i = 0; i < 8; i++) b(138 + i * 16, 172, 8, 26, '#fff7cd99');
      b(136, 180, 128, 7, '#fff7cd77');
      if (k !== 15) {
        o(186, 184, 28, 10, white);
        o(191, 180, 17, 9, gold);
      }
    }
    if (k === 4) pool(190, 50);
    else for (let i = 0; i < 16; i++) object(82 + (i % 18), i * 26, 225 + (i % 3) * 6, 0.7);
    if (k === 8 || k === 9 || (flags & 8 && k === 0))
      for (let i = 0; i < 9; i++)
        object((k === 9 ? 96 : 82) + (i % 5), 71 + i * 33, 144, 0.65 + (i < goal ? 0.65 : 0));
    if (k === 0 || k === 19 || k === 14) {
      L.unpack(v.plan).forEach(({ i, r, x, y }) => add(T.tile(i, r), x * 0.214, 111 + y * 0.114, 0.92));
    }
    if (k !== 3 && k !== 6 && k !== 7 && k !== 12)
      for (let i = 0; i < 33; i++)
        o((i * 57 + t * 14) % 400, (i * 73 + t * 16) % 240, 4, 3, winter ? white : night ? gold : '#ffbbcb');
  }

  function frame(img) {
    const { crew: original, view: v, scene: k, flags } = img,
      t = img.phase / 1000,
      f = Math.floor(t * 4) % 4;
    const crew = riding(k) ? original.slice().sort((a, b) => a.code.localeCompare(b.code)) : original;
    const layers = [],
      add = (art, x = 0, y = 0, scale = 1, animate = false) =>
        layers.push({ art, x: Math.round(x), y: Math.round(y), scale, angle: 0, animate });
    const B = G.brush(),
      p = P.unpack(v.home);
    add(B.a);
    let ox = 0,
      oy = 0,
      ride = null;
    if (city(k)) {
      const { p: plan, g, tiles } = map(v);
      let { x, y } = crew[0];
      if (riding(k)) {
        const m = [0, 3, 4][k - 16],
          route = g.links.find((l) => l.m === m)?.route;
        if (route) {
          const u = ((1 - Math.cos((t * Math.PI) / 10)) / 2) * (route.length - 1),
            n = Math.floor(u),
            a = tile(route[n]),
            z = tile(route[Math.min(n + 1, route.length - 1)]);
          x = a[0] + (z[0] - a[0]) * (u - n);
          y = a[1] + (z[1] - a[1]) * (u - n);
          ride = m;
        }
      }
      ox = Math.round(clamp(x - 200, 0, C.W * 24 - W));
      oy = Math.round(clamp(y - 120, 0, C.H * 24 - H));
      for (let a = Math.floor(oy / 24); a <= Math.floor((oy + 239) / 24); a++)
        for (let b = Math.floor(ox / 24); b <= Math.floor((ox + 399) / 24); b++) {
          const i = C.at(b, a),
            key = i + v.season + v.time;
          if (tiles.size > 1800) tiles.clear();
          if (!tiles.has(key)) tiles.set(key, A.tile(plan.tiles, i, v));
          add(tiles.get(key), 24 * b - ox, 24 * a - oy);
        }
      for (const [n, i, r, c] of plan.things) {
        const [x, y] = tile(i);
        if (x > ox - 60 && x < ox + 460 && y > oy - 18 && y < oy + 326)
          add(A.object(n, r, c, v, f), x - ox, y + 8 - oy);
      }
      if (ride !== null) add(A.vehicle(ride, f), x - ox, y - oy + 35, 2.5);
    } else if (k === 2) {
      B.b(0, 0, 400, 240, ink);
      for (const l of I.scene({ p, state: v, player: [-300, -300], t }))
        layers.push({ ...l, x: l.x + 8, y: l.y - 18 });
    } else {
      landscape(B, k, v, t, flags, f, Math.min(9, (img.goal || 0) + 3 * (img.pairs || 0)));
      const ids = N.unpack(v.neighbors).homes.filter((n) => n >= 0);
      for (const j of [-1, 1]) {
        const x = 200 + j * 139 + Math.round(10 * Math.sin(t + j));
        const pal = j === 1 ? 3 : 2;
        const id =
          ids[(Math.floor(t / 6) + (j === 1 ? 1 : 0)) % ids.length] ??
          (crew.some((c) => c.avatar === pal) ? (j === 1 ? 4 : 8) : undefined);
        if (id !== undefined) add(R.animal(id, f, 1), x, 172, 0.9, true);
        else add(I.buddy(pal, p.look[pal], t, Math.sin(t * 6)), x, 172, 0.68, true);
        if (crew.some((c) => c.emote === 1) || (crew.length > 1 && t % 9 < 4))
          emoji(B, x, 120, j === 1 ? 1 : 2, t);
      }
    }
    const front = G.brush();
    crew.forEach((c, i) => {
      const x = ride === null ? Math.round(c.x - ox) : Math.round(200 + (i - (crew.length - 1) / 2) * 33);
      const y = ride === null ? Math.round(c.y - oy) : 124;
      const step = c.moving ? Math.sin(t * 16) : c.emote ? Math.sin(t * 9) : 0;
      const hop = c.emote ? Math.round(Math.abs(step) * (c.emote === 5 ? 10 : 4)) : 0;
      if (x < -24 || x > 424 || y < 0 || y > 293) return;
      const a = G.brush();
      a.o(-15, -3, 30, 6, '#31244145');
      add(a.a, x, y);
      if (k === 4) {
        const j = x > 200 ? 1 : -1;
        for (let n = 0; n < 40; n++) front.b(x + j * (n + 10), y - 12 - n * 0.9, 3, 3, ink);
        front.b(x + j * 49, y - 46, 1, 257 - y, white);
        const w = x + j * 49;
        front.b(w - 14, 212, 28, 1, white);
        front.o(w - 4, 204 + Math.sin(t * 5 + i) * 3, 9, 10, pink);
        if (c.emote) front.add(E.icon(122, 0, f), w, 189);
      }
      add(
        I.buddy(c.avatar, p.look[c.avatar], t, step, [6, 7, 19].includes(k)),
        x,
        y - hop,
        city(k) ? 0.76 : 1,
        true,
      );
      if (c.emote) emoji(front, x, y - 60 - hop, c.emote, t);
      if (c.emote === 1) front.dot(x + 20, y - 17 + Math.sin(t * 14) * 6, gold, 3);
      if (c.emote === 4)
        for (let j of [-1, 1]) front.o(x + j * (5 + Math.sin(t * 16) * 4) - 4, y - 9, 9, 8, white);
      if (c.emote === 5) front.dot(x + 23, y - 25 + hop, gold, 4);
    });
    if (img.pairs) for (let i = 0; i < Math.min(9, img.pairs); i++) front.dot(18 + 12 * i, 18, gold, 4);
    add(front.a);
    return { layers, ox, oy };
  }
  function draw(ctx, img) {
    const a = frame(img);
    I.draw(ctx, a.layers);
    return a;
  }
  const svg = (img) => I.exportArt(frame(img).layers, W, H);
  const api = { frame, svg, draw, move, spawn, riding, W, H };
  if (node) module.exports = api;
  else root.Picnic = api;
})(globalThis);
