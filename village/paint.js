// Pixel scenery. Cache terrain once per season and draw tall objects in foot order.
(function (root) {
  'use strict';
  const T = Town;
  const palettes = {
    spring: [
      '#aae17b',
      '#9ad572',
      '#d5ed88',
      '#61b764',
      '#368560',
      '#407861',
      '#ed7e99',
      '#ffabb5',
      '#ffd2c9',
      '#fff1c9',
    ],
    summer: [
      '#8fda6e',
      '#7dca63',
      '#beea77',
      '#58b16b',
      '#2f805a',
      '#286f58',
      '#48aa62',
      '#7dd356',
      '#b7e654',
      '#fffbc0',
    ],
    autumn: [
      '#eac065',
      '#e3ae56',
      '#fbe185',
      '#ca813e',
      '#964e42',
      '#87483f',
      '#cc5337',
      '#ed8032',
      '#ffb843',
      '#ffe081',
    ],
    winter: [
      '#def1ff',
      '#cbe6fb',
      '#fffefe',
      '#93c8e1',
      '#507fac',
      '#39698f',
      '#75acc7',
      '#b7dafa',
      '#e9fbff',
      '#ffffff',
    ],
  };
  const ink = '#51344b',
    bark = '#804657',
    wood = '#ba7050',
    peach = '#edac6a',
    cream = '#fff0bd',
    white = '#fffced',
    rose = '#ef5268',
    berry = '#ad3152',
    grass = '#27985a',
    leaf = '#9ddb5b',
    ocean = '#3889ad';
  const pi = Math.PI * 2,
    round = Math.round;
  function surface(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    return ctx;
  }
  let g, pal, winter, growth, scene;
  function box(x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(round(x), round(y), round(w), round(h));
  }
  function line(x, y, X, Y, c, n = 1) {
    const len = Math.max(Math.abs(X - x), Math.abs(Y - y), 1);
    for (let i = 0; i <= len; i++) box(x + ((X - x) * i) / len, y + ((Y - y) * i) / len, n, n, c);
  }
  function oval(x, y, rx, ry, c) {
    for (let j = -ry; j <= ry; j++) {
      const w = round(rx * Math.sqrt(1 - (j / (ry + 0.25)) ** 2));
      box(x - w, y + j, 2 * w + 1, 1, c);
    }
  }
  function cut(x, y, w, h, c, k = 3) {
    box(x + k, y, w - 2 * k, h, c);
    box(x, y + k, w, h - 2 * k, c);
    for (let j = 1; j < k; j++) box(x + k - j, y + j, w - 2 * (k - j), h - 2 * j, c);
  }
  function frame(x, y, w, h, c, edge = ink, n = 2) {
    cut(x, y, w, h, edge);
    cut(x + n, y + n, w - 2 * n, h - 2 * n, c, 2);
  }
  function star(x, y, c, s = 2) {
    box(x - s, y, s * 2 + 1, 1, c);
    box(x, y - s, 1, s * 2 + 1, c);
  }
  function shade(x, y, w, h) {
    oval(x, y, w, h, '#42305338');
  }
  function flower(x, y, c, k = 1) {
    box(x, y, k, 5 * k, '#389052');
    box(x - k * 2, y + 2 * k, k * 2, k, '#4cab55');
    box(x + k, y + k, k * 2, k, '#5fbb49');
    box(x - k, y - k, k * 3, k * 3, '#b95663');
    box(x - k * 2, y - k, k * 5, k * 2, c);
    box(x - k, y - k * 2, k * 2, k * 4, c);
    box(x - k, y - k, 2 * k, 2 * k, '#ffd555');
    box(x - k, y - k, k, k, white);
  }
  function water(x, y, w, h, light = false) {
    box(x, y, w, h, light ? '#62dced' : '#4dbedb');
    box(x, y, w, 5, '#3388ac');
    box(x, y + 5, w, 4, '#2eaac6');
    box(x, y + h - 4, w, 4, '#78e4eb');
    box(x + 1, y, 3, h, '#2489af77');
    box(x + w - 4, y, 3, h, '#97f3e4');
  }
  function cobbles(x, y, w, h, rng, isStone = false) {
    const colors = isStone
      ? ['#e0ae85', '#e9b991', '#f5cfa4', '#ffdeae', '#fbd5a6']
      : ['#e6ad68', '#f4c681', '#f9d28d', '#ffe19b', '#f8d89a'];
    box(x, y, w, h, colors[1]);
    for (let j = 0; j < h - 5; j += 8)
      for (let i = j % 16 === 0 ? 1 : 7; i < w - 10; i += 12) {
        if (rng() < 0.25 && !isStone) continue;
        const t = x + i,
          u = y + j;
        cut(t, u, 11, 8, colors[0], 1);
        cut(t, u, 11, 7, colors[2 + Math.floor(rng() * 3)], 1);
        box(t + 1, u, 6, 1, '#ffedbf');
      }
  }
  function bridge(cx, cy) {
    const x = cx - 42;
    box(x, cy - 22, 84, 51, '#534158');
    for (let j = 0; j < 12; j++) {
      box(x + 7 * j, cy - 22, 6, 45, wood);
      box(x + 7 * j, cy - 21, 5, 43, peach);
      box(x + 7 * j + 1, cy - 20, 1, 39, '#ffcf86');
      box(x + 7 * j + 3, cy + ((j * 7) % 22) - 18, 1, 11, wood);
    }
    for (const y of [cy - 23, cy + 23]) {
      box(x, y - 10, 84, 7, ink);
      box(x, y - 9, 84, 4, wood);
      box(x, y - 9, 84, 2, cream);
      for (let i = 0; i < 5; i++) {
        const a = x + i * 20;
        frame(a - 2, y - 14, 8, 17, wood, ink, 1);
        box(a - 1, y - 12, 6, 4, peach);
        box(a, y - 13, 4, 2, cream);
      }
    }
  }
  function fence(x, y, w) {
    for (const j of [-12, -5]) {
      box(x, y + j, w, 5, bark);
      box(x, y + j, w, 3, '#ecac73');
      box(x, y + j, w, 1, cream);
    }
    for (let a = x; a < x + w; a += 16) {
      frame(a, y - 16, 7, 18, peach, bark, 1);
      box(a + 1, y - 15, 5, 4, cream);
      box(a + 2, y - 7, 2, 2, wood);
    }
  }
  function terrain(season) {
    const c = surface(T.W, T.H);
    const paths = [...T.roads, [979, 432, 1160, 432]];
    g = c;
    const rng = Pet.studio.random(9920);
    box(0, 0, T.W, T.H, pal[0]);
    for (let i = 0; i < 16000; i++) {
      const x = rng() * T.west,
        y = rng() * T.H;
      if (i < 1100) {
        cut(x, y, 12 + round(rng() * 42), 6 + round(rng() * 12), pal[1], 3);
        continue;
      }
      const color = i % 3 ? pal[1] : pal[2];
      box(x, y, 2 + round(rng() * 4), 2, color);
      if (i % 5 === 0) {
        box(x - 3, y + 3, 2, 2, color);
        box(x + 3, y - 2, 1, 2, color);
      }
    }
    // Raised observatory, stone-faced retaining wall and steps.
    cut(64, 53, 251, 138, '#73556c', 8);
    cut(66, 55, 247, 133, '#c58e78', 7);
    for (let x = 69; x < 304; x += 11) {
      box(x, 160, 8, 25, '#b77f73');
      box(x, 173, 4, 7, '#e9b386');
    }
    cut(63, 38, 251, 129, pal[4], 7);
    cut(65, 35, 248, 128, pal[2], 8);
    cut(67, 39, 244, 120, pal[1], 6);
    for (const [x, y, a, b] of paths) {
      const w = a - x + 34,
        h = b - y + 34;
      box(x - 19, y - 19, w + 4, h + 4, '#ba934c');
      box(x - 18, y - 18, w + 2, h + 2, '#ffde98');
    }
    for (const [x, y, a, b] of paths) {
      if (growth.level < 3) box(x - 17, y - 17, a - x + 34, b - y + 34, '#f4cd8d');
      else cobbles(x - 17, y - 17, a - x + 34, b - y + 34, rng);
    }
    for (let i = 0; i < 5; i++) {
      box(168, 164 + i * 6, 43, 6, '#af8074');
      box(168, 164 + i * 6, 43, 4, '#f9cda1');
      box(169, 164 + i * 6, 41, 1, white);
    }
    // Plaza, ring of inset flagstones, ornamental sunburst.
    for (const [r, col] of [
      [95, '#c58658'],
      [93, cream],
      [89, '#d79e75'],
      [85, '#ffdfae'],
      [81, '#eabe91'],
    ])
      oval(576, 414, r, round(r * 0.86), col);
    g.save();
    g.beginPath();
    g.ellipse(576, 414, 81, 69, 0, 0, pi);
    g.clip();
    cobbles(493, 342, 170, 146, rng, true);
    g.restore();
    for (let i = 0; i < 32; i++) {
      const a = (i * pi) / 32;
      if (growth.level >= 9) {
        const u = 576 + 89 * Math.cos(a),
          v = 414 + 76 * Math.sin(a);
        oval(u, v, 4, 4, bark);
        star(u, v, i % 2 ? '#ffda54' : white, 3);
      } else box(574 + 89 * Math.cos(a), 412 + 76 * Math.sin(a), 4, 4, '#de9765');
    }
    for (const [x, y, w, h] of T.beds) {
      frame(x - 2, y - 2, w + 4, h + 4, wood, bark);
      cut(x, y - 2, w, h, pal[4], 2);
      cut(x + 1, y - 3, w - 2, h - 3, pal[3], 2);
      for (let j = 1; j < h - 2; j += growth.level >= 2 ? 7 : 15)
        for (let i = 3; i < w; i += growth.level >= 2 ? 8 : 18)
          flower(
            x + i,
            y + j - 1,
            [white, '#ff7398', '#ff4e6b', '#ffcc3d'][Math.floor(rng() * 4)],
            j % 2 ? 2 : 1,
          );
    }
    if (season === 'summer') {
      cut(842, 367, 190, 44, '#e6a358', 7);
      cut(844, 367, 186, 42, '#ffe398', 6);
      for (let j = 0; j < 45; j++)
        box(851 + ((j * 19) % 168), 383 + (j % 23), 3, 1, j % 3 ? '#dfad64' : cream);
      for (const [x, y] of [
        [878, 390],
        [927, 392],
        [979, 389],
      ]) {
        star(x, y, rose, 3);
        box(x + 12, y + 5, 5, 3, white);
        box(x + 13, y + 4, 3, 2, peach);
      }
    }
    for (const b of T.water) cut(b.x - 5, b.y - 5, b.w + 10, b.h + 10, '#ac714d', 4);
    for (const b of T.water) water(b.x, b.y, b.w, b.h);
    for (let y = 4; y < T.H; y += 5) {
      box(761, y, 5, 4, pal[4]);
      box(763, y, 4, 1, pal[2]);
      if (y < 270 || y > 380) box(824, y, 4, 2, pal[3]);
    }
    for (const y of T.bridges) bridge(795, y);
    for (const [x, y] of [
      [853, 327],
      [989, 353],
      [1008, 298],
      [912, 312],
      [107, 541],
      [174, 588],
      [124, 603],
      [769, 142],
      [807, 657],
    ]) {
      oval(x, y, 9, 5, '#1d858c');
      oval(x, y - 1, 8, 4, '#79c754');
      box(x, y, 7, 2, '#49b6c4');
      flower(x - 2, y - 5, '#ffa1b9', 2);
    }
    for (let j = 0; j < 410; j++) {
      const x = round(rng() * T.west),
        y = round(rng() * 755);
      if (
        !T.free(x, y) ||
        T.roads.some(([u, v, a, b]) => x >= u - 23 && x <= a + 23 && y >= v - 23 && y <= b + 23) ||
        Math.hypot(x - 576, y - 414) < 104
      )
        continue;
      for (let i = 0; i < 4; i++)
        flower(x + round(rng() * 17), y + round(rng() * 9), [white, '#ffef77', '#ff7f94', '#a994f2'][j % 4]);
    }
    for (const f of T.fences) fence(...f);
    for (const [x, y] of T.benches) {
      shade(x, y, 20, 5);
      for (let i of [x - 14, x + 9]) box(i, y - 18, 4, 20, ink);
      for (let i = 0; i < 3; i++) {
        box(x - 17, y - 17 + i * 5, 34, 5, bark);
        box(x - 16, y - 17 + i * 5, 32, 3, peach);
      }
    }
    // Orchard fields and allotments.
    for (const [x, y, w, h] of [
      [1018, 550, 64, 71],
      [850, 500, 78, 33],
      [324, 565, 24, 61],
      [441, 574, 22, 49],
    ]) {
      for (let j = 0; j < h - 9; j += 13) {
        cut(x, y + j, w, 12, '#985541', 2);
        cut(x + 1, y + j, w - 2, 9, '#d0844c', 2);
        for (let i = 6; i < w - 4; i += 12) {
          box(x + i - 4, y + j, 8, 5, grass);
          box(x + i - 2, y + j - 2, 5, 5, leaf);
          oval(x + i, y + j + 4, 4, 4, berry);
          oval(x + i, y + j + 3, 3, 3, j % 2 ? '#ff8936' : rose);
          box(x + i - 2, y + j + 1, 2, 2, cream);
        }
      }
    }
    Porch.ground(g, scene.home.neighbors, { season, time: scene.time });
    box(0, 765, T.W, 59, '#826268');
    box(0, 768, T.W, 53, '#c89172');
    for (let i = 0; i < T.W; i += 10) {
      box(i, 774, 6, 38, ink);
      box(i + 1, 775, 4, 34, '#966052');
    }
    for (const y of [780, 800]) {
      box(0, y, T.W, 6, ink);
      box(0, y, T.W, 3, '#bdacaa');
      box(0, y, T.W, 1, white);
    }
    return c.canvas;
  }
  function drawTree(x, y, k, seed) {
    const rng = Pet.studio.random(seed * 337 + 19);
    g.save();
    g.translate(x, y);
    g.scale(k, k);
    shade(0, 0, 23, 6);
    box(-7, -37, 14, 38, ink);
    box(-5, -28, 10, 28, '#955344');
    box(-3, -17, 4, 16, '#cf7d50');
    box(-10, -2, 20, 4, bark);
    for (let i = 0; i < 5; i++) box(-5 + 2 * i, -13 + i * 2, 2, 6, wood);
    const evergreen = seed % 4 === 0;
    const canopy = pal === palettes.spring && seed % 3 === 0 ? palettes.summer : pal;
    const tones = evergreen
      ? ['#325561', '#277469', '#38a67e', '#74c66f', winter ? white : '#a9e372']
      : canopy.slice(5);
    for (const [dx, dy, r] of evergreen
      ? [
          [0, -27, 22],
          [0, -40, 17],
          [0, -53, 11],
        ]
      : [
          [-13, -25, 14],
          [14, -27, 14],
          [0, -28, 18],
          [-9, -43, 14],
          [11, -40, 12],
          [1, -51, 12],
        ]) {
      for (let j = 0; j <= 3; j++) {
        let w = r - j * 2 + 1;
        if (evergreen) {
          for (let z = 0; z < w; z += 2) box(dx - z - 2, dy - w + z - j * 3, z * 2 + 4, 4, tones[j]);
        } else {
          for (let n = -w; n < w; n += 2) {
            const width = round(Math.sqrt(w * w - n * n) * 0.5) * 2 + 1;
            box(dx - width, dy + n - j * 2, width * 2, 3, tones[j]);
          }
        }
      }
      for (let i = 0; i < 20; i++) {
        const u = round(rng() * r * 1.6 - r * 0.8),
          v = round(rng() * r - r * 0.85);
        box(dx + u, dy + v, 2 + round(rng() * 3), 2, tones[1 + round(rng() * 3)]);
      }
    }
    if (!evergreen)
      for (let i = 0; i < 15; i++) {
        const u = round(rng() * 38 - 19),
          v = round(rng() * 26 - 48);
        if (growth.level >= 5 && i % 3 === 0 && seed % 3 === 1) {
          oval(u, v, 3, 3, berry);
          oval(u, v - 1, 2, 2, rose);
          box(u - 1, v - 2, 1, 1, white);
        } else star(u, v, tones[4], 1);
      }
    g.restore();
  }

  // Distinct facades use the village palette, including their own rooftop silhouette.
  const roofs = [
    ['#ba4655', '#ed6763', '#ff9881'],
    ['#ae5337', '#ed873c', '#ffcb64'],
    ['#6947ab', '#9764d2', '#ce98f2'],
    ['#287768', '#46b893', '#99e8b1'],
    ['#37519a', '#488ed7', '#7fd2ef'],
    ['#ae334f', '#e74459', '#ff8280'],
    ['#284968', '#357692', '#67b1b5'],
    ['#35306e', '#5148a3', '#9887ec'],
    ['#953944', '#cf4840', '#ff8860'],
  ];
  function pane(x, y, w = 21, h = 23) {
    frame(x - 2, y - 2, w + 4, h + 4, '#fff1ca', bark);
    frame(x, y, w, h, '#62bbdb', ink, 1);
    box(x + 2, y + 2, w - 4, h - 6, '#8adee5');
    box(x + 3, y + 2, 3, h - 4, '#cdf5ef');
    box(x + w / 2 - 1, y, 2, h, cream);
    box(x, y + h / 2, w, 2, cream);
    box(x - 4, y + h, w + 8, 4, bark);
    box(x - 3, y + h, w + 6, 2, peach);
  }
  function pot(x, y) {
    frame(x - 6, y - 9, 13, 10, '#df7552', bark, 1);
    box(x - 7, y - 9, 15, 3, '#f89761');
    oval(x, y - 12, 9, 6, grass);
    oval(x - 2, y - 14, 7, 4, leaf);
    flower(x - 3, y - 15, white);
    flower(x + 4, y - 13, rose);
  }
  function sign(x, y, name) {
    g.font = 'bold 10px Galmuri, monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const w = round(g.measureText(name).width / 2) + 9;
    frame(x - w, y - 9, 2 * w, 18, '#ffe7ac', ink);
    box(x - w + 3, y - 7, w * 2 - 6, 2, white);
    g.fillStyle = ink;
    g.fillText(name, x, y + 1);
  }
  function roof(x, y, w, h, colors) {
    for (let j = 0; j < h; j += 2) {
      let pad = round((h - j) * 0.42);
      box(x + pad - 3, y + j - 2, w - pad * 2 + 6, 8, ink);
    }
    for (let j = 0; j < h; j += 2) {
      const pad = round((h - j) * 0.42);
      box(x + pad, y + j, w - pad * 2, 4, colors[j % 8 === 0 ? 2 : j % 8 === 6 ? 0 : 1]);
      if (j % 8 === 4)
        for (let i = pad + 3 + (j % 16 > 5 ? 6 : 0); i < w - pad - 4; i += 12) {
          box(x + i, y + j - 2, 2, 4, colors[0]);
          box(x + i + 2, y + j - 2, 2, 2, colors[2]);
        }
    }
    cut(x - 2, y + h - 3, w + 4, 7, ink, 2);
    box(x, y + h - 3, w, 4, winter ? white : colors[0]);
    box(x + 3, y + h - 3, w - 6, 1, colors[2]);
    if (winter) {
      cut(x + h * 0.38, y - 1, w - h * 0.76, 9, white);
      for (let i = 0; i < w - 18; i += 17) box(x + 7 + i, y + h, 5, 4, '#d9f4ff');
    }
  }
  function badge(key, x, y) {
    g.save();
    g.translate(x, y);
    if (key === 'cafe') {
      frame(4, -4, 14, 12, cream, ink);
      frame(-12, -7, 24, 18, white, ink);
      box(-9, -4, 18, 3, '#8d523c');
      oval(-3, 2, 3, 2, rose);
      oval(2, 2, 3, 2, rose);
      line(-4, 3, 0, 6, rose, 2);
      line(4, 3, 0, 6, rose, 2);
      box(-14, 10, 30, 3, ink);
    } else if (key === 'pet') {
      oval(0, 5, 9, 6, ink);
      oval(0, 5, 7, 4, cream);
      for (let i = 0; i < 4; i++) {
        const a = i * 7 - 11,
          b = i % 3 ? -7 : -3;
        oval(a, b, 4, 5, ink);
        oval(a, b, 3, 4, white);
      }
    } else if (key === 'aquarium') {
      line(13, 0, 20, -8, ink, 3);
      line(13, 0, 20, 8, ink, 3);
      box(17, -4, 5, 11, peach);
      oval(0, 0, 15, 10, ink);
      oval(0, 0, 13, 8, '#ff9751');
      box(0, -7, 4, 15, white);
      box(-9, -3, 4, 5, ink);
      box(-8, -3, 1, 1, white);
    } else if (key === 'room') {
      oval(0, 0, 11, 11, ink);
      oval(0, 0, 10, 10, '#ffd56d');
      oval(4, -3, 8, 8, '#7549ae');
      star(10, -7, white, 3);
    } else if (key === 'train') {
      oval(0, 0, 16, 16, ink);
      oval(0, 0, 14, 14, peach);
      oval(0, 0, 11, 11, white);
      for (let i = 0; i < 12; i++) box(9 * Math.cos((i * pi) / 12), 9 * Math.sin((i * pi) / 12), 1, 1, ink);
      line(-1, -7, -1, 0, ink, 2);
      line(0, 0, 5, -3, ink, 2);
      box(-1, -1, 3, 3, rose);
    } else if (key === 'garden') {
      for (let i = 0; i < 6; i++)
        oval(9 * Math.cos((i * pi) / 6), 9 * Math.sin((i * pi) / 6), 6, 6, i % 2 ? '#ff709b' : '#ffa8bc');
      oval(0, 0, 6, 6, '#ffcc49');
      box(-3, -4, 4, 2, white);
    } else if (key === 'profile') {
      oval(0, 0, 14, 14, ink);
      oval(0, 0, 12, 12, '#7046da');
      box(-6, -6, 3, 14, white);
      line(-5, 3, 5, -5, white, 2);
      for (const [a, b] of [
        [-5, -6],
        [-5, 7],
        [6, -6],
      ]) {
        oval(a, b, 3, 3, white);
        box(a - 1, b - 1, 3, 3, '#9166ee');
      }
    } else if (key === 'sky') {
      line(-2, 4, -10, 19, ink, 3);
      line(0, 4, 8, 19, ink, 3);
      line(-15, 5, 8, -9, ink, 8);
      line(-11, 5, 8, -6, '#fec564', 4);
      line(4, -12, 13, -2, ink, 4);
      line(7, -12, 15, -3, '#a0f9ff', 3);
      star(-13, -10, white, 3);
    } else {
      oval(0, 2, 11, 10, ink);
      oval(0, 2, 9, 9, '#ff7859');
      box(-5, -4, 4, 3, white);
      box(-2, -12, 3, 7, ink);
      oval(4, -9, 5, 3, leaf);
    }
    g.restore();
  }
  function house(a, i) {
    const { x, y, key, w, h } = a,
      left = x - w / 2,
      top = y - h,
      colors = roofs[i];
    shade(x, y - 3, w / 2 + 9, 11);
    const aquatic = i === 4,
      glass = i === 3,
      sky = i === 7;
    frame(
      left,
      y - 68,
      w,
      69,
      i === 8 ? '#e65f4b' : glass ? '#b4edca' : aquatic ? '#b5edf6' : i === 2 ? '#f4dafa' : '#ffe4b0',
    );
    for (let j = 7; j < 64; j += 8) box(left + 2, y - j, w - 4, 2, i === 8 ? '#b9423b' : '#d08b673d');
    for (const x1 of [left + 3, left + w - 10]) {
      box(x1, y - 65, 7, 63, bark);
      box(x1 + 1, y - 64, 4, 61, peach);
    }
    box(left + 1, y - 7, w - 2, 6, bark);
    box(left + 3, y - 7, w - 6, 3, peach);
    box(left + 2, y - 54, w - 4, 8, '#82395155');
    for (const s of [-1, 1]) {
      const u = x + s * round(w * 0.317);
      pane(u - 11, y - 39, 22, 23);
      if (i === 8) {
        line(u - 11, y - 38, u + 8, y - 18, cream, 3);
        line(u + 9, y - 38, u - 10, y - 18, cream, 3);
      } else {
        box(u - 14, y - 14, 28, 6, wood);
        for (let j = -10; j < 13; j += 6) flower(u + j, y - 16, (j + 10) % 4 ? white : '#ff607b', 1);
      }
    }
    frame(x - 16, y - 36, 32, 37, cream, bark);
    frame(x - 13, y - 33, 26, 34, i === 5 ? '#2b947e' : '#a85940');
    for (let j = -9; j < 11; j += 5) box(x + j, y - 29, 2, 27, '#4d1f3b4d');
    frame(x - 8, y - 28, 16, 12, '#9ce7ed', ink, 1);
    box(x - 1, y - 27, 2, 10, cream);
    box(x + 6, y - 12, 4, 4, '#ffda6c');
    frame(x - 21, y, 42, 7, peach, bark, 1);
    box(x - 17, y + 6, 34, 3, cream);
    if (aquatic || sky) {
      roof(left - 6, y - 70, w + 12, 19, colors);
      const r = aquatic ? 52 : 49;
      for (let j = 0; j <= 43; j++) {
        const d = round(Math.sqrt(1 - ((j - 43) / 43) ** 2) * r);
        box(x - d - 2, y - 111 + j, d * 2 + 4, 4, ink);
        box(x - d, y - 111 + j, d * 2, 1, j < 9 ? colors[2] : colors[1]);
      }
      for (const j of [-1, 1]) {
        line(x + j * 7, y - 108, x + j * 25, y - 68, colors[0], 3);
        line(x + j * 6, y - 108, x + j * 24, y - 68, cream, 1);
      }
      if (aquatic)
        for (const [dx, dy] of [
          [-21, -7],
          [-13, -21],
          [17, -20],
          [32, -2],
        ]) {
          oval(x + dx, y - 77 + dy, 3, 3, '#9ffaff');
          box(x + dx - 2, y - 78 + dy, 2, 2, white);
        }
      else for (let j = 0; j < 7; j++) star(x - 33 + 11 * j, y - 75 - (j % 3) * 7, '#ffe596', 2);
      frame(x - r - 5, y - 71, r * 2 + 10, 10, colors[2]);
    } else {
      if (i === 5 || i === 2 || i === 0) {
        frame(left + w - 39, top - 6, 17, 32, '#be5951');
        frame(left + w - 42, top - 9, 23, 9, peach);
      }
      roof(left - 7, top + 7, w + 14, h - 62, colors);
      if (glass) for (let j = -3; j <= 3; j++) line(x + j * 17, top + 9, x + j * 22, y - 58, '#ddfff8', 3);
      if (i !== 5 && !glass) {
        frame(x - 24, y - 89, 48, 38, colors[1]);
        for (let j = 0; j < 19; j++) {
          box(x - j * 1.6 - 3, y - 107 + j, round(j * 3.2) + 6, 5, ink);
          box(x - j * 1.6, y - 107 + j, round(j * 3.2), 1, j < 6 ? colors[2] : colors[1]);
        }
        line(x - 32, y - 84, x, y - 106, cream, 3);
        line(x, y - 106, x + 32, y - 84, cream, 3);
      }
    }
    if (i === 5 || i === 3 || i === 6) {
      for (let j = 0; j < 11; j++) {
        const wide = round((w + 10) / 11),
          u = x + (j - 5.5) * wide,
          v = y - 55,
          col = j % 2 ? cream : colors[1];
        box(u, v, wide, 14, col);
        box(u, v, wide, 3, j % 2 ? white : colors[2]);
        cut(u, v + 9, wide, 10, ink, 2);
        cut(u, v + 8, wide, 9, j % 2 ? '#ffdda6' : colors[0], 2);
      }
    }
    badge(key, x, sky ? y - 91 : aquatic ? y - 86 : i === 5 ? y - 77 : y - 80);
    sign(x, y - 44, a.name);
    for (const s of [-1, 1]) pot(x + s * (w / 2 + 2), y + 1);
    if (i === 5) {
      frame(left + 14, y - 3, 19, 18, bark, wood);
      box(left + 17, y, 13, 12, '#386953');
      star(left + 24, y + 5, cream);
    }
    if (i === 1) {
      oval(x - 19, y - 110, 14, 16, bark);
      oval(x + 19, y - 110, 14, 16, bark);
      oval(x - 19, y - 109, 10, 10, '#fab577');
      oval(x + 19, y - 109, 10, 10, '#fab577');
    }
  }
  // Decorations stay outside collision geometry.
  function details(a, t) {
    const { x, y, key } = a;
    if (key === 'cafe') {
      for (const side of [-1, 1])
        for (let j = 0; j < 4; j++) {
          const p = (t * 0.75 + j * 0.25) % 1;
          box(x + side * 5 + Math.sin(p * 7) * 2, y - 85 - p * 15, 2, 3, '#fffae9bf');
        }
    }
    if (key === 'profile' || key === 'room') {
      for (let j = 0; j < 4; j++) {
        const p = (t * 0.37 + j * 0.25) % 1;
        oval(
          x + a.w / 2 - 31 + round(10 * p * p),
          y - a.h - 10 - round(23 * p),
          round(2 + p * 5),
          round(2 + p * 3),
          '#fff7ec97',
        );
      }
    }
    if (key === 'sky')
      for (let j = 0; j < 6; j++)
        star(x - 32 + 13 * j, y - 74 - (j % 3) * 5, cream, round(1 + Math.sin(t * 3 + j)));
    if (key === 'aquarium') {
      for (let j of [-1, 1]) {
        const u = x + j * 32 + round(Math.cos(t * 1.3) * 6),
          v = y - 82 + round(Math.sin(t * 2 + j) * 3);
        oval(u, v, 6, 3, '#72fdea');
        box(u - 3 * j, v - 1, 1, 2, ink);
        box(u + j * 6 - 1, v - 3, 3, 6, '#63dcea');
        const h = (t * 0.54 + j * 0.2 + 1) % 1;
        oval(x + j * 23, y - 76 - round(h * 25), 2, 2, '#bbf4ff');
        box(x + j * 23, y - 77 - round(h * 25), 1, 1, white);
      }
    }
    if (key === 'garden') {
      for (let j = -2; j <= 2; j++)
        for (const dir of [-1, 1]) {
          const u = x + dir * 51 + j * 7,
            v = y - 20 - Math.abs(j) * 3;
          flower(u + round(Math.sin(t * 3 + j)), v, j % 2 ? '#ee4081' : '#ffc634', 2);
        }
    }
    if (key === 'farm') {
      for (let j = 0; j <= growth.places.farm.rank; j++) {
        const u = x + 25 + 8 * j;
        oval(u, y - 9, 6, 6, bark);
        oval(u, y - 10, 5, 5, '#fd8c37');
        box(u - 1, y - 15, 2, 9, '#ffb634');
        box(u, y - 17, 3, 4, grass);
      }
      frame(x + 19, y - 8, 37, 9, wood, bark, 1);
      box(x + 21, y - 6, 33, 2, peach);
    }
  }
  function mill() {
    box(1042, 463, 40, 60, ink);
    box(1044, 465, 36, 56, cream);
    frame(1054, 503, 16, 20, wood);
    for (let j = 0; j < 29; j++) {
      box(1061 - j, 439 + j, j * 2 + 3, 4, ink);
      box(1062 - j, 441 + j, j * 2, 2, rose);
    }
  }
  function lamp(x, y) {
    shade(x, y, 8, 3);
    box(x - 3, y - 33, 6, 34, ink);
    box(x - 1, y - 23, 2, 19, wood);
    frame(x - 6, y - 6, 12, 8, bark, ink, 1);
    frame(x - 8, y - 42, 16, 19, '#ffbd5c');
    box(x - 4, y - 39, 7, 12, '#fff4a8');
    box(x - 3, y - 38, 3, 8, white);
    cut(x - 11, y - 44, 22, 6, ink, 2);
    cut(x - 7, y - 48, 14, 6, bark, 2);
    box(x - 2, y - 51, 4, 4, ink);
    if (growth.level >= 6) {
      for (const d of [-1, 1]) {
        oval(x + d * 5, y - 23, 4, 3, berry);
        box(x + d * 5 - 1, y - 21, 3, 6, rose);
      }
      box(x - 2, y - 25, 5, 5, '#ffdb53');
    }
  }
  // A strand of pennants over each bridge. The two lamp posts are already on the map.
  function bunting(x, y, t) {
    const drop = (i) => round(9 * Math.sin((i * pi) / 10));
    for (let i = 0; i < 10; i++) {
      const u = x + i * 9,
        v = y + drop(i);
      line(u, v, u + 9, y + drop(i + 1), bark, 2);
      if (!i) continue;
      const c = [rose, '#ffd74c', '#5fd5c0', cream][i % 4];
      const swing = Math.sin(t * 3 + i * 0.52);
      for (let j = 0; j < 8; j++) box(u - 4 + j / 2 + swing * j * 0.32, v + 1 + j, 8 - j, 1, c);
      box(u - 2, v + 2, 4, 1, white);
    }
  }
  function fountain(x, y, t) {
    if (growth.level >= 7) {
      oval(x, y + 2, 49, 24, wood);
      oval(x, y + 2, 47, 23, '#ffcb54');
      for (let i = 0; i < 9; i++)
        star(x + round(46 * Math.cos((i * pi) / 16)), y + 2 + round(22 * Math.sin((i * pi) / 16)), white, 2);
    }
    // Octagonal basin with brass trim, two curtains of water and a star finial.
    shade(x, y + 3, 48, 19);
    for (const [off, w, h, c] of [
      [1, 45, 22, ink],
      [-1, 44, 22, '#967386'],
      [-6, 44, 21, ink],
      [-7, 42, 20, '#ffd593'],
      [-9, 40, 18, white],
      [-8, 36, 16, '#466991'],
      [-6, 35, 14, '#389cc4'],
      [-6, 31, 12, '#6fe4ed'],
    ])
      oval(x, y + off, w, h, c);
    for (let i = 0; i < 4; i++) oval(x, y - i * 4 - 5, 12 - i, 4, '#4b85ac');
    for (const s of [-1, 1])
      for (let j = 0; j <= 18; j++) {
        const u = x + s * (j + 6),
          v = y - 33 - j * 0.38 + 0.102 * j * j;
        box(u, v, 2, 4, '#3e97d8');
        box(u, v, 1, 2, Math.floor(t * 14 - j) % 4 ? white : '#88e9fe');
      }
    for (let j = 0; j < 12; j++) {
      const a = (j * pi) / 12 + t * 0.3;
      star(x + round(30 * Math.cos(a)), y - 6 + round(10 * Math.sin(a)), white, j % 2);
    }
    frame(x - 7, y - 45, 14, 34, growth.level >= 7 ? '#ffd756' : '#8fadc0');
    box(x - 4, y - 37, 5, 23, '#ffeeca');
    for (let i = 0; i < 2; i++) {
      const v = y - 25 - i * 16,
        r = i ? 11 : 20;
      oval(x, v, r, 7, ink);
      oval(x, v - 2, r - 1, 6, '#fbc681');
      oval(x, v - 4, r - 2, 5, cream);
      oval(x, v - 4, r - 4, 4, '#41b9ed');
      for (let j = -1; j <= 1; j++) {
        const u = x + j * (r - 6);
        box(u - 2, v - 3, 5, 15, '#62dffa');
        box(u - 1, v - 2, 2, 14, white);
        box(u, v - 3 + ((Math.floor(t * 24) + j * 6) % 14), 2, 4, '#5aa3ee');
      }
    }
    const v = y - 56 + round(Math.sin(t * 3));
    for (let j = 0; j < 5; j++) {
      const a = (j * pi) / 5 - pi / 4;
      line(x - 1, v - 1, x + Math.cos(a) * 9 - 1, v + Math.sin(a) * 9 - 1, '#b25c35', 4);
    }
    star(x, v, '#ffdc43', 8);
    oval(x, v, 6, 6, '#ffcb32');
    star(x - 1, v - 2, white, 3);
  }

  const fur = ['#ff9148', '#9691cc', '#fff4ef', '#df925a'],
    scarves = ['#27b78f', '#ff6c99', '#9b67e8', '#378ce7'];
  const heads = {};
  function loadFaces() {
    return Promise.all(
      T.friends.flatMap((id) =>
        [false, true].map(async (shut) => {
          const img = new Image(),
            svg = Pet.icon(id);
          const head = shut
            ? svg.replace('class="look"', 'opacity="0"').replace('class="blink" opacity="0"', 'opacity="1"')
            : svg;
          img.src =
            'data:image/svg+xml;charset=utf-8,' +
            encodeURIComponent(
              head.replace(
                /viewBox="(-?\d+) (-?\d+) (\d+) (\d+)"/,
                'viewBox="$1 $2 $3 $4" width="$3" height="$4"',
              ),
            );
          await img.decode();
          heads[id + shut] = img;
        }),
      ),
    );
  }
  // Bam, a striped woodland courier carrying a letter.
  function courier(a, t) {
    const x = round(a.x),
      y = round(a.y);
    shade(x, y, 16, 4);
    g.save();
    g.translate(x, y);
    if (a.dir === 'left') g.scale(-1, 1);
    const step = a.moving ? round(3 * Math.sin(a.phase)) : 0;
    for (const d of [-1, 1]) frame(d * 6 - 3, -6 + Math.min(0, d * step), 7, 7, '#774349', ink, 1);
    g.translate(0, -Math.abs(step) - round(Math.sin(3 * t)));
    const brown = '#c47c51',
      dark = '#683745';
    oval(-15, -10, 9, 7, ink);
    oval(-15, -10, 8, 6, brown);
    for (const dx of [-19, -14]) box(dx, -15, 3, 9, dark);
    frame(-10, -17, 22, 13, '#449495');
    for (const u of [-12, 12]) {
      oval(u, -31, 6, 7, ink);
      oval(u, -31, 4, 5, '#fdc67d');
    }
    oval(0, -23, 17, 13, ink);
    oval(0, -23, 16, 12, brown);
    oval(0, -18, 14, 6, cream);
    for (const u of [-8, 8]) {
      oval(u, -23, 7, 5, dark);
      box(u - 1, -24, 3, 4, ink);
      box(u, -24, 2, 2, white);
      box(u - 2, -18, 4, 2, rose);
    }
    box(-2, -20, 4, 2, dark);
    frame(-11, -42, 22, 10, '#3e8492', ink, 1);
    frame(-13, -36, 27, 5, '#346177', ink, 1);
    star(0, -38, '#ffe778', 2);
    frame(-6, -13, 17, 10, white, bark, 1);
    line(-5, -12, 2, -7, wood);
    line(2, -7, 9, -12, wood);
    box(1, -9, 3, 3, rose);
    if (a.greeting > 0) {
      star(0, -51, cream, 5);
      star(0, -51, '#ffc945', 3);
    }
    g.restore();
  }
  function frontier(a) {
    const { key, x, y, w } = a,
      rank = growth.places[key].rank;
    // Each facade gets one to three mementos, keyed to that editor's actual progress.
    for (let j = 0; j < rank; j++) {
      const u = round(x - w / 2 + 17 + j * 12),
        v = y - 64;
      if (key === 'profile') {
        frame(u - 4, v - 4, 9, 8, cream, bark, 1);
        for (let z = 0; z < 5; z++) box(u - z, v - 9 + z, z * 2 + 1, 2, rose);
        box(u - 1, v - 1, 3, 4, wood);
      } else if (key === 'pet') {
        oval(u, v, 4, 3, cream);
        for (let k = -1; k <= 1; k++) box(u + k * 3 - 1, v - 6, 2, 3, cream);
      } else if (key === 'room') {
        box(u - 3, v - 9, 7, 6, '#ffda72');
        box(u - 1, v - 3, 3, 5, wood);
        box(u - 4, v + 1, 9, 2, cream);
      } else if (key === 'garden') {
        flower(u, v, [rose, '#ffdd55', white][j], 2);
      } else if (key === 'aquarium') {
        oval(u, v, 5, 3, '#ffad59');
        box(u + 4, v - 3, 3, 6, cream);
        box(u - 3, v - 1, 1, 2, ink);
      } else if (key === 'cafe') {
        frame(u + 2, v - 4, 5, 6, rose, white, 1);
        frame(u - 4, v - 6, 8, 8, white, bark, 1);
        box(u - 3, v - 5, 6, 2, bark);
        box(u - 5, v + 2, 11, 2, cream);
      } else if (key === 'train') {
        frame(u - 5, v - 6, 11, 8, '#ffc861', ink, 1);
        box(u - 3, v - 5, 7, 3, cream);
        box(u - 4, v + 1, 3, 3, ink);
        box(u + 1, v + 1, 3, 3, ink);
      } else if (key === 'sky') {
        star(u, v, cream, 4);
        star(u, v, '#ffd842', 2);
      } else {
        oval(u, v, 5, 4, '#ffb241');
        box(u - 1, v - 6, 2, 4, grass);
        box(u - 2, v - 2, 1, 5, cream);
      }
    }
    if (growth.level >= 8)
      for (const d of [-1, 1]) {
        const u = x + d * (w / 2 - 8);
        for (let j = 0; j < 3; j++) flower(u, y - 38 + j * 11, j % 2 ? rose : cream, 2);
      }
    if (growth.level >= 10)
      for (const d of [-1, 1]) {
        const u = x + d * (w / 2 - 19);
        box(u, y - a.h - 9, 2, 29, bark);
        for (let j = 0; j < 10; j++)
          box(u + 1, y - a.h - 9 + j, 14 - Math.abs(j - 5) * 2, 1, j % 2 ? cream : '#ffc343');
      }
  }

  function animal(a, t, main) {
    if (a.id === 'courier') return courier(a, t);
    const i = T.friends.indexOf(a.id),
      x = round(a.x),
      y = round(a.y),
      c = fur[i],
      scarf = scarves[i];
    const phase = a.phase,
      step = a.moving ? Math.sin(phase) : 0;
    const side = ['left', 'right'].includes(a.dir),
      back = a.dir === 'up';
    const blink = (t + i * 1.3) % (3.5 + i * 0.32) < 0.13 || a.greeting > 1.4;
    const lift = i === 1 ? 1 : i === 3 ? 3 : 2;
    const hop = round(
      a.dance && !a.moving
        ? Math.abs(Math.sin(t * (3 + a.dance * 0.5))) * 5
        : a.moving
          ? Math.abs(step) * (lift + (a.running ? 2 : 0)) + (i === 2 ? Math.max(0, step) * 5 : 0)
          : Math.sin(t * (2 + i * 0.26) + i) * 0.8,
    );
    g.save();
    g.translate(x, y);
    if (!main) g.scale(0.86, 0.86);
    if (a.dir === 'left') g.scale(-1, 1);
    shade(0, 0, 15, 4);
    const tail = i === 2 ? 6 : i === 0 ? 8 : 5;
    const sway = round((i === 0 ? 5 : 3) * Math.sin(t * (i === 3 ? 9 : 3) + i));
    if (!back) {
      const u = side ? -17 : 16;
      if (i !== 2) {
        line(u * 0.58, -9, u, -10 + sway, ink, 5);
        line(u, -10 + sway, u + (side ? -4 : 4), -16 + sway, ink, 5);
        line(u * 0.58 + 1, -8, u + 1, -9 + sway, c, 3);
        oval(u, -10 + sway, tail, tail, ink);
        oval(u, -10 + sway, tail - 1, tail - 1, c);
        box(u - 2, -15 + sway, 6, 3, i === 1 ? '#68639d' : white);
      }
    }
    if (a.seated) g.translate(0, -8);
    for (const dir of [-1, 1]) {
      const foot = round(step * dir * (a.running ? 6 : 4));
      frame(
        dir * 5 - 4 + (side ? foot : 0),
        -7 + Math.min(0, foot) - Math.max(0, hop - 3),
        9,
        8,
        white,
        ink,
        1,
      );
    }
    g.translate(0, -hop - (a.seated ? 2 : 0));
    frame(-10, -17, 21, 14, c);
    cut(-6, -13, 13, 8, white);
    for (let j of [-1, 1])
      frame(j * 9 - 3 - round(step * j * 2), -11 + round(step * j * 2), 7, 7, white, ink, 1);
    frame(-11, -17, 23, 7, scarf, ink, 1);
    if (back) {
      frame(-8, -12, 17, 11, '#c4774b', ink, 1);
      box(-6, -10, 13, 4, peach);
      box(-1, -8, 3, 3, cream);
    }
    const head = heads[a.id + blink];
    if (!back && !side && head) {
      g.drawImage(head, -Math.floor(head.width / 2), -40 - (i === 2 ? 8 : 0), head.width, head.height);
    } else {
      const v = side ? 2 : 0;
      for (const dir of [-1, 1]) {
        const u = dir * (side ? 8 : 12);
        if (i === 2) {
          frame(u - 5, -47 + (dir > 0 ? sway : 0), 10, 23, white);
          box(u - 2, -43, 4, 13, '#ffa2b8');
        }
        if (i < 2) {
          for (let j = 0; j <= 12; j++) {
            box(u - j * 0.6, -40 + j, j * 1.15 + 2, 2, ink);
            if (j > 2) box(u + 1 - j * 0.53, -40 + j, j, 1, c);
          }
        }
      }
      oval(v, -24, side ? 16 : 19, 13, ink);
      oval(v, -24, side ? 15 : 18, 12, c);
      if (i === 1) for (let j = -1; j <= 1; j++) box(v + 5 * j, -35, 3, 6 - Math.abs(j), '#68639d');
      if (i === 3)
        for (let j of side ? [-1] : [-1, 1]) {
          oval(j * (side ? 9 : 16), -26 + sway / 2, 7, 10, ink);
          oval(j * (side ? 9 : 16), -26 + sway / 2, 6, 9, '#a4593b');
        }
      if (side) {
        oval(11, -18, 8, 5, ink);
        oval(11, -19, 7, 5, white);
        box(16, -22, 4, 3, ink);
        box(7, -26, 4, blink ? 1 : 5, ink);
        if (!blink) box(8, -26, 2, 2, white);
        box(1, -20, 5, 2, '#fa919c');
      } else {
        box(-7, -34, 9, 2, '#ffffff55');
        box(-4, -13, 9, 2, scarf);
      }
    }
    const row = scene.home.look[i];
    if (!row[0] && !row[1]) VillageParade.costume(g, a, main, scene, t);
    if (row.some(Boolean))
      VillageGoods.paint(g, VillageGoods.outfit(row, i, { side, back, step, hop, run: a.running }));
    if (main) {
      const v = -54 - (i === 2 ? 8 : 0) + round(Math.sin(t * 4) * 2);
      for (let n = 0; n < 5; n++) {
        box(n - 6, v + n, 13 - n * 2, 3, ink);
        box(n - 5, v + n, 11 - 2 * n, 1, '#ffe057');
      }
    }
    if (!main && !back && (a.affinity >= 3 || a.greeting > 1.4)) {
      for (const d of [-1, 1]) box(d * 10 - 2, -20 - hop, 4, 2, '#ff8998');
      if (a.affinity >= 4 && a.greeting > 0) {
        star(21, -38, '#ffe37c', 3);
        star(-22, -31, white, 2);
      }
    }
    if (a.greeting > 0) {
      const v = -65 - round((2 - a.greeting) * 6);
      cut(-6, v, 6, 6, rose, 1);
      cut(0, v, 6, 6, rose, 1);
      box(-4, v + 4, 8, 4, rose);
      box(-2, v + 8, 4, 2, rose);
      box(-4, v + 1, 2, 2, white);
    }
    g.restore();
  }
  function animate(x, y, t, scene) {
    const { width: w, height: h } = g.canvas;
    for (const b of T.water) {
      if (b.x > x + w || b.x + b.w < x || b.y > y + h || b.y + b.h < y) continue;
      for (let j = 0; j < (b.w * b.h) / 420; j++) {
        const u = b.x + 4 + ((j * 79 + Math.floor(t * 5)) % Math.max(1, b.w - 17)),
          v = b.y + 4 + ((j * 17 + Math.floor(t * 9)) % Math.max(1, b.h - 10));
        box(u, v, j % 3 ? 6 : 11, 1, '#baf8fa');
        if (j % 4 === 1) star(u, v, white, 1);
      }
    }
    if (y + h > 731) {
      const shift = round((t * 77 + 440) % (T.W + 230)) - 205;
      for (let i = 0; i < 4; i++) {
        const u = shift + 50 * i,
          v = 752;
        frame(u, v + 4, 50, 34, i === 3 ? '#e94a45' : '#a7444a');
        for (let j = 0; j < 3; j++)
          frame(u + 5 + j * 14, v + 9, 11, 14, scene.time === 'night' ? '#ffd36c' : '#92e1f2');
        box(u + 1, v + 27, 47, 3, '#ffda74');
        for (let j = 0; j < 3; j++) {
          oval(u + 10 + j * 14, v + 38, 6, 6, ink);
          oval(u + 10 + j * 14, v + 38, 3, 3, peach);
        }
        if (i === 3) {
          frame(u + 29, v - 4, 11, 15, ink);
          box(u + 26, v - 5, 17, 5, bark);
          for (let j = 0; j < 5; j++)
            oval(u + 34 - j * 8, v - 10 - j * 5 + round(2 * Math.sin(t * 3 + j)), 4 + j, 3 + j, '#fffbedb0');
        }
      }
    }
  }
  function weather(x, y, t, settings, player, decor) {
    const w = g.canvas.width,
      h = g.canvas.height,
      night = settings.time === 'night';
    if (settings.time === 'sunset') box(x, y, w, h, '#ff694633');
    if (settings.weather === 'rain') box(x, y, w, h, '#353d873d');
    if (night) {
      const px = round(player.x),
        py = round(player.y) - 20;
      const dusk = g.createRadialGradient(px, py, 15, px, py, 82);
      dusk.addColorStop(0, '#2719551a');
      dusk.addColorStop(0.55, '#20185366');
      dusk.addColorStop(1, '#17134e91');
      box(x, y, w, h, dusk);
      for (const [u, v] of T.lamps) glow(u, v - 32, 28);
      for (const a of T.places)
        for (const s of [-1, 1]) {
          const u = a.x + s * round(a.w * 0.317),
            v = a.y - 27;
          if (Math.abs(px - u) < 29 && Math.abs(py - v) < 33) continue;
          box(u - 10, v - 10, 20, 19, '#ffbd55');
          box(u - 1, v - 10, 2, 19, bark);
          box(u - 10, v, 20, 2, bark);
          glow(u, v, 34);
        }
      for (const a of T.street) for (const side of [-1, 1]) glow(a.x + side * 43, a.y - 30, 31);
      for (const a of T.plots) {
        if (a.lot < 8 || scene.home.neighbors.homes[a.lot - 8] >= 0)
          for (const dx of [-25, 25]) glow(a.x + dx, a.y - 25, 19);
        if (scene.home.neighbors.streets[a.region] & 16 && a.lot % 2 === 0) glow(a.x + 68, a.y - 38, 29);
      }
      glow(576, 333, 40);
      for (const p of decor) if (VillageTiles.lit.includes(p.i)) glow(p.x, p.y - 21, 30);
    }
    function glow(u, v, r) {
      if (u < x - r || v < y - r || u > x + w + r || v > y + h + r) return;
      const gr = g.createRadialGradient(u, v, 1, u, v, r);
      gr.addColorStop(0, '#fffab6f2');
      gr.addColorStop(0.35, '#ffb94c80');
      gr.addColorStop(1, '#ff8f2100');
      g.fillStyle = gr;
      g.fillRect(u - r, v - r, 2 * r, 2 * r);
    }
    const rain = settings.weather === 'rain',
      snow = settings.weather === 'snow';
    for (let i = 0; i < (rain ? 185 : snow ? 116 : 24); i++) {
      const u = x + round(((i * 37.7 + t * (rain ? 72 : 11)) % (w + 50)) - 25 + Math.sin(t + i) * 9);
      const v = y + round(((i * 89.2 + t * (rain ? 260 : snow ? 34 : 16)) % (h + 18)) - 9);
      if (rain) line(u, v, u + 2, v + 7, '#dbf5ffb0');
      else if (snow) box(u, v, i % 3 ? 2 : 3, 2, white);
      else if (night) {
        star(u, v, '#ffff9e', 1);
        if (i % 3 === 0) glow(u, v, 7);
      } else if (settings.season === 'spring' || settings.season === 'autumn')
        box(u, v, 3, 2, settings.season === 'spring' ? '#ffa3b8' : '#f67b35');
    }
    if (!night && !rain)
      for (let i = 0; i < 5; i++) {
        const u = x + round(((i * 271 + t * 19) % (w + 30)) - 15),
          v = y + (round(h * 0.27 + i * 51 + Math.sin(t * 2 + i) * 11) % h);
        if (i < 2) {
          const dy = round(3 * Math.sin(t * 6 + i));
          line(u - 6, v - dy, u, v, ink, 2);
          line(u + 6, v - dy, u, v, ink, 2);
        } else {
          const n = round(2 + Math.sin(t * 11 + i) * 1.5);
          box(u - n, v - 2, n * 2, 4, i % 2 ? '#ff7eaa' : '#ffe765');
          box(u, v - 2, 1, 5, ink);
        }
      }
  }
  function makeRenderer(canvas) {
    const main = canvas.getContext('2d', { alpha: false });
    let land,
      parts = [],
      mini,
      season;
    let painted;
    function prepare(s) {
      season = s;
      pal = palettes[s];
      winter = s === 'winter';
      land = terrain(s);
      parts = [];
      function cache(x, y, w, h, fn) {
        g = surface(w, h);
        g.translate(-x, -y);
        fn();
        const image = g.canvas;
        return (t, sway = 0) => {
          if (!sway) {
            g.drawImage(image, x, y);
            return;
          }
          const top = h - 25;
          g.drawImage(image, 0, 0, w, top, x + sway, y, w, top);
          g.drawImage(image, 0, top, w, h - top, x, y + top, w, h - top);
        };
      }
      function layer(x, y, w, h, fn, tree = false) {
        parts.push({ x, y, w, h, tree, paint: cache(x - w / 2, y - h + 12, w, h, fn) });
      }
      const cityHomes = new Set(
        (City.unpack(scene.home.city.main)?.things || [])
          .filter((t) => t[0] >= City.home && t[0] < City.garden)
          .map((t) => t[0] - City.home),
      );
      layer(3410, 748, 88, 92, () => {
        VillageGoods.paint(g, Avenue.object(38, 0, 298, { season: s, time: scene.time }), 3410, 748, 0.95);
        sign(3410, 702, 'City →');
      });
      for (const plot of T.plots) {
        const relocated = plot.lot >= 8 && cityHomes.has(scene.home.neighbors.homes[plot.lot - 8]);
        const asset = relocated
          ? Avenue.object(13, 0, 0, { season: s, time: scene.time })
          : Porch.facade(plot, scene.home.neighbors, { season: s, time: scene.time });
        layer(plot.x, plot.y, 134, 126, () => VillageGoods.paint(g, asset, plot.x, plot.y));
      }
      for (const { x, y } of T.districts)
        for (const dx of [8, 144, 432, 562])
          for (const dy of [79, 250]) {
            layer(x + dx, y + dy, 80, 92, () => drawTree(x + dx, y + dy, 0.76, x + dx + y + dy), true);
          }
      for (const a of T.piers)
        parts.push({
          ...a,
          paint: (t) => {
            if (a.exp === 2) VillageGoods.paint(g, VoyageArt.museum(scene.time === 'night'), a.x, a.y);
            else {
              VillageGoods.paint(g, VoyageArt.dock(), a.x, a.y);
              VillageGoods.paint(
                g,
                VoyageArt.boat(scene.home.field?.voyage?.boat || [0, 0]),
                a.x - 25,
                a.y + Math.sin(t * 2) * 2,
                0.9,
              );
            }
            sign(
              a.exp === 2 ? a.x : a.x + 38,
              a.y - (a.exp === 2 ? 45 : 27),
              a.exp === 2 ? 'Museum' : 'Port',
            );
          },
        });
      for (const a of T.trails)
        parts.push({
          ...a,
          w: 60,
          h: 48,
          paint: (t) => {
            frame(a.x - 3, a.y - 26, 6, 26, wood);
            frame(a.x - 16, a.y - 34, 32, 23, cream, ink, 2);
            VillageGoods.paint(g, TrailArt.icon([1, 96, 108, 128][a.shop - 6]), a.x, a.y - 16, 0.77);
            star(a.x + 13, a.y - 35 + round(Math.sin(t * 3)), '#ffd663', 3);
          },
        });
      for (const a of T.street)
        parts.push({
          ...a,
          w: 196,
          h: 138,
          paint: (t) => {
            if (!a.shop || a.shop === 5)
              for (let j = 0; j < 3; j++) {
                const v = (t * 13 + j * 11) % 33;
                oval(
                  a.x + 44 + Math.sin(v * 0.18) * 4,
                  a.y - 119 - v,
                  3 + v * 0.11,
                  3 + v * 0.08,
                  '#fff5dd99',
                );
              }
            VillageGoods.paint(
              g,
              VillageAtelier.facade(a.shop, scene.home.house, scene.time === 'night', winter),
              a.x,
              a.y,
            );
            sign(a.x, a.y - 48, VillageGoods.tr(VillageGoods.shops[a.shop], scene.lang));
          },
        });
      T.places.forEach((a, i) => {
        layer(a.x, a.y, a.w + 48, a.h + 46, () => {
          house(a, i);
          frontier(a);
        });
        parts.push({
          x: a.x,
          y: a.y,
          w: a.w,
          h: 156,
          paint: (t) => {
            details(a, t);
            VillageParade.house(g, a, t, scene);
          },
        });
      });
      T.trees.forEach(([x, y, k], i) => layer(x, y, 90, 100, () => drawTree(x, y, k, i), true));
      for (const [x, y] of T.lamps) layer(x, y, 26, 68, () => lamp(x, y));
      if (growth.level >= 6)
        for (const y of [176, 518]) {
          parts.push({ x: 795, y, w: 90, h: 56, paint: (t) => bunting(750, y - 42, t) });
        }
      layer(1062, 525, 86, 110, mill);
      parts.push({
        x: 1062,
        y: 526,
        w: 110,
        h: 128,
        paint: (t) => {
          g.save();
          g.translate(1062, 476);
          g.rotate(t * 0.69);
          for (let j = 0; j < 4; j++) {
            g.rotate(pi / 4);
            box(-2, -43, 4, 46, ink);
            frame(0, -42, 11, 28, cream, wood, 1);
            for (let a = 0; a < 6; a++) box(0, -40 + a * 4, 11, 1, peach);
          }
          g.restore();
          oval(1062, 476, 6, 6, ink);
          oval(1062, 476, 4, 4, peach);
        },
      });
      parts.push({ x: 576, y: 407, w: 110, h: 112, paint: (t) => fountain(576, 387, t) });
      parts.sort((a, b) => a.y - b.y);
      g = surface(T.W, T.H);
      g.drawImage(land, 0, 0);
      for (const a of parts) a.paint(1);
      mini = g.canvas;
    }
    function map(ctx, player, decor = [], east = player?.x >= T.west, residents = []) {
      const offset = east ? T.west : 0;
      ctx.drawImage(mini, offset, 0, T.west, T.H, 0, 0, ctx.canvas.width, ctx.canvas.height);
      for (const a of residents) {
        if (a.inside) continue;
        ctx.fillStyle = '#563258';
        const x = Math.round(((a.x - offset) * ctx.canvas.width) / T.west),
          y = Math.round((a.y * ctx.canvas.height) / T.H);
        const r = player ? 2 : 7;
        ctx.fillRect(x - r, y - r, 2 * r + 1, 2 * r + 1);
        ctx.fillStyle = cream;
        ctx.fillRect(x - r + 1, y - r + 1, 2 * r - 1, 2 * r - 1);
      }
      for (const p of decor) {
        const x = round(((p.x - offset) * ctx.canvas.width) / T.west),
          y = round((p.y * ctx.canvas.height) / T.H);
        const radius = player ? 2 : 4;
        ctx.fillStyle = ink;
        ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
        ctx.fillStyle = '#ffe363';
        ctx.fillRect(x - radius + 1, y - radius + 1, 2 * radius - 2, 2 * radius - 2);
      }
      for (const p of scene.spots) {
        if (p.found || p.id === 6) continue;
        const x = round(((p.x - offset) * ctx.canvas.width) / T.west),
          y = round((p.y * ctx.canvas.height) / T.H),
          r = player ? 3 : 6;
        ctx.fillStyle = ink;
        ctx.fillRect(x - r - 1, y - r - 1, r * 2 + 2, r * 2 + 2);
        ctx.fillStyle = '#ffaf53';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = white;
        ctx.fillRect(x - 1, y - r, 2, 2 * r);
        ctx.fillRect(x - r, y - 1, 2 * r, 2);
      }
      if (!player) return;
      const u = round(((player.x - offset) * ctx.canvas.width) / T.west),
        v = round((player.y * ctx.canvas.height) / T.H),
        r = Math.max(6, ctx.canvas.width / 90);
      for (const [size, color] of [
        [r + 2, ink],
        [r + 1, white],
        [r - 1, '#e62662'],
      ]) {
        ctx.beginPath();
        ctx.arc(u, v, size, 0, pi);
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
    function draw(cam, actors, t, s, target, progress, studio, festival, residents = []) {
      scene = { ...festival, time: s.time, home: studio.journal().fair.play, lang: s.lang };
      const decor = studio.decorations();
      growth = progress;
      const key = scene.home.neighbors;
      if (
        !painted ||
        painted.rev !== key.rev ||
        painted.city !== scene.home.city.main ||
        painted.owner !== studio.journal().owner ||
        painted.time !== s.time ||
        season !== s.season
      ) {
        const layout = Neighbors.pack(key) + scene.home.city.main;
        if (!painted || painted.layout !== layout || painted.time !== s.time || season !== s.season)
          prepare(s.season);
        painted = {
          layout,
          city: scene.home.city.main,
          rev: key.rev,
          owner: studio.journal().owner,
          time: s.time,
        };
      }
      const x = round(cam.x),
        y = round(cam.y),
        w = canvas.width,
        h = canvas.height;
      g = main;
      g.imageSmoothingEnabled = false;
      g.setTransform(1, 0, 0, 1, -x, -y);
      g.drawImage(land, x, y, w, h, x, y, w, h);
      animate(x, y, t, s);
      for (const [u, v, bw, bh] of T.beds) {
        if (u > x + w || v > y + h || u + bw < x || v + bh < y) continue;
        for (let j = 3; j < bw; j += growth.level >= 2 ? 11 : 24)
          flower(u + j + round(Math.sin(t * 3 + j)), v + 2, j % 2 ? rose : white, 2);
      }
      if (target) {
        oval(target.x, target.y, 10, 5, '#fffbce');
        oval(target.x, target.y, 7, 3, '#d87e55');
        star(target.x, target.y - 5, white, 3);
      }
      const list = parts.filter(
        (a) => a.x + a.w / 2 >= x && a.x - a.w / 2 < x + w && a.y >= y - 35 && a.y - a.h < y + h,
      );
      for (const p of decor)
        if (p.x > x - 24 && p.x < x + w + 24 && p.y > y - 8 && p.y < y + h + 46) {
          list.push({
            x: p.x,
            y: p.y,
            w: 44,
            h: 48,
            paint: () => VillageTiles.paint(g, p, t, s.time === 'night'),
          });
        }
      VillageParade.plaza(g, t, scene, s.time === 'night', list);
      for (const a of residents)
        if (a.visible && !a.inside)
          list.push({
            y: a.y,
            paint: () => Porch.paintActor(g, a, scene.home.neighbors, s, t, scene.theme >= 0),
          });
      for (const { x: u, y: v } of T.districts) {
        if (u > x + w || u + 576 < x) continue;
        for (let j = 0; j < 19; j++)
          box(u + 274 + ((j * 13 + Math.floor(t * 6)) % 19), v + 10 + ((j * 37) % 347), 7, 1, '#ffffe688');
      }
      actors.forEach((a, i) => list.push({ y: a.y, paint: () => animal(a, t, !i) }));
      list.sort((a, b) => a.y - b.y);
      const player = actors[0];
      for (const o of list) {
        const fade =
          o.y >= player.y &&
          o.y - player.y < o.h - 26 &&
          Math.abs(o.x - player.x) < (o.tree ? 30 : o.w / 2 - 6);
        if (fade) g.globalAlpha = 0.43;
        o.paint(t, o.tree ? round(Math.sin(t * 1.7 + o.x * 0.011 + o.y * 0.01)) : 0);
        if (fade) g.globalAlpha = 1;
      }
      weather(x, y, t, s, player, decor);
      if (!studio.editing()) VillageParade.air(g, x, y, t, scene, s.time === 'night', player);
      studio.draw(g, t);
    }
    return {
      draw,
      map,
      invalidate: () => {
        season = null;
      },
    };
  }
  root.VillageArt = { makeRenderer, loadFaces, head: (id, blink) => heads[id + blink] };
})(globalThis);
