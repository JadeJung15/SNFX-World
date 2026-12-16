(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    G = node ? require('./goods.js') : root.VillageGoods,
    A = node ? require('./atelier.js') : root.VillageAtelier,
    P = node ? require('./play.js') : root.VillagePlay,
    pet = node ? require('../pet/pet.js') : root.Pet;
  const { brush, ink, white, wood, cream, toast, rose, leaf, gold, roofs, walls } = G;
  const W = 384,
    H = 280,
    xy = (n) => [27 + (n % 12) * 30, 121 + Math.floor(n / 12) * 24],
    cell = (x, y) =>
      x >= 12 && x < 372 && y >= 100 && y < 268
        ? Math.floor((y - 100) / 24) * 12 + Math.floor((x - 12) / 30)
        : -1;
  function buddy(i, row, t = 0, step = 0, tea = false, sleep = false) {
    const { a, b, o, f, add } = brush(),
      fur = ['#ff9952', '#8a86c6', white, '#d98f51'][i];
    for (const j of [-1, 1]) f(j * 5 - 4, -6 + Math.min(0, Math.round(step * j * 4)), 9, 7, white);
    f(-10, -17, 21, 14, fur);
    b(-6, -13, 12, 8, white);
    for (let j of [-1, 1]) f(j * 9 - 3, -11 + Math.round(step * j * 2), 7, 7, white);
    f(-11, -17, 23, 7, [rose, gold, leaf, '#5277ad'][i]);
    a.push({ face: i, shut: sleep || (t + i * 0.36) % 4 > 3.84 });
    add(G.outfit(row, i, { step }));
    if (tea) {
      const y = -9 + Math.round(Math.sin(t * 3) * 2);
      f(7, y, 6, 6, cream);
      f(-4, y - 2, 13, 10, white);
      b(-3, y - 1, 11, 2, wood);
      b(1, y + 3, 3, 2, rose);
      for (let j = 0; j < 3; j++) b(2 + Math.sin(t * 3 + j) * 2, y - 6 - 3 * j, 3, 2, white);
    }
    return a;
  }
  function batch(job, stage) {
    const { a, b, o, f, dot } = brush();
    if (job === 0) {
      f(-18, -10, 36, 10, toast);
      b(-16, -10, 32, 3, wood);
      for (let n = -1; n <= 1; n++) {
        const x = n * 10,
          y = -11 - stage * 6 + 2 * Math.abs(n);
        b(x - 1, y, 2, -8 - y, leaf);
        o(x - 6, y - 2, 6, 4, '#79c95e');
        o(x + 1, y - 4, 6, 4, leaf);
        if (stage === 2) {
          o(x - 3, y + 1, 8, 7, '#e83857');
          b(x - 1, y + 8, 4, 2, rose);
          b(x - 1, y + 3, 1, 2, cream);
          b(x + 2, y + 4, 1, 2, cream);
        }
      }
    } else if (job === 1) {
      for (let j = -2; j <= 2; j++) {
        const y = -28 + 4 * Math.abs(j);
        for (let n = 0; n < 6; n++) b(j * n, -4 - n * 3, 2, 5, leaf);
        dot(6 * j, y, [rose, white, gold, white, rose][j + 2], 5);
        dot(6 * j, y, gold, 2);
      }
      if (stage > 0) for (let n = 0; n < 6; n++) b(n * 2 - 12, n * 3 - 17, 24 - 4 * n, 3, cream);
      if (stage > 1) for (let j of [-1, 1]) o(5 * j - 5, -10, 10, 6, rose);
    } else {
      o(-19, -8, 38, 8, wood);
      o(-19, -10, 38, 8, white);
      for (let j = -1; j <= 1; j++) {
        const x = j * 10,
          y = -18 + Math.abs(j) * 5;
        f(x - 6, y, 13, 10, stage > 1 ? toast : cream, wood);
        o(x - 6, y - 3, 13, 9, stage > 1 ? gold : white);
        for (let n = 0; n < 3; n++) b(x - 4 + n * 3, y + (n % 2), 2, 2, wood);
      }
      if (stage === 2)
        for (let j of [-1, 1]) {
          b(j * 7, -31, 2, 7, white);
          b(j * 7 - 2, -35, 2, 5, white);
        }
    }
    return a;
  }
  function merchant(k, t) {
    const { a, b, f, o, dot } = brush(),
      c = ['#f2b672', '#bea292', white, '#7eceb1', '#ca8050'][k];
    for (let j of [-1, 1]) {
      const x = j * 14;
      o(x - 6, -38, 13, 15, ink);
      o(x - 4, -36, 9, 11, k === 2 ? ink : c);
      if (k === 0) {
        b(x - 2, -47, 4, 12, wood);
        b(x - 5, -44, 10, 3, wood);
      }
    }
    f(-11, -18, 23, 17, roofs[k + 1]);
    o(-19, -32, 39, 25, ink);
    o(-17, -30, 35, 22, c);
    for (let j of [-1, 1]) {
      if (k === 1 || k === 2) o(j * 9 - 6, -25, 12, 11, k === 1 ? '#785160' : ink);
      b(j * 8 - 2, -23, 4, 5, ink);
      b(j * 8 - 1, -23, 2, t % 3 > 2.7 ? 0 : 2, white);
      b(j * 12 - 2, -16, 5, 2, rose);
      o(j * 13 - 4, -10 + Math.sin(t * 3 + j) * 3, 9, 8, c);
    }
    o(-5, -18, 11, 7, k === 3 ? gold : cream);
    o(-2, -18, 5, 4, k === 3 ? toast : ink);
    if (k === 4) {
      for (let j = -1; j <= 1; j++) o(j * 7 - 6, -40, 13, 12, white);
    } else dot(10, -31, k === 3 ? rose : gold, 4);
    return a;
  }
  const brighten = ['#ffd08e', '#ec9f7a', '#c39372', '#a986ae', '#dfa276', '#acb4b4'];
  function scene({
    p,
    state = {},
    k = 0,
    who = 0,
    friend = -1,
    player = xy(P.start),
    move = 0,
    rest = null,
    tea = false,
    edit = false,
    piece = null,
    valid = false,
    shop = -1,
    item = 0,
    pose = null,
    job = -1,
    stage = 0,
    t = 0,
  }) {
    const layers = [],
      layer = (art, x = 0, y = 0, scale = 1, angle = 0, animate = false) =>
        layers.push({ art, x: Math.round(x), y: Math.round(y), scale, angle, animate });
    const { a, b, o, f, dot, add } = brush();
    layer(a);
    const [wall, floor, windowStyle, door, light] =
        shop === -1 ? p.skin[k] : [(shop + 2) % 6, shop % 6, shop % 4, shop % 4, shop % 4],
      night = state.time === 'night',
      sky = night ? '#46437c' : state.time === 'sunset' ? '#ffb07c' : '#8fdcec',
      plant =
        { spring: '#ff91a1', summer: '#6ac65d', autumn: '#ee803f', winter: '#e2f8ff' }[state.season] || leaf,
      trim = roofs[shop + 1] || leaf;
    b(0, 0, W, H, ink);
    b(5, 6, 374, 100, walls[wall]);
    b(6, 103, 372, 169, brighten[floor]);
    for (let x = 7; x < 378; x += 12) {
      b(x, 9, 3, 80, cream);
      if ((x - 7) % 24 === 0) for (let y = 22; y < 70; y += 21) dot(x + 7, y, white);
    }
    for (let y = 103; y < 272; y += 12) {
      b(6, y, 372, 1, '#94535366');
      for (let x = 7 + (y % 24) * 2; x < 375; x += 48) {
        b(x, y, 1, 12, '#99523c77');
        b(x + 2, y + 1, Math.min(40, 374 - x), 1, '#ffe2ad99');
        b(x + 3, y + 6, Math.min(22, 374 - x), 2, '#99523c1a');
      }
    }
    f(5, 77, 374, 27, wood, ink, 2);
    for (let x = 9; x < 374; x += 12) b(x, 81, 10, 17, toast);
    b(8, 8, 368, 6, wood);
    b(8, 14, 368, 2, toast);
    for (let x of [9, 365]) f(x, 6, 10, 97, toast, wood, 2);
    for (let x of [61, 316]) {
      const w = windowStyle === 1 ? 39 : 33;
      f(x - w, 19, 2 * w, 56, cream, wood, 2);
      b(x - w + 5, 24, 2 * w - 10, 45, sky);
      o(x + 7, 28, 10, 10, night ? white : gold);
      if (night) o(x + 5, 26, 8, 10, sky);
      for (let j = -2; j <= 2; j++) {
        let y = 47 + Math.round(Math.sin(j * 5 + x) * 6);
        b(x + j * 10 - 1, 54, 3, 13, wood);
        o(x + j * 10 - 7, y, 15, 13, leaf);
        o(x + j * 10 - 7, y - 3, 14, 12, plant);
      }
      b(x - w + 5, 62, 2 * w - 10, 7, state.season === 'winter' ? white : '#92bf58');
      for (let n = 0; n < 22; n++) {
        const u = x - 25 + ((n * 31) % 50),
          v = 26 + ((n * 7 + t * (state.weather === 'rain' ? 59 : 10)) % 39);
        if (state.weather === 'snow') b(u, v, 2, 2, white);
        else if (state.weather === 'rain') b(u, v, 1, 4, '#d6efff');
        else if (night && n % 5 === 1) b(u, 28 + n, 2, 2, white);
      }
      for (let j = 0; j <= windowStyle; j++)
        b(x - w + 4 + ((j + 1) * (2 * w - 9)) / (windowStyle + 2), 22, 3, 50, cream);
      b(x - w + 2, 44, 2 * w - 4, 3, cream);
      f(x - w - 4, 72, 2 * w + 8, 6, toast, wood);
      for (let j of [-1, 1]) {
        const u = x + j * (w - 2);
        b(u - 4, 20, 9, 50, trim);
        b(u - 1, 21, 2, 47, white);
        b(u - 6, 51, 14, 4, gold);
      }
      for (let j = -3; j <= 3; j++) o(x + j * 10 - 5, 18, 11, 9, trim);
    }
    f(163, 23, 58, 80, wood, ink, 2);
    f(167, 26, 50, 77, roofs[door], cream, 2);
    for (let x = 173; x < 215; x += 10) b(x, 30, 2, 68, '#572f523d');
    f(178, 33, 28, 27, sky, cream, 3);
    b(191, 34, 3, 25, cream);
    b(179, 46, 26, 3, cream);
    dot(207, 75, gold, 3);
    for (let x of [130, 253]) {
      b(x, 8, 2, 22, ink);
      o(x - 18, 23, 36, 35, '#ffdc7177');
      o(x - 8, 26, 17, 19, light === 3 ? '#88728c' : white);
      for (let n = 0; n < 6; n++) b(x - 6 - n, 23 + n * 2, 13 + 2 * n, 3, roofs[light + 1]);
      b(x - 11, 35, 23, 2, gold);
      for (let j = 0; j < 4; j++) {
        b(x - 12 + j * 6, 62 - (j % 3) * 3, 5, 11 + (j % 3) * 3, G.dye[j + (wall % 3)]);
        b(x - 11 + j * 6, 67, 4, 1, white);
      }
      f(x - 19, 72, 39, 5, toast, wood);
    }
    for (let n = 1; n < 18; n++) {
      let x = n * 20,
        y = 10 + Math.sin((n / 18) * Math.PI) * 6;
      b(x, y, 1, 5, ink);
      o(x - 2, y + 4, 6, 5, Math.sin(n + t * 3) > 0 ? gold : white);
    }
    const rug = shop === -1 ? ['#d66168', '#7168a5', '#429884', '#b56556', '#5688ad'][k] : trim;
    o(94, 146, 196, 91, wood);
    o(94, 143, 196, 91, rug);
    for (let pad of [5, 9]) {
      b(94 + pad, 143 + pad, 196 - 2 * pad, 2, cream);
      b(94 + pad, 232 - pad, 196 - 2 * pad, 2, cream);
      for (let u of [94 + pad, 288 - pad]) b(u, 143 + pad, 2, 91 - 2 * pad, cream);
    }
    for (let j = 0; j < 8; j++) for (let v of [161, 216]) dot(114 + 22 * j, v, cream);
    for (let j = -5; j <= 5; j++)
      b(192 - 3 * (6 - Math.abs(j)), 188 + j * 4, 6 * (6 - Math.abs(j)), 4, cream);
    dot(192, 190, gold, 5);
    f(158, 258, 68, 15, toast, wood);
    for (let j = 0; j < 5; j++) b(183 + j * 2, 262 + j, 18 - 4 * j, 2, white);
    const pal = (id, x, y, scale = 1, step = 0, sip = false, sleep = false, row = p.look[id]) =>
      layer(
        buddy(id, row, t, step, sip, sleep),
        x,
        y + Math.sin(2 * t + id) * 1.1,
        scale,
        sleep ? -85 : 0,
        true,
      );
    if (night) b(6, 6, 372, 266, light === 3 ? '#35266975' : '#622f6030');
    if (shop >= 0 || pose || job >= 0) {
      const k = Math.max(0, shop);
      for (let j of [-1, 1]) {
        const x = 192 + j * 135;
        add(A.furniture(104 + k * 20), x, 115, 1.25);
        add(A.furniture(105 + k * 20), x + 40 * j, 130);
        add(A.furniture(109 + k * 20), x, 217, 1.45);
        for (let n of [-1, 1]) {
          const u = x + n * 17;
          if (k === 0) add(G.outfit([2 + (n + 1) * 3 + (j + 1), 0, 0, 0, 0, 0], 0), u, 209);
          else add(A.furniture([0, 2, 11, 16, 17][k] + 100 + (2 + n + j) * 20), u, 172);
        }
      }
      if (pose) {
        pal(who, 192, 245, 3.65, Math.sin(t * 4), false, false, pose);
        return layers;
      }
      if (job >= 0) {
        pal(who, 156, 184, 1.55, Math.sin(t * 3));
        add(A.furniture(112 + 20 * job), 238, 206, 1.8);
        layer(batch(job, stage), 238, 166, 1.25, 0, true);
        return layers;
      }
      add(merchant(k, t), 192, 123, 1.55);
      f(130, 122, 124, 34, toast, ink, 2);
      f(125, 117, 134, 12, cream, wood, 2);
      for (let n = -2; n <= 2; n++) dot(192 + n * 22, 140, n % 2 ? trim : gold, 4);
      const other = (who + (k % 3) + 1) % 4;
      pal(other, 59 + Math.sin(t * 0.9) * 27, 244, 1.25, Math.sin(t * 4));
      if (item < 84) {
        const row = p.look[who].slice();
        row[Math.floor(item / 14)] = (item % 14) + 1;
        pal(who, 192, 253, 1.88, 0, false, false, row);
      } else {
        pal(who, 118, 243, 1.34);
        layer(A.furniture(item), 222, 244, 1.53, 0, true);
      }
      return layers;
    }
    if (edit)
      for (let n = 0; n < 84; n++) {
        const [x, y] = xy(n);
        b(x - 14, y - 20, 29, 23, n === P.start || n === P.start + 1 ? '#ff636b99' : '#fff6dc40');
      }
    const list = [];
    for (const obj of p.rooms[k]) {
      if (edit && piece?.[0] === obj[0]) continue;
      const [id, u, v, r] = obj,
        [w, h] = P.size(id, r),
        x = 12 + 30 * u + 15 * w,
        y = 99 + 24 * (v + h);
      list.push([
        y,
        () => {
          layer([[1 - 14 * w, -6, 28 * w, 8, '#69344859']], x, y);
          layer(A.furniture(id, r), x, y);
        },
      ]);
      if (!edit && rest === id) {
        const bed = id % 20 === 1,
          desk = id % 20 === 3;
        list.push([
          y + 1,
          () => {
            pal(
              who,
              x + (bed ? 13 : desk ? -18 : friend >= 0 && w === 2 ? -13 : 0),
              y - (bed ? 15 : desk ? -11 : 7),
              0.83,
              0,
              tea,
              bed,
            );
            if (bed)
              layer(
                [
                  [-16, -12, 32, 10, cream],
                  [-16, -12, 32, 3, white],
                  [16, -33, 6, 2, white],
                  [20, -37, 6, 2, white],
                ],
                x,
                y,
              );
            if (desk) layer([[0, -39, 6, 4, t % 1 > 0.5 ? gold : white]], x, y);
            if (friend >= 0 && id % 20 === 0) pal(friend, x + 14, y - 7, 0.77, 0, tea);
          },
        ]);
      }
    }
    if (!edit && rest === null) list.push([player[1], () => pal(who, ...player, 1, move, tea)]);
    if (!edit && friend >= 0 && !(rest !== null && rest % 20 === 0)) {
      const n = player[0] > 193 ? P.start : P.start + 1;
      list.push([270, () => pal(friend, ...xy(n), 0.93, 0, tea)]);
    }
    list.sort(([a], [b]) => a - b).forEach(([, draw]) => draw());
    if (edit && piece) {
      const [id, u, v, r] = piece,
        [w, h] = P.size(id, r),
        x = 12 + 30 * u + 15 * w,
        y = 99 + 24 * (v + h);
      layer(A.furniture(id, r), x, y);
      layer(
        [
          [-w * 15, -h * 24, w * 30, h * 24, valid ? '#6cffae7a' : '#ff2b4b88'],
          [-w * 15, -2, w * 30, 3, valid ? '#15744f' : '#ac153d'],
        ],
        x,
        y,
      );
    }
    return layers;
  }
  function draw(g, layers) {
    for (const { art, x, y, scale, angle } of layers) {
      g.save();
      g.translate(x, y);
      g.rotate((angle * Math.PI) / 180);
      g.scale(scale, scale);
      g.imageSmoothingEnabled = false;
      for (const entry of art)
        if (entry.face !== undefined) {
          const img = VillageArt.head(pet.buddies[entry.face], entry.shut);
          if (img) g.drawImage(img, -Math.floor(img.width / 2), entry.face === 2 ? -48 : -40);
        } else {
          const [u, v, w, h, c] = entry;
          g.fillStyle = c;
          g.fillRect(u, v, w, h);
        }
      g.restore();
    }
  }
  function exportArt(layers, width = W, height = H) {
    let xml =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
      width * 3 +
      '" height="' +
      height * 3 +
      '" viewBox="0 0 ' +
      width +
      ' ' +
      height +
      '" shape-rendering="crispEdges"><style>@media(prefers-reduced-motion:no-preference){.b{animation:b 3s steps(4) infinite}@keyframes b{50%{transform:translateY(-1px)}}}</style>';
    for (const { art, x, y, scale, angle, animate } of layers) {
      xml +=
        '<g transform="translate(' +
        x +
        ' ' +
        y +
        ') rotate(' +
        angle +
        ') scale(' +
        scale +
        ')"><g class="' +
        (animate ? 'b' : 'static') +
        '">';
      for (const entry of art)
        if (entry.face !== undefined) {
          const rabbit = entry.face === 2;
          let face = pet.icon(pet.buddies[entry.face]);
          if (entry.shut)
            face = face
              .replace('class="look"', 'opacity="0"')
              .replace('class="blink" opacity="0"', 'opacity="1"');
          xml += face.replace(
            '<svg ',
            '<svg x="-22" y="' + (rabbit ? -48 : -40) + '" width="44" height="' + (rabbit ? 39 : 33) + '" ',
          );
        } else xml += G.svg([entry]);
      xml += '</g></g>';
    }
    return xml + '</svg>';
  }
  const api = { scene, draw, exportArt, W, H, cell, xy, buddy };
  if (node) module.exports = api;
  else root.VillageInterior = api;
})(globalThis);
