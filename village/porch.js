// Original SNFX sprites, shared by streets, portraits, guide cards and standalone SVGs.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    use = (key, name) => (node ? require('./' + key) : root[name]);
  const G = use('goods', 'VillageGoods'),
    N = use('neighbors', 'Neighbors'),
    C = use('commons', 'Commons'),
    T = use('town', 'Town');
  const { ink, cream, white, rose, leaf, toast, wood, gold, brush, roofs, walls, dye } = G;
  const fur =
    'f49545 9489c0 e9ab58 fff4dd a26a53 d69463 d7763d 986859 fbf6e7 ffd390 465886 cd6737 a78a78 e8f6ff fff8e5 ffc566 b77951 eac7aa bc8763 a48166 fff0ca 87c976 c4b6ad f59732 e28448 c9e0ee 57455c 818fae f9d0e9 b2b2c7 a8a6be fd9b35 ffdf58 fff7f1 f49c97 925965 e59433 d8a574 99a0ba ecac6a'
      .split(' ')
      .map((x) => '#' + x);
  const mark =
    'bb5134 66569d a56834 e295ac 6a413b 97614d 8f382c 633c42 393949 b76635 ff9851 7e3338 57435a 90b2da f4bda9 e29541 824435 b28559 743950 543949 ef9b43 569447 887063 a9472d 9e4628 7e99b9 332845 44547a e89dbd 84789c 777496 693230 e9892a 574553 c56987 593745 ad593e 775336 51516a ae5d3a'
      .split(' ')
      .map((x) => '#' + x);
  const cache = new Map();
  function animal(i, frame = 0, activity = 1, umbrella = false, wear = -1, fest = false) {
    const k = [i, frame, activity, +umbrella, wear % 8, +fest].join('/');
    if (cache.has(k)) return cache.get(k);
    const { a, b, o, f, dot } = brush(),
      coat = fur[i],
      trim = mark[i],
      r = N.rows[i],
      shirt = dye[wear >= 0 ? wear % 8 : (r.job + i) % 8];
    const hop = frame === 1 || frame === 3 ? 1 : 0,
      Y = -24 - hop;
    const has = (...list) => list.includes(i);
    const blob = (x, y, w, h, c) => {
      for (let j = 0; j < h; j++) {
        const e = Math.min(j, h - j - 1),
          cut = Math.min(
            Math.floor(w / 3),
            Math.floor(h / 3),
            e === 0 ? Math.max(2, Math.round(w * 0.21)) : e === 1 ? Math.round(w * 0.12) : e === 2 ? 1 : 0,
          );
        b(x + cut - 1, y + j - 1, w - 2 * cut + 2, 3, ink);
      }
      for (let j = 0; j < h; j++) {
        const e = Math.min(j, h - j - 1),
          cut = Math.min(
            Math.floor(w / 3),
            Math.floor(h / 3),
            e === 0 ? Math.max(2, Math.round(w * 0.21)) : e === 1 ? Math.round(w * 0.12) : e === 2 ? 1 : 0,
          );
        b(x + cut, y + j, w - 2 * cut, 1, c);
      }
    };
    if (has(0, 1, 2, 6, 11, 12, 13, 15, 16, 23, 24, 27, 31, 36, 37, 38)) {
      blob(-16, -14 + hop, 9, 11, trim);
      o(-15, -16 + hop, 7, 6, coat);
      b(-14, -15 + hop, 5, 3, white);
    }
    for (const s of [-1, 1]) {
      blob(s * 5 - 3, -5 - Number(frame === s + 2) * 3, 6, 5, trim);
      blob(s * 8 - 3, -13 - hop, 6, 7, coat);
    }
    blob(-8, -17 - hop, 16, 13, shirt);
    b(-6, -8 - hop, 12, 2, cream);
    b(-2, -12, 4, 3, gold);
    for (const s of [-1, 1]) {
      const x = s * 9;
      if (has(3, 28, 17)) {
        blob(x - 4, Y - 20, 8, 19, coat);
        o(x - 2, Y - 17, 4, 13, '#ffa4ae');
      } else if (has(0, 1, 5, 11, 12, 13, 15, 22, 23, 24, 27, 30, 31, 33, 35, 36, 37, 38)) {
        const h = has(15, 36) ? 15 : 9;
        for (let j = 0; j < h; j++) {
          const w = Math.round((j * 5) / h) + 1;
          b(x - w, Y - 6 - h + j, w * 2 + 1, 4, ink);
          b(x - w + 1, Y - 5 - h + j, w * 2 - 1, 3, j < h / 2 ? trim : '#ffb099');
        }
        if (has(5, 22, 33)) {
          b(x - 1, Y - 20, 3, 10, wood);
          b(x - 4, Y - 17, 8, 3, wood);
          b(x + s * 3 - 1, Y - 21, 3, 7, wood);
        }
      } else if (i === 2) blob(x - 5, Y - 9, 10, 16, trim);
      else if (!has(10, 19, 20, 25, 32)) {
        const w = i === 30 ? 13 : 9;
        blob(x - Math.floor(w / 2), Y - 12, w, 10, trim);
        o(x - 2, Y - 10, 5, 5, '#ffa3ae');
      }
    }
    if (has(14, 18, 28))
      for (let j = -2; j <= 2; j++) blob(j * 5 - 5, Y - 12 + Math.abs(j) * 2, 10, 11, trim);
    blob(-12, Y - 8, 25, 19, coat);
    o(-8, Y - 6, 16, 4, '#fff8ed4d');
    b(-5, Y - 6, 4, 1, '#fff8ed98');
    if (has(8, 12, 38, 19, 35, 33, 10))
      for (let s of [-1, 1]) o(s * 6 - 4, Y - 3, 9, 9, has(19, 35, 10) ? cream : trim);
    if (has(6, 11, 23, 27, 31, 37)) for (let j = -1; j <= 1; j++) b(j * 5 - 1, Y - 8, 3, j ? 4 : 6, trim);
    if (has(4, 5, 7, 9, 10, 14, 15, 16, 25, 26, 29, 30, 36, 39)) o(-8, Y + 2, 16, 8, cream);
    if (has(0, 1, 2, 11, 12, 13, 23, 24, 27, 31, 38))
      for (let s of [-1, 1]) o(s * 5 - 6, Y + 4, 12, 6, cream);
    for (let s of [-1, 1]) {
      const x = s * 6 - 1;
      if (activity === 12 || frame === 4) b(x, Y + 2, 4, 2, ink);
      else {
        b(x, Y, 3, 5, ink);
        b(x, Y, 2, 2, white);
      }
      o(s * 9 - 1, Y + 5, 4, 2, '#ff9296');
    }
    if (has(10, 19, 20, 32, 35)) o(-3, Y + 3, 7, 4, '#ff9636');
    else if (i === 34) {
      o(-4, Y + 2, 9, 6, trim);
      b(-2, Y + 4, 1, 2, ink);
      b(2, Y + 4, 1, 2, ink);
    } else {
      b(-1, Y + 3, 3, 2, ink);
      b(0, Y + 5, 1, 2, ink);
      b(-2, Y + 6, 5, 1, ink);
    }
    if (r.job === 5)
      for (const s of [-1, 1]) {
        const x = s * 6;
        for (const n of [-4, 4]) {
          b(x + n, Y - 1, 1, 7, wood);
          b(x - 3, Y + 2 + n, 7, 1, wood);
        }
      }
    if (fest || wear >= 0 || r.job === 1 || r.job === 8) {
      blob(-9, Y - 12, 18, 6, fest ? rose : r.job === 1 ? white : shirt);
      f(-11, Y - 9, 22, 4, fest ? gold : cream);
      dot(5, Y - 10, gold, 2);
    } else if (i % 3 === 0) dot(8, Y - 6, rose, 3);
    if (umbrella) {
      b(10, -42, 2, 33, wood);
      for (let j = 0; j < 6; j++) {
        const w = 9 + 2 * j;
        b(-w, -52 + j * 2, 2 * w, 4, ink);
        b(-w + 1, -51 + j * 2, 2 * w - 2, 3, shirt);
        b(-4, -51 + j * 2, 8, 3, cream);
      }
      for (let k = -2; k < 3; k++) o(k * 8 - 3, -40, 7, 3, shirt);
    } else if (activity === 0) {
      f(6, -13, 10, 8, '#64d1cd');
      b(14, -13, 6, 3, ink);
      b(19, -10 + frame, 2, 3, '#6cccea');
    } else if (activity === 6) {
      for (let j = 0; j < 16; j++) b(8 + j, -11 - j, 2, 3, wood);
      b(24, -25, 1, 24, cream);
      f(22, -7, 5, 6, rose);
    } else if (activity === 3 || activity === 7) {
      f(6, -12, 10, 10, toast);
      o(9, -15, 5, 6, leaf);
    } else if (activity === 4) {
      f(3, -12, 9, 8, cream);
      f(11, -11, 4, 5, cream);
      b(5, -14 - (frame % 3), 2, 3, white);
    } else if (activity === 5 || activity === 2) {
      f(-9, -13, 18, 10, activity === 5 ? '#55bb97' : shirt);
      b(-1, -12, 2, 9, white);
      b(2, -11, 4, 2, cream);
    }
    if (cache.size > 1500) cache.clear();
    cache.set(k, a);
    return a;
  }
  function face(i, act = 1) {
    return (
      '<svg aria-hidden="true" viewBox="-18 -49 36 51" shape-rendering="crispEdges">' +
      G.svg(animal(i, 0, act)) +
      '</svg>'
    );
  }
  const green = ['#84be72', '#64ac76', '#428568', '#ffc567', '#86b457', '#6bb99c'];
  function garden(B, n, x, y, season) {
    const { b, o, f, dot } = B;
    f(x - 10, y - 3, 20, 6, '#b26942');
    for (let k = -1; k <= 1; k++) {
      const u = x + k * 6;
      const h = 10 + (k === 0 ? 4 : 0);
      b(u, y - h, 2, h, leaf);
      o(u - 3, y - 7, 8, 5, '#459959');
      if (n === 3) {
        b(u - 1, y - h, 3, h, wood);
        o(u - 6, y - h - 9, 14, 13, season === 'winter' ? white : '#5dba69');
        dot(u, y - h - 2, rose, 2);
      } else if (n === 2) {
        o(u - 4, y - h + 3, 8, 7, '#f4a044');
        b(u, y - h + 1, 2, 3, leaf);
      } else {
        dot(u, y - h, n === 0 ? rose : '#b489ec', 3);
        b(u, y - h, 2, 2, gold);
      }
    }
  }
  function facade(a, s, state, preview) {
    const { lot, region } = a,
      civic = lot < 8,
      k = civic ? s.civic[lot] : -1;
    const i = preview ?? (civic ? -1 : s.homes[lot - 8]),
      id = i < 0 ? lot : i,
      night = state.time === 'night',
      ice = state.season === 'winter';
    const B = brush(),
      { b, f, o, dot, add } = B;
    const tint = dye[(id + 2) % 6],
      roof = roofs[(id + region) % 6],
      wall = walls[(id * 5 + 1) % 6],
      closed = region > N.unlocked(s);
    const empty = civic ? !C.ready(s, k) : i < 0;
    for (let v = 0; v <= 16; v += 2) {
      let r = Math.floor(Math.sqrt(1 - ((v - 8) / 8) ** 2) * 57);
      b(-r, v - 9, r * 2, 2, '#59355133');
    }
    if (empty) {
      const count = 2 + (lot % 2);
      for (let m = 0; m < count; m++) {
        const x = count === 2 ? m * 51 - 26 : [0, -30, 30][m],
          y = -12 - ((lot + m * 7) % 4) * 4;
        const height = 34 + ((lot * 5 + m * 7) % 23);
        const tip = ice
          ? white
          : state.season === 'spring' && lot % 3 === 2
            ? '#ffc1d2'
            : state.season === 'autumn'
              ? ['#ffd368', '#ef8e49', '#ffae6b'][m]
              : '#addb67';
        const shade = ice ? ['#8bb3cd', '#84aabd', '#aac9dd'][m] : green[region];
        f(x - 5, y - 24, 10, -y + 21, wood, ink, 2);
        b(x - 3, y, 3, -y - 6, toast);
        const round = (x, y, w, h, c) => {
          for (let v = 0; v < h; v += 3) {
            const z = Math.round((Math.sin(Math.acos((2 * (v + 1)) / h - 1)) * w) / 4) * 2;
            b(x - z, y + v, z * 2, 3, c);
          }
        };
        if ((region + lot + m) % 3 === 1) {
          for (let j = 0; j < 3; j++) {
            const cy = y - height + j * 11,
              r = 13 + j * 5;
            for (let k = 0; k < 7; k++) {
              const d = Math.ceil((r * (k + 1)) / 7);
              b(x - d - 2, cy + k * 3 - 1, 2 * d + 4, 7, ink);
              b(x - d, cy + k * 3, 2 * d, 4, k < 4 ? tip : shade);
            }
            b(x - r + 4, cy + 17, 9, 3, tip);
          }
        } else {
          const top = y - height;
          round(x, top, 48, height + 7, ink);
          round(x, top + 2, 44, height + 2, shade);
          round(x - 3, top + 3, 36, height - 9, tip);
          for (let j = 0; j < 8; j++)
            b(
              x - 13 + ((j * 7) % 25),
              top + 9 + ((j * 11) % (height - 18)),
              5,
              3,
              j % 2 ? shade : '#ffffff82',
            );
        }
        if (!closed) for (let j = -1; j <= 1; j++) dot(x + j * 9, y - 15 + (j % 2) * 5, tint, 2);
      }
      for (const x of [-45, 41]) garden(B, (lot + 2) % 4, x, 0, state.season);
      f(-3, -18, 7, 18, wood);
      f(-13, -25, 26, 16, cream, wood, 2);
      if (closed) {
        f(-4, -23, 8, 7, gold);
        f(-6, -20, 12, 8, toast);
      } else {
        b(-2, -19, 4, 8, leaf);
        o(-6, -21, 6, 4, leaf);
        o(1, -22, 6, 5, '#75bb6f');
      }
      return B.a;
    }
    if (civic && [3, 4, 5, 6, 7].includes(k)) {
      if (k === 3 || k === 5) {
        o(-45, -41, 90, 46, ink);
        o(-43, -43, 86, 43, cream);
        o(-39, -39, 78, 35, '#6dced4');
        f(-6, -51, 12, 35, toast);
        f(-23, -46, 46, 10, cream);
        f(-14, -62, 28, 9, cream);
        dot(0, -69, gold, 5);
        for (const q of [-1, 1])
          for (let j = 0; j < 9; j++) b(q * (6 + j * 3), -53 + j * j * 0.49, 4, 6, white);
        if (k === 3) for (let j of [-32, 32]) garden(B, 3, j, -18, state.season);
      } else if (k === 4) {
        for (let j = 0; j < 30; j++) {
          const w = 6 + j * 1.37;
          b(-w - 2, -64 + j * 2, w * 2 + 4, 5, ink);
          b(-w, -63 + j * 2, w * 2, 4, j < 8 ? cream : '#ed8461');
          if (j > 8) b(8 - j, -62 + j * 2, j * 2 - 16, 3, '#614659');
        }
        f(-2, -89, 4, 26, wood);
        f(2, -89, 24, 14, rose);
        dot(12, -83, white);
      } else {
        f(-45, -57, 90, 55, k === 6 ? '#47396c' : wall, ink, 2);
        f(-51, -10, 102, 12, toast, wood, 2);
        for (let j = 0; j < 9; j++) {
          const x = -49 + 11 * j;
          f(x, -73, 13, 26, j % 2 ? cream : roof);
          o(x, -52, 13, 9, j % 2 ? cream : roof);
        }
        if (k === 7) {
          f(-46, -23, 92, 19, toast);
          for (let j = -3; j <= 3; j++) o(10 * j - 6, -32, 12, 12, dye[j + 3]);
        } else {
          for (let j of [-1, 1]) f(j * 36 - 8, -44, 16, 34, rose);
          for (let j = -1; j <= 1; j++) {
            b(19 * j, -37, 3, 16, gold);
            o(j * 19 - 7, -25, 10, 7, gold);
          }
        }
      }
    } else {
      const w = civic ? 47 : 39,
        h = civic ? 58 : 46;
      f(-w, -h, w * 2, h, wall, ink, 2);
      f(-w - 3, -8, 2 * w + 6, 10, toast, ink, 2);
      b(-w + 3, -h + 4, w * 2 - 6, 6, '#00000021');
      f(w - 19, -h - 31, 12, 30, toast);
      f(w - 22, -h - 34, 18, 6, ice ? white : cream);
      for (let j = 0; j < 8; j++) {
        const width = w - 10 + j * 2;
        f(-width, -h - 28 + j * 4, 2 * width, 8, ice && j < 6 ? '#c2e6ef' : roof, ink, 1);
        b(-width + 2, -h - 27 + j * 4, 2 * width - 5, 2, ice ? white : '#ffffff44');
      }
      for (let j = -1; j <= 1; j += 2) {
        const x = j * 26;
        f(x - 8, -34, 17, 19, night ? '#ffd26e' : '#8bd4e3', wood, 2);
        b(x, -32, 2, 16, cream);
        b(x - 7, -26, 14, 2, cream);
        f(x - 11, -16, 23, 6, toast);
        for (let b = -1; b <= 1; b++) dot(x + b * 7, -18, tint, 2);
      }
      f(-10, -31, 21, 31, wood, ink, 2);
      f(-7, -28, 15, 27, civic ? roof : tint);
      f(-5, -25, 11, 10, night ? gold : cream);
      b(4, -12, 3, 3, gold);
      f(-14, -3, 29, 6, cream);
      f(-14, -h - 16, 28, 22, cream, ink, 2);
      if (civic && k === 0) {
        o(-8, -h - 14, 16, 16, wood);
        o(-6, -h - 12, 12, 12, white);
        b(0, -h - 11, 2, 6, ink);
        b(0, -h - 6, 5, 2, ink);
      } else if (k === 1) {
        f(-10, -h - 11, 20, 12, white);
        for (let j = -1; j <= 1; j++) b(j * 5 - 3, -h - 7 - Math.abs(j) * 3, 6, 3, rose);
      } else if (k === 2) {
        for (let j = -1; j <= 1; j++) f(j * 6 - 3, -h - 12, 6, 15, dye[j + 2]);
      } else {
        o(-6, -h - 7, 13, 10, mark[id]);
        for (let j = -1; j <= 1; j++) o(j * 6 - 2, -h - 13 + Math.abs(j) * 2, 5, 5, mark[id]);
      }
      if (i >= 0) {
        if (id % 2) {
          for (let k = -3; k <= 3; k++) f(k * 11 - 5, -42, 12, 7, k % 2 ? cream : tint);
        }
        if (id % 4 === 1) {
          f(-23, -h - 22, 13, 12, wall);
          f(-26, -h - 24, 19, 5, roof);
        }
        const r = N.rows[i];
        if (r.job % 3 === 0) f(-50, -33, 10, 17, rose);
        else if (r.job % 3 === 1) for (const x of [-45, 45]) dot(x, -39, gold, 4);
        else for (let j = -3; j <= 3; j++) b(j * 11, -38 + Math.cos(j) * 2, 7, 4, dye[j + 3]);
      }
    }
    for (const j of [-1, 1]) garden(B, i >= 0 ? s.garden[i] : lot % 4, 48 * j, 0, state.season);
    return B.a;
  }

  function ground(g, s, state) {
    const ice = state.season === 'winter',
      fall = state.season === 'autumn';
    for (const { x, y, j } of T.districts) {
      const B = brush(),
        { b, f, o, dot } = B,
        mask = s.streets[j],
        land = ice
          ? ['#d6eff5', '#ddf5fb', '#bcdede', '#f8e0bc', '#dadced', '#c7edef'][j]
          : fall
            ? ['#e6b867', '#dda87b', '#e59a6d', '#fae2a3', '#e6bd7a', '#9dd1ab'][j]
            : ['#a8d979', '#97d990', '#80c888', '#ffda96', '#afd877', '#9cd9b5'][j];
      b(0, 0, 576, 368, land);
      if (j % 2) {
        b(0, 368, 576, 128, land);
        for (let u = 0; u < 576; u += 12) {
          const v = 395 + Math.floor(4 * Math.cos(u / 40)) * 2;
          b(u, v - 10, 12, 17, ice ? white : cream);
          b(u, v, 12, 115, j === 3 ? '#38c5bc' : '#469ac7');
          for (let k = 0; k < 4; k++)
            b(u, v + 7 + k * 23 + ((u * 5) % 17), 9, 2, k % 2 ? '#c0f5df' : '#6ecce3');
        }
      }
      for (let m = 0; m < 34; m++) {
        const X = ((m * 43) % 247) + (m % 2 ? 308 : 7),
          Y = 10 + ((m * 71) % 120) + (m % 3 === 1 ? 177 : 0);
        if (j === 3) {
          o(X, Y, 11, 5, '#e7b894');
          o(X + 2, Y - 3, 7, 6, cream);
          b(X + 6, Y - 2, 1, 5, rose);
        } else if (j === 2) {
          o(X, Y, 11, 6, '#609363');
          o(X + 1, Y - 4, 7, 7, '#85b667');
          dot(X + 5, Y - 1, white);
        } else if (j === 5) {
          o(X, Y, 10, 6, '#69af93');
          o(X + 3, Y - 4, 4, 7, leaf);
          dot(X + 4, Y - 4, '#f486ab', 3);
        } else if (j === 1)
          for (let k = 0; k < 3; k++) {
            b(X + k * 4, Y - k * 2, 2, k * 2 + 9, '#5b9370');
            dot(X + k * 4, Y - k * 2, cream, 2);
          }
        else dot(X, Y, j === 4 ? gold : rose);
      }

      for (let k = 0; k < 410; k++) {
        const X = (k * 113) % 572,
          Y = (k * k * 11 + k * 87) % 365;
        b(X, Y, 7, 2, k % 3 ? '#ffffff50' : '#66527124');
        if (k % 7 === 0) {
          b(X, Y - 2, 2, 4, leaf);
          dot(X + 2, Y - 3, [rose, white, gold][k % 3]);
        }
      }
      if (j === 4)
        for (let z = 0; z < 4; z++) {
          b(0, 29 + z * 5, 576, 5, z % 2 ? wood : toast);
          b(0, 27, 576, 3, cream);
        }
      for (let X of [25, 551]) {
        b(X - 11, 0, 22, 368, '#ebb576');
        b(X - 9, 0, 18, 368, '#ffdb9e');
        for (let k = 5; k < 365; k += 17) b(X - 6, k, 7, 3, cream);
      }
      for (const Y of [166, 332]) {
        b(0, Y - 17, 576, 34, toast);
        b(0, Y - 15, 576, 30, mask & 1 ? '#ddd4ba' : '#ffdb98');
        for (let l = -1; l <= 1; l++)
          for (let k = 0; k < 34; k++) {
            const X = k * 17 + (l % 2) * 8;
            if (mask & 1) {
              o(X, Y + l * 9 - 4, 16, 8, k % 2 ? '#c6b3a5' : '#efe3c3');
              b(X + 2, Y + l * 9 - 3, 11, 2, white);
            } else if (k % 2) b(X, Y + l * 8 - 2, 7, 3, cream);
          }
      }
      b(266, 0, 44, 368, wood);
      b(268, 0, 40, 368, '#55bacc');
      b(270, 0, 36, 368, j === 3 ? '#2db9bc' : '#469ac7');
      for (let k = 0; k < 38; k++) b(272 + ((17 * k) % 27), 10 * k, 6, 2, '#99e9de');
      for (const Y of [166, 332]) {
        if (Y === 166 && !(C.crossings(s) & (1 << j))) continue;
        for (let X = 256; X <= 314; X += 8) {
          f(X, Y - 19, 10, 38, toast, wood);
          b(X + 1, Y - 15, 8, 4, cream);
        }
        for (let X of [254, 314])
          for (let dy of [-20, 11]) {
            f(X, Y + dy, 9, 10, cream, wood);
            b(X + 1, Y + dy + 1, 6, 3, gold);
          }
      }
      if (mask & 2)
        for (let n = 0; n < 7; n++) {
          f(10, 190 + n * 11, 30, 12, toast, wood);
          b(11, 190 + n * 11, 27, 3, cream);
        }
      if (mask & 8)
        for (let X of [16, 160, 304, 448])
          for (let Y of [63, 229]) {
            f(X, Y, 110, 5, wood);
            for (let n = 0; n < 8; n++) f(X + n * 15, Y - 5, 7, 16, white, wood);
          }
      if (mask & 16)
        for (let X of [139, 429])
          for (let Y of [135, 301]) {
            f(X, Y - 32, 5, 33, wood);
            f(X - 5, Y - 44, 15, 16, gold);
            f(X - 7, Y - 47, 19, 6, ink);
            b(X, Y - 40, 4, 7, white);
          }
      G.paint(g, B.a, x, y);
    }
    const B = brush();
    B.b(1630, 446, 127, 21, cream);
    B.b(1738, 326, 15, 130, cream);
    G.paint(g, B.a);
  }
  function paintActor(g, n, s, state, t, festival) {
    if (!n.visible || n.inside) return;
    const i = n.neighbor,
      x = Math.round(n.x),
      y = Math.round(n.y);
    const step = n.moving ? Math.floor(n.phase * 0.62) % 4 : (t + i) % 4 < 0.18 ? 4 : 0;
    g.fillStyle = '#4a294648';
    g.fillRect(x - 11, y - 3, 22, 6);
    const rain = state.weather === 'rain';
    const active = !n.moving && (n.activity === 8 || n.activity === 11);
    const facing =
      n.activity === 6 && !n.moving && n.x >= T.west
        ? (n.x - T.west) % 576 < 288
          ? 'right'
          : 'left'
        : n.dir;
    g.save();
    g.translate(x, y - (active ? Math.floor(Math.abs(Math.sin(t * 6 + i)) * 4) : 0));
    if (facing === 'left') g.scale(-1, 1);
    G.paint(g, animal(i, step, n.moving ? 1 : n.activity, rain, N.person(s, i).wear, festival), 0, 0, 1.08);
    if (n.wave > 0 && n.exchange === 2) {
      const B = brush();
      B.f(9, -20, 14, 13, rose);
      B.b(14, -20, 4, 13, gold);
      B.b(9, -17, 14, 3, gold);
      G.paint(g, B.a);
    }
    if (n.wave > 0 || (n.activity === 9 && !n.moving)) {
      const B = brush(),
        h = (rain ? -67 : -54) + Math.round(Math.cos(t * 4) * 2);
      B.f(-9, h - 8, 19, 14, white);
      B.b(-3, h + 5, 5, 3, ink);
      B.b(-5, h - 5, 4, 4, rose);
      B.b(1, h - 5, 4, 4, rose);
      B.b(-3, h - 2, 6, 4, rose);
      B.b(-1, h, 2, 4, rose);
      G.paint(g, B.a);
    }
    g.restore();
  }
  const layer = (art, x = 0, y = 0, scale = 1, animate = false) => ({ art, x, y, scale, animate, angle: 0 });
  function plus(list, s, t, x, y, act = 1) {
    if (s?.friend >= 0)
      list.push(
        layer(
          animal(s.friend, Math.floor(t * 3) % 4, act, false, N.person(s, s.friend).wear),
          Math.round(x),
          Math.round(y),
          1,
          true,
        ),
      );
    return list;
  }
  function card(s, state, i, mode = 'portrait', t = 0, other = -1, plot = 0, gardenId = 0, kind = 0) {
    // A keepsake is reconstructed from the two public character IDs, their surroundings and activity.
    const B = brush(),
      { a, b, o, f, dot, add } = B,
      night = state.time === 'night',
      sunset = state.time === 'sunset',
      winter = state.season === 'winter';
    const p = N.person(s, i),
      home = C.house(s, i),
      view = [layer(a)],
      sky = night
        ? ['#332857', '#645494', '#b77fa9']
        : sunset
          ? ['#b975ac', '#ff9983', '#ffd595']
          : ['#7fcae8', '#a2e1ed', '#fff5c9'];
    for (let j = 0; j < 3; j++) b(0, j * 30, 360, 35, sky[j]);
    function mound(x, y, w, h, c) {
      for (let j = 0; j < h; j += 3) {
        const dx = 2 * Math.round((Math.sin(Math.acos(Math.min(1, ((j + 1) * 2) / h - 1))) * w) / 4);
        b(x - dx, y + j, 2 * dx, 3, c);
      }
    }
    mound(285, 18, 32, 32, night ? white : gold);
    if (night) mound(290, 13, 27, 29, sky[0]);
    for (let k = 0; k < 18; k++) {
      const x = (k * 77) % 360,
        y = 6 + ((k * 37) % 58);
      if (night) dot(x, y, white);
      else {
        o(x, y, 25, 4, '#fffcdfaa');
        o(x + 4, y - 4, 14, 7, '#fffcdfaa');
      }
    }
    for (let k = 0; k < 20; k++) {
      const x = k * 24 - 20,
        y = 61 + ((k * 19) % 29);
      mound(x + 22, y, 58, 54, night ? '#455574' : winter ? '#96b5cc' : '#69a180');
      mound(
        x + 20,
        y - 2,
        49,
        43,
        winter
          ? '#d4f2ff'
          : night
            ? '#607a8a'
            : state.season === 'autumn'
              ? '#ef9667'
              : state.season === 'spring' && k % 3 === 2
                ? '#f7bfc7'
                : '#a7da84',
      );
      b(x + 7, y + 7, 10, 4, '#ffffff88');
    }
    b(0, 99, 360, 101, winter ? '#d7f4ff' : night ? '#698591' : '#9dd178');
    for (let k = 0; k < 84; k++) dot((k * 113) % 360, 102 + ((k * 41) % 95), k % 2 ? white : gold);
    for (let x = 6; x < 360; x += 21) {
      b(x, 107, 21, 4, wood);
      f(x, 101, 7, 17, cream, wood);
      dot(x + 12, 118, x % 2 ? rose : gold, 3);
      if (x < 80 || x > 280) garden(B, (Math.floor(x / 21) + i) % 4, x, 194, state.season);
    }
    b(0, 144, 360, 34, '#f6c289');
    b(0, 148, 360, 23, cream);
    if (mode === 'indoor') {
      const A = use('atelier', 'VillageAtelier');
      b(0, 0, 360, 105, walls[i % 6]);
      for (let k = 0; k < 360; k += 18) b(k, 0, 4, 101, '#ffffff57');
      for (let x of [62, 220]) {
        f(x, 15, 77, 61, sky[1], wood, 3);
        b(x + 36, 16, 5, 58, white);
        b(x + 2, 41, 73, 4, white);
        f(x - 5, 73, 87, 8, toast);
        for (let k = 0; k < 7; k++) f(x + k * 11, 12, 12, 16, k % 2 ? cream : rose);
      }
      b(0, 101, 360, 99, wood);
      for (let j = 0; j < 8; j++)
        for (let k = 0; k < 13; k++) b(k * 32 - (j % 2) * 14, 105 + j * 12, 31, 11, toast);
      o(58, 122, 239, 62, ink);
      o(61, 125, 233, 56, dye[i % 6]);
      o(70, 130, 215, 47, cream);
      for (const [item, x, y] of [
        [105 + (i % 4), 32, 112],
        [p.chair >= 0 ? p.chair : 100 + (i % 20), 291, 127],
        [112, 59, 167],
        [107, 330, 173],
      ])
        add(A.furniture(item), x, y, 1);
      if (p.memory & 64) {
        f(144, 14, 61, 54, cream, wood, 3);
        add(animal(i), 174, 62, 0.92);
        for (let k = 0; k < 4; k++) dot(148 + k * 17, 17, gold);
      }
      if (p.xp >= 8) {
        add(A.furniture(110 + (i % 5)), 174, 104, 0.94);
        dot(177, 59, gold, 3);
      }
    } else if (mode === 'group' || mode === 'street') {
      const folk = s.homes.filter((k) => k >= 0);
      const crowd = folk.length ? folk : N.guests(s, 20200101);
      for (let k = 0; k < 5; k++) {
        const lot =
          mode === 'group'
            ? [0, 1, 6, 4, 7][k]
            : 8 +
              ((plot * 8 + (N.address(s, i) >= plot * 8 + 5 && N.address(s, i) < plot * 8 + 8 ? 3 : 0) + k) %
                40);
        add(facade(T.plots[lot], s, state), 38 + k * 71, 106, 0.6);
      }
      const cols = Math.min(10, crowd.length),
        zoom = crowd.length > 20 ? 0.75 : crowd.length > 10 ? 0.95 : crowd.length > 6 ? 1.1 : 1.44;
      crowd.forEach((n, j) => {
        const row = Math.floor(j / cols),
          w = Math.min(cols, crowd.length - row * cols),
          x = 180 + ((j % cols) - (w - 1) / 2) * Math.min(57, 335 / cols);
        view.push(
          layer(
            animal(n, (j + Math.floor(t * 3)) % 4, mode === 'group' ? 1 : j % 8, false, N.person(s, n).wear),
            Math.round(x),
            Math.min(192, 145 + row * 25 - Math.floor((crowd.length - 1) / cols) * 10),
            zoom,
            true,
          ),
        );
      });
      return view;
    } else {
      const a = mode === 'lot' ? T.plots[plot] : home || civicPlot(s, 4);
      const ss =
        mode === 'lot' && plot >= 8 ? { ...s, garden: s.garden.map((x, j) => (j === i ? gardenId : x)) } : s;
      add(facade(a, ss, state, mode === 'lot' && plot >= 8 ? i : undefined), 180, 121, 1.14);
      if (mode === 'lot') {
        for (let j = 0; j < 24; j++) {
          b(100 + j * 7, 125, 4, 2, white);
          b(100 + j * 7, 22, 4, 2, white);
        }
      }
      for (const x of [36, 321]) {
        garden(B, (i + 1) % 4, x, 139, state.season);
        garden(B, i % 4, x + 10, 184, state.season);
      }
      if (mode === 'memory') {
        if ([1, 7, 10, 11].includes(kind)) {
          b(0, 151, 360, 49, '#64b9d6');
          for (let u = 0; u < 33; u++)
            b((u * 93 + Math.floor(t * 4)) % 360, 153 + ((u * 19) % 44), 16, 2, '#cff7f1');
          for (let u = 0; u < 8; u++) f(118 + u * 16, 143, 16, 37, toast, wood, 1);
        }
        if ([3, 4, 20, 22].includes(kind)) {
          for (let x = 0; x < 16; x++)
            for (let y = 0; y < 5; y++) b(100 + x * 10, 145 + y * 8, 10, 8, (x + y) % 2 ? white : rose);
        }
        if ([2, 8, 17, 21].includes(kind)) {
          f(173, 153, 39, 18, toast);
          f(170, 149, 45, 7, cream);
          for (let u = 0; u < 3; u++) o(175 + 11 * u, 143, 10, 6, rose);
        }
        if (kind === 4) for (let u = 0; u < 15; u++) dot(5 + u * 24, 12 + ((u * 23) % 49), gold, 2);
      }
      if (mode === 'memory' && kind === 16) {
        f(162, 146, 36, 24, white);
        f(162, 146, 36, 7, rose);
        dot(180, 138, gold, 4);
      }
    }
    const act =
      mode === 'memory'
        ? ([0, 5, 4, 1, 5, 7, 9, 6, 4, 3, 1, 7, 5, 11, 4, 9][kind] ?? 9)
        : mode === 'indoor'
          ? 4
          : 1;
    view.push(
      layer(
        animal(i, Math.floor(t * 3) % 4, act, state.weather === 'rain' && mode !== 'indoor', p.wear),
        other >= 0 ? 137 : mode === 'lot' ? 103 : 164,
        171,
        1.64,
        true,
      ),
    );
    if (other >= 0)
      view.push(layer(animal(other, 0, 9, false, N.person(s, other).wear), 223, 171, 1.5, true));
    else if (mode === 'memory' || mode === 'indoor')
      view.push(
        layer(
          use('interior', 'VillageInterior').buddy(
            Math.max(0, T.friends.indexOf(state.id)),
            [0, 0, 0, 0, 0, 0],
            t,
            0,
          ),
          221,
          173,
          1.4,
          true,
        ),
      );
    if (p.xp >= 3) dot(126, 103, gold, 4);
    return view;
  }
  function civicPlot(s, k) {
    return C.civic(s, k);
  }
  function panorama(s, y, night, season = 'spring') {
    const people = s.homes.filter((i) => i >= 0),
      B = brush();
    B.b(
      0,
      0,
      512,
      60,
      night ? '#577388' : season === 'winter' ? '#cef1fc' : season === 'autumn' ? '#eeb477' : '#9aca82',
    );
    for (let k = 0; k < 90; k++) B.dot((k * 71) % 512, 5 + ((k * 37) % 54), k % 4 ? white : rose, 1);
    B.b(0, 39, 512, 13, cream);
    for (let k = 0; k < 8; k++) {
      const x = 30 + 64 * k,
        i = people[k];
      const a = i === undefined ? civicPlot(s, k) : C.house(s, i);
      B.add(facade(a, s, { time: night ? 'night' : 'day', season }), x, 35, 0.38);
    }
    const crew = people.length ? people : N.guests(s, 20200101);
    let out = '<g id="neighbor-street" transform="translate(0 ' + y + ')">' + G.svg(B.a);
    crew.forEach((i, k) => {
      const x =
        256 +
        ((k % 20) - (Math.min(20, crew.length - 20 * Math.floor(k / 20)) - 1) / 2) *
          Math.min(58, 480 / Math.min(20, crew.length));
      out +=
        '<g transform="translate(' +
        Math.round(x) +
        ' ' +
        (k >= 20 ? 58 : crew.length > 20 ? 40 : 53) +
        ') scale(.65)"><g class="pals">' +
        G.svg(animal(i, 0, k % 8)) +
        '</g></g>';
    });
    return out + '</g>';
  }
  const api = { animal, face, ground, facade, paintActor, card, panorama, plus, layer };
  if (node) module.exports = api;
  else root.Porch = api;
})(globalThis);
