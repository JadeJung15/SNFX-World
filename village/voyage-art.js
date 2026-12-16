// Original SNFX pixel layers. A single draw list feeds both the scene and offline SVG.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    V = node ? require('./voyage') : root.Voyage,
    M = node ? require('./isles') : root.Isles,
    G = node ? require('./goods') : root.VillageGoods,
    I = node ? require('./interior') : root.VillageInterior,
    W = node ? require('./wild') : root.TrailArt;
  const { ink, white, cream, toast, wood, rose, leaf, gold, brush } = G;
  const colors = [
    '#ee7267',
    '#ff9cbe',
    '#8bdd63',
    '#96d4fc',
    '#7a8af7',
    '#e3ac58',
    '#82c452',
    '#3abc91',
    '#f67a47',
    '#bf86ee',
    '#47d0d1',
    '#ce957b',
  ];
  const palettes = [
    ['#ffdea0', '#ffcb83', '#278c9d', '#39c4d3', '#73e9d2', '#e36167', '#ff9881'],
    ['#c6df86', '#aacc72', '#31899f', '#58b7ca', '#b2ecf3', '#e66f9f', '#ffb8d5'],
    ['#4f9583', '#41856f', '#215486', '#327599', '#84d4b3', '#2e6878', '#5bae83'],
    ['#eaf6ff', '#cce1fa', '#5277b6', '#79ade0', '#d2eeff', '#72a0cb', '#fcffff'],
    ['#8576b8', '#7668b1', '#37448e', '#566aca', '#a0dcff', '#554688', '#a998e2'],
    ['#d6bb77', '#c4a462', '#288c90', '#4cb9a3', '#aff2d2', '#579064', '#aec854'],
    ['#91cb70', '#7eb862', '#24728a', '#4ba2a5', '#abe3c2', '#296950', '#66b658'],
    ['#b6d375', '#9cbe58', '#218282', '#49b3a4', '#89e1bc', '#20815b', '#50ac63'],
    ['#dcaa76', '#c08f65', '#665394', '#9280bc', '#dac2f8', '#c64b56', '#ff8466'],
    ['#65588a', '#584979', '#38376d', '#4b4b9e', '#acacff', '#694b9b', '#bf9cff'],
    ['#466685', '#3e5b75', '#17396d', '#246397', '#71e3de', '#2a5271', '#71d4d2'],
    ['#948580', '#857770', '#274f6a', '#447882', '#8fdada', '#675471', '#b59989'],
  ];
  const hull = ['#ed6758', '#308989', '#5083bf', '#8364bc', '#de9556', '#904940'];
  const spriteCache = new Map();
  function icon(i, variant = 0, frame = 0) {
    if (i >= 180) return W.icon(V.old(i));
    const key = i + variant * 200 + frame * 800;
    if (spriteCache.has(key)) return spriteCache.get(key);
    const { a, b, f, o, dot, add } = brush(),
      z = V.origin(i),
      j = i % 10,
      c = [colors[z], '#bde4ff', gold][variant],
      dark = palettes[z][2],
      trim = colors[(z + 5) % 12];
    function eye(x, y) {
      b(x, y, 3, 4, ink);
      b(x, y, 1, 1, white);
    }
    function blob(x, y, w, h, col) {
      o(x - 1, y - 1, w + 2, h + 2, ink);
      o(x, y, w, h, col);
    }
    if (i < 120) {
      if (j === 0) {
        for (let s of [-1, 1]) {
          const w = frame ? 5 : 9;
          blob(s < 0 ? -w - 1 : 2, -21, w, 10, c);
          blob(s < 0 ? -w : 2, -10, w - 1, 6, trim);
          b(s * 4 - 1, -18, 3, 3, white);
          b(s * 3, -24, 2, 3, dark);
          if (z % 2) b(s * 5, -4, 1, 3, trim);
        }
        b(-1, -19, 3, 14, ink);
        b(0, -13, 1, 5, cream);
      } else if (j <= 2) {
        for (let s of [-1, 1]) {
          for (let n = 0; n < 3; n++) b(s * 8 - 1, -14 + 5 * n + s * frame, 4, 2, dark);
          if (j === 1) {
            b(s * 4 - 1, -23, 3, 8, dark);
            b(s * 3 - 1, -23, 3, 2, ink);
          }
        }
        blob(-5, -18, 11, 8, dark);
        blob(-7, -13, 15, 12, c);
        b(0, -13, 1, 12, ink);
        for (let s of [-1, 1]) {
          b(3 * s - 1, -17, 2, 2, white);
          dot(4 * s, -9, ink, 2);
        }
        if (j === 2 && !(z % 2)) {
          o(-5, -6, 11, 5, frame ? gold : '#e8ff94');
          dot(0, -3, white);
        }
      } else if (j === 4) {
        for (let x of [-3, 3]) b(x, -5, 2, 5, wood);
        blob(-7, -18, 16, 15, c);
        o(-4, -10, 11, 7, cream);
        blob(-10, -13 + frame * 3, 8, 6, trim);
        f(7, -13, 6, 4, gold, wood);
        eye(3, -15);
        b(-6, -21, 5, 4, dark);
        b(-4, -19, 6, 3, c);
      } else if (j === 3 || j === 5 || j === 9) {
        const bird = j === 9 && (z === 4 || z === 11);
        if (j === 9 || (z === 9 && j === 3)) {
          for (const s of [-1, 1])
            for (let k = 0; k < 5; k++)
              b(s * (8 + k) - 1, -19 + k + frame * 3, 2, 13 - k, bird ? gold : trim);
        }
        if (j === 5) {
          blob(2, -18, 11, 16, trim);
          o(4, -16, 8, 9, c);
          b(7, -14, 4, 2, cream);
        }
        blob(-7, -11, 14, 10, c);
        b(-5, -3, 4, 3, dark);
        b(2, -3, 4, 3, dark);
        for (const s of [-1, 1]) {
          const len = j === 3 && (z === 1 || z === 8) ? 10 : 5;
          blob(s * 6 - 2, -18 - len, 5, len + 4, j === 5 ? trim : c);
          if (j === 9) {
            b(s * 7 - 1, -25, 2, 7, gold);
            b(s * 9 - 1, -24, 2, 4, gold);
          }
        }
        blob(-9, -19, 19, 13, c);
        o(-7, -12, 15, 6, white);
        if (z === 7 && j === 3) for (let s of [-1, 1]) o(s * 5 - 3, -17, 7, 7, dark);
        eye(-6, -15);
        eye(4, -15);
        b(-1, -10, 3, 2, ink);
        b(-7, -10, 3, 1, rose);
        if (j === 9) dot(0, -19, gold, 3);
      } else if (j === 8) {
        for (let s of [-1, 1]) blob(s * 9 - 3, -16 + 4 * frame, 7, 9, '#96f3ed');
        blob(-6, -17, 14, 15, c);
        o(-4, -14, 10, 8, cream);
        eye(-3, -12);
        eye(3, -12);
        dot(0, -20, white, 3);
        for (let x of [-9, 9]) dot(x, -4 - frame * 2, gold, 2);
      } else if ((j === 7 && [1, 3, 9].includes(z)) || (z === 2 && j === 6) || (z === 8 && j === 6)) {
        for (let n = -2; n <= 2; n++) b(n * 4, -12, 2, 10 + ((n + frame) % 2) * 2, trim);
        blob(-10, -19, 21, 12, c);
        b(-6, -18, 7, 2, white);
        eye(-4, -14);
        eye(4, -14);
      } else if (j === 6 && (z === 7 || z === 11 || z === 6 || z === 10)) {
        for (const s of [-1, 1]) {
          for (let n = 0; n < 3; n++) b(s * 9 - 2, -12 + n * 4, 5, 2, dark);
          blob(9 * s - 3, -18 + frame * 3, 6, 6, trim);
        }
        blob(-7, -15, 15, 12, c);
        eye(-4, -14);
        eye(3, -14);
      } else {
        blob(-12, -15 + frame * 2, 7, 10, trim);
        blob(-7, -16, 18, 12, c);
        o(-4, -9, 13, 5, cream);
        b(-5, -19, 7, 4, dark);
        eye(5, -14);
        b(-4, -14, 3, 6, white);
        if (j === 7) {
          b(4, -21, 1, 6, ink);
          dot(5, -22, gold);
        }
      }
      b(-1, -16, 2, 2, variant === 2 ? white : trim);
    } else if (i < 156) {
      const kind = (i - 120) % 3;
      if (!kind) {
        blob(-8, -16, 17, 15, c);
        b(-2, -21, 3, 7, wood);
        o(1, -22, 8, 5, leaf);
        b(-5, -12, 4, 3, white);
        if (z === 8) {
          blob(-5, -11, 11, 10, white);
          blob(-10, -19, 21, 10, c);
          dot(-4, -15, white);
        }
        if (z === 2 || z === 7 || z === 10)
          for (let n = -1; n <= 1; n++) o(5 * n - 3, -17 + Math.abs(n) * 5, 7, 16, trim);
      } else if (kind === 1) {
        for (let n = -1; n <= 1; n++) {
          const y = -22 + Math.abs(n) * 7;
          blob(7 * n - 4, y, 9, -y - 1, c);
          b(7 * n - 1, y + 1, 2, -y - 6, white);
        }
      } else if (z % 2 === 0) {
        blob(-10, -21, 21, 19, dark);
        o(-7, -18, 15, 13, cream);
        o(-4, -16, 11, 9, c);
        b(-3, -13, 8, 2, dark);
        b(1, -13, 2, 5, cream);
      } else {
        f(-8, -17, 17, 15, c);
        f(-10, -21, 21, 6, gold);
        f(-10, -5, 21, 5, toast);
        dot(0, -10, white, 3);
      }
    } else if (i < 168) {
      add(W.icon(184 + z), 0, 0);
      o(-7, -16, 15, 5, c);
      dot(1, -17, white);
    } else {
      f(-9, -20, 19, 16, cream);
      f(-11, -6, 23, 6, wood);
      o(-6, -17, 13, 11, c);
      dot(0, -12, white, 3);
      b(-2, -24, 5, 6, gold);
    }
    spriteCache.set(key, a);
    return a;
  }
  function boat(style) {
    const { a, b, f, o, dot } = brush(),
      [shell, sail] = style;
    f(-42, -22, 84, 12, cream);
    f(-39, -15, 78, 9, hull[shell]);
    f(-33, -8, 66, 7, hull[shell]);
    for (let k = -3; k <= 3; k++) f(k * 10 - 2, -14, 6, 6, k % 2 ? white : gold, wood);
    b(-28, -24, 60, 2, white);
    f(-3, -70, 6, 49, toast);
    for (let n = 0; n < 12; n++) {
      const w = 4 + 2 * n;
      b(-3 - w, -63 + n * 3, w, 3, n % 4 ? G.dye[sail] : white);
      b(3, -61 + n * 3, w, 3, n % 3 ? cream : G.dye[sail]);
    }
    f(0, -71, 21, 8, rose);
    dot(8, -67, white);
    return a;
  }
  function museum(night) {
    const { a, b, f, o, dot } = brush();
    f(-63, -55, 126, 53, '#ffce89', ink, 2);
    f(-68, -8, 136, 8, cream, ink, 2);
    for (let x of [-47, -26, 26, 47]) {
      f(x - 8, -52, 16, 38, white, wood, 2);
      b(x - 4, -48, 3, 32, cream);
      f(x - 10, -18, 20, 10, cream);
    }
    f(-17, -35, 34, 32, wood);
    f(-13, -31, 26, 27, night ? gold : '#65587f');
    b(-1, -30, 2, 25, cream);
    for (let j = 0; j < 11; j++) {
      let w = 13 + j * 5;
      b(-w - 2, -91 + j * 3, 2 * w + 4, 6, ink);
      b(-w, -89 + j * 3, 2 * w, 5, j % 2 ? '#4a8fa8' : '#5ab1ba');
    }
    f(-70, -58, 140, 17, cream, ink, 2);
    o(-12, -84, 24, 23, ink);
    o(-10, -82, 20, 19, gold);
    dot(0, -73, white, 6);
    return a;
  }
  function dock() {
    const { a, b, f } = brush();
    for (let j = 0; j < 9; j++) f(j * 8, -14, 10, 23, toast, wood);
    for (let j = 0; j < 4; j++) {
      const x = 4 + 20 * j;
      f(x, -18, 6, 12, cream);
      f(x, 1, 7, 13, wood);
    }
    return a;
  }
  function look(p, who, style) {
    const row = p.look[who].slice();
    if (style > 0) {
      row[0] = [0, 5, 10, 9][style] + 16 * [0, 5, 2, 4][style];
      row[4] = style + 1;
    }
    return row;
  }
  function layers({
    map,
    p,
    v = p.field.voyage,
    state,
    who = 0,
    friend = 1,
    pos = M.start,
    pal = [pos[0] - 29, pos[1] + 6],
    t = 0,
    walk = 0,
    target,
    lantern = true,
    mini = null,
    sailing = false,
    progress = 0,
    photo = null,
    cooling = [],
    aim = 0,
    effect = 0,
  }) {
    const list = [],
      { a, b, f, o, dot, add } = brush(),
      push = (art, x = 0, y = 0, scale = 1, angle = 0, animate = false) =>
        list.push({ art, x: Math.round(x), y: Math.round(y), scale, angle, animate });
    const z = map.z,
      night = state.time === 'night',
      dusk = state.time === 'sunset',
      wet = state.weather === 'rain',
      snow = state.weather === 'snow';
    const frame = Math.floor(t * 3) % 2;
    const [floor, grass, deep, water, foam, shade, light] = palettes[z % 12],
      accent = colors[z % 12];
    const bob = (k) => Math.round(2 * Math.sin(t * 3 + k));
    const animal = (id, x, y, s, w = 0) =>
      push(I.buddy(id, look(p, id, v.outfit), t, w), x, y + bob(id) * 0.45, s, 0, true);
    function oval(x, y, rx, ry, c) {
      for (let j = -ry; j <= ry; j += 2) {
        const n = Math.round(rx * Math.sqrt(1 - (j * j) / (ry + 1) ** 2));
        b(x - n, y + j, n * 2, 2, c);
      }
    }
    push(a);
    if (sailing) {
      const sky = night
        ? ['#262060', '#524994', '#976bc2', '#ef86ad']
        : dusk
          ? ['#815bb0', '#ec82a4', '#ffab7d', '#ffdb97']
          : ['#64bbf1', '#87d3f4', '#b2edf5', '#fff2ca'];
      for (let n = 0; n < 4; n++) b(0, n * 32, 400, 33, sky[n]);
      oval(296, 58, 23, 23, '#ffe4bc69');
      oval(296, 58, 18, 18, night ? white : gold);
      if (night) oval(303, 54, 15, 15, sky[1]);
      for (let n = 0; n < 29; n++) {
        const x = ((n * 103 + 450 - ((t * 5) % 450)) % 450) - 30,
          y = (n * 37) % 86;
        if (night) dot(x, y, white, n % 3 ? 1 : 2);
        else {
          o(x, y, 18, 4, '#fffefa9f');
          if (n % 3 === 1) o(x + 4, y - 5, 9, 8, '#fffefa93');
        }
      }
      for (let j = 0; j < 2; j++)
        for (let x = 0; x < 400; x += 5) {
          const h = 17 + 12 * Math.cos((x + t * 6) * 0.031 + j * 6) + 5 * Math.sin(x * 0.1 + t * 0.6);
          b(x, 131 - h + j * 9, 5, h, j ? '#65849b' : '#9b94b8');
        }
      b(0, 124, 400, 146, night ? '#334480' : dusk ? '#aa659b' : '#3bacce');
      const land = 464 - progress * 137;
      oval(land, 126, 89, 12, cream);
      for (let j = -3; j <= 3; j++) {
        let x = land + j * 20,
          y = 111 + Math.abs(j) * 4;
        f(x - 3, y - 24, 7, 29, wood);
        oval(x, y - 20, 19, 18, shade);
        oval(x, y - 24, 17, 14, light);
      }
      if (z === 5) add(museum(true), land, 120, 0.68);
      for (let j = 0; j < 98; j++) {
        const x = ((j * 97 + 470 - ((t * (18 + (j % 7))) % 470)) % 470) - 35,
          y = 129 + ((j * 31) % 140);
        b(x, y, 8 + (j % 13), 2, j % 5 ? foam : white);
      }
      for (let j = 0; j < 19; j++) b(285 + Math.sin(j * 6 + t * 3) * 14, 130 + j * 5, 16, 2, gold);
      for (let n = 0; n < 5; n++) {
        const x = ((500 + n * 49 + t * 18) % 490) - 40,
          y = 23 + n * 9 + bob(n);
        for (let j = -4; j < 5; j++) b(x + 2 * j, y + (4 - Math.abs(j)) * (frame ? 1 : -1), 3, 3, white);
      }
      const x = 150 + progress * 45,
        y = 208 + bob(3);
      for (let i = 0; i < 13; i++) b(x - 64 - i * 5, y - 10 + Math.sin(t * 6 + i) * 5, 8, 3, cream);
      const ship = boat(v.boat);
      push(ship, x, y, 1.95, 0, true);
      for (let j = 0; j < 4; j++)
        animal(
          [who, friend, ...[0, 1, 2, 3].filter((k) => k !== who && k !== friend)][j],
          x + [-18, 20, -55, 55][j],
          y - 31,
          1.04,
        );
      if (!node && p.neighbors?.friend >= 0)
        push(root.Porch.animal(p.neighbors.friend, frame), x - 72, y - 38, 0.78, 0, true);
      push(ship.slice(0, 40), x, y, 1.95);
      return list;
    }
    const [cx, cy] = M.camera(pos),
      gx = (x) => x * 20 + 10 - cx,
      gy = (y) => y * 20 + 10 - cy,
      sorted = [];
    const layer = (y, draw) => sorted.push([y, draw]);
    const terrain = (x, y) => map.cells[M.key(x, y)];
    const { hall, cave } = map;
    const halls = ['#4c886b', '#8768a2', '#268794', '#526c94', '#905c4b', '#956c41', '#4f4688'];
    const theme = halls[z - 12];
    const winter = state.season === 'winter',
      fall = state.season === 'autumn';
    const canopy =
      z === 6
        ? winter
          ? '#c7e6ff'
          : fall
            ? '#ff9443'
            : state.season === 'spring'
              ? '#ffc5ce'
              : light
        : light;
    function tree(u, y, r) {
      const { a, b, o, f, dot } = brush();
      if (cave || (z === 5 && r < 0.5)) {
        if (z === 11 || z === 5) {
          f(-9, -32, 18, 31, shade);
          f(-12, -37, 24, 8, light);
          f(-12, -9, 24, 9, light);
          b(-5, -27, 3, 16, light);
          dot(4, -20, cream);
        } else
          for (let j = -1; j <= 1; j++) {
            const h = 31 - 9 * Math.abs(j);
            f(j * 8 - 5, -h, 10, h, shade);
            b(j * 8 - 3, -h + 1, 6, h - 7, light);
            b(j * 8 - 2, -h + 3, 2, h - 11, white);
            b(j * 8 - 2, -h - 3, 5, 5, light);
          }
      } else if (z === 7) {
        for (let j = -1; j <= 1; j++) {
          const x = j * 8;
          f(x - 3, -48, 7, 48, leaf);
          for (let n = 1; n <= 4; n++) b(x - 3, -11 * n, 7, 2, '#b0e876');
          o(x - 8, -44 + j * 4, 16, 6, shade);
          o(x - 4, -48 + j * 4, 11, 6, light);
        }
      } else if (z === 8) {
        f(-6, -25, 13, 25, cream);
        o(-20, -34, 41, 21, ink);
        o(-18, -33, 37, 18, shade);
        o(-14, -40, 29, 18, light);
        for (let n = -1; n <= 1; n++) dot(n * 11, -29 - r * 3 + (n % 2) * 4, white, 3);
      } else {
        f(-5, -23, 11, 23, wood);
        b(-3, -19, 3, 15, toast);
        for (let j = -1; j <= 1; j++) {
          const x = j * 9,
            y = -34 + Math.abs(j) * 9;
          for (let k = -13; k <= 13; k += 2) {
            const w = Math.round(Math.sqrt(182 - k * k));
            b(x - w - 1, y + k, 2 * w + 2, 3, deep);
            b(x - w, y + k - 1, 2 * w, 2, k > 5 ? shade : canopy);
          }
          b(x - 7, y - 8, 6, 3, white);
          b(x + 3, y + 3, 4, 3, shade);
          if (z === 1 || z === 2 || z === 4) dot(x + 5, y - 2, z === 1 ? white : gold, 2);
        }
      }
      push(a, u, y, 0.79 + r * 0.28);
    }
    b(0, 0, 400, 270, hall ? theme : floor);
    for (let j = Math.floor(cy / 20); j <= Math.min(22, Math.floor((cy + 269) / 20)); j++)
      for (let k = Math.floor(cx / 20); k <= Math.min(32, Math.floor((cx + 399) / 20)); k++) {
        const x = gx(k) - 10,
          y = gy(j) - 10,
          n = terrain(k, j),
          r = M.hash(k, j, z);
        if (hall) {
          if (n === 5) {
            b(x, y, 20, 20, theme);
            b(x + 1, y + 1, 18, 18, '#ffffff1b');
            if (j === map.top - 1) {
              f(x, y + 9, 21, 11, toast);
              b(x, y + 12, 20, 2, cream);
            }
          } else if (n === 1) {
            b(x, y, 20, 20, theme);
            if ((k === 15 || k === 17) && j !== 14) b(x + (k === 15 ? 1 : 17), y, 2, 20, gold);
          } else {
            b(x, y, 20, 20, '#b97152');
            for (let l = 0; l < 2; l++) {
              b(x, y + 10 * l, 19, 9, (j + k + l) % 2 ? '#f6bc83' : '#efac72');
              b(x + 3, y + 2 + l * 10, 8, 1, cream);
            }
          }
          continue;
        }
        if (n === 2) {
          b(x, y, 20, 20, water);
          b(x + Math.sin(t + r * 8) * 3 + 3, y + 6, 9, 2, foam);
          b(x + 13, y + 14, 6, 1, deep);
          if (j && terrain(k, j - 1) !== 2) {
            b(x, y, 20, 5, deep);
            b(x, y + 4, 20, 2, white);
          }
          if (r < 0.16 && z !== 0) {
            o(x + 3, y + 10, 13, 6, leaf);
            dot(x + 7, y + 9, rose);
          }
          continue;
        }
        if (n === 1) {
          const bridge =
            ((z === 7 || z === 10 || z === 6) &&
              Math.abs(k - 12 - Math.round(Math.sin(j * 0.45) * 2)) <= 1) ||
            (map.island && j >= 19);
          if (bridge) {
            f(x, y, 20, 10, toast, wood);
            f(x, y + 10, 20, 10, toast, wood);
            b(x + 2, y + 2, 16, 1, cream);
          } else {
            b(x, y, 20, 20, cave ? '#907da3' : z === 4 ? '#be98c2' : '#f2ca8b');
            o(x + 1, y + 1, 8, 5, cave ? '#b0a2bd' : cream);
            b(x + 9, y + 13, 6, 2, cave ? shade : toast);
          }
        } else {
          if (r < 0.52) b(x, y, 20, 20, grass);
          b(x + r * 10, y + 14, 4, 2, shade);
          b(x + 6, y + 12, 2, 4, shade);
          if (n === 3 || n === 4) {
            o(x - 4, y + 12, 29, 9, '#291e443d');
            if (n === 3 || cave) {
              if (
                ![pos, pal].some(
                  ([u, v]) => Math.abs(x + 10 + cx - u) < 32 && y + 20 + cy > v - 4 && y + 20 + cy < v + 60,
                )
              )
                layer(y + 20, () => tree(x + 10, y + 20, r));
              else o(x + 1, y + 5, 18, 13, shade);
            } else {
              o(x, y + 1, 21, 17, deep);
              o(x + 1, y - 3, 18, 16, shade);
              o(x + 3, y - 4, 13, 7, light);
            }
          } else if (r > 0.64) {
            dot(x + 7, y + 9, r > 0.83 ? white : accent, 3);
            b(x + 6, y + 8, 3, 3, gold);
          }
        }
      }
    if (!hall) {
      const L = brush();
      if (z === 0 || z === 3 || z === 4) {
        for (let j = 0; j < 6; j++) {
          const w = 19 - j * 2;
          L.f(-w, -10 - j * 9, w * 2, 12, j % 2 ? white : accent, ink, 2);
        }
        L.f(-16, -68, 32, 17, cream, ink, 2);
        L.f(-19, -72, 38, 6, accent);
        L.f(-10, -78, 20, 7, accent);
        L.dot(0, -60, gold, 4);
        if (z === 4) for (let j = -2; j <= 2; j++) L.dot(j * 16, -38 + bob(j), white, 3);
      } else if (z === 1 || z === 7) {
        for (let x of [-22, 22]) {
          L.f(x - 4, -51, 9, 52, rose);
          L.f(x - 6, -10, 13, 11, ink);
          L.f(x - 12, -44, 8, 16, gold);
        }
        L.f(-39, -57, 78, 9, ink);
        L.f(-34, -50, 68, 6, rose);
        L.f(-32, -33, 64, 6, rose);
        L.f(-6, -47, 12, 20, cream);
      } else if (z === 5 || z === 11) L.add(museum(true), 0, 0, 0.66);
      else if (z >= 9) {
        for (let k = -2; k <= 2; k++) L.add(icon(121 + 3 * z), k * 12, -4, 2.55 - Math.abs(k) * 0.62);
      } else {
        for (let j = -4; j <= 4; j++) L.f(j * 8, -13, 9, 15, wood);
        L.f(-32, -46, 65, 38, cream);
        L.f(-10, -29, 20, 22, wood);
        L.f(-7, -25, 14, 18, deep);
        for (let j = 0; j < 6; j++) L.o(-40 + j * 4, -47 - j * 5, 81 - j * 8, 10, j % 2 ? light : shade);
        for (let j of [-23, 23]) L.f(j - 6, -36, 13, 14, gold);
        for (let j = -3; j <= 3; j++) L.dot(j * 8, -52 + bob(j), white, 2);
      }
      layer(gy(10), () => push(L.a, gx(18), gy(10), 0.9));
    }
    if (hall) {
      const ribbon = ['#ff90b6', '#42c7be', '#f39064', '#95cbff'][V.seasons.indexOf(state.season)] || gold;
      const featured = [1, 2, 4, 6][V.seasons.indexOf(state.season)] === z - 12;
      // Each wing has its own runner, cabinet habitat and seasonal decorations.
      for (const k of [10, 22])
        for (const j of [10, 15, 20]) {
          const x = gx(k),
            y = gy(j);
          o(x - 32, y - 12, 65, 25, wood);
          o(x - 30, y - 10, 61, 21, cream);
          o(x - 28, y - 8, 57, 17, theme);
          for (const s of [-1, 1]) dot(x + s * 20, y, gold, 3);
          b(x - 2, y - 3, 5, 7, ribbon);
          b(x - 4, y - 1, 9, 3, ribbon);
        }
      for (const k of [14, 18])
        for (const j of [9, 19]) {
          const x = gx(k),
            y = gy(j);
          f(x - 8, y - 6, 16, 9, toast);
          f(x - 10, y - 11, 20, 7, cream);
          for (let n = -1; n <= 1; n++) {
            o(x - 6 + n * 6, y - 24 + Math.abs(n) * 6, 12, 15, leaf);
            dot(x + n * 7, y - 21 + Math.abs(n) * 6, ribbon, 3);
          }
        }
      if (featured)
        for (let j = 0; j < 12; j++) {
          const x = gx(16) - 84 + j * 15,
            y = gy(9) - 34 + 6 * Math.sin(j * 1.2);
          f(x - 1, y - 5, 3, 9, gold);
          o(x - 5, y, 11, 10, ribbon);
          dot(x, y + 4, white, 2);
        }
      for (let k = 6; k <= 26; k += 4) {
        const x = gx(k),
          y = gy(map.top - 1);
        f(x - 20, y - 48, 40, 49, wood);
        f(x - 17, y - 45, 34, 40, theme, gold, 2);
        add(icon([3, 0, 7, 121, 122, 125, 8][z - 12]), x, y - 10, 1.2);
        b(x - 17, y - 6, 34, 3, cream);
      }
      for (let k of [5, 27])
        for (let j of [map.top + 1, 11, 18]) {
          const x = gx(k),
            y = gy(j);
          f(x - 11, y - 19, 22, 35, cream);
          f(x - 15, y - 24, 30, 7, toast);
          dot(x, y - 29, gold, 5);
        }
    }
    for (const point of map.points) {
      const {
          type,
          i,
          p: [x, y],
        } = point,
        X = x - cx,
        Y = y - cy,
        dim = cooling.includes(point);
      if (X < -36 || X > 436 || Y < -32 || Y > 333) continue;
      const B = brush();
      if (type === 'case') {
        B.f(-19, -7, 39, 16, wood);
        B.f(-21, -11, 43, 9, cream);
        B.f(-8, 0, 16, 6, gold);
        B.f(-19, -46, 39, 36, '#bcf8ff70', theme, 2);
        B.b(-15, -42, 2, 16, white);
        if (z === 14) {
          B.b(-17, -37, 35, 25, '#44b9cc91');
          for (let n = 0; n < 3; n++) B.b(-13 + n * 11, -15 - ((t * 9 + n * 7) % 20), 2, 2, white);
        } else if (z === 12 || z === 13) {
          for (let s of [-1, 1]) {
            B.o(s * 12 - 5, -20, 9, 8, leaf);
            B.dot(s * 12, -20, rose, 2);
          }
        } else if (z === 18) {
          B.b(-17, -43, 35, 30, '#484380');
          for (let j = 0; j < 4; j++) B.dot(-12 + j * 8, -33 + bob(j) * 4, white, 1);
        } else B.b(-14, -15, 29, 4, gold);
        if (i >= 0) {
          B.add(icon(i, 0, frame), bob(i), -14 + bob(i), 1.26);
          B.dot(14, -40 + bob(i), gold);
        } else B.dot(0, -23, theme, 3);
      } else if (type === 'desk') {
        B.f(-35, -22, 71, 25, toast);
        B.f(-38, -25, 77, 9, cream);
        B.f(-16, -16, 32, 11, wood);
        B.dot(0, -11, gold, 4);
        B.add(icon(8), 0, -25);
      } else if (type === 'guide') {
        B.add(icon(i ? 33 : 73), 0, -3, 1.6);
        B.f(-10, -39, 21, 10, cream);
        B.b(-13, -33, 28, 3, wood);
        B.dot(0, -48 + bob(0), gold);
      } else if (type === 'gate' || type === 'port') {
        B.f(-3, -20, 6, 23, wood);
        B.f(-15, -28, 30, 16, cream);
        B.b(-8, -21, 15, 3, wood);
        const q = point.x === 4 || point.x === 1 ? -1 : 1;
        if (point.x === 16) {
          B.b(-10, -24, 21, 11, cream);
          const d = point.y === 1 ? -1 : 1;
          for (let j = 0; j < 5; j++) B.b(-5 + j, -21 + d * j, 11 - 2 * j, 2, wood);
        } else for (let j = 0; j < 5; j++) B.b(q * (4 + j) - 1, -25 + j, 3, 11 - 2 * j, wood);
      } else if (type === 'chest' || type === 'lock') {
        B.f(-14, -18, 28, 19, type === 'chest' ? toast : shade, ink, 2);
        B.f(-15, -22, 30, 9, gold);
        B.f(-4, -15, 9, 9, cream);
        B.dot(0, -29 + bob(1), gold, 4);
      } else if (!dim) {
        o(X - 10, Y - 2, 21, 6, '#21184048');
        B.add(icon(i, 0, frame), type === 'species' ? bob(i) : 0, -1 + bob(i), 1.16);
        B.dot(12, -27 + bob(i), V.rarity(i) >= 2 ? gold : white);
      } else B.b(-6, -1, 12, 3, leaf);
      if (target === point) {
        B.f(-3, -42, 6, 10, white);
        B.b(-2, -33, 4, 4, ink);
      }
      layer(Y - (type === 'case' ? 5 : 0), () => push(B.a, X, Y, 1, 0, !dim));
    }
    const px = pos[0] - cx,
      py = pos[1] - cy;
    if (!node && p.neighbors?.friend >= 0 && !mini && !photo) {
      const id = p.neighbors.friend;
      const x = px + (pal[0] <= pos[0] ? 31 : -31);
      layer(py, () =>
        push(
          root.Porch.animal(id, frame, hall ? 5 : 1),
          Math.max(17, Math.min(383, x)),
          py - 7,
          0.87,
          0,
          true,
        ),
      );
    }
    const pair = [
      [who, px, py],
      [friend, pal[0] - cx, pal[1] - cy],
    ];
    for (const [id, x, y] of pair) {
      o(x - 12, y - 3, 25, 7, '#21184059');
      layer(y + 1, () => animal(id, x, y, id === who ? 1.03 : 0.88, walk));
    }
    sorted.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
    const fx = brush();
    push(fx.a);
    if (!hall) {
      if (cave || night || dusk || wet)
        fx.b(
          0,
          0,
          400,
          270,
          cave
            ? lantern
              ? '#24115433'
              : '#110d45bb'
            : night
              ? '#1d1c6666'
              : dusk
                ? '#fa666630'
                : '#29608745',
        );
      if (cave || night) {
        if (lantern) {
          const torch = lantern === 2;
          const r = (friend === 3 ? 119 : 86) - (torch ? 17 + Math.round(Math.sin(t * 10) * 6) : 0);
          for (let j = 0; j < 4; j++) {
            let d = r - j * 18;
            for (let k = -d; k <= d; k += 4) {
              const w = Math.round(Math.sqrt(d * d - k * k));
              fx.b(px - w, py - 16 + k, w * 2, 4, torch ? '#ff99332f' : '#ffdd8714');
            }
          }
          if (torch) {
            fx.f(px + 11, py - 20, 5, 17, wood);
            fx.o(px + 8, py - 30 + bob(1), 11, 15, rose);
            fx.o(px + 10, py - 26 + bob(2), 8, 9, gold);
            fx.b(px + 12, py - 23, 4, 6, white);
          } else {
            fx.f(px + 9, py - 15, 9, 11, gold);
            fx.b(px + 11, py - 13, 5, 6, white);
            fx.b(px + 10, py - 18, 6, 3, wood);
          }
        }
      }
      for (let n = 0; n < 54; n++) {
        const x = (n * 97 + Math.sin(t + n) * 8 + 400) % 400,
          y = (n * 53 + t * (wet ? 95 : 16)) % 270;
        if (!cave && (wet || snow)) fx.b(x, y, wet ? 1 : 3, wet ? 8 : 3, '#f1fcffbb');
        if (z === 2 || night || cave || z === 4) {
          if (n % 3 === 0 && Math.cos(t * 1.5 + n) > -0.3) fx.dot(x, y, cream);
        } else if (n % 4 === 0 && (z === 1 || fall || winter))
          fx.o(x, y, 5, 3, z === 1 ? '#ffced8' : winter ? white : '#ff9b45');
      }
    }
    if (effect > 0)
      for (let j = 0; j < 12; j++)
        fx.dot(px + Math.cos(j * 2.4) * effect * 48, py - 16 + Math.sin(j * 2.4) * effect * 46, white, 2);
    if (mini || photo) {
      const i = photo ? photo[0] : mini.i,
        variant = photo ? photo[2] : 0,
        net = !photo && mini.kind === 'net';
      fx.b(0, 0, 400, 270, '#27184165');
      fx.f(41, 28, 318, 207, cream, ink, 3);
      fx.b(49, 36, 302, 181, floor);
      for (let n = 0; n < 40; n++) {
        const x = 55 + ((n * 53) % 287),
          y = 42 + ((n * 71) % 164);
        fx.o(x, y, 7, 5, grass);
        if (n % 3 === 0) fx.dot(x, y, light);
      }
      for (let s of [-1, 1])
        for (let u of [-1, 1]) {
          fx.b(198 + s * 141, 121 + u * 71, 4, 26, white);
          fx.b(200 + s * 131 - 11, 132 + u * 84, 24, 4, white);
        }
      const x = photo ? 200 : 200 + aim * 95;
      if (!photo) {
        fx.f(159, 80, 82, 85, '#ffffff19', white, 3);
        fx.b(170, 193, 60, 4, '#67fb8a');
      } else {
        animal(photo[4], 106, 181, 1.65);
        animal(photo[1], 294, 181, 1.65);
      }
      push(icon(i, variant, frame), x, 152 + bob(i), 2.8, 0, true);
      if (mini?.kind === 'mine') {
        const B = brush();
        B.f(-3, 0, 7, 53, toast);
        B.f(-17, -5, 34, 11, '#83acc6');
        B.f(8, 0, 12, 9, cream);
        B.f(15, 6, 7, 9, white);
        push(B.a, 107, 106, 1, -36 + aim * 22);
      }
      if (net) {
        const B = brush();
        B.f(18, 0, 7, 48, toast);
        B.o(-3, -31, 50, 42, cream);
        B.o(1, -27, 42, 34, '#aee7ea');
        for (let j = 0; j < 6; j++) B.b(j * 6 + 5, -26, 1, 30, white);
        push(B.a, 100, 126, 1, -28);
      }
    }
    return list;
  }
  // The chart uses the same region IDs and exits as the walking maps.
  const pins = [
    [60, 38],
    [198, 34],
    [336, 37],
    [90, 101],
    [218, 102],
    [315, 98],
    [66, 170],
    [200, 170],
    [334, 170],
    [66, 235],
    [200, 235],
    [334, 235],
  ];
  function chart(v, here = -1) {
    const { a, b, f, o, dot, add } = brush();
    b(0, 0, 400, 270, '#65bdd6');
    for (let j = 0; j < 100; j++) {
      let x = (j * 109) % 397,
        y = (j * 71) % 163;
      b(x, y, 8, 2, '#a5e8e8');
      b(x + 3, y - 2, 8, 2, '#83d5df');
    }
    for (let x = 0; x < 400; x += 4) {
      const y = 139 + Math.round(Math.sin(x * 0.043) * 5);
      b(x, y, 4, 150, white);
      b(x, y + 2, 4, 150, '#ffda9c');
      b(x, y + 5, 4, 150, '#94d080');
      const base = 197 + Math.round(Math.cos(x * 0.05) * 5);
      b(x, base, 4, 86, '#645575');
      b(x, base + 4, 4, 86, '#867397');
    }
    function path(i, j, road) {
      const [x, y] = pins[i],
        [u, w] = pins[j],
        n = Math.ceil(Math.hypot(x - u, y - w) / 6);
      for (let r = 0; r < n; r++) {
        const q = r / n,
          X = x + (u - x) * q,
          Y = y + (w - y) * q;
        if (road) f(X - 4, Y - 4, 8, 8, '#ffdf92', toast);
        else b(X - 2, Y - 2, 4, 4, white);
      }
    }
    for (const [i, j] of [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 4],
      [2, 5],
      [3, 4],
      [4, 5],
      [3, 6],
      [4, 7],
      [5, 8],
    ])
      path(i, j, false);
    for (const [i, j] of [
      [6, 7],
      [7, 8],
      [9, 10],
      [10, 11],
      [6, 9],
      [7, 10],
      [8, 11],
    ])
      path(i, j, true);
    for (const [j, [x, y]] of pins.entries()) {
      if (j < 6) {
        o(x - 36, y - 13, 72, 28, '#a4efe7');
        o(x - 32, y - 15, 64, 27, cream);
        o(x - 28, y - 20, 56, 27, '#87c87e');
      }
      const dark = palettes[j][5],
        light = palettes[j][6];
      for (let k of [-1, 1]) {
        const X = x + k * 18;
        if (j >= 9) {
          f(X - 6, y - 20, 12, 23, dark);
          b(X - 4, y - 23, 7, 19, light);
          b(X - 3, y - 20, 2, 12, white);
        } else {
          f(X - 2, y - 18, 5, 20, wood);
          o(X - 10, y - 26, 22, 19, dark);
          o(X - 9, y - 28, 17, 15, light);
          dot(X - 4, y - 22, white, 2);
        }
      }
      if (j === 5 || j === 11) add(museum(false), x, y, 0.31);
      else add(icon(j < 6 ? 10 * j + 9 : j < 9 ? j * 10 + 3 : 121 + j * 3), x, y, 1.25);
      if (v.visited & (1 << j)) {
        dot(x + 28, y - 17, ink, 5);
        dot(x + 28, y - 17, gold, 4);
      }
      if (j === here) {
        f(x - 33, y - 26, 4, 28, wood);
        f(x - 32, y - 27, 15, 11, rose);
      }
    }
    add(boat(v.boat), 149, 98, 0.44);
    return a;
  }
  const api = { chart, pins, layers, icon, boat, museum, dock, hull, colors };
  if (node) module.exports = api;
  else root.VoyageArt = api;
})(globalThis);
