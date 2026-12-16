// Original expedition sprites and animated scenery. Layers also render offline with Interior.exportArt.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    G = node ? require('./goods.js') : root.VillageGoods,
    C = node ? require('./catalog.js') : root.TrailCatalog;
  const { brush, ink, white, wood, cream, toast, rose, leaf, gold } = G;
  const sea = [
    '#4b94e5',
    '#ffc456',
    '#ff7773',
    '#4bd3c8',
    '#b98df9',
    '#ffa149',
    '#e978ae',
    '#91cf5f',
    '#6ed5f5',
    '#ec666d',
    '#93a8d5',
    '#ffa9a1',
    '#edaf45',
    '#72dfdf',
    '#deb2ff',
    '#ffd74d',
  ];
  const sauce = [
    '#ee4760',
    '#c58f6b',
    '#f58953',
    '#5eae63',
    '#ff9030',
    '#ffd487',
    '#f67531',
    '#e53353',
    '#f5c531',
    '#88c8dd',
  ];
  const points = [
    [53, 151],
    [167, 133],
    [303, 148],
    [104, 218],
    [233, 209],
    [344, 220],
  ];
  const cache = new Map();
  function icon(i) {
    if (cache.has(i)) return cache.get(i);
    const { a, b, o, f, dot, add } = brush(),
      j = i % 16,
      col = sea[j],
      deep = ['#305586', '#83416d', '#266977', '#573b84'][C.zone(i)] || wood;
    if (i < 64) {
      const y = -10,
        w = 6 + (j % 4),
        h = 4 + ((i * 7) % 3);
      if ([38, 39, 45].includes(i)) {
        for (let n = -2; n <= 2; n++) {
          b(n * 3, -9, 2, 6 + (n % 2), col);
          b(n * 3 + 1, -5 + (n % 2), 3, 2, deep);
        }
        o(-9, -20, 18, 14, deep);
        o(-8, -19, 16, 12, col);
        if (i === 38) b(-4, -23, 8, 5, col);
      } else if ([20, 25, 26, 27, 30, 42].includes(i)) {
        for (let n of [-1, 1]) {
          b(n * 8 - 2, -14, 5, 11, deep);
          if ([42, 27].includes(i)) f(n * 10 - 3, -20, 7, 7, col);
          else o(n * 8 - 2, -6, 6, 4, col);
        }
        o(-9, -18, 18, 14, deep);
        o(-8, -17, 16, 12, col);
        dot(-3, -11, white, 3);
        dot(-3, -11, col, 1);
      } else {
        for (let n = 0; n < 5; n++) b(-13 + n, y - 6 + n, 2, 12 - 2 * n, deep);
        b(-12, y - 3, 4, 7, col);
        o(-5, y - h - 3, 8, 5, deep);
        b(-3, y - h - 2, 6, 3, col);
        o(-w, y - h, 2 * w + 3, h * 2 + 1, deep);
        o(1 - w, 1 + y - h, 2 * w + 1, 2 * h - 1, col);
        o(2 - w, y + h - 3, 2 * w - 2, 3, cream);
        if ([14, 44, 46, 61].includes(i)) o(-4, y - 2, 5, 9, deep);
        if ([15, 31, 47, 63].includes(i)) {
          dot(-6, -19, gold, 3);
          b(0, -22, 2, 7, gold);
          dot(7, -18, white);
        }
        if ([5, 12, 18, 43, 59, 62].includes(i)) o(-14, -7, 8, 4, col);
        for (let n = 0; n < 1 + (i % 3); n++) b(-w + 3 + n * 3, y - h + 1, 2, h - 1, i < 16 ? deep : white);
      }
      f(4, -14, 5, 6, ink, white);
      b(5, -13, 1, 1, white);
      b(4, -7, 3, 1, rose);
      b(-4, -15, 4, 1, white);
      if (i >= 32) dot(-4, -9, i >= 48 ? gold : white, 1);
    } else if (i < 144) {
      const k = (i - 64) % 20,
        color = sea[(i + 3) % 16];
      if ([67, 71, 74, 75, 93, 120].includes(i)) {
        const c = { 67: '#c98852', 71: '#9b5233', 74: '#cf763b', 75: '#9c5030', 93: white, 120: '#cceefe' }[
          i
        ];
        o(-7, -17, 15, 16, ink);
        o(-6, -16, 13, 14, c);
        o(-3, -18, 7, 5, c);
        b(-4, -13, 3, 4, white);
        if (i === 74 || i === 75) {
          f(-8, -19, 17, 7, toast, wood);
          b(-2, -22, 3, 4, wood);
        }
        if (i === 71 || i === 67) for (let j = 0; j < 4; j++) b(-4 + (j % 2) * 2, j * 3 - 15, 8, 2, wood);
      } else if (i === 68) {
        f(-8, -17, 17, 17, gold, wood);
        f(-6, -21, 13, 5, toast, ink);
        f(-5, -12, 11, 9, cream, wood);
        b(-1, -9, 3, 3, toast);
      } else if ([89, 90, 91].includes(i)) {
        for (let j = -1; j <= 1; j++) {
          const x = j * 5,
            y = -18 + Math.abs(j) * 4;
          b(x, y, 2, -y, leaf);
          o(x - 2, y, 6, i === 89 ? 13 : 9, i === 91 ? cream : gold);
          b(x, y + 2, 2, 5, i === 91 ? white : toast);
        }
      } else if ([94, 95, 103].includes(i)) {
        b(-1, -14, 2, 14, leaf);
        for (let j = -1; j <= 1; j++)
          o(j * 5 - 5, -19 + Math.abs(j) * 4, 10, 10, i === 94 ? white : i === 95 ? '#ab94ee' : '#ffcce3');
      } else if ([77, 78, 79, 80, 84, 92, 100, 107, 114, 119].includes(i)) {
        const c = {
          77: '#e57542',
          78: '#92b654',
          79: cream,
          80: '#5294b4',
          84: '#59a844',
          92: '#58b8a3',
          100: '#81cf63',
          107: '#4b9a79',
          114: '#367972',
          119: '#99c8ed',
        }[i];
        for (let n = 0; n < 4; n++) {
          o(-10 + 3 * n, -9 - 3 * n, 11, 8, c);
          b(-8 + 3 * n, -8 - 3 * n, 3, 2, white);
        }
        b(-1, -14, 2, 14, leaf);
      } else if ([65, 81].includes(i)) {
        f(-4, -11, 9, 11, cream);
        o(-10, -18, 21, 10, ink);
        o(-9, -17, 19, 8, i === 65 ? toast : rose);
        o(-6, -20, 13, 6, i === 65 ? toast : rose);
        for (let n = -1; n < 2; n++) b(n * 5, -14 - (n % 2) * 3, 3, 2, white);
      } else if (i === 121) {
        f(-6, -16, 13, 16, '#93e8da');
        f(-3, -22, 7, 8, '#8fdfec');
        b(-3, -22, 7, 3, toast);
        f(-3, -12, 7, 9, cream, wood);
      } else if ([64, 66, 76, 85, 86, 87, 88, 89, 83].includes(i)) {
        const c = [64, 76, 88].includes(i) ? '#f24b60' : [85, 87].includes(i) ? '#fd8734' : gold;
        o(-8, -15, 17, 14, wood);
        o(-7, -14, 15, 12, c);
        o(-5, -12, 4, 4, white);
        b(-1, -21, 3, 9, leaf);
        o(1, -20, 8, 5, '#76bd5b');
        for (let n = 0; n < 3; n++) b(2 * n, -5 - n * 3, 2, 1, cream);
        if (i === 64 || i === 76)
          for (let j = 0; j < 4; j++) b(-4 + j * 3, -9 + (j % 2) * 3, 2, 2, i === 64 ? gold : white);
        if (i === 87) for (let j = 0; j < 5; j++) b(-5 + j, -5 + j, 11 - j * 2, 2, toast);
        if (i === 85 || i === 86)
          for (let j = -1; j <= 1; j++) b(4 * j - 1, -12, 2, 9, i === 85 ? toast : wood);
        if (i === 83) dot(5, -15, white, 3);
      } else if ([69, 70, 72, 73, 109].includes(i)) {
        for (let n = 0; n < 8; n++) {
          b(n * 2 - 10, -5 - 2 * n, 5, 6, wood);
          b(n * 2 - 9, -4 - 2 * n, 4, 3, toast);
        }
        b(-2, -18, 3, 7, wood);
        o(-8, -20, 7, 5, leaf);
        if (i === 70) f(-11, -9, 12, 9, cream, wood);
        if (i === 72) for (let j = 0; j < 3; j++) b(-7 + 4 * j, -14, 2, 11, wood);
        if (i === 73) o(-5, -14, 13, 12, leaf);
        if (i === 109) b(-9, -6, 12, 3, white);
      } else if (i >= 124 || [104, 110, 111, 119, 120, 122, 82].includes(i)) {
        const c =
          { 124: '#a497a6', 125: '#d89872', 126: '#886373', 129: '#50455a', 143: '#85e8e6' }[i] || color;
        for (let n = -1; n < 2; n++) {
          const x = n * 6,
            y = -19 + Math.abs(n) * 6;
          f(x - 4, y + 2, 9, -y - 2, c, deep);
          b(x - 2, y, 5, 4, c);
          b(x - 2, y + 3, 2, -y - 7, white);
        }
        dot(6, -16, gold);
        if (i >= 124 && i < 134) b(-9, -8, 18, 3, '#42275355');
      } else if (i === 117) {
        for (let n = 0; n < 5; n++)
          for (let k = 0; k < 5; k++)
            o(
              Math.cos(n * 1.257 - 1.57) * k * 2.5 - 3,
              -13 + Math.sin(n * 1.257 - 1.57) * k * 2.5,
              7 - k,
              7 - k,
              '#f78055',
            );
        dot(0, -10, cream, 3);
      } else if (i === 113) {
        b(-1, -16, 2, 16, wood);
        for (let j = -2; j <= 2; j++) {
          o(j * 5 - 4, -19 + Math.abs(j) * 4, 9, 8, leaf);
          b(j * 5 - 1, -18 + Math.abs(j) * 4, 2, 5, '#96cf55');
        }
      } else if (i >= 104 && i < 124) {
        o(-10, -14, 20, 11, wood);
        o(-9, -15, 18, 11, color);
        o(-6, -18, 12, 4, cream);
        for (let n = -1; n <= 1; n++) b(n * 4 - 1, -14, 2, 8, white);
      } else {
        b(-1, -17, 3, 17, leaf);
        o(-8, -9, 8, 5, '#73b657');
        o(1, -11, 8, 5, leaf);
        for (let n = 0; n < 5; n++)
          o(Math.cos(n * 1.257) * 5 - 3, -17 + Math.sin(n * 1.257) * 5, 7, 6, i === 101 ? white : color);
        dot(0, -14, gold, 3);
      }
    } else if (i < 244) {
      const v = i - 144,
        group = Math.floor(v / 10),
        c = sauce[v % 10];
      o(-13, -7, 26, 7, deep);
      o(-13, -9, 26, 7, white);
      if (group === 1) {
        o(-10, -13, 20, 12, ink);
        o(-9, -12, 18, 10, '#5c91c3');
        b(-6, -6, 13, 2, cream);
        o(-12, -16, 24, 9, ink);
        o(-11, -15, 22, 7, white);
        o(-9, -14, 18, 5, c);
        b(-4, -12, 4, 1, cream);
      } else if ([2, 8].includes(group)) {
        o(-10, -13, 20, 10, wood);
        o(-9, -15, 18, 10, cream);
        o(-8, -14, 16, 6, c);
        b(-4, -12, 6, 1, white);
        if (group === 2) for (let j = -2; j < 3; j++) b(j * 3, -11 + (j % 2), 2, 2, white);
        if (group === 8) {
          f(-10, -10, 21, 5, toast, wood);
          b(-7, -18, 13, 4, cream);
        }
      } else if (group === 9) {
        for (let n = 0; n < 7; n++) b(-3 - n, -18 + n * 2, 7 + n * 2, 3, white);
        f(-4, -13, 9, 10, leaf);
        b(-4, -19, 8, 4, c);
        const trim = [rose, '#82caf5', toast, '#b9bcff'][C.seasonOf(i)];
        o(-12, -14, 7, 6, trim);
        b(-10, -13, 2, 2, gold);
      } else if (group === 7) {
        for (let n of [-1, 1]) {
          o(n * 5 - 6, -14 + n * 2, 12, 11, toast);
          o(n * 5 - 5, -15 + n * 2, 10, 10, gold);
          dot(n * 5, -10 + n * 2, c);
        }
      } else {
        f(-10, -14, 21, 10, toast);
        o(-10, -16, 21, 8, cream);
        b(-8, -14, 17, 3, c);
        b(-8, -8, 16, 2, group % 2 ? white : c);
        if (group >= 4) o(-7, -19, 14, 6, group === 6 ? white : gold);
      }
      dot(3, -16, c, 3);
      b(4, -20, 5, 2, leaf);
    } else {
      const id = C.craftTarget(i);
      if (i < 269) add((node ? require('./atelier.js') : root.VillageAtelier).furniture(id), 0, -2, 0.43);
      else if (i < 294) {
        const row = [0, 0, 0, 0, 0, 0],
          slot = Math.floor(id / 14);
        row[slot] = (id % 14) + 1;
        const glyph = G.outfit(row, 0);
        const x = Math.min(...glyph.map((p) => p[0])),
          y = Math.min(...glyph.map((p) => p[1])),
          w = Math.max(...glyph.map(([u, v, w]) => u + w)) - x,
          h = Math.max(...glyph.map(([u, v, w, h]) => v + h)) - y,
          z = Math.min(1.5, 24 / w, 20 / h);
        add(glyph, -(x + w / 2) * z, -11 - (y + h / 2) * z, z);
      } else if (i < 314) add((node ? require('./tiles.js') : root.VillageTiles).tile(id, 0), -12, -25);
      else {
        const c = G.dye[C.tier(i) - 1];
        if (id === 0) {
          for (let n = 0; n < 10; n++) b(-9 + n, -3 - 2 * n, 3, 4, wood);
          b(1, -20, 7, 1, c);
          b(8, -20, 1, 14, ink);
          dot(8, -6, c);
        }
        if (id === 1) {
          b(0, -21, 1, 17, ink);
          o(-5, -17, 11, 12, c);
          b(-4, -12, 9, 3, white);
          b(-4, -4, 5, 2, ink);
        }
        if (id === 2 || id === 3) {
          f(-5, -21, 11, 12, cream);
          f(-8, -15, 17, 13, c);
          b(-5, -9, 11, 3, cream);
          if (id === 2) b(6, -12, 7, 4, c);
        }
        if (id === 4) {
          o(-12, -16, 19, 14, ink);
          o(-10, -14, 15, 10, c);
          b(5, -11, 8, 4, wood);
        }
        if (id === 5) {
          f(-2, -21, 5, 20, wood);
          f(-10, -20, 20, 9, c);
          b(-8, -18, 16, 2, white);
        }
      }
    }
    cache.set(i, a);
    return a;
  }
  function thumb(i) {
    return (
      '<svg viewBox="-15 -26 30 28" shape-rendering="crispEdges" aria-hidden="true">' +
      G.svg(icon(i)) +
      '</svg>'
    );
  }
  function layers({
    p,
    state,
    tab = 0,
    z = 0,
    who = 0,
    friend = 1,
    t = 0,
    step = 0,
    phase = 0,
    spot = 264,
    progress = 0,
    fish = -1,
    player = [192, 186],
    nodes = [],
    hidden = false,
    product = 144,
    stage = 0,
    meal = -1,
    ingredient = -1,
  }) {
    const I = node ? require('./interior.js') : root.VillageInterior;
    const { a, b, o, f, dot, add } = brush(),
      list = [];
    function push(art, x = 0, y = 0, scale = 1, angle = 0, animate = false) {
      list.push({ art, x: Math.round(x), y: Math.round(y), scale, angle, animate });
    }
    function pal(id, x, y, scale, walk = 0, tea = false) {
      if (id < 0) return;
      push(I.buddy(id, p.look[id], t, walk, tea), x, y + Math.sin(t * 2 + id), scale, 0, true);
    }
    if (tab >= 2) {
      const k = tab === 3 ? 3 : 2,
        cook = k === 2,
        eating = meal >= 0;
      const room = I.scene({ p, state, k, who, t, player: [-128, 200] });
      list.push(...room.filter((l) => l.x >= 0));
      const A = node ? require('./atelier.js') : root.VillageAtelier;
      push(A.furniture(cook ? 135 : 144), 58, 151, 1.7);
      push(A.furniture(cook ? 129 : 143), 322, 143, 1.6);
      pal(who, 148, 176, 1.8, Math.sin(t * 6), eating);
      pal(friend, 238, 176, 1.65, 0, eating);
      push(a);
      f(72, 166, 240, 70, wood, ink, 3);
      f(66, 161, 252, 60, toast, ink, 3);
      b(70, 165, 244, 49, cream);
      for (let y = 0; y < 4; y++) b(71, 174 + y * 11, 242, 1, '#d8946385');
      for (let x = 80; x < 313; x += 14) b(x, 223, 7, 5, gold);
      f(124, 172, 142, 39, '#f9ba83', wood, 2);
      b(130, 178, 130, 26, white);
      const wave = Math.sin(t * 8) * 4;
      const paw = (x, y) => {
        o(x - 7, y - 5, 15, 12, ink);
        o(x - 5, y - 4, 11, 9, white);
        b(x - 2, y + 1, 2, 3, toast);
        b(x + 2, y + 1, 2, 3, toast);
      };
      if (eating || stage >= 3) {
        for (let x of eating ? [152, 235] : [193]) push(icon(eating ? meal : product), x, 201, 1.7, 0, true);
        if (eating)
          for (let x of [148, 238]) {
            o(x - 6, 85 + wave, 8, 7, rose);
            o(x, 85 + wave, 8, 7, rose);
            b(x - 3, 91 + wave, 8, 3, rose);
            b(x - 1, 94 + wave, 4, 2, rose);
          }
        for (let j = 0; j < 4; j++) dot(125 + j * 44, 145 + Math.sin(t * 3 + j) * 5, gold, 3);
      } else if (cook) {
        const [raw, side] = C.recipe(product),
          main = raw < 0 ? ingredient : raw;
        add(icon(main < 0 ? 1 : main), 95, 196, 1.22);
        add(icon(side), 289, 196, 1.1);
        if (stage === 0) {
          f(154, 168, 77, 33, '#56bde1', ink, 2);
          add(icon(main < 0 ? 1 : main), 194, 192);
          for (let n = 0; n < 12; n++) o(159 + n * 6, 165 + ((n * 7 + t * 36) % 30), 4, 4, white);
          paw(168 + wave * 2, 169);
          paw(219 - wave, 172 + wave);
        } else if (stage === 1) {
          for (let j = 0; j < 6; j++) f(153 + j * 10, 180, 8, 15, sauce[(product - 144) % 10]);
          const u = 165 + Math.sin(t * 2) * 19;
          b(u, 152 + wave * 2, 4, 19, wood);
          f(u, 169 + wave * 2, 24, 13, '#a7e5fc');
          paw(u, 154 + wave * 2);
          paw(218 + wave, 166);
        } else {
          const bake = C.bake(product);
          if (product >= 234) {
            for (let j = -1; j <= 1; j++) {
              const x = 190 + j * 35;
              add(icon(product), x, 201 - Math.max(0, wave * j * 2), 1.25);
              o(x - 11, 163 + wave * j, 20, 8, cream);
            }
          } else if (bake) {
            f(147, 149, 88, 59, rose, ink, 3);
            f(156, 160, 70, 40, '#9e4840', ink, 2);
            b(160, 164, 62, 32, Math.sin(t * 4) > 0 ? '#ffb34b' : '#ff8848');
            add(icon(product), 191, 193, 1.4);
            b(164, 153, 53, 3, cream);
          } else {
            o(151, 193, 84, 12, rose);
            f(145, 169, 95, 8, wood);
            f(157, 157, 70, 41, '#e85c53', ink, 3);
            b(161, 162, 62, 12, '#fdac45');
            b(160, 180, 64, 4, gold);
            for (let j = 0; j < 8; j++) o(162 + j * 8, 163 + Math.sin(t * 6 + j) * 4, 5, 5, white);
          }
          if (product < 234)
            for (let j = 0; j < 6; j++)
              o(169 + j * 8 + Math.sin(t * 5 + j) * 3, 144 - ((j * 13 + t * 34) % 33), 6, 9, '#fffbeaab');
        }
      } else {
        const textile = product >= 269 && product < 294;
        add(icon(C.recipe(product)[0]), 95, 202, 1.2);
        add(icon(C.recipe(product)[1]), 289, 199);
        for (let j = -1; j <= 1; j++)
          f(
            152 + (stage === 0 ? j * 12 : 0),
            185 + j * 10,
            77,
            10,
            textile ? G.dye[(j + 3) % 8] : toast,
            wood,
          );
        for (let x = 157; x < 229; x += 12) b(x, 174, 2, 28, cream);
        const hand = 179 + Math.sin(t * 2) * 21;
        if (stage === 2) add(icon(product), 191, 202, 1.5);
        if (textile) {
          b(hand, 149 + wave * 2, 2, 38, ink);
          b(hand + 1, 149 + wave * 2, 1, 33, white);
          for (let n = 0; n < 27; n++) b(hand + n * 2, 151 + wave * 2 + Math.sin(n * 0.25) * 7, 3, 2, rose);
        } else if (stage === 0) {
          for (let n = 0; n < 8; n++) b(hand + 4 * n, 175 + wave, 2, 4, ink);
          f(hand - 8, 166 + wave, 44, 10, cream, wood);
        } else push(icon(339), hand, 176 + wave * 2, 1.85, Math.sin(t * 7) * 24);
        paw(hand - 5, 166 + wave);
        paw(223, 166 - wave);
        if (stage > 0) for (let n = 0; n < 5; n++) dot(165 + n * 15, 173 - ((t * 50 + n * 7) % 20), gold);
      }
      if (!node) root.Porch.plus(list, p.neighbors, t, 73, 206, tab === 2 ? 4 : 2);
      return list;
    }
    push(a);
    const night = state.time === 'night',
      dusk = state.time === 'sunset',
      snow = state.season === 'winter',
      beach = z === 2,
      cave = z === 3;
    const sky = cave
      ? ['#302152', '#584086', '#996fc0', '#ffbcb1']
      : night
        ? ['#26205a', '#47357d', '#665195', '#e08dae']
        : dusk
          ? ['#8064ae', '#ed82a3', '#ffac7c', '#ffdc96']
          : ['#66bdea', '#8bd9ee', '#aaeeef', '#fff2ca'];
    const green = cave
      ? '#8876ad'
      : night
        ? '#477482'
        : snow
          ? '#d5eaff'
          : beach
            ? '#ffda98'
            : state.season === 'autumn'
              ? '#deb265'
              : z === 1
                ? '#b3df76'
                : '#98ce6e';
    const foliage = snow
      ? ['#416491', '#719ccc', '#dcedff']
      : cave
        ? ['#423b73', '#655198', '#aca5fc']
        : state.season === 'autumn'
          ? ['#963e53', '#db623f', '#ffb637']
          : state.season === 'spring'
            ? ['#995782', '#ee8da3', '#ffd4d4']
            : ['#266466', '#409c67', '#8bd364'];
    const water =
      night || cave
        ? ['#313777', '#4358a1', '#73b5dc']
        : dusk
          ? ['#66508c', '#b473ac', '#faab94']
          : ['#3187b3', '#49acc7', '#86e2dc'];
    function oval(x, y, rx, ry, c) {
      for (let j = -ry; j <= ry; j += 2) {
        const w = Math.round(rx * Math.sqrt(1 - (j * j) / (ry + 1) ** 2));
        b(x - w, y + j, 2 * w, 2, c);
      }
    }
    for (let j = 0; j < 4; j++) b(0, j * 23, 384, 24, sky[j]);
    for (let j = 0; j < 24; j++) {
      if (night || cave)
        dot(10 + ((j * 127) % 375), 5 + ((j * 47) % 57), j % 3 ? white : gold, j % 5 === 0 ? 2 : 1);
      else {
        let x = ((j * 113 + t * 2) % 440) - 37;
        const y = 12 + (j % 4) * 10;
        b(x, y, 13 + (j % 5) * 5, 2, '#fff6ea96');
        if (j % 4 === 0) o(x + 6, y - 5, 18, 6, '#fff6eac2');
      }
    }
    oval(270, 39, 21, 21, '#ffd4a948');
    oval(270, 39, 16, 16, night ? white : gold);
    if (night) oval(277, 34, 14, 14, sky[1]);
    for (let j = 0; j < 2; j++)
      for (let x = 0; x < 384; x += 5) {
        const h = Math.round(
          10 + Math.sin(x * 0.044 + j) * 8 + Math.cos(x * 0.012 + j) * 12 + Math.cos(x * 0.08) * 3,
        );
        const y = 73 + j * 11 - h;
        b(x, y, 5, 100 - y, j === 0 ? (night ? '#635999' : '#a589b4') : beach ? '#6488a1' : foliage[0]);
      }
    function tree(x, y, r) {
      f(x - 4, y - r * 2, 9, r * 2, wood);
      b(x - 2, y - r, 2, r, toast);
      for (let n = 0; n < 3; n++) {
        const u = x + (n - 1) * r * 0.61,
          v = y - r * (n === 1 ? 2.5 : 1.7),
          w = Math.round(r * 0.82);
        oval(u, v, w, w, foliage[0]);
        oval(u, v - 3, w - 1, w - 3, foliage[1]);
        oval(u - 2, v - w * 0.48, w - 3, Math.round(w * 0.46), foliage[2]);
        b(u - w * 0.5, v, 5, 3, foliage[2]);
        b(u + 2, v + 4, 4, 2, foliage[0]);
      }
    }
    const edge = tab === 1 ? 228 : 99;
    b(0, 89, 384, 191, green);
    b(0, edge, 384, 280 - edge, water[1]);
    for (let n = 0; n < 14; n++) if (!beach || n < 3 || n > 11) tree(4 + n * 29, 95, 8 + ((n * 11) % 8));
    if (night || cave) b(0, 87, 384, edge - 87, '#2b21564a');
    if (cave) {
      for (let j = 0; j < 19; j++) {
        const x = 21 * j;
        f(x - 1, -3, 24, 14 + Math.floor(32 * Math.abs(Math.sin(j * 0.68))), foliage[0], ink, 2);
      }
      for (let n = 0; n < 8; n++) {
        b(226 + n * 8, 42, 8, 65, water[(n % 2) + 1]);
        b(227 + n * 8, 43 + ((t * 52 + n * 7) % 48), 3, 12, white);
        o(220 + n * 9, 95 + Math.sin(t * 5 + n) * 3, 18, 12, '#cdfbff');
      }
      for (let j of [17, 50, 340, 367]) add(icon(128 + (j % 7)), j, 109, 1.4);
    }
    for (let n = 0; n < 4; n++) {
      b(0, edge + n * 3, 384, 2, n === 1 ? white : water[2]);
    }
    for (let j = 0; j < 85; j++) {
      const x = (j * 67 + t * (j % 2 ? 6 : -3) + 390) % 394,
        y = edge + 8 + ((j * 43) % (272 - edge));
      b(x, y, 6 + (j % 4) * 3, 2, j % 4 === 0 ? water[0] : water[2]);
    }
    for (let j = 0; j < 21; j++) {
      const y = edge + 7 + (j * (265 - edge)) / 21;
      b(251 + Math.sin(j * 3 + t) * 17, y, 12 + (j % 5) * 6, 2, j % 2 ? cream : gold);
    }
    if (z === 1)
      for (let n = 0; n < 8; n++) {
        const x = (n * 61) % 378,
          y = edge + 18 + ((n * 29) % (256 - edge));
        oval(x, y, 12, 4, leaf);
        dot(x, y - 4, rose, 4);
      }
    if (tab === 1) {
      for (let j = 0; j < 75; j++) {
        const x = 8 + ((j * 71) % 373),
          y = 100 + ((j * 37) % 124);
        b(x, y, 4, 2, beach ? toast : leaf);
        if (j % 4 === 0 || z === 1) dot(x, y - 2, j % 3 ? white : rose);
      }
      for (let j = 0; j < 29; j++) {
        const y = 170 + Math.sin(j * 0.38) * 15;
        b(j * 14, y, 15, 14, beach ? '#ffe4ac' : '#e9bd84');
        b(j * 14, y + 8, 5, 2, cream);
      }
      if (hidden) {
        oval(194, 157, 91, 45, '#6d64be55');
        for (let j = 0; j < 18; j++) dot(131 + j * 8, 135 + Math.sin(j + t) * 20, white);
      }
      const draw = [];
      for (const [n, [x, y]] of points.entries()) {
        if (nodes[n] === undefined || nodes[n] < 0) {
          b(x - 5, y, 11, 2, leaf);
          continue;
        }
        draw.push([
          y,
          () => {
            oval(x, y, 15, 4, '#4d39495e');
            push(icon(nodes[n]), x, y + 2 * Math.sin(t * 3 + n), 1.32, 0, true);
            dot(x + 10, y - 31, gold, 2);
          },
        ]);
      }
      draw.push(
        [player[1], () => pal(who, ...player, 1.1, step)],
        [
          player[1] + 8,
          () => pal(friend, player[0] + (player[0] < 194 ? 32 : -32), player[1] + 8, 0.85, step),
        ],
      );
      draw.sort(([a], [b]) => a - b).forEach(([, draw]) => draw());
      push(icon(z === 3 ? 143 : 101), 358, 96, 1.1, 0, true);
      dot(365, 74 + Math.sin(t * 4) * 3, gold, 4);
    } else {
      for (let j = 0; j < 3; j++) {
        const x = 64 + j * 55;
        f(x, 143, 11, 56, wood);
        b(x + 2, 158, 3, 39, toast);
      }
      f(-6, 141, 201, 36, wood, ink, 2);
      for (let n = 0; n < 18; n++) {
        f(n * 11 - 2, 137, 12, 34, toast, wood);
        b(n * 11, 139, 8, 3, cream);
        b(n * 11 + 2, 144, 2, 18, '#f1ae67');
        b(n * 11 + 3, 166, 2, 2, ink);
      }
      for (let x of [15, 184]) {
        f(x - 6, 127, 12, 48, wood);
        f(x - 8, 124, 16, 8, cream);
        b(x - 4, 136, 3, 29, toast);
      }
      tree(14, 148, 32);
      pal(who, 141, 159, 1.5);
      pal(friend, 78, 158, 1.33, 0, true);
      const cast = phase === 1 ? progress : phase ? 1 : 0,
        tipX = 151 + 60 * cast,
        tipY = 72 + 32 * cast;
      const front = brush();
      push(front.a);
      const line = (x, y, u, v, c, w = 1) => {
        const n = Math.max(Math.abs(x - u), Math.abs(y - v));
        for (let j = 0; j <= n; j += 1) front.b(x + ((u - x) * j) / n, y + ((v - y) * j) / n, w, w, c);
      };
      const peer = 40 + Math.sin(t * 3) * 2;
      line(67, 148, peer, 99, ink, 3);
      line(67, 148, peer, 99, toast, 1);
      line(peer, 99, 50, 210, white);
      front.f(47, 204, 7, 11, leaf);
      front.b(46, 210, 9, 3, cream);
      front.b(41, 217, 16, 1, white);
      line(156, 146, tipX, tipY, ink, 4);
      line(156, 146, tipX, tipY, gold, 2);
      const x = phase ? tipX + (spot - tipX) * cast : 186,
        y =
          phase === 1
            ? tipY + 86 * cast - 50 * Math.sin(Math.PI * cast)
            : phase
              ? 195 + Math.sin(t * (phase === 3 ? 19 : 4)) * (phase === 3 ? 5 : 2)
              : 125;
      line(tipX, tipY, x, y, '#fff7e1');
      front.f(x - 3, y - 10, 7, 14, rose);
      front.b(x - 2, y - 6, 5, 4, white);
      if (phase >= 2) {
        for (let j = 1; j <= 3; j++) {
          const r = 6 + j * 6 + Math.sin(t * 4) * 3;
          front.b(x - r, y + j * 3, 2 * r, 1, white);
          front.b(x - r, y - j * 3, 2 * r, 1, water[2]);
        }
        if (phase === 3) {
          front.f(x - 3, y - 44, 7, 17, gold);
          front.f(x - 3, y - 24, 7, 7, white);
        }
      }
      if (fish >= 0) push(icon(fish), 224, 168, 2.35, -12, true);
      else
        for (let j = 0; j < 3; j++) {
          const u = 230 + Math.sin(t * 0.7 + j * 31) * 107,
            v = 218 + j * 17;
          oval(u, v, 10, 3, '#22486b78');
          b(u - 14, v - 3, 5, 6, '#22486b78');
        }
      for (let x = 0; x < 130; x += 14) {
        oval(x, 280, 28, 22 + (x % 5), foliage[0]);
        oval(x, 272, 21, 13, foliage[1]);
        dot(x, 263 + (x % 13), x % 3 ? gold : white, 3);
      }
    }
    const fx = brush();
    push(fx.a);
    for (let n = 0; n < 68; n++) {
      const x = (29 + n * 71) % 384,
        y = (n * 47 + t * (state.weather === 'rain' ? 110 : 18)) % 280;
      if (state.weather === 'rain') fx.b(x, y, 1, 7, '#e8faffac');
      else if (state.weather === 'snow') fx.o(x + Math.cos(n + t) * 5, y, 3, 3, white);
      else if (n % 4 === 0 && Math.sin(n + t * 2) > 0) fx.dot(x, 98 + y * 0.6, night ? gold : white, 1);
    }
    if (!node)
      root.Porch.plus(
        list,
        p.neighbors,
        t,
        player[0] + (player[0] < 194 ? 64 : -64),
        player[1] + 6,
        tab === 0 ? 6 : 7,
      );
    return list;
  }
  const api = { icon, thumb, layers, points };
  if (node) module.exports = api;
  else root.TrailArt = api;
})(globalThis);
