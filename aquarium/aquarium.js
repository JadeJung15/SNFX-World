// SNFX-Aquarium · the editor, the map and the portable updater share this renderer.
(function makeAquarium(root, pet) {
  'use strict';
  const { art, at, sprite, random, companion, heart, motion } = pet.studio;
  const size = 12;
  const species = ['clown', 'puffer', 'angel', 'tang', 'betta', 'koi', 'shark', 'ray'];
  const waters = {
    lagoon: ['82f7e7', '31bada', '2364aa', '184377', '1979a6', '175586', 'ffc77d', 'fff3b2'],
    sunset: ['ffdfaf', 'fa98a2', 'a15abb', '533481', 'ad5699', '77408b', 'ef957c', 'ffda9f'],
    night: ['707ce7', '344ea7', '202f73', '151741', '333978', '242052', '7770ab', 'aeaae3'],
  };
  const natural = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
  // Number the fish from one. Only materialize the current window, even for huge accounts.
  function school(n, page = 0) {
    const total = natural(n),
      pages = Math.max(1, Math.ceil(total / size));
    page = Math.min(natural(page), pages - 1);
    const last = total - page * size;
    const fish = Array.from({ length: Math.min(last, size) }, (_, i) => last - i);
    const counts = species.map(
      (_, i) => Math.floor(total / species.length) + (i < total % species.length ? 1 : 0),
    );
    return { total, page, pages, fish, counts };
  }
  const kind = (n) => (n - 1) % species.length;
  // Each entry is a dorsal fin, body silhouette, belly, and markings. All face left.
  const forms = [
    [
      '.......#####......',
      '.....##ooos#......',
      '...##hhhww##......',
      '..#hhhooowwo##....',
      '.#hhooooowwooo#...',
      '#hooooooowwooww#..',
      '#oooooooowwoowwo#.',
      '#oooooooowwoowwo#.',
      '#owwooooowwooww#..',
      '.#wwwwwoowsoss#...',
      '..##wwwsssws##....',
      '....###ss###......',
      '.......##.........',
    ],
    [
      '........#..#......',
      '....##.#o##o#.....',
      '...#hh#hhhoo##....',
      '..#hhhoooaooo##...',
      '.#hhoooaaooaoo#...',
      '.#hooooooooooa#...',
      '#hoooooooaoooo#...',
      '#ooooooooooooww#..',
      '#owwwwwwwwwwwww#..',
      '.#wwwwwwwwwwww#...',
      '.#wwwwwwwwwww#....',
      '..##wcccccw##.....',
      '....#######.......',
    ],
    [
      '..........####....',
      '........##hhs#....',
      '......##hhss#.....',
      '....##hhahos#.....',
      '...#hhhaaoaao#....',
      '..#hhooaaooaao#...',
      '.#hooooaaaooaa#...',
      '#oooooooaaaooo#...',
      '#oooooooaaaoos#...',
      '.#owwooooaaos#....',
      '..##wwwooaas#.....',
      '....##wwooa#......',
      '......#ssos#......',
      '.......#sso#......',
      '........##s#......',
      '..........##......',
    ],
    [
      '.......#######....',
      '....###hhhhhha#...',
      '..##hhaaaaaaaa#...',
      '.#hhaaooooooaaa#..',
      '#hhoooooohaaooo#..',
      '#hoooooooaaaaaoo#.',
      '#oooooooooaaaaoo#.',
      '#owwooooooosooo#..',
      '.#wwwwwoooooos#...',
      '..##ccwwssss##....',
      '....########......',
    ],
    [
      '.......###.###....',
      '.....##hh###oh#...',
      '...##hhhoohoos#...',
      '..#hhhooooss##....',
      '.#hhooohooooo##...',
      '#hoooooohoooooo#..',
      '#ooooooooohooos#..',
      '#owwoooooooooo#...',
      '.#wwwwwsssoo##....',
      '..##cccoohssos#...',
      '....##sssoooos#...',
      '......#s##ss##....',
      '.......#..##......',
    ],
    [
      '........####......',
      '......##hhho#.....',
      '....##hhhaoo##....',
      '..##hhaaaawwww#...',
      '.#hhoaaawwwaaaw#..',
      '#hhhoowwwwaaooow#.',
      '#hwwwwwwwaaooaaw#.',
      '#wwwwwwwccwwaaw#..',
      '.#wwwwwwwccwww#...',
      '..##ccccccoc##....',
      '....##hho###......',
      '......###.........',
    ],
    [
      '........##........',
      '........#h#.......',
      '.......#ho#.......',
      '.....##hhho##.....',
      '...##hhhooooo##...',
      '..#hhooooooooao#..',
      '.#hhooooooaoaooo##',
      '#hooooooooaoaooos#',
      '#wwwwwwwwwwwwwss##',
      '.#wwwwwwwwww##....',
      '..####cccsss#.....',
      '......####so#.....',
      '..........###.....',
    ],
    [
      '...........##.....',
      '.........##oh#....',
      '........#hoo#.....',
      '......##hhho#.....',
      '....##hhwhho##....',
      '..##hhowoowooo#...',
      '.#hhoooooooowoo###',
      '#hooooowoowoooooos',
      '#owwwwwwwwwwsss###',
      '.##wwwwwooss##....',
      '...###ccwooo#.....',
      '......##soooh#....',
      '........##ssso#...',
      '..........####....',
    ],
  ];
  const fins = [
    ['....##', '..##h#', '.#hoo#', '#ooo#', '#oso#', '.#oso#', '..##s#', '....##'],
    ['...##', '.##h#', '#hho#', '#ooo#', '#oso#', '.##s#', '...##'],
    ['....###', '..##hh#', '.#hho#', '#hooos#', '#oooss#', '#osos#', '.#ssos#', '..#####'],
    ['.....##', '...##y#', '..#yy#', '.#yy#', '#yys#', '.#yy#', '..#yy#', '...##y#', '.....##'],
    [
      '.....####',
      '...##hhhs#',
      '..#hhhos#',
      '.#hhooss#',
      '#ooosssos#',
      '#osssoos#',
      '.##ossoos#',
      '...#ooss#',
      '....####',
    ],
    ['....###', '..##ww#', '.#hww#', '#wwcc#', '#hhww#', '.#howw#', '..##cc#', '....##'],
    ['......##', '....##h#', '..##oo#', '.#ooo#', '#oos#', '.#oso#', '..##os#', '....###'],
    ['......##', '....##ss', '####ss##', 'ssss##..', '####....'],
  ];
  const colors = [
    ['ff863d', 'ffc060', 'e64e32', '9d4955'],
    ['ffce46', 'fff0a0', 'ef8a32', 'b36243'],
    ['ffdf61', 'fffbbb', 'ec9c2c', '504374'],
    ['4578ff', '8edbff', '4241c2', '252556'],
    ['fd649f', 'ffb1c5', 'ce397f', '911d67'],
    ['ff8560', 'fff6ce', 'c24e3d', 'f55546'],
    ['65abc5', 'a1eee7', '4875ac', '36568c'],
    ['aa8bf6', 'd8bcff', '7152c0', '483183'],
  ];
  const variants = [
    ['ff618b', 'ffb5b0', 'd83763', '973c58'],
    ['8ce398', 'e0ffaf', '42b7a0', '377888'],
    ['ffc076', 'fffbc7', 'f58056', '944679'],
    ['5edcf8', 'c0ffff', '358bc4', '324381'],
    ['ba85ff', 'f6c8ff', '7952d9', '6240b4'],
    ['ffc338', 'fffac8', 'ef8c3d', 'ff8f3a'],
    ['82a0f0', 'a2daff', '6669bd', '484586'],
    ['ed8eca', 'ffcced', 'ce5893', '754989'],
  ];
  const ink = '302452';
  function fishArt(serial) {
    const i = kind(serial),
      phase = Math.floor((serial - 1) / species.length);
    const [o, h, s, a] = (phase % 2 ? variants : colors)[i];
    const c = { '#': ink, o, h, s, a, w: 'fffbe9', c: 'ffdfca', y: 'ffda50', x: 'ffffff', p: 'ff8497' };
    const body = forms[i],
      top = -Math.floor(body.length / 2);
    const tail = fins[i],
      rootX = [14, 13, 13, 14, 13, 14, 15, 16][i];
    const eyeY = [5, 5, 6, 4, 5, 4, 5, 5][i];
    const parts = art();
    parts.start(-11, top);
    parts.add(at(sprite(tail, c), rootX, eyeY + 2 - Math.floor(tail.length / 2), 1, 'fin'));
    parts.add(sprite(body, c));
    parts.add(at(sprite(['.##.', '#x##', '####', '.##.'], c), 3, eyeY - 1));
    parts.add(at(sprite(['ppp'], c), 6, eyeY + 2));
    parts.rect(1, eyeY + 2, 2, 1, ink);
    if (i !== 7) parts.add(at(sprite(['###.', '#hh#', '.ss#', '..#.'], c), 9, eyeY + 1, 1, 'flap'));
    if (phase % 3 === 2) parts.add(at(sprite(['.y.', 'yyy', '.y.'], c), 10, eyeY - 3));
    parts.end();
    return parts.svg();
  }
  function icon(n) {
    return (
      '<svg aria-hidden="true" shape-rendering="crispEdges" viewBox="-13 -9 28 19">' + fishArt(n) + '</svg>'
    );
  }
  const bubble = sprite(['..ccc..', '.cxx.c.', 'cx....c', 'c.....c', 'c....xc', '.c..xc.', '..ccc..'], {
    c: 'a0f9ff',
    x: 'ffffff',
  });
  const glint = sprite(['..x..', '..w..', 'xwwwx', '..w..', '..x..']);
  const kelp = sprite(
    [
      '...##..',
      '..#hl#.',
      '..#lg#.',
      '..#g#..',
      '...gg.#',
      '.#.gg#l',
      'hl#g#hg',
      'ghlgglg',
      '.glggg.',
      '..ggg..',
      '..gg#h#',
      '.#ggllg',
      'hglggg.',
      'glgg#..',
      '.ggg#..',
      '..gg#..',
    ],
    { '#': '155374', g: '148781', l: '37d39d', h: 'a3f69a' },
  );
  const coral = sprite(
    [
      '.......rr........',
      '......rwwr...rr..',
      '...rr.rwpr..rwwr.',
      '..rwwr.rrr..rwpr.',
      '..rwpr.rpr..rpr..',
      '...rpr.rpr..rpr..',
      '...rppprpr.rppr..',
      '....rrpprrrppr...',
      'rr....rpppppr..rr',
      'rwr...rprrrr..rwr',
      'rpr...rpr.....rpr',
      'rppr..rpr...rrppr',
      '.rppprrpprrrpppr.',
      '..rrpprppppprrr..',
      '....rrrprrrr.....',
      '......rpr........',
      '......rrr........',
    ],
    { r: 'bb4278', p: 'ff7590', w: 'ffd5a7' },
  );
  const shell = sprite(
    [
      '....##.##.##....',
      '..##hh#hh#hh##..',
      '.#phhphhhpwhhp#.',
      '#whpphphphphphw#',
      '#phpphphphphphp#',
      '.pphphhhhhhphpp.',
      '..#phh####hhp#..',
      '...#p#xxxx#p#...',
      '..###xxxcxx###..',
      '.#ss#xxcccx#ss#.',
      '#ppph#cccv#hppp#',
      '#hhppp####ppphh#',
      '.##whhhhhhhhww#.',
      '...##pppppp##...',
      '.....######.....',
    ],
    {
      '#': '693e7c',
      p: 'f880b4',
      h: 'ffb6c8',
      w: 'ffeab7',
      s: 'a34c9c',
      x: 'ffffff',
      c: 'c9faff',
      v: '85c6f3',
    },
  );
  const star = sprite(
    [
      '.....##.....',
      '....#yh#....',
      '....#yh#....',
      '####yooy####',
      '#hhyyyyyyyh#',
      '.#oy#yy#yo#.',
      '..#yppppyo#..',
      '..#oyyyyyo#..',
      '..#yy##yy#..',
      '..###..###..',
    ],
    { '#': 'a44c50', y: 'ffb443', o: 'ff7f39', h: 'fff096', p: 'ff8961' },
  );
  const chest = sprite(
    [
      '...##############...',
      '..#yyybbbbbbbbyyy#..',
      '.#ywwyrrrrrrrrywwy#.',
      '.#yooyrrrrrrrryooy#.',
      '.#yooybbbbbbbbyooy#.',
      '..################..',
      '..#llyywyywwywyyl#..',
      '.##wyyxyywgxyywwy##.',
      '#yyyyyyy####yyyyyyy#',
      '#ooooooy#yy#yoooooo#',
      '#y#bbbby#oy#ybbbb#y#',
      '#y#rrrry####yrrrr#y#',
      '#y#bbbbbbbbbbbbbb#y#',
      '#oyyyyyyyyyyyyyyyyo#',
      '.##################.',
    ],
    {
      '#': '3b2b5e',
      y: 'ffcc55',
      o: 'e18141',
      r: 'c05553',
      b: '853858',
      w: 'fff6b9',
      l: 'c493ff',
      g: '72ffbf',
      x: 'ffffff',
    },
  );
  function water(p, view, animated) {
    const [top, mid, deep, floor, far, near, sand, rim] = waters[view];
    const { add, path, rect, start, end } = p;
    const rng = random(1659),
      pick = (n) => Math.floor(rng() * n);
    add(
      '<defs><linearGradient id="water" x2="0" y2="1"><stop stop-color="#' +
        top +
        '"/><stop offset=".35" stop-color="#' +
        mid +
        '"/><stop offset=".76" stop-color="#' +
        deep +
        '"/><stop offset="1" stop-color="#' +
        floor +
        '"/></linearGradient></defs><rect width="320" height="170" fill="url(#water)"/>',
    );
    // Shafts of sunlight and broken reflections at the surface.
    for (const [x, w] of [
      [19, 7],
      [34, 36],
      [78, 12],
      [134, 17],
      [152, 5],
      [203, 29],
      [260, 9],
      [307, 21],
    ]) {
      path('M' + x + ' 0h' + w + 'l-63 143h-' + (w + 17) + 'Z', 'e2ffff', w > 20 ? 0.12 : 0.08);
    }
    for (let j = 0; j < 70; j++) {
      const x = pick(320),
        y = pick(11),
        w = pick(28) + 5;
      rect(x, y, w, 1 + pick(2), j % 2 ? 'ffffff' : top, 0.45);
      if (j % 4 === 0) rect(x + 2, y + 2, w - 9 > 0 ? w - 9 : 2, 1, top, 0.6);
    }
    for (let j = 0; j < 95; j++) rect(pick(320), pick(146), 1 + pick(2), 1, 'e6fffb', 0.49);
    for (const [x, y, k] of [
      [6, 105, 1],
      [69, 101, 0.7],
      [123, 114, 0.8],
      [214, 95, 0.8],
      [283, 77, 1.2],
    ]) {
      start(x, y, k);
      path('M0 60V2h5V-9h5v10h5v11h8v8h6v8h8v-7h5V8h5V-5h4v14h4v40Z', far, 0.7);
      end();
    }
    for (let j = 0; j < 34; j++) {
      const x = pick(320),
        y = 119 + pick(18);
      rect(x, y, 9 + pick(22), 44, near);
      rect(x + 3, y - 3, 7, 5, near);
    }
    // Dark reef behind a luminous, stepped sandbank.
    rect(0, 139, 320, 31, floor);
    for (let x = 0; x < 320; x += 4) {
      const y = 148 + Math.round(3 * Math.sin(0.047 * x) + 1.6 * Math.cos(0.105 * x));
      rect(x, y, 4, 170 - y, sand);
      rect(x, y, 4, 4, rim);
    }
    for (let i = 0; i < 100; i++)
      rect(pick(320), 154 + pick(16), 1 + pick(4), 1 + pick(2), i % 2 ? rim : near, 0.44);
    for (const [x, y, k] of [
      [-3, 93, 3.8],
      [14, 115, 2.6],
      [40, 123, 2],
      [87, 128, 1.5],
      [109, 124, 1.9],
      [190, 127, 1.6],
      [239, 116, 2.2],
      [267, 121, 2.2],
      [298, 92, 3.8],
      [283, 104, 3],
    ]) {
      add(at(kelp, x, y, k));
    }
    for (const [x, y, k] of [
      [-4, 111, 2.5],
      [25, 129, 1.5],
      [101, 135, 1.3],
      [200, 135, 1.1],
      [272, 123, 1.8],
      [292, 115, 2.4],
    ]) {
      add(at(coral, x, y, k));
    }
    for (const [x, y, k] of [
      [2, 153, 2],
      [34, 149, 1],
      [79, 151, 1.6],
      [178, 150, 1.5],
      [216, 148, 1],
      [275, 148, 2],
      [290, 154, 2],
    ]) {
      add(
        at(
          sprite(['....hhhh....', '..hhlllldd..', '.hllllllldd.', 'lllllddddddd', 'dddddddddddd'], {
            h: '93b9d3',
            l: '6c7db8',
            d: '41417c',
          }),
          x,
          y,
          k,
        ),
      );
    }
    add(
      at(shell, 48, 133, 1.9) + at(chest, 237, 129, 2) + at(star, 192, 147, 1.65) + at(star, 21, 151, 1.32),
    );
    for (const [x, y] of [
      [58, 134],
      [70, 146],
      [44, 143],
      [257, 132],
      [245, 122],
      [270, 136],
      [216, 141],
    ]) {
      add(at(glint, x, y, 1, 'star'));
    }
    for (const [x, y, k] of [
      [19, 94, 0.8],
      [74, 58, 1],
      [151, 33, 0.7],
      [228, 87, 0.9],
      [284, 103, 1],
      [101, 136, 0.9],
      [303, 31, 0.7],
      [180, 72, 0.7],
    ]) {
      add(at(bubble, x, y, k, 'float') + at(bubble, x + 6, y - 10, k * 0.6));
    }
    if (animated)
      for (let i = 0; i < 10; i++) {
        const x = [28, 64, 120, 202, 262, 294, 92, 150, 177, 233][i];
        add(
          at(
            '<g class="rise" style="animation-delay:-' + (i * 0.87).toFixed(2) + 's">' + bubble + '</g>',
            x,
            137,
            0.7 + (i % 3) * 0.2,
          ),
        );
      }
  }
  // The same pal as in Pet, in a glass diving helmet.
  function diver(p, key) {
    const { add, start, end, path, rect } = p;
    rect(137, 157, 47, 3, '774568', 0.37);
    start(160, 108, 1, 'float');
    path('M-23 5h-7v28h6v7h7v-33Z', '274370');
    rect(-29, 9, 7, 20, 'ffc857');
    rect(-28, 10, 2, 17, 'ffed8b');
    add(at(companion('play', 'f9587c', 2, key), 0, 1, 1.08));
    // The outer rim is hollow, leaving the eyes, ears and whiskers clear.
    const rim = 'M-15 -12H15V-9H21V-4H26V3H29V26H26V31H21V35H-21V31H-26V26H-29V3H-26V-4H-21V-9H-15Z';
    path(rim, '97ffff', 0.12);
    add(
      '<path d="' +
        rim +
        '" fill="none" stroke="#214d80" stroke-width="4"/><path d="' +
        rim +
        '" fill="none" stroke="#b4faff" stroke-width="2"/>',
    );
    path('M-13 -8h11v2h-11zM-19 -5h5v3h-5zM-23 0h3v6h-3zM22 19h2v5h-2Z', 'ffffff');
    rect(-22, 33, 44, 5, '26416e');
    rect(-20, 34, 40, 2, 'ffda74');
    for (const x of [-31, 25]) {
      rect(x, 10, 7, 12, '273363');
      rect(x + 1, 11, 5, 9, 'ffbf4e');
      rect(x + 2, 12, 3, 4, 'fff4ab');
    }
    for (const x of [-17, 4]) {
      rect(x, 44, 14, 4, '443064');
      rect(x + 1, 44, 12, 3, 'ffab3a');
    }
    end(2);
    add(at(bubble, 181, 87, 1, 'float') + at(heart, 188, 78, 0.8, 'float'));
  }
  const spots = [
    [113, 37, 1.58],
    [222, 100, 1.43],
    [263, 43, 1.57],
    [46, 73, 1.64],
    [179, 62, 1.5],
    [97, 104, 1.32],
    [40, 24, 1.34],
    [277, 106, 1.47],
    [113, 72, 1.22],
    [197, 22, 1.25],
    [39, 112, 1.2],
    [263, 76, 1.2],
  ];
  const swimCSS = `<style>
  @media(prefers-reduced-motion:no-preference) {
    .swim{animation:cruise 9s steps(62) infinite}
    .turn{animation:face 9s steps(1) infinite}
    .fin{animation:flick .58s steps(3) infinite alternate}
    .flap{animation:paddle .75s steps(2) infinite alternate}
    .rise{animation:surface 9s steps(90) infinite}
    .newcomer{animation:arrive .65s steps(9)}
  }
  @keyframes cruise{0%,100%{transform:translate(14px,0)}23%{transform:translate(1px,-3px)}50%{transform:translate(-14px,0)}75%{transform:translate(0,3px)}}
  @keyframes face{0%,100%{transform:scaleX(1)}48%{transform:scaleX(.6)}50%{transform:scaleX(-1)}98%{transform:scaleX(-.6)}}
  @keyframes flick{to{transform:scaleX(.69) skewY(9deg)}}
  @keyframes paddle{to{transform:translate(0,1px)}}
  @keyframes surface{0%{opacity:0}12%,78%{opacity:.9}100%{transform:translate(7px,-141px);opacity:0}}
  @keyframes arrive{0%{opacity:0;transform:translateY(8px) scale(.45)}70%{transform:scale(1.08)}}
  </style>`;
  function swimmer(n, newest, animated) {
    const slot = (n - 1) % size,
      [x, y, k] = spots[slot];
    const duration = 7 + (slot % 5);
    const delay = (((slot * 13) % 31) / 31) * duration;
    const timing = animated
      ? ' style="animation-duration:' + duration + 's;animation-delay:-' + delay.toFixed(2) + 's"'
      : '';
    const front = slot % 3 === 0 ? -1 : 1;
    const shine = newest ? at(glint, 10, -10, 0.88, 'star') + at(glint, 14, -6, 0.5, 'star') : '';
    const face = '<g class="turn"' + timing + '>' + fishArt(n) + '</g>';
    const body =
      '<g class="swim"' +
      timing +
      '><g class="fish" data-fish="' +
      n +
      '">' +
      at(face + shine, 0, 0, k, newest ? 'newcomer' : '') +
      '</g></g>';
    return at('<g transform="scale(' + front + ' 1)">' + body + '</g>', x, y);
  }
  function scene(options = {}) {
    const { total, fish } = school(options.total, options.page);
    const view = Object.hasOwn(waters, options.view) ? options.view : 'lagoon';
    const pal = pet.buddies.includes(options.pal) ? options.pal : 'fox';
    const animated = options.animated !== false;
    const p = art();
    p.add(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 170" width="1280" height="680" role="img" shape-rendering="crispEdges"><title>SNFX-Aquarium · ' +
        total +
        ' fish</title>',
    );
    if (animated) p.add(motion + swimCSS);
    water(p, view, animated);
    diver(p, pal);
    for (const n of fish) p.add(swimmer(n, n === total, animated));
    p.add('</svg>');
    return p.svg();
  }
  function updater(user, options) {
    // A previously cached World may have sprites but no portable source.
    if (typeof pet.source !== 'function') return null;
    const config = JSON.stringify({
      user: pet.login(user),
      view: Object.hasOwn(waters, options.view) ? options.view : 'lagoon',
      pal: pet.buddies.includes(options.pal) ? options.pal : 'fox',
      animated: options.animated !== false,
    });
    return `/* SNFX-Aquarium · MIT · JadeJung15. See LICENSE. */
(${pet.source()})(globalThis);
const pet = module.exports;
(${makeAquarium.toString()})(globalThis, pet);
const config = ${config};
const fs = require('node:fs');
const output = require('node:path').join(__dirname, 'snfx-aquarium.svg');
pet.lookup(config.user, AbortSignal.timeout(15000)).then(({ total }) => {
  const svg = module.exports.scene({ ...config, total });
  const file = fs.lstatSync(output, { throwIfNoEntry: false });
  if (file && (!file.isFile() || file.nlink !== 1 ||
    !fs.readFileSync(output, 'utf8').includes('<title>SNFX-Aquarium · '))) {
    throw Error('Check snfx-aquarium.svg. Expected an aquarium image.');
  }
  fs.writeFileSync(output, svg);
  console.log('Updated snfx-aquarium.svg with', total, 'fish. Review the image before committing.');
}).catch(error => { console.error('Update failed', error.message); process.exitCode = 1; });
`;
  }

  const api = { school, scene, kind, icon, species, size, waters, updater };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Aquarium = api;
})(globalThis, typeof module !== 'undefined' ? require('../pet/pet.js') : globalThis.Pet);
