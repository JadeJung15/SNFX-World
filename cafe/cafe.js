// SNFX-Cafe · shared by the editor, map illustration and portable README updater.
(function makeCafe(root, pet) {
  'use strict';
  const { art, at, sprite, companion, paw, heart, berry, motion } = pet.studio;
  const recipes = [1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 30];
  const upgrades = [1, 3, 5, 10, 20, 30];
  const views = {
    day: ['86d8ed', 'ffe9ba', '83b989', 'ffe1b1', 'ffedc3', 'ca7550', 'f0ac69', 'ff8892'],
    sunset: ['bc88d3', 'ffad83', 'af6584', 'f79989', 'ffcb91', 'ac5055', 'e98763', 'e65774'],
    night: ['302c6e', '7162aa', '393968', '784779', 'af6886', '633559', 'a85766', 'ad4075'],
  };
  const lighting = (view) => (Object.hasOwn(views, view) ? view : 'day');
  // Each public commit has a stable visitor and order. Only three seats need rendering.
  function service(count, special = -1) {
    const total = Number.isSafeInteger(count) && count > 0 ? count : 0;
    const unlocked = recipes.filter((n) => n <= total).length;
    const level = upgrades.filter((n) => n <= total).length;
    const guests = Array.from({ length: Math.min(3, total) }, (_, seat) => {
      const serial = total - seat;
      const available = recipes.filter((n) => n <= serial).length;
      const order = serial === recipes[available - 1] ? available - 1 : (serial - 1) % available;
      const dish =
        seat === 0 && Number.isInteger(special) && special >= 0 && special < unlocked ? special : order;
      return { serial, kind: (serial - 1) % 8, dish };
    });
    return { total, unlocked, level, guests };
  }
  const dark = '512d47',
    honey = 'ffcf65',
    cream = 'fff3da',
    light = 'fffdf4',
    pink = 'ff8496',
    mint = '77cda1';
  const palette = {
    '#': dark,
    w: light,
    c: 'f4d9bf',
    d: 'ba7456',
    b: '804248',
    k: '4b2835',
    y: honey,
    t: 'f2954f',
    p: pink,
    r: 'd94067',
    g: '418268',
    l: mint,
    v: 'b995dd',
    a: '6dbed6',
    s: 'e4b2be',
  };
  const pixels = (rows, ink = {}) => sprite(rows, { ...palette, ...ink });
  const twinkle = pixels(['..w..', '..w..', 'wwyww', '..w..', '..w..']);
  const steam = pixels(['..w.', '.w..', '.w..', '..w.', '..w.', '.w..']);
  const leaf = pixels([
    '....gg..gg',
    '...gllgglg',
    'gg.glgglg.',
    'glggggg...',
    '.gglgglgg.',
    '..ggg.glg.',
    '....g..g..',
  ]);
  const daisy = pixels(['..rr..', '.rwwr.', 'rwyywr', 'rwyywr', '.rwwr.', '..rr..']);
  const cup = [
    '.................',
    '.................',
    '.................',
    '..###########....',
    '.#wwccccccwww#...',
    '.#cbbbbbbbbbc###.',
    '.#wwccccccwww#wc#',
    '.#cwwppwppwww#.c#',
    '..#wwwpppwww#ww#.',
    '..#cwwwpwwwc###..',
    '...#ccwwccc#.....',
    '....#######......',
    '.##############..',
    '#wwwwwwwwwwwwww#.',
    '.##cccccccccc##..',
    '...##########....',
  ];
  const slice = [
    '.......gg........',
    '......gllg.......',
    '.....#rrrp#......',
    '....#rpwrr#......',
    '...#wwrrrrw##....',
    '..#cwwwwwwwww##..',
    '.#wwwwwwwwwwwww#.',
    '.#tycwtyyyywcyt#.',
    '.#ttttttttttttt#.',
    '.#wwrrwwwrrwwwc#.',
    '.#yyyyyyyyyyyyt#.',
    '.#ttttttttttttt#.',
    '#################',
    '#wwwwwwwwwwwwwww#',
    '.##ccccccccccc##.',
    '...###########...',
  ];
  const cookie = [
    '.................',
    '.....#######.....',
    '...##yyyyyyy##...',
    '..#yytyyyybbyy#..',
    '..#ybbtyyybbyy#..',
    '.#yybbtybyyyyyt#.',
    '.#tyyyyytyybbyt#.',
    '.#yyytyyytybbyt#.',
    '.#ybbtyyyyyyytt#.',
    '.#ybbtyybbytytt#.',
    '..#tttyybbtytt#..',
    '..#ttyyyyytttd#..',
    '...##ttttttd##...',
    '.....#######.....',
  ];
  const glass = [
    '.........#ggg....',
    '.....###.#llg....',
    '....#www#g###....',
    '...#wwwcww#......',
    '..#wwcwwwww#.....',
    '.#############...',
    '.#wwpppppppwc#...',
    '.#wppwwpppppc#...',
    '..#wpprppppr#....',
    '..#wprppprpr#....',
    '..#wwpprpppr#....',
    '..#wwwwppwwc#....',
    '...#wwwwwwc#.....',
    '...#ccccccc#.....',
    '....#######......',
  ];
  const donut = [
    '......####.......',
    '....##pppp##.....',
    '..##pwwprypp##...',
    '..#pwyppppwwp#...',
    '.#pwppp##pyppr#..',
    '.#prpp#..#ppwr#..',
    '.#ppy#....#pyp#..',
    '.#rpwp#..#pppr#..',
    '.#ppprp##rwppp#..',
    '.#ryppwppppyrt#..',
    '..#trppyppprtt#..',
    '..#yttrrrrtttd#..',
    '...##tyyyttd##...',
    '.....#######.....',
  ];
  const sundae = [
    '......gg##.......',
    '......#rrp#......',
    '.....#wwrr##.....',
    '....#wwwwwwc#....',
    '...#pswwcwwpr#...',
    '..#ppppwrppprr#..',
    '..#wwwppwpwwwc#..',
    '.##############..',
    '.#awwwsppcwwwa#..',
    '..#awwytttywa#...',
    '...##aaaaaa##....',
    '.....##ww##......',
    '......#wa#.......',
    '....##wwwa##.....',
    '...#wwwwwwaa#....',
    '....########.....',
  ];
  const dishes = [
    pixels(cup),
    pixels(cookie),
    pixels(cup, { b: 'd79764', p: 'ffffff', c: 'edaaa2', w: 'ff737e' }),
    pixels(slice),
    pixels(glass),
    pixels(donut),
    pixels(cup, { w: 'fff3d1', c: 'eaa951', b: '86483f', p: 'a94f46' }),
    pixels(slice, { t: '7bab67', y: 'c9dc7d', r: 'b66b3d', p: 'ffa454' }),
    pixels(glass, { p: 'ffcf55', r: 'ff893d', c: 'ffc376' }),
    pixels(cookie, { y: '644052', t: '805251', b: 'fbb9b4', d: '502d48' }),
    pixels(cup, { w: 'b1efe4', c: '67bfc1', b: '91b853', p: 'ec567b' }),
    pixels(sundae),
  ];
  function icon(i) {
    return '<svg viewBox="0 0 17 16" shape-rendering="crispEdges" aria-hidden="true">' + dishes[i] + '</svg>';
  }
  function plate(p, i, x, y, scale = 1) {
    p.add(at(dishes[i], x, y, scale));
    if ([0, 2, 6, 10].includes(i)) {
      p.add(at(steam, x + 4 * scale, y - 4 * scale, scale, 'vapor'));
      p.add(at(steam, x + 8 * scale, y - 5 * scale, scale, 'vapor later'));
    }
  }
  // A stepped silhouette keeps furniture and tableware on the same pixel grid.
  function box(p, x, y, w, h, c, border = dark) {
    const { rect } = p;
    rect(x + 2, y, w - 4, h, border);
    rect(x, y + 2, w, h - 4, border);
    rect(x + 1, y + 1, w - 2, h - 2, c);
  }
  function planter(p, x, y, k = 1) {
    p.start(x, y, k);
    for (const [u, v] of [
      [-5, -2],
      [0, -6],
      [4, -1],
    ])
      p.add(at(leaf, u, v));
    box(p, -3, 5, 16, 9, 'ba5551');
    p.rect(-3, 5, 16, 3, 'ff9969');
    p.rect(0, 9, 2, 3, 'ffc889');
    p.add(at(daisy, -5, -5) + at(daisy, 7, -8));
    p.end();
  }
  function glassWindow(p, x, view) {
    const [sky, haze, tree] = views[view],
      night = view === 'night',
      { rect, add } = p;
    p.start(x, 14);
    box(p, 0, 0, 90, 60, cream);
    rect(4, 4, 82, 49, sky);
    rect(4, 29, 82, 24, haze);
    rect(4, 24, 82, 5, haze, 0.6);
    rect(4, 20, 82, 4, haze, 0.25);
    if (night) {
      for (const [a, b] of [
        [8, 12],
        [35, 9],
        [19, 28],
        [54, 14],
        [72, 24],
        [31, 22],
      ])
        add(at(twinkle, a, b, 0.7, 'star'));
      rect(60, 8, 9, 10, 'ffeb8c');
      rect(58, 10, 13, 6, 'ffeb8c');
      rect(63, 7, 8, 8, sky);
    } else {
      rect(58, 10, 12, 10, 'fff7bd');
      rect(60, 8, 8, 14, 'fff7bd');
      for (const [a, b] of [
        [7, 17],
        [55, 22],
        [29, 10],
      ]) {
        rect(a, b, 20, 3, light, 0.9);
        rect(a + 4, b - 2, 11, 2, light, 0.9);
        rect(a + 8, b - 4, 5, 2, light, 0.9);
      }
    }
    for (let i = 0; i < 8; i++) {
      const y = 31 - ((i * 7) % 10);
      rect(4 + i * 10, y + 3, 12, 48 - y, tree);
      rect(7 + i * 10, y, 6, 4, tree);
      rect(8 + i * 10, y + 2, 3, 2, cream, 0.45);
    }
    for (let i = 0; i < 3; i++) {
      const u = 12 + i * 26,
        v = 34 + (i % 2) * 5;
      rect(u, v, 17, 14, night ? '605282' : 'fff0c7');
      for (let j = 0; j < 4; j++) rect(u - 2 + j * 2, v - j * 2, 21 - j * 4, 2, night ? '30284b' : 'd86862');
      rect(u + 3, v + 4, 4, 5, night ? honey : 'ac7171');
      rect(u + 10, v + 4, 4, 5, night ? honey : 'ac7171');
    }
    for (const u of [0, 43, 86]) {
      rect(u, 4, 4, 51, '854352');
      rect(u, 4, 2, 51, 'ffc886');
    }
    rect(1, 34, 88, 3, '804047');
    rect(1, 34, 88, 1, cream);
    rect(-1, 54, 92, 5, '9a4c51');
    rect(-2, 54, 94, 2, 'ffebac');
    p.end();
  }
  function lamp(p, x, y) {
    const { rect, add } = p;
    rect(x, 0, 2, y, dark);
    add(
      at(
        pixels([
          '.....###.....',
          '....#yyy#....',
          '...#ytttt#...',
          '..#yttyttt#..',
          '.#ytyyyyttt#.',
          '#yyyyyyyyyyy#',
          '#############',
          '...#wwwww#...',
          '....#www#....',
          '.....###.....',
        ]),
        x - 7,
        y,
        1.3,
      ),
    );
    rect(x - 9, y + 11, 20, 6, honey, 0.18);
  }
  function interior(p, view, level) {
    const [, , , wall, trim, wood, floor, awning] = views[view];
    const { rect, add } = p;
    rect(0, 0, 320, 170, wall);
    for (let i = 0; i < 320; i += 12) rect(i, 0, 5, 78, trim, 0.35);
    glassWindow(p, 6, view);
    glassWindow(p, 224, view);
    // Chalkboard sign and varnished frame
    box(p, 115, 12, 90, 30, '9c5352');
    box(p, 117, 14, 86, 26, 'ffcf82');
    box(p, 119, 16, 82, 22, '2d525b');
    const logo = pixels([
      '.wwww..www..wwwww.wwwww',
      'w.....w...w.w.....w....',
      'w.....w...w.w.....w....',
      'w.....wwwww.wwww..wwww.',
      'w.....w...w.w.....w....',
      'w.....w...w.w.....w....',
      '.wwww.w...w.w.....wwwww',
    ]);
    add(at(logo, 137, 20, 2));
    add(at(heart, 123, 23, 1.25) + at(heart, 187, 23, 1.25));
    if (level >= 2) {
      for (const u of [96, 203]) {
        rect(u, 40, 21, 4, dark);
        rect(u, 40, 21, 2, 'bb6b4a');
        for (let j = 0; j < 2; j++) {
          box(p, u + 2 + 9 * j, 29 - j * 3, 8, 11 + j * 3, j ? 'ec9063' : mint);
          rect(u + 2 + 9 * j, 29 - j * 3, 8, 2, '9a5050');
          rect(u + 4 + 9 * j, 33, 4, 4, cream);
        }
      }
    }
    rect(0, 0, 320, 6, dark);
    for (let x = 0; x < 320; x += 16) {
      const red = x % 32 === 0;
      rect(x, 0, 16, 12, dark);
      rect(x + 2, 10, 12, 4, dark);
      rect(x, 0, 16, 11, red ? awning : cream);
      rect(x + 2, 10, 12, 3, red ? awning : cream);
      rect(x, 0, 16, 3, wood, 0.34);
      rect(x + 2, 10, 12, 2, red ? 'c54062' : 'ecaf79', 0.65);
    }
    for (const x of [27, 288]) lamp(p, x, 21);
    if (level >= 4)
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 11; i++) {
          const x = 7 + j * 203 + i * 10,
            y = 11 + Math.round(9 * Math.sin((i * Math.PI) / 10));
          rect(x - 4, y, 10, 2, dark);
          rect(x, y, 2, 5, dark);
          rect(x - 1, y + 4, 4, 4, i % 2 ? pink : honey);
          add(at(twinkle, x - 2, y + 3, 1, 'star'));
        }
    if (level >= 5)
      for (const x of [1, 96, 214, 310]) {
        for (let j = 0; j < 4; j++) add(at(leaf, x - (j % 2) * 4, 6 + j * 5));
        add(at(berry, x - 2, 19, 0.84, 'float'));
      }
    rect(0, 98, 320, 72, wood);
    for (let j = 0; j < 5; j++) {
      const y = 109 + 13 * j;
      rect(0, y, 320, 12, floor);
      for (let i = 0; i < 7; i++) {
        const x = i * 53 + (j % 2) * 22;
        rect(x, y, 1, 12, wood);
        rect(x + 6, y + 3, 17, 1, trim, 0.45);
        rect(x + 30, y + 8, 8, 1, wood, 0.4);
      }
    }
    if (level >= 6) {
      box(p, 29, 125, 262, 43, 'c04b69');
      box(p, 32, 127, 256, 39, 'f6888e', 'ffcb86');
      for (let x = 38; x < 289; x += 9) rect(x, 161, 5, 2, 'ffd59b');
      for (const x of [106, 207]) add(at(twinkle, x, 17, 1.6, 'star'));
    }
  }

  // Arrange the worktop in front of the staff, then place the moving tools on it.
  function kitchen(p, level) {
    const { rect, add } = p;
    const stations = [64, 125, 193, 254];
    pet.buddies.forEach((pal, i) => {
      const x = stations[i];
      add(
        at(
          companion(i === 1 ? 'love' : 'play', [mint, pink, 'ac8ed9', honey][i], i === 2 ? 3 : 1, pal),
          x,
          41,
          1.07,
        ),
      );
      if (i === 0 || i === 3)
        add(
          at(
            pixels([
              '..####..####..',
              '.#wwww##wwww#.',
              '#wwwwwwwwwwww#',
              '#cwwwwwwwwwwc#',
              '.##wwwwwwww##.',
              '..#wwwwwwww#..',
              '..#cccccccc#..',
              '..##########..',
            ]),
            x - 9,
            37,
            1.4,
            'breathe',
          ),
        );
    });
    rect(0, 78, 320, 37, dark);
    rect(0, 82, 320, 29, 'a94f47');
    for (let x = 0; x < 320; x += 16) {
      rect(x, 88, 15, 21, 'cf7151');
      rect(x + 1, 88, 2, 21, 'ee9762');
      rect(x + 6, 91, 2, 6, 'b25c45');
    }
    rect(0, 77, 320, 9, dark);
    rect(0, 78, 320, 5, 'ffd397');
    rect(0, 78, 320, 2, 'fff3cb');
    rect(0, 83, 320, 2, 'ed935d');
    rect(0, 109, 320, 2, 'ffb974');
    // Espresso machine with a portafilter and flowing coffee
    box(p, 6, 50, 36, 32, '4c918e');
    box(p, 8, 52, 32, 9, '83e9cd');
    for (let i = 0; i < 3; i++) rect(11 + i * 6, 55, 4, 3, [cream, honey, pink][i]);
    rect(31, 54, 5, 5, dark);
    rect(32, 54, 3, 4, cream);
    rect(12, 61, 23, 18, '713d4e');
    rect(19, 61, 9, 3, 'fdbb72');
    rect(28, 61, 15, 2, dark);
    add(at('<path fill="#eb975e" d="M0 0h2v8h-2z"/>', 22, 64, 1, 'brew'));
    plate(p, 0, 17, 67, 0.88);
    // Bori stirs a drink. Nabi pours milk. Mochi decorates cake. Dubu plates a cookie.
    plate(p, 2, 56, 68);
    add(
      at(
        pixels([
          '..........##',
          '.........#c#',
          '........#c#.',
          '.......#c#..',
          '......#c#...',
          '.....#c#....',
          '....#c#.....',
          '...#c#......',
          '..#c#.......',
          '.#c#........',
          '.##.........',
        ]),
        64,
        63,
        1,
        'stir',
      ),
    );
    add(at(paw, 68, 62, 1, 'stir'));
    plate(p, 0, 117, 68);
    add(at('<path d="M0 0h2v9h-2z" fill="#fff7ed"/>', 129, 64, 1, 'milk'));
    add(
      at(
        pixels([
          '.....#######',
          '...##cwwwwc#',
          '..#wccwwwwc#',
          '.#wwwwwwwwc#',
          '##cwwwwwwwc#',
          '..#cwwwwwc#.',
          '...#######..',
        ]) + at(paw, 8, 3),
        129,
        61,
        1,
        'pour',
      ),
    );
    plate(p, 3, 187, 65);
    add(at(paw, 182, 69, 1, 'snack'));
    plate(p, 1, 246, 68);
    add(at(paw, 258, 70, 1, 'snack'));
    if (level >= 1) {
      planter(p, 94, 68, 0.95);
      planter(p, 221, 68, 0.95);
    }
    if (level >= 3) {
      box(p, 277, 54, 40, 29, '9c5056');
      box(p, 279, 56, 36, 24, 'a2ded7');
      for (let i = 0; i < 2; i++) {
        rect(279, 67 + i * 11, 36, 2, '884346');
        plate(p, i ? 5 : 3, 283, 57 + i * 11, 0.63);
        plate(p, i ? 1 : 3, 300, 57 + i * 11, 0.63);
      }
      rect(285, 57, 3, 21, light, 0.52);
      rect(290, 57, 1, 21, light, 0.45);
    } else planter(p, 291, 61, 1.45);
    // A second shelf below the bar
    for (const x of [113, 198]) {
      box(p, x, 93, 10, 10, 'b75449', '91463f');
      add(at(heart, x + 1, 95));
    }
  }
  const colors = [
    ['cd8254', '965351', 'ffde9e'],
    ['ffdf69', 'f29c4d', 'fff3ba'],
    [light, '4c3b57', 'fbd6ce'],
    ['95da82', '5aa875', 'e1f1a7'],
    ['f4ad68', 'b35e47', 'fff1ca'],
    ['54719b', '374773', 'fff9df'],
    ['acb4cc', '777b9e', 'e6edfc'],
    ['fff4df', 'e1aa87', 'ffcd9e'],
  ];
  function table(p) {
    for (const x of [-25, 20]) p.rect(x, 40, 5, 14, dark);
    box(p, -29, 36, 59, 11, '99434e');
    box(p, -31, 30, 63, 12, 'f7a679');
    box(p, -28, 29, 57, 10, 'ffe5b1', 'b35a4e');
  }
  function guest(p, { kind, dish, serial }, seat) {
    const { rect, add } = p;
    const [fur, shade, belly] = colors[kind];
    add('<g data-guest="' + serial + '" data-order="' + dish + '">');
    box(p, -18, 9, 37, 32, 'b95051');
    box(p, -16, 11, 33, 22, 'ff9394');
    box(p, -10, 18, 21, 18, shade);
    const face = art();
    const r = face.rect;
    if (kind === 1 || kind === 5) {
      face.add(at(pixels(['..##..##.', '.#ff##ff#', '..#ffff#.', '...#ff#..'], { f: fur }), -4, -4));
    } else if (kind !== 7) {
      for (const x of [-15, 6]) {
        const big = kind === 6;
        box(
          face,
          x + (big ? (x < 0 ? -3 : 1) : 0),
          -4,
          big ? 12 : 10,
          big ? 13 : 10,
          [2, 6].includes(kind) ? shade : fur,
        );
        if (![2, 3].includes(kind)) r(x + 2 + (big ? (x < 0 ? -2 : 2) : 0), -2, 6, 6, big ? belly : pink);
      }
    }
    // Stack symmetrical rows for rounded cheeks.
    for (const [y, h, w] of [
      [0, 1, 7],
      [1, 1, 10],
      [2, 2, 12],
      [4, 3, 13],
      [7, 10, 14],
      [17, 2, 13],
      [19, 1, 12],
      [20, 1, 10],
      [21, 1, 7],
    ]) {
      r(-w, y, 2 * w + 1, h, dark);
      if (y > 0 && y < 21) r(1 - w, y, 2 * w - 1, h, y === 20 ? shade : fur);
    }
    if (kind === 7) {
      for (let i = 0; i < 5; i++) box(face, -14 + i * 5, -2 + (i % 2), 9, 10, fur);
      for (let i = 0; i < 4; i++) r(-10 + 5 * i, 0, 5, 8, fur);
      for (const x of [-16, 10]) box(face, x, 6, 7, 8, fur);
    }
    if (kind === 5 || kind === 4) {
      r(-10, 8, 21, 10, belly);
      r(-8, 6, 6, 3, belly);
      r(3, 6, 6, 3, belly);
    }
    if (kind === 0 || kind === 3 || kind === 4) {
      r(-5, 12, 11, 6, belly);
      r(-3, 11, 7, 8, belly);
    }
    for (const x of [-7, 5]) {
      if (kind === 2) box(face, x - 2, 6, 7, 9, shade);
      if (kind === 3) {
        r(x - 1, -2, 5, 8, fur);
        r(x - 1, 6, 5, 8, light);
      }
      r(x, 9, 3, 4, kind === 2 ? '281b32' : dark);
      r(x, 9, 1, 1, light);
      r(x + (x < 0 ? -3 : 2), 14, 4, 2, pink);
    }
    if (kind === 6) box(face, -2, 10, 5, 6, dark);
    else if (kind === 1 || kind === 5) box(face, -4, 12, 9, 5, 'ff9e43', 'c36141');
    else
      face.add(
        at(
          pixels(kind === 3 ? ['#.....#', '.#####.'] : ['.###.', '..#..', '.#.#.']),
          kind === 3 ? -3 : -2,
          13,
        ),
      );
    add(at(face.svg(), 0, 0, 1, 'nibble'));
    table(p);
    const cloth = seat === 0 ? 'ee7984' : '65b49a';
    rect(-13, 30, 27, 15, cream);
    for (let i = -13; i <= 11; i += 6) rect(i, 30, 3, 15, cloth, 0.55);
    for (let i = 32; i <= 43; i += 6) rect(-13, i, 27, 3, cloth, 0.55);
    rect(-13, 45, 27, 1, dark);
    p.start(0, 0, 1, 'taste');
    plate(p, dish, -9, 20, 1.15);
    for (const x of [-12, 6]) box(p, x, 25, 7, 6, fur);
    p.end(2);
    if (seat === 0) add(at(heart, 17, 0, 1.35, 'float'));
    if ([1, 3, 5, 7, 9, 11].includes(dish)) plate(p, 0, 14, 22, 0.8);
    else if (serial > 1) plate(p, 1, 14, 25, 0.72);
    add(at(twinkle, -22, 5, 0.8, 'star'));
    p.end();
  }
  const anim = `<style>
@media(prefers-reduced-motion:no-preference){
 .vapor{animation:coffeeSteam 2.2s steps(8) infinite}
 .later{animation-delay:-1.1s}
 .brew{animation:dispense 3s steps(6) infinite}
 .milk{animation:dispense 3.6s steps(7) infinite}
 .stir{animation:swirl 1.6s steps(4) infinite}
 .pour{animation:pitcher 3.6s steps(5) infinite}
 .taste{animation:toMouth 4.5s steps(6) infinite}
 .nibble{animation:chew 4.5s steps(2) infinite}
 .left .taste,.left .nibble{animation-delay:-1.6s}
 .right .taste,.right .nibble{animation-delay:-3.1s}
 .welcomeIn{animation:walkIn .55s steps(6)}
}
@keyframes walkIn{from{transform:translateY(10px);opacity:.25}}
@keyframes coffeeSteam{0%{opacity:0}20%,55%{opacity:.95}80%{transform:translate(-1px,-5px)}100%{opacity:0;transform:translate(1px,-8px)}}
@keyframes dispense{0%,15%,83%,100%{transform:scaleY(0)}25%,74%{transform:scaleY(1)}}
@keyframes swirl{25%{transform:translate(-3px,-1px)}50%{transform:translate(-4px,1px)}75%{transform:translate(-1px,1px)}}
@keyframes pitcher{0%,10%,88%,100%{transform:translate(3px,-2px) rotate(12deg)}20%,76%{transform:rotate(-12deg)}}
@keyframes toMouth{0%,18%,60%,100%{transform:translateY(0)}35%,47%{transform:translateY(-7px)}}
@keyframes chew{33%,41%,50%{transform:translateY(2px)}37%,46%,58%{transform:translateY(0)}}
</style>`;
  function scene(options = {}) {
    const { total, level, guests } = service(options.total, options.special);
    const view = lighting(options.view);
    const p = art();
    p.add(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 170" width="1280" height="680" role="img" shape-rendering="crispEdges"><title>SNFX-Cafe · ' +
        total +
        (total === 1 ? ' guest</title>' : ' guests</title>'),
    );
    if (options.animated !== false) p.add(motion + anim);
    interior(p, view, level);
    kitchen(p, level);
    for (const x of [10, 295]) planter(p, x, 123, 2);
    for (let seat = 0; seat < 3; seat++) {
      p.start([160, 77, 243][seat], seat ? 100 : 108, 1, ['welcomeIn', 'left', 'right'][seat]);
      if (guests[seat]) guest(p, guests[seat], seat);
      else {
        table(p);
        planter(p, -4, 23, 0.8);
      }
      p.end(2);
    }
    p.add('</svg>');
    return p.svg();
  }
  function updater(user, options) {
    if (typeof pet.source !== 'function') return null;
    const config = JSON.stringify({
      user: pet.login(user),
      view: lighting(options.view),
      animated: options.animated !== false,
    });
    return `/* SNFX-Cafe · MIT · JadeJung15. See LICENSE. */
(${pet.source()})(globalThis);
const pet = module.exports;
(${makeCafe.toString()})(globalThis, pet);
const config = ${config};
const fs = require('node:fs');
const output = require('node:path').join(__dirname, 'snfx-cafe.svg');
pet.lookup(config.user, AbortSignal.timeout(15000)).then(({ total }) => {
  const svg = module.exports.scene({ ...config, total });
  const file = fs.lstatSync(output, { throwIfNoEntry: false });
  if (file && (!file.isFile() || file.nlink !== 1 ||
    !fs.readFileSync(output, 'utf8').includes('<title>SNFX-Cafe · '))) {
    throw Error('Check snfx-cafe.svg. Expected a cafe image.');
  }
  fs.writeFileSync(output, svg);
  console.log('Updated snfx-cafe.svg with', total, 'guests. Review the image before committing.');
}).catch(error => { console.error('Update failed', error.message); process.exitCode = 1; });
`;
  }

  const api = { service, scene, icon, recipes, upgrades, views, updater };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Cafe = api;
})(globalThis, typeof module !== 'undefined' ? require('../pet/pet.js') : globalThis.Pet);
