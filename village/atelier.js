(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    G = node ? require('./goods.js') : root.VillageGoods,
    P = node ? require('./play.js') : root.VillagePlay;
  const { brush, ink, white, wood, cream, toast, rose, leaf, gold, roofs, walls } = G;
  const tones = [toast, rose, '#53c6a6', '#8783dc', '#da5490'],
    shade = ['#ae5333', '#b33b62', '#248679', '#53447e', '#974770'];
  function furniture(i, r = 0) {
    const { a, b, o, f, dot } = brush(),
      k = i % 20,
      m = Math.floor((i - 100) / 20),
      j = m || ([0, 1, 2, 8, 19].includes(k) ? [1, 3, 2, 4, 1][[0, 1, 2, 8, 19].indexOf(k)] : 0),
      c = tones[j],
      d = shade[j],
      accent = [gold, white, '#dcff86', '#ffd570', '#79ffde'][m];
    const [w, h] = P.size(i, r),
      l = -(w * 14 - 1),
      u = -l,
      wide = 2 * u,
      z = h * 20,
      side = r % 2,
      back = r === 2;
    const legs = () => {
      for (let j of [l + 3, u - 8]) f(j, -10, 6, 10, wood);
    };
    function motif(x, y) {
      if (m === 0) f(x - 3, y - 2, 7, 4, gold, wood);
      if (m === 1) {
        o(x - 4, y - 3, 5, 5, white);
        o(x, y - 3, 5, 5, white);
        b(x - 2, y, 5, 3, white);
        b(x, y + 3, 1, 1, white);
      }
      if (m === 2) {
        o(x - 4, y - 3, 5, 5, leaf);
        o(x + 1, y - 5, 5, 5, accent);
        b(x, y, 2, 4, leaf);
      }
      if (m === 3) {
        o(x - 4, y - 4, 8, 9, gold);
        o(x - 1, y - 5, 7, 8, c);
      }
      if (m === 4) {
        dot(x, y, accent, 4);
        b(x - 1, y - 1, 3, 3, white);
      }
    }
    const bouquet = (y, n) => {
      for (let j = -1; j <= 1; j++) {
        const x = j * 7,
          v = y + Math.abs(j) * 5;
        b(x, v, 2, n, leaf);
        o(x - 4, v + 5, 6, 4, '#60b062');
        dot(x, v, j === 0 ? accent : c, 4);
        dot(x, v, gold, 1);
      }
    };
    switch (k) {
      case 0:
      case 2:
      case 8: {
        legs();
        const top = k === 8 ? -18 : -32 - (m % 3) * 2;
        if (k !== 8) {
          f(l, top, wide, 24, d);
          f(l + 2, top + 2, wide - 4, 18, c, d);
          b(l + 4, top + 3, wide - 9, 2, accent);
        }
        f(l, -14, wide, 11, d);
        f(l, -17, wide, 10, c);
        b(l + 2, -15, wide - 4, 2, cream);
        if (k === 0) {
          for (let x of [l, u - 8]) f(x, -20, 8, 16, c);
          if (!side) {
            b(0, -16, 1, 8, d);
            for (const j of [-1, 1]) {
              f(12 * j - 5, -23, 11, 10, white, d);
              dot(12 * j, -19, c);
            }
          }
        }
        motif(0, k === 8 ? -12 : top + 9);
        break;
      }
      case 1:
        f(l, -z - 11, wide, z + 10, d);
        f(l + 2, -z - 8, wide - 4, z + 2, c);
        f(l + 4, -z - 5, wide - 8, 13, white, cream);
        b(l + 6, -z + 5, wide - 12, 2, '#ffd3b1');
        f(l + 2, -z + 9, wide - 4, z - 12, c, d);
        b(l + 3, -z + 10, wide - 6, 4, cream);
        for (let j = l + 5; j < u - 4; j += 8) b(j, -10, 3, 4, accent);
        motif(0, -17);
        break;
      case 3:
      case 7:
      case 12: {
        legs();
        f(l, -19, wide, 14, wood);
        f(l, -23, wide, 14, c);
        b(l + 2, -21, wide - 4, 3, cream);
        if (k === 3) {
          f(-4, -30, 8, 11, d);
          f(l + 3, -44, wide - 6, 22, ink);
          b(l + 5, -42, wide - 10, 16, '#49648f');
          b(l + 6, -41, wide - 12, 2, '#87ceea');
          for (let j = 0; j < 3; j++) b(l + 7, -37 + j * 3, (wide - 14) / (j + 1), 1, white);
          f(-9, -17, 18, 6, cream);
          motif(1, -32);
        } else if (k === 7) {
          for (let j of [-1, 1]) {
            const x = j * (side ? 5 : 13);
            f(x - 4, -22, 9, 8, white, wood);
            b(x - 3, -21, 7, 2, wood);
          }
          motif(0, -15);
        } else {
          b(-6, -22, 12, 16, white);
          motif(0, -15);
          if (!side) for (let j of [-1, 1]) o(j * 15 - 4, -19, 9, 6, cream);
        }
        break;
      }
      case 4:
      case 9:
      case 14:
      case 15: {
        const top = k === 9 ? -31 : k === 15 ? -38 : -50;
        f(l, top, wide, -top, d);
        f(l + 2, top + 2, wide - 4, -top - 5, c, wood);
        b(l + 1, top, wide - 2, 3, accent);
        if (k === 4)
          for (let y = top + 6; y < -8; y += 13) {
            b(l + 4, y, wide - 8, 11, wood);
            for (let x = l + 5, j = m; x < u - 6; x += 5, j++) {
              b(x, y + (j % 4), 4, 10 - (j % 4), G.dye[j % 8]);
              b(x, y + 5, 4, 1, cream);
            }
          }
        if (k === 9)
          for (let j = 0; j < 3; j++) {
            b(l + 3, -25 + j * 8, wide - 6, 1, d);
            f(-3, -24 + j * 8, 6, 4, gold, wood);
          }
        if (k === 14) {
          b(0, -45, 2, 41, d);
          for (let j of [-1, 1]) dot(j * 4, -21, gold);
        }
        if (k === 15) {
          f(l + 4, -25, wide - 8, 19, ink);
          b(l + 6, -22, wide - 12, 11, wood);
          o(-6, -20, 12, 8, gold);
          for (let j of [-1, 1]) dot(j * (u - 6), -31, white);
        }
        motif(0, top + 7);
        break;
      }
      case 5:
      case 16:
      case 18: {
        if (k === 18) {
          f(-3, -39, 6, 34, wood);
          o(-13, -48, 26, 24, leaf);
          o(-10, -53, 20, 20, '#72b958');
          for (let x of [-6, 0, 7]) dot(x, -38 + (x % 5), c, 3);
        } else if (k === 16) bouquet(-33, 18);
        else
          for (let j = -1; j <= 1; j++) {
            o(j * 7 - 5, -32 + Math.abs(j) * 6, 10, 19, leaf);
            o(j * 7 - 4, -31 + Math.abs(j) * 6, 6, 11, '#94d370');
            dot(j * 7, -29 + Math.abs(j) * 6, c);
          }
        f(-9, -16, 18, 16, c);
        f(-11, -18, 22, 6, d);
        motif(0, -7);
        break;
      }
      case 6:
        f(-8, -6, 16, 6, d);
        f(-2, -34, 5, 31, wood);
        for (let j = 0; j < 7; j++) b(-6 - j, -42 + 2 * j, 12 + 2 * j, 3, c);
        b(-12, -28, 24, 3, gold);
        motif(0, -35);
        break;
      case 10:
        f(-11, -32, 22, 32, c);
        o(-9, -29, 18, 17, white);
        b(-1, -27, 2, 8, wood);
        b(0, -21, 5, 2, ink);
        motif(0, -6);
        break;
      case 11:
        for (let j of [-1, 1]) o(8 * j - 4, -30 - m, 8, 12, c);
        o(-9, -15, 18, 15, d);
        o(-12, -25, 24, 16, c);
        for (let x of [-6, 5]) b(x, -20, 2, 4, ink);
        o(-3, -16, 6, 4, cream);
        motif(0, -6);
        break;
      case 13:
        f(-8, -29, 16, 14, cream);
        f(l, -22, wide, 22, c);
        f(-10, -18, 12, 14, d);
        for (let y = -16; y < -5; y += 3) b(-8, y, 8, 1, white);
        dot(7, -15, gold);
        motif(7, -7);
        break;
      case 17:
        o(-13, -7, 26, 7, cream);
        f(-11, -19, 22, 15, c);
        b(-10, -12, 20, 3, cream);
        o(-11, -21, 22, 7, white);
        for (let j of [-1, 1]) dot(6 * j, -22, rose, 3);
        motif(0, -18);
        break;
      case 19:
        o(-13, -17, 26, 17, d);
        o(-13, -19, 26, 16, c);
        for (let j = -10; j < 12; j += 5) b(j, -4, 2, 4, accent);
        motif(0, -12);
    }
    // Front joinery, side panels and rear board follow the oriented footprint.
    if (back && ![5, 6, 16, 17, 18].includes(k)) {
      f(l, -17, wide, 15, d);
      b(l + 2, -14, wide - 4, 2, c);
      motif(0, -10);
    }
    if (side) f(l, -18, 5, 16, d);
    b(r === 3 || back ? l + 1 : u - 5, -4, 4, 2, accent);
    return r === 3 ? a.map(([x, y, w, h, c]) => [-x - w, y, w, h, c]) : a;
  }
  function facade(shop, house, night = false, snow = false) {
    const { a, b, o, f, dot, add } = brush(),
      [wall, roof, yard] = house,
      c = roofs[shop || roof],
      plaster = walls[shop || wall];
    b(-77, -5, 154, 10, '#766853');
    f(-69, -70, 138, 70, plaster, ink, 3);
    for (let x = -63; x < 64; x += 13) b(x, -60, 3, 56, '#d78b58');
    f(-71, -9, 142, 10, wood, ink, 2);
    f(-17, -41, 34, 41, wood, ink, 2);
    f(-13, -38, 26, 36, toast, wood, 2);
    f(-10, -34, 20, 15, night ? gold : '#a4def2');
    b(0, -34, 2, 15, wood);
    dot(8, -13, gold);
    f(36, -114, 17, 40, toast, ink, 2);
    f(32, -117, 25, 10, cream, ink, 2);
    const roofHeight = [44, 37, 42, 31, 39, 34][shop];
    for (let n = 0; n < roofHeight; n += 3) {
      const w = 76 - Math.round((roofHeight - n) * (shop === 2 ? 1 : 0.53));
      b(-w - 3, -61 - roofHeight + n, w * 2 + 6, 9, ink);
    }
    for (let n = 0; n < roofHeight; n += 3) {
      const w = 76 - Math.round((roofHeight - n) * (shop === 2 ? 1 : 0.53)),
        y = -59 - roofHeight + n;
      b(-w, y, w * 2, 4, c);
      if (n % 9 === 0) {
        b(-w, y, w * 2, 2, '#ffffff65');
        for (let j = -w + 5 + (n % 2) * 5; j < w - 5; j += 13) b(j, y, 2, 3, '#45244955');
      }
      if (snow && n < 7) {
        b(-w, y, w * 2, 4, white);
        if (n === 6) for (let j = -w + 2; j < w - 4; j += 9) b(j, y, 6, 3, white);
      }
      if (n % 9 === 6) b(-w, y + 2, w * 2, 1, '#4524496b');
    }
    for (let j of [-1, 1]) {
      const x = j * 43;
      f(x - 19, -45, 38, 31, wood, ink, 2);
      f(x - 16, -43, 32, 26, night ? '#ffbe46' : '#81c7dc', cream, 2);
      b(x - 13, -40, 26, 6, night ? white : '#bbf5ea');
      b(x - 1, -42, 3, 25, wood);
      b(x - 14, -32, 28, 3, wood);
      f(x - 21, -17, 42, 7, toast);
      for (let d = -14; d <= 14; d += 7) {
        o(x + d - 4, -21, 9, 6, leaf);
        dot(x + d, -21, d % 2 ? rose : white);
      }
    }
    for (let n = 0; n < 15; n++) {
      const x = n * 10 - 75;
      b(x, -58, 10, 10, n % 2 ? white : c);
      o(x, -52, 10, 8, n % 2 ? cream : c);
    }
    if (shop === 0) {
      for (let n = 0; n < 16; n++) {
        b(-32 + 2 * n, -62 - 3 * n, 64 - 4 * n, 4, wood);
        b(-30 + 2 * n, -62 - 3 * n, 60 - 4 * n, 3, plaster);
      }
      for (let j of [-1, 1])
        for (let n = 0; n < 16; n++) b(j * (32 - 2 * n) - 3, -63 - 3 * n, 7, 5, snow ? white : ink);
    }
    if (shop === 4)
      for (let j = 0; j < 12; j++) {
        o(-74 + 12 * j, -66, 15, 10, leaf);
        dot(-68 + 12 * j, -66, j % 2 ? rose : white, 4);
      }
    if (shop === 5)
      for (let j of [-1, 1]) {
        f(j * 54 - 7, -88, 14, 20, cream);
        o(j * 54 - 5, -86, 10, 15, toast);
        for (let n = 0; n < 3; n++) b(j * 54 - 3, -84 + n * 4, 6, 2, cream);
      }
    if (shop === 1)
      for (const j of [-1, 1])
        for (let n = 0; n < 4; n++) {
          const u = j * (27 + 9 * n);
          b(u - 4, -79 + n, 8, 7, G.dye[n]);
          b(u - 2, -73 + n, 4, 3, G.dye[n]);
        }
    f(-21, -100, 42, 38, cream, ink, 3);
    b(-17, -96, 34, 3, white);
    if (shop === 1) add(G.outfit([4, 0, 0, 0, 0, 0], 1), 0, -44);
    else if (shop) add(furniture([0, 0, 102, 113, 116, 117][shop]), 0, -66, 0.88);
    else {
      for (const j of [-1, 1]) o(j * 6 - 8, -91, 16, 14, c);
      for (let j = 0; j < 10; j++) b(-11 + j, -79 + j, 23 - 2 * j, 1, c);
    }
    for (const j of [-1, 1]) {
      const kind = shop ? [0, 13, 8, 11, 16, 17][shop] : [5, 16, 11, 6, 18, 19][yard];
      add(furniture(100 + kind + 20 * (shop % 5)), j * 77, 6, 1.1);
    }
    return a;
  }
  const api = { furniture, facade };
  if (node) module.exports = api;
  else root.VillageAtelier = api;
})(globalThis);
