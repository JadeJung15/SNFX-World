// SNFX-Garden · one drawing for the map, editor and downloadable README image.
(function makeGarden(root, pet) {
  'use strict';
  const { art, at, sprite, landscape, random, companion, heart, motion } = pet.studio;
  const arrivals = [1, 5, 10, 20];
  const views = ['spring', 'summer', 'autumn', 'night'];
  const mixes = ['rainbow', 'rose', 'honey', 'lilac'];
  const capacity = 24;
  const count = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);

  // A rolling bed keeps even a garden with thousands of commits in full bloom.
  // The next commit replaces only the oldest flower, with a different species.
  function growth(n) {
    const total = count(n);
    const flowers = Array(capacity).fill(0);
    for (let i = 0; i < Math.min(total, capacity); i++) flowers[(total - i - 1) % capacity] = total - i;
    return { total, flowers, visitors: pet.buddies.filter((_, i) => total >= arrivals[i]) };
  }

  // Each flower has its own silhouette, highlight and shaded rim.
  const blossoms = [
    [
      '..##...##..',
      '.#xx#.#pp#.',
      '.#xpp#pps#.',
      '.#pppppps#.',
      '.#pxpppss#.',
      '.#pppppss#.',
      '..#pssss#..',
      '...#####...',
    ],
    [
      '....###....',
      '.###xxx###.',
      '#xpppxppps#',
      '#xp#yyy#ps#',
      '.#pyywoyp#.',
      '#xppyoopps#',
      '#pp#ppp#ss#',
      '.##pssss##.',
      '...#####...',
    ],
    [
      '...#####...',
      '..#xppxp#..',
      '.#xppppps#.',
      '#xp#####ps#',
      '#pp#yoy#ps#',
      '#ps#ooo#ps#',
      '.#ps###ss#.',
      '..#pssss#..',
      '...#####...',
    ],
    [
      '.....#.....',
      '....#x#....',
      '.###xpx###.',
      '#xppppppps#',
      '.#xppyyps#.',
      '..#ppoyps#.',
      '..#ppppps#.',
      '.#pps#psss#',
      '.###..####.',
    ],
    [
      '...##.##...',
      '.##xx#xp##.',
      '#xppppppps#',
      '#xpp###pws#',
      '.#p#xps#s#.',
      '.#pp#ss#s#.',
      '..#sp##ss#.',
      '...#ssss#..',
      '....####...',
    ],
  ];
  const petals = [
    ['983761', 'ed4676', 'ff83a1', 'ffe3d8'],
    ['b36334', 'ff9b35', 'ffda48', 'fff4a5'],
    ['5f468f', '8a65dd', 'c0a0ff', 'f4e7ff'],
    ['946084', 'ffbbd2', 'fff7ed', 'ffffff'],
    ['345799', '438dd1', '75dfff', 'eeffff'],
    ['ad4748', 'ff7853', 'ffab80', 'fff6bf'],
  ];
  const palettes = {
    rainbow: [0, 1, 2, 3, 5, 4],
    rose: [0, 3, 5, 0, 3, 0],
    honey: [1, 5, 3, 1, 5, 1],
    lilac: [2, 4, 3, 2, 4, 2],
  };
  function blossom(kind, color) {
    const [edge, shade, face, light] = petals[color];
    return sprite(blossoms[kind], {
      '#': edge,
      s: shade,
      p: face,
      x: light,
      y: 'ffe457',
      o: 'cf7135',
      w: 'fff2c4',
    });
  }
  const leaf = sprite(
    ['.....gg....', '.....lg....', '.ggg.lg..gg', '.glhggggghg', '..glhlglhlg', '...gglllg..', '.....ggg...'],
    { g: '226057', l: '48aa61', h: 'aff165' },
  );
  const sprout = sprite(['gg....gg', 'glg..ghg', '.ghg.glg', '..ggggg.', '...gg...'], {
    g: '337457',
    l: '63bc69',
    h: 'd5ef76',
  });
  function flowerIcon(mix) {
    return (
      '<svg viewBox="0 0 11 10" aria-hidden="true" shape-rendering="crispEdges">' +
      blossom([1, 4, 2, 3][mixes.indexOf(mix)], [3, 0, 1, 2][mixes.indexOf(mix)]) +
      '</svg>'
    );
  }

  const can = sprite(
    [
      '..#..............',
      '.#h#...#######...',
      '#hh#..#hhhhhbb##.',
      '.##b###bbbbbbs#b#',
      '...#bb#bwbbwbs#h#',
      '....#bbbwwwwbs#b#',
      '.....##bbwwbbs##.',
      '......#sssssss#..',
      '.......#######...',
    ],
    { '#': '354879', b: '50b6db', h: 'b7f8ff', s: '337cb2', w: 'fff7d6' },
  );
  const bee = sprite(
    ['..ww.ww..', '.wcw.wcw.', '..#####..', '.#yy#yy#.', '##yy#y##.', '.#oo#oo#.', '..#####..'],
    { '#': '513251', y: 'ffd645', o: 'f4923e', w: 'ffffff', c: 'b7efff' },
  );
  const glint = sprite(['..x..', '..x..', 'xxxxx', '..x..', '..x..']);
  const timber = '733e53';
  function windmill(p, night) {
    const { path, rect, add, start, end } = p;
    start(41, 43);
    path('M-14 0h28v16h2v12h3v11h-38V28h3V16h2Z', timber);
    path('M-12 0h24v17h2v12h3v8h-34v-8h3V17h2Z', 'fff3d4');
    path('M7 1h5v16h2v12h3v8H8V19H7Z', 'e9a882');
    for (const [x, y] of [
      [-10, 12],
      [4, 18],
      [-14, 26],
      [9, 30],
      [-11, 33],
    ])
      rect(x, y, 4, 2, 'df8162');
    path('M-19 5v-5h4v-5h4v-5h5v-5h4v-4h5v4h4v5h5v5h4v5h4v5Z', timber);
    path('M-16 2h33v-2h-3v-4h-4v-5H5v-4H2v-3h-3v3h-3v4h-5v5h-4v4h-3Z', 'df535c');
    path('M-13 0h3v-5h4v-3h4v-4h2v4h-3v5h-4v3h-4v2h-2Z', 'ffaf7c');
    rect(-5, 22, 11, 16, timber);
    rect(-3, 24, 7, 14, 'ae6258');
    rect(1, 30, 2, 2, 'ffe68b');
    rect(-4, 9, 9, 10, timber);
    rect(-3, 10, 7, 8, night ? 'ffb334' : '8dd4df');
    rect(0, 10, 1, 8, 'fff7c5');
    rect(-3, 13, 7, 1, 'fff7c5');
    add('<g transform="rotate(28)"><g class="mill">');
    for (let i = 0; i < 4; i++) {
      add('<g transform="rotate(' + 90 * i + ')">');
      rect(-1, -29, 3, 29, timber);
      rect(-1, -30, 9, 22, timber);
      rect(0, -29, 7, 20, 'fff5dd');
      for (let y = -28; y < -10; y += 5) rect(2, y, 5, 2, 'efa875');
      end();
    }
    end(2);
    rect(-3, -3, 7, 7, timber);
    rect(-2, -2, 5, 5, 'ffb550');
    rect(-1, -1, 2, 2, 'fff5bc');
    end();
  }
  function meadow(p, view) {
    const { add, path, rect } = p,
      rng = random(680);
    const night = view === 'night';
    add(at(landscape(night ? 'spring' : view, night, true) + '</g>', 0, -8, 0.8));
    windmill(p, night);
    const [shadow, lawn, shine] = {
      spring: ['549581', '92cc84', 'd4eb8b'],
      summer: ['398969', '7ac96d', 'bdeb76'],
      autumn: ['a36756', 'e69a58', 'ffcf69'],
      night: ['373866', '526796', '809cb5'],
    }[view];
    rect(0, 82, 320, 88, shadow);
    rect(0, 88, 320, 76, lawn);
    // Clipped hedges behind the cream picket fence.
    for (let x = -8; x < 340; x += 11) {
      const y = 68 + Math.round(rng() * 7);
      rect(x, y + 3, 16, 16, shadow);
      rect(x + 3, y, 10, 11, shadow);
      rect(x + 3, y, 8, 2, lawn);
      rect(x + 1, y + 2, 4, 2, lawn);
      rect(x + 7, y + 5, 3, 2, shine);
    }
    for (const y of [77, 84]) {
      rect(0, y, 320, 4, '995660');
      rect(0, y, 320, 3, 'f8c18e');
      rect(0, y, 320, 1, 'fff4cc');
    }
    for (let x = 4; x < 320; x += 13) {
      path('M' + x + ' 89v-16h2v-2h4v2h2v16Z', '935b5e');
      rect(x + 1, 74, 6, 14, 'ffc697');
      rect(x + 1, 73, 4, 14, 'fff4cf');
      rect(x + 2, 72, 3, 2, 'fff4cf');
      rect(x + 3, 78, 1, 1, 'b96b5d');
      rect(x + 3, 85, 1, 1, 'b96b5d');
    }
    for (let j = 0; j < 206; j++) {
      const x = Math.floor(rng() * 320),
        y = 89 + Math.floor(rng() * 81);
      rect(x, y, 2 + Math.floor(rng() * 6), 1, j % 3 ? shine : shadow, 0.75);
      if (j % 5 === 0) rect(x + 1, y - 2, 1, 2, shine);
    }
    path('M151 89h18v12h-3v12h8v18h4v13h4v26h-44v-22h5v-14h3v-23h8v-11h-3Z', 'ffe6ac');
    for (let i = 0; i < 24; i++)
      rect(150 + Math.floor(rng() * 18), 95 + i * 3, (i % 3) + 2, 1, i % 2 ? 'ffcc88' : 'fff3cb');
    for (const [x, y] of [
      [146, 152],
      [158, 132],
      [154, 162],
      [161, 116],
    ]) {
      rect(x, y, 11, 4, 'd59575');
      rect(x - 1, y, 10, 3, 'fff6d5');
    }
    if (night) {
      rect(0, 0, 320, 170, '20234e', 0.2);
      for (const [x, y] of [
        [258, 24],
        [105, 49],
        [44, 93],
        [208, 38],
        [282, 71],
        [29, 61],
        [71, 14],
        [294, 91],
      ]) {
        add(
          at('<circle r="6" fill="url(#light)"/><path fill="#ffff9e" d="M-1 -1h2v2h-2Z"/>', x, y, 1, 'float'),
        );
      }
    }
    // Two terraced beds leave a little path through the centre.
    for (const x of [4, 183]) {
      rect(x, 118, 133, 46, shadow);
      rect(x, 115, 133, 47, '763e4b');
      rect(x + 2, 117, 129, 42, 'ac6550');
      for (const y of [133, 155]) {
        rect(x + 1, y, 131, 5, 'e58a55');
        rect(x + 1, y, 131, 2, 'ffcd83');
        rect(x + 1, y + 5, 131, 2, '763e4b');
        for (let j = 0; j < 6; j++) {
          const left = x + 2 + j * 22;
          rect(left, y - 6, 18, 3, '87494a');
          rect(left + 4, y - 7, 11, 1, '87494a');
          rect(left + 2, y - 6, 2, 1, 'ffbd73');
          rect(left + 17, y - 9, 1, 1, 'ffca93');
          rect(left + 1, y + 2, 2, 2, '9f5351');
          rect(left + 18, y + 1, 1, 4, 'ad5e53');
          rect(left + 8, y + 3, 6, 1, 'f9b969');
        }
      }
    }
    add(at(can, 147, 136, 1.45));
    for (const [x, y, k] of [
      [17, 96, 1.2],
      [29, 100, 0.8],
      [283, 99, 1],
      [299, 94, 1.25],
    ]) {
      add(
        at(
          sprite(['...###...', '.##rrr##.', '#rxrrwxr#', '#rrrrrrr#', '.#######.', '...#w#...', '...###...']),
          x,
          y,
          k,
        ),
      );
    }
  }
  function plant(p, flowers, mix, latest) {
    const order = [5, 7, 0, 9, 4, 11, 2, 6, 1, 10, 3, 8];
    // Alternate between beds and between front and back for a natural spread.
    const slots = [];
    flowers.forEach((serial, i) => {
      const row = (i + Math.floor(i / 12)) % 2,
        col = order[i % 12];
      const x = 15 + (col % 6) * 22 + (col >= 6 ? 179 : 0);
      slots[row * 12 + col] = { serial, x, y: 128 + row * 22 };
    });
    for (const { serial, x, y } of slots) {
      if (!serial) {
        p.add(at(sprout, x - 4, y - 4));
        continue;
      }
      const turn = Math.floor((serial - 1) / capacity),
        pos = (serial - 1) % capacity;
      const seed = pos * 7 + Math.floor(pos / 3) + turn;
      const color = palettes[mix][seed % 6],
        kind = (pos * 3 + Math.floor(pos / 5) + turn) % 5;
      const top = y - 17 - ((pos * 7 + turn) % 4);
      p.add(at(leaf, x - 6, y - 6, 1.1));
      p.rect(x - 1, top + 8, 2, y - top - 9, '21634f');
      if (serial === latest) {
        p.add(at(glint, x - 10, top - 1, 0.9, 'star') + at(glint, x + 7, top + 4, 0.7, 'star'));
      }
      p.add(at(blossom(kind, color), x - 7, top, 1.35, serial === latest ? 'fresh' : ''));
    }
  }
  const css = `<style>
  @media(prefers-reduced-motion:no-preference){
    .mill{animation:turn 26s steps(144) infinite}
    .pollinate{animation:visit 6s steps(22) infinite}
    .fresh{animation:bloom .6s steps(6) backwards;transform-origin:7px 12px}
    .flutter{animation:visit 5s steps(18) -3s infinite reverse}
  }
  @keyframes turn{to{transform:rotate(360deg)}}
  @keyframes visit{25%{transform:translate(12px,-6px)}60%{transform:translate(26px,1px)}80%{transform:translate(14px,4px)}}
  @keyframes bloom{from{transform:translateY(4px) scale(.15)}75%{transform:scale(1.14)}}
  </style>`;
  function scene(options = {}) {
    const { total, flowers, visitors } = growth(options.total);
    const view = views.includes(options.view) ? options.view : 'spring';
    const mix = mixes.includes(options.mix) ? options.mix : 'rainbow';
    const p = art();
    p.add(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 170" width="1280" height="680" role="img" shape-rendering="crispEdges"><title>SNFX-Garden · ' +
        total +
        ' blooms</title>',
    );
    if (options.animated !== false) p.add(motion + css);
    meadow(p, view);
    const locations = [[160], [130, 190], [160, 99, 221], [130, 191, 69, 252]][visitors.length - 1];
    visitors.forEach((key, i) => {
      const x = locations[i],
        y = i % 2 ? 59 : 61;
      p.rect(x - 19, y + 45, 40, 4, '452e55', 0.35);
      p.start(x, y);
      p.add('<g class="pal ' + key + '">');
      p.add(
        at(companion(['play', 'eat', 'love', 'play'][i], pet.tones[[3, 1, 0, 4][i]], 3, key), 0, 0, 1.13),
      );
      p.add(at(heart, i % 2 ? -21 : 14, i === 2 ? -15 : -7, 1, 'float'));
      p.end(2);
    });
    plant(p, flowers, mix, total);
    p.add(at(bee, 81, 27, 1.1, 'pollinate') + at(bee, 254, 38, 1, 'flutter'));
    p.add('</svg>');
    return p.svg();
  }
  function updater(user, options) {
    // A previously cached World may have sprites but no portable source.
    if (typeof pet.source !== 'function') return null;
    const config = JSON.stringify({
      user: pet.login(user),
      view: views.includes(options.view) ? options.view : 'spring',
      mix: mixes.includes(options.mix) ? options.mix : 'rainbow',
      animated: options.animated !== false,
    });
    return `/* SNFX-Garden · MIT · JadeJung15. See LICENSE. */
(${pet.source()})(globalThis);
const pet = module.exports;
(${makeGarden.toString()})(globalThis, pet);
const config = ${config};
const fs = require('node:fs');
const output = require('node:path').join(__dirname, 'snfx-garden.svg');
pet.lookup(config.user, AbortSignal.timeout(15000)).then(({ total }) => {
  const svg = module.exports.scene({ ...config, total });
  const file = fs.lstatSync(output, { throwIfNoEntry: false });
  if (file && (!file.isFile() || file.nlink !== 1 ||
    !fs.readFileSync(output, 'utf8').includes('<title>SNFX-Garden · '))) {
    throw Error('Check snfx-garden.svg. Expected a garden image.');
  }
  fs.writeFileSync(output, svg);
  console.log('Updated snfx-garden.svg with', total, 'blooms. Review the image before committing.');
}).catch(error => { console.error('Update failed', error.message); process.exitCode = 1; });
`;
  }
  const api = { growth, scene, arrivals, views, mixes, capacity, flowerIcon, can, updater };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Garden = api;
})(globalThis, typeof module !== 'undefined' ? require('../pet/pet.js') : globalThis.Pet);
