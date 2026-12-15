// SNFX-Train · the map, editor, SVG and offline updater share a single journey.
(function makeTrain(root, pet) {
  'use strict';
  const { art, at, sprite, companion, paw, heart, berry, motion, random } = pet.studio;
  const stops = [
    { km: 10, name: 'Meadow', ink: '398867' },
    { km: 30, name: 'Garden', ink: 'c84a78', link: 'Garden' },
    { km: 50, name: 'Sakura', ink: 'c55e8a' },
    { km: 80, name: 'Seaside', ink: '367cb9' },
    { km: 120, name: 'Aquarium', ink: '197d97', link: 'Aquarium' },
    { km: 160, name: 'Maple', ink: 'c3532b' },
    { km: 210, name: 'Cafe', ink: '9d534a', link: 'Cafe' },
    { km: 270, name: 'Snowpeak', ink: '536eaf' },
    { km: 340, name: 'Starlight', ink: '7651c3' },
  ];
  const colors = {
    red: ['ff6762', 'c53953', 'ffc189'],
    mint: ['47cab3', '187e88', 'afffd4'],
    violet: ['b596ff', '7556bc', 'f7d6ff'],
    blue: ['69b5ff', '3765be', 'c7f6ff'],
  };
  const views = {
    day: ['6dbdf1', 'b2e9ff', 'fff6c8', '86bce6', '708fc2', 'fff9ec'],
    sunset: ['8f7dda', 'ffa292', 'ffe497', 'b478a0', '925983', 'ffd8b0'],
    night: ['242356', '45418f', 'af80bc', '665490', '433771', '8f7daf'],
  };
  const colorOf = (value) => (Object.hasOwn(colors, value) ? value : 'red');
  const viewOf = (value) => (Object.hasOwn(views, value) ? value : 'day');
  function journey({ total = 0, repos = [], leg = 0 } = {}) {
    total = Number.isSafeInteger(total) && total > 0 && total <= Number.MAX_SAFE_INTEGER / 10 ? total : 0;
    const km = total * 10;
    const unlocked = stops.filter((s) => s.km <= km).length;
    // Beyond the final stamp, each new commit moves to the next destination on a loop.
    const serial = Number.isInteger(leg) && leg > 0 && leg <= total ? leg : total;
    const region =
      serial * 10 < stops.at(-1).km
        ? Math.max(
            0,
            stops.findLastIndex((s) => s.km <= serial * 10),
          )
        : (stops.length - 1 + serial - stops.at(-1).km / 10) % stops.length;
    const names = Array.isArray(repos)
      ? repos
          .filter(
            (s) => typeof s === 'string' && /^[A-Za-z0-9_.-]{1,100}$/.test(s) && s !== '.' && s !== '..',
          )
          .slice(0, 6)
      : [];
    const repo = names.length ? names[Math.max(0, serial - 1) % names.length] : '';
    const station = repo || stops[region].name;
    return { total, km, unlocked, serial, region, station, repo, next: stops[unlocked] };
  }
  async function lookup(input, signal) {
    const name = pet.login(input);
    const [data, profile] = await Promise.all([pet.lookup(name, signal), pet.lookupProfile(name, signal)]);
    return { user: profile.user, total: data.total, repos: profile.names };
  }
  const ink = '342442',
    navy = '453661',
    gold = 'ffbe48',
    sun = 'ffeb8f',
    white = 'fff8e7';
  const palette = {
    '#': ink,
    w: white,
    a: '75dff7',
    b: '5289cf',
    p: 'ff8db2',
    r: 'e14a63',
    g: '53c381',
    d: '287870',
    o: 'f18b3c',
    y: gold,
    v: '9263c4',
    c: 'ffdfae',
    t: '97534d',
    s: 'c3d5ef',
  };
  const px = (rows, custom) => sprite(rows, { ...palette, ...custom });
  const glint = px(['..w..', '..w..', 'wwyww', '..w..', '..w..']);
  const gifts = [
    px([
      '..##..##..',
      '.#gg##gg#.',
      '#gwwggggg#',
      '#gggggggg#',
      '.#gggggg#.',
      '..##gg##..',
      '.#gggggg#.',
      '#gggggggg#',
      '#ggg##ggg#',
      '.###.d###.',
      '.....dg...',
      '......d...',
    ]),
    at(berry, 0, 0, 1.15),
    px([
      '....###....',
      '...#ppp#...',
      '.###pwp###.',
      '#ppppwpppp#',
      '#pwwyyywwp#',
      '.##pwywp##.',
      '..#ppwpp#..',
      '.#ppp#ppp#.',
      '.#pp###pp#.',
      '..##...##..',
    ]),
    px([
      '....###....',
      '..##wpw##..',
      '.#wpwpwpw#.',
      '#wpwpwpwpw#',
      '#cpwpwpwpc#',
      '#ccpwpwpcc#',
      '.##cpwpcc#.',
      '...#ccc##..',
      '..#wwpww#..',
      '...#####...',
    ]),
    px([
      '....###......',
      '...#bob#...##',
      '..#aabaa#.#a#',
      '.#wabbbaa#ba#',
      '#awa#bbabbba#',
      '#aaabbbab#ba#',
      '.##aaaaa#.#a#',
      '...#bbb#...##',
      '....###......',
    ]),
    px([
      '.....#.....',
      '....#r#....',
      '.##.#r#.##.',
      '.#o#rrr#o#.',
      '..#orrrro#.',
      '##rooroor##',
      '#rrooyoorr#',
      '.#orooyro#.',
      '..###y###..',
      '.....t.....',
      '....t......',
    ]),
    px([
      '..w..w.....',
      '...w..w....',
      '#########..',
      '#ctttttc##.',
      '#wwwwwww#w#',
      '#wrrwrrw#w#',
      '#wwrrrww##.',
      '.#cwrwc#...',
      '..#####....',
      '##########.',
      '.########..',
    ]),
    px([
      '.....b.....',
      '...b.b.b...',
      '.b..bbb..b.',
      '..bb.b.bb..',
      '...babab...',
      'bbbbbwbbbbb',
      '...babab...',
      '..bb.b.bb..',
      '.b..bbb..b.',
      '...b.b.b...',
      '.....b.....',
    ]),
    px([
      '.....#.....',
      '....#y#....',
      '....#y#....',
      '####yyy####',
      '#ywwyyyyyy#',
      '.#yyyyyyy#.',
      '..#yyyyy#..',
      '..#yyoyy#..',
      '.#yo###oy#.',
      '.#y#...#y#.',
      '..#.....#..',
    ]),
  ];
  function stamp(i) {
    const p = art(),
      tone = stops[i].ink;
    p.add('<svg viewBox="0 0 32 24" aria-hidden="true" shape-rendering="crispEdges">');
    p.rect(3, 1, 26, 22, tone);
    p.rect(4, 2, 24, 20, white);
    for (let x = 5; x < 28; x += 4) for (const y of [0, 21]) p.rect(x, y, 2, 3, 'ffffff');
    for (let x = 0; x < 3; x++) for (const y of [8, 11, 14]) p.rect(x * 13, y, 6, 1, tone, 0.64);
    p.rect(6, 4, 20, 16, tone, 0.18);
    p.add(at(gifts[i], i === 4 ? 7 : 8, 5, 1.35));
    p.add('</svg>');
    return p.svg();
  }
  function box(p, x, y, w, h, fill, border = ink) {
    p.rect(x + 2, y, w - 4, h, border);
    p.rect(x, y + 2, w, h - 4, border);
    p.rect(x + 1, y + 1, w - 2, h - 2, fill);
  }
  // Repeat a tile one full period to the right of its start for seamless parallax.
  function scroll(p, cls, width, paint) {
    const tile = art();
    paint(tile);
    const content = tile.svg();
    p.add('<g class="' + cls + '">' + content + at(content, width, 0) + '</g>');
  }
  function sky(p, view, region) {
    const [top, mid, base, far, near, cloud] = views[view];
    const { rect, add } = p;
    const night = view === 'night',
      rng = random(32 + region);
    add(
      '<defs><linearGradient id="horizon" x2="0" y2="1"><stop stop-color="#' +
        top +
        '"/><stop offset=".63" stop-color="#' +
        mid +
        '"/><stop offset="1" stop-color="#' +
        base +
        '"/></linearGradient></defs><path fill="url(#horizon)" d="M0 0h320v79H0z"/>',
    );
    if (night || region === 8)
      for (let i = 0; i < 38; i++) {
        const x = Math.floor(rng() * 315),
          y = Math.floor(rng() * 53);
        if (i % 4 === 0) add(at(glint, x, y, 0.8, 'star'));
        else rect(x, y, 1, 1, white);
      }
    const y = view === 'sunset' ? 25 : 10;
    for (const [x, dy, w, h] of [
      [281, -4, 22, 30],
      [277, 0, 30, 22],
      [279, -2, 26, 26],
    ])
      rect(x, y + dy, w, h, night ? 'fff5b0' : 'fff1a5', 0.28);
    rect(285, y, 14, 22, 'ffef8d');
    rect(281, y + 4, 22, 14, 'ffef8d');
    rect(283, y + 2, 18, 18, 'fff8bd');
    if (night) {
      rect(289, y, 14, 4, top);
      rect(288, y + 4, 15, 6, top);
      rect(290, y + 10, 13, 3, top);
      rect(293, y + 13, 10, 3, top);
      add(at(glint, 297, y + 3, 1, 'star'));
    }
    scroll(p, 'clouds', 320, (q) => {
      for (const [x, cy, k] of [
        [0, 32, 1],
        [78, 23, 0.74],
        [147, 8, 0.9],
        [216, 30, 1],
        [270, 31, 0.72],
      ]) {
        q.start(x, cy, k);
        q.rect(0, 7, 48, 4, cloud, 0.83);
        q.rect(7, 4, 33, 3, cloud, 0.83);
        q.rect(13, 0, 17, 4, cloud, 0.83);
        q.rect(23, 12, 31, 2, cloud, 0.65);
        q.end();
      }
    });
    rect(0, 76, 320, 76, near);
    scroll(p, 'hills', 320, (q) => {
      for (let i = 0; i < 8; i++) {
        const x = i * 40,
          peak = region === 7 ? 10 + ((i * 7) % 24) : 33 + ((i * 9) % 14);
        for (let j = 0; j < 10; j++) {
          const dy = region === 7 ? 6 : 4;
          q.rect(x + 18 - j * 2, peak + j * dy, 4 + j * 4, dy, region === 7 && j < 4 ? white : far);
          if (j > 1)
            q.rect(x + 20, peak + j * dy, 2 + j * 2, dy, region === 7 && j < 4 ? 'c6e6ff' : near, 0.68);
        }
      }
    });
  }
  function tree(p, x, y, k, region) {
    const leaves = {
      1: ['519462', '8cce66', 'c4ee75'],
      2: ['ce5182', 'ff93b7', 'ffd1df'],
      5: ['a2324f', 'ef6446', 'ffae45'],
      7: ['587ca7', 'adcdf1', 'f5fbff'],
    }[region] || ['287a68', '4ab673', '9edb72'];
    const [a, b, c] = leaves;
    p.start(x, y, k);
    p.rect(-2, 15, 5, 26, '7a4452');
    p.rect(1, 16, 2, 25, 'b67257');
    for (const [dx, dy] of [
      [-12, 10],
      [0, 6],
      [-7, 0],
    ]) {
      p.rect(dx, dy + 4, 16, 9, a);
      p.rect(dx + 2, dy, 12, 16, a);
      p.rect(dx, dy + 3, 15, 8, b);
      p.rect(dx + 3, dy, 10, 6, b);
      p.rect(dx + 3, dy, 6, 3, c);
      p.rect(dx + 1, dy + 4, 3, 3, c);
      p.rect(dx + 9, dy + 7, 3, 2, c);
    }
    p.end();
  }
  function house(p, x, y, k, roof) {
    p.start(x, y, k);
    box(p, -13, 7, 27, 23, 'ffdfab', '914958');
    for (let i = 0; i < 5; i++) {
      p.rect(-17 + i * 3, 9 - 3 * i, 34 - 6 * i, 3, roof);
      p.rect(-16 + i * 3, 9 - 3 * i, 4, 2, 'ffb680');
    }
    for (const dx of [-9, 4]) box(p, dx, 16, 6, 8, sun, '955465');
    p.rect(-2, 20, 5, 10, '955465');
    p.end();
  }
  function landscape(p, region, view) {
    const { add, rect } = p;
    const snowy = region === 7,
      sea = [3, 4].includes(region);
    const ground = ['81c868', '85be5e', 'bedd78', '45bdd4', '328ec9', 'f49446', '8cbe70', 'd1f0ff', '716899'][
      region
    ];
    rect(0, 58, 320, 88, ground);
    if (sea) {
      for (let i = 0; i < 20; i++) rect((i * 37) % 315, 60 + ((i * 3) % 44), 11, 2, 'b5ffff', 0.85);
      for (const x of [26, 79, 183, 273]) {
        rect(x, 51, 2, 20, '8d5960');
        for (let j = 0; j < 4; j++) rect(x + 2, 51 + j * 4, 2 + 3 * j, 4, white);
        rect(x - 6, 68, 23, 3, 'bc4967');
        rect(x - 3, 71, 17, 2, white);
      }
    } else if (region !== 8) {
      for (let i = 0; i < 10; i++) {
        const h = 4 + ((i * 3) % 8);
        rect(i * 32, 58 - h, 32, h, ground);
        rect(i * 32 + 6, 55 - h, 20, 5, ground);
      }
    }
    if ([0, 1, 2, 5, 6, 7].includes(region)) {
      for (const x of [9, 47, 85, 237, 307]) tree(p, x, 34 + (x % 9), 1.13, region);
      if (region !== 1)
        for (const x of [69, 106, 219, 266])
          house(p, x, 44 + (x % 4), 0.92, snowy ? 'e9f5ff' : region === 2 ? '805481' : 'cf584d');
    }
    // A landmark remains recognizable even as scenery passes behind it.
    if (region === 0) {
      box(p, 148, 28, 24, 37, 'ffefc7', '924c54');
      for (let j = 0; j < 6; j++) rect(143 + j * 3, 32 - j * 3, 35 - 6 * j, 3, 'd34854');
      rect(157, 52, 7, 13, '864c4c');
      const blades = art();
      for (let i = 0; i < 4; i++) {
        blades.add('<g transform="rotate(' + i * 90 + ')">');
        blades.rect(-1, -22, 2, 23, '884752');
        blades.rect(-6, -23, 5, 16, white);
        for (let j = 0; j < 3; j++) blades.rect(-6, -21 + 5 * j, 5, 1, 'f1b17c');
        blades.end();
      }
      add(at(blades.svg(), 160, 34, 1, 'windmill'));
      box(p, 157, 31, 7, 7, gold);
    } else if (region === 1) {
      box(p, 113, 34, 89, 32, '90e0df', '308475');
      for (let j = 0; j < 6; j++) rect(109 + 7 * j, 34 - j * 3, 97 - j * 14, 3, '368978');
      for (let j = 0; j < 5; j++) rect(118 + 18 * j, 35, 3, 28, white);
      for (let j = 0; j < 6; j++) add(at(berry, 110 + 16 * j, 45 + (j % 2) * 4, 1.45));
      add(at(heart, 150, 22, 2, 'float'));
    } else if (region === 2) {
      for (let i = 0; i < 3; i++) {
        const w = 12 + i * 4,
          y = 23 + i * 14;
        box(p, 160 - w, y, 2 * w, 15, 'fff1c7', '984665');
        rect(157, y + 1, 6, 12, 'bf5267');
        for (let j = 0; j < 4; j++) rect(152 - w + j * 4, y - j * 3, 2 * w + 16 - j * 8, 3, '58416b');
        rect(150 - w, y, 2 * w + 20, 2, 'f07587');
      }
      rect(159, 6, 2, 10, '76465a');
      rect(157, 8, 6, 3, gold);
      tree(p, 119, 28, 1.4, 2);
      tree(p, 202, 25, 1.3, 2);
    } else if (region === 3) {
      for (let i = 0; i < 5; i++) rect(144 - i, 23 + i * 8, 14 + i * 2, 8, i % 2 ? white : 'e04a50');
      box(p, 142, 16, 18, 10, sun);
      rect(139, 24, 24, 3, navy);
      for (let i = 0; i < 3; i++) rect(140 + i * 3, 14 - i * 3, 22 - i * 6, 3, 'df4354');
      rect(148, 51, 5, 9, navy);
      rect(123, 61, 55, 5, '94729c');
      for (const x of [93, 198, 225])
        add(at(px(['##....##', '..#..#..', '...##...'], { '#': '615180' }), x, 21 + (x % 17)));
    } else if (region === 4) {
      for (let j = 0; j < 7; j++) {
        rect(114 + j * 5, 61 - j * 5, 92 - j * 10, 5, '18658d');
        rect(118 + j * 5, 61 - j * 5, 84 - j * 10, 5, '5adfea');
      }
      for (const dx of [138, 157, 177]) rect(dx, 29, 3, 34, '248aa7');
      add(at(gifts[4], 139, 29, 3.2));
      for (const x of [96, 112, 176, 201, 229]) {
        box(p, x, 12 + (x % 23), 7, 7, '69cee9', white);
        rect(x + 2, 14 + (x % 23), 2, 2, white);
      }
    } else if (region === 5) {
      for (let i = 0; i < 6; i++) tree(p, 108 + i * 23, 16 + ((i * 7) % 15), 1.5, region);
      for (let j = 0; j < 4; j++) tree(p, 117 + j * 29, 34 + (j % 2) * 5, 1.15, 5);
    } else if (region === 6) {
      box(p, 121, 27, 79, 39, 'ffd599', '854655');
      for (const x of [129, 171]) box(p, x, 39, 21, 23, '88ced2', '9b504e');
      for (let i = 0; i < 11; i++) box(p, 116 + i * 8, 23, 9, 14, i % 2 ? white : 'ee5170', '944658');
      add(at(gifts[6], 148, 9, 2.25));
    } else if (snowy) {
      house(p, 170, 38, 1.2, 'fffaf1');
      for (const x of [80, 113, 206, 222]) {
        for (let j = 0; j < 3; j++)
          for (let i = 0; i < 5; i++)
            rect(x - 3 - i * 3, 16 + j * 11 + i * 3, 6 + i * 6, 3, i < 3 ? 'fffafa' : '50828e');
      }
    } else {
      for (let i = 0; i < 17; i++) {
        const x = i * 19,
          y = 17 + ((i * 23) % 30);
        rect(x, y, 18, 75 - y, i % 2 ? '6b509d' : '453775');
        rect(x + 5, y - 4, 7, 4, '564482');
        for (let j = 0; j < 3; j++)
          for (let dy = 4; dy < 60 - y; dy += 7)
            rect(x + 3 + j * 5, y + dy, 3, 4, (i + j) % 3 ? 'ffd873' : 'fba1d4');
      }
      for (let j = 0; j < 6; j++) rect(146 + j * 2, 49 - j * 6, 28 - j * 4, 6, 'b977ca');
      add(at(gifts[8], 144, 3, 3, 'star'));
    }
    if (view !== 'day')
      rect(0, 0, 320, 148, view === 'night' ? '292557' : 'ee634f', view === 'night' ? 0.29 : 0.12);
    if ([2, 5, 7].includes(region)) {
      for (let i = 0; i < 21; i++)
        add(
          at(
            px(['.w', 'ww'], { w: snowy ? white : region === 2 ? 'ffdeea' : 'ffce6a' }),
            i * 16,
            3 + ((i * 23) % 50),
            1.4,
            i % 2 ? 'fall' : 'fall2',
          ),
        );
    }
  }

  function track(p, region, view) {
    const { rect } = p;
    rect(0, 141, 320, 29, '52405b');
    scroll(p, 'sleepers', 16, (q) => {
      for (let i = 0; i < 20; i++) {
        const x = i * 16;
        q.rect(x, 144, 11, 9, 'b56654');
        q.rect(x + 2, 148, 7, 3, 'dd9768');
        q.rect(x + 4, 148, 2, 2, '635067');
      }
    });
    rect(0, 142, 320, 5, ink);
    rect(0, 142, 320, 2, 'e3d6d3');
    const [dark, grass, tip] =
      region === 7
        ? ['7095c6', 'c8edff', 'ffffff']
        : region === 5
          ? ['9b3948', 'ec7138', 'ffbf49']
          : view === 'night'
            ? ['20234e', '4c4681', '7e73c2']
            : ['236765', '52ad76', 'afe271'];
    rect(0, 153, 320, 17, dark);
    scroll(p, 'verge', 160, (q) => {
      for (let x = 0; x < 320; x += 10) {
        const y = 152 + ((x * 3) % 7);
        q.rect(x, y, 10, 18, grass);
        q.rect(x, y, 10, 3, tip);
        q.rect(x + 4, y - 2, 3, 3, tip);
        q.rect(x + 4, y + 9, 5, 2, dark);
      }
      for (let i = 0; i < 11; i++) {
        const x = 7 + i * 29;
        q.add(
          at(
            px(['.ww.', 'wyyw', 'wyyw', '.ww.', '..d.', '.dd.'], {
              w: region === 2 || i % 2 ? 'ff91aa' : white,
            }),
            x,
            151 + ((i * 7) % 10),
            1.4,
          ),
        );
      }
    });
  }
  function wheel(p, x, y, r) {
    const { rect, add } = p;
    p.start(x, y, r / 12);
    for (const [d, c] of [
      [12, ink],
      [10, '807497'],
      [9, ink],
      [8, '443e63'],
    ]) {
      rect(-d, -d + 4, 2 * d, 2 * d - 8, c);
      rect(-d + 2, -d + 2, 2 * d - 4, 2 * d - 4, c);
      rect(-d + 4, -d, 2 * d - 8, 2 * d, c);
    }
    const spokes = art();
    for (let j = 0; j < 4; j++)
      spokes.add('<path transform="rotate(' + j * 45 + ')" d="M-1 -9h2v18h-2z" fill="#bbb1bd"/>');
    spokes.rect(-2, -2, 5, 5, gold);
    spokes.rect(-1, -8, 3, 3, white);
    add(at(spokes.svg(), 0, 0, 1, r > 12 ? 'driver' : 'wheel'));
    p.end();
  }
  function windowSeat(p, x, y, key, scale, view, region) {
    const { add, rect } = p;
    box(p, x - 23, y, 46, 42, view === 'night' ? 'ed985f' : '79d1e8');
    rect(x - 21, y + 2, 42, 5, view === 'night' ? 'dc7857' : '5191bc');
    rect(x - 21, y + 17, 42, 14, view === 'night' ? sun : 'b8edf2');
    const fox = key === 'fox';
    const backdrop =
      region === 7
        ? 'fffafe'
        : region === 5
          ? 'ffac52'
          : region === 2
            ? 'ffb6d8'
            : view === 'night'
              ? '975c77'
              : '72bc9a';
    p.start(x - 21, y);
    p.add('<svg width="42" height="33" overflow="hidden">');
    scroll(p, 'windowTrees', 42, (q) => {
      for (const u of [0, 17, 32]) {
        q.rect(u, 17 - (u % 7), 10, 18, backdrop);
        q.rect(u + 2, 14 - (u % 7), 6, 5, backdrop);
      }
    });
    p.add('</svg>');
    p.end();
    add(at(companion(key === 'cat' ? 'love' : 'play', gold, fox ? 1 : 3, key), x, y + (fox ? 6 : 10), scale));
    if (fox) {
      // Bori's peaked railway cap with a gold badge.
      add(
        at(
          px(
            [
              '....###########....',
              '..##bbbbbbbbbbb##..',
              '.#bbbbbbbybbbbbbb#.',
              '#bbbbbbbyyybbbbbbb#',
              '#bbbbbbbyyybbbbbbb#',
              '.#################.',
              '..#yyyyyyyyyyyyy#..',
              '..################.',
              '...###############.',
            ],
            { b: '414a86' },
          ),
          x - 14,
          y - 1,
          1.52,
          'breathe',
        ),
      );
    }
  }
  function train(p, color, view, region) {
    const { add, rect } = p,
      [paint, shadow, shine] = colors[color];
    rect(13, 115, 289, 10, ink);
    rect(17, 119, 265, 2, '806281');
    box(p, 82, 121, 30, 13, navy);
    rect(85, 127, 24, 2, '9585a0');
    rect(85, 130, 24, 1, ink);
    for (const x of [33, 68, 126, 161]) wheel(p, x, 132, 11);
    wheel(p, 289, 132, 11);
    p.start(0, 0, 1, 'carriage');
    box(p, 11, 68, 171, 54, shadow);
    box(p, 13, 70, 167, 49, 'ffda91');
    for (const [i, key] of ['cat', 'rabbit', 'puppy'].entries())
      windowSeat(p, 42 + 54 * i, 71, key, 0.91, view, region);
    box(p, 7, 59, 179, 14, navy);
    rect(12, 58, 169, 3, ink);
    rect(10, 62, 173, 4, paint);
    rect(13, 61, 167, 2, shine);
    rect(9, 69, 175, 2, gold);
    for (const x of [13, 67, 121, 175]) {
      rect(x, 73, 4, 38, shadow);
      rect(x, 73, 2, 36, paint);
    }
    box(p, 11, 109, 171, 17, shadow);
    rect(12, 110, 169, 10, paint);
    rect(12, 110, 169, 2, white);
    rect(12, 121, 169, 2, gold);
    for (const x of [42, 96, 150]) {
      add(at(paw, x - 14, 105, 1.12));
      add(at(paw, x + 7, 105, 1.12, 'snack'));
      add(at(heart, x - 4, 114, 0.95));
      for (const dx of [-22, 9]) rect(x + dx, 116, 13, 2, sun);
    }
    p.end(2);
    p.start(0, 0, 1, 'engine');
    // Boiler, brass straps, bell and chimney
    box(p, 233, 83, 68, 35, shadow);
    rect(236, 85, 60, 22, paint);
    rect(237, 89, 59, 4, shine);
    rect(237, 88, 59, 1, white);
    for (const x of [251, 280, 294]) {
      box(p, x, 82, 6, 35, gold);
      rect(x + 1, 86, 3, 13, sun);
    }
    box(p, 298, 86, 7, 30, navy);
    box(p, 300, 93, 9, 10, gold);
    rect(304, 94, 4, 7, white);
    box(p, 274, 64, 13, 20, navy);
    rect(277, 65, 3, 17, '756293');
    box(p, 270, 58, 21, 9, navy);
    rect(271, 61, 19, 2, gold);
    box(p, 272, 80, 17, 6, gold);
    box(p, 254, 74, 11, 10, gold);
    rect(251, 80, 17, 3, ink);
    rect(257, 72, 4, 3, ink);
    box(p, 189, 60, 58, 63, paint);
    windowSeat(p, 218, 65, 'fox', 1.12, view, region);
    box(p, 185, 54, 66, 11, navy);
    rect(188, 55, 60, 3, paint);
    rect(188, 59, 60, 2, shine);
    box(p, 190, 103, 57, 16, shadow);
    rect(191, 105, 55, 9, paint);
    rect(191, 106, 55, 2, shine);
    add(at(paw, 202, 99, 1.16));
    add(at(paw, 226, 99, 1.16, 'snack'));
    box(p, 187, 114, 121, 9, navy);
    rect(188, 115, 119, 3, gold);
    add(at(gifts[8], 261, 94, 1.18));
    for (let j = 0; j < 4; j++) {
      rect(300, 123 + j * 4, 8 + j * 3, 4, ink);
      rect(302, 123 + j * 4, 4 + j * 3, 3, paint);
    }
    p.end(2);
    // Keep the coupling rod tied to both large crank pins.
    for (const x of [215, 255]) wheel(p, x, 128, 15);
    add(
      at(
        '<path fill="#342442" d="M-3 -3h46v6h-46z"/><path fill="#ffcf6b" d="M-2 -2h44v4h-44z"/><path fill="#9b5846" d="M-1 -1h2v2h-2zM39 -1h2v2h-2z"/>',
        215,
        128,
        1,
        'rod',
      ),
    );
    const puff = px([
      '...wwww....',
      '..wwwwww...',
      '.wwwwwwww..',
      'wwwwwwwwwww',
      'wwwwwwwwwws',
      '.swwwwwwss.',
      '..sssssss..',
    ]);
    for (let i = 0; i < 4; i++)
      add(
        '<g class="puff steam' +
          i +
          '" transform="translate(' +
          (281 - i * 15) +
          ' ' +
          (52 - i * 10) +
          ') scale(' +
          (1 + i * 0.22) +
          ')">' +
          at(puff, -5, -4) +
          '</g>',
      );
  }
  function ticket(p, j) {
    const { rect, add } = p;
    const label = j.station.length > 16 ? j.station.slice(0, 13) + '...' : j.station;
    const width = Math.max(77, Math.max(label.length, String(j.serial * 10).length + 3) * 5 + 28);
    box(p, 7, 7, width, 23, navy);
    rect(9, 9, width - 4, 19, 'ffedbc');
    rect(10, 10, 18, 17, 'ffcb80');
    add(at(gifts[j.region], 11, 11, 1.36));
    add(
      '<g font-family="monospace" font-weight="bold" font-size="7" fill="#372442"><text x="31" y="17">' +
        label +
        '</text><text x="31" y="25" fill="#82414c">' +
        j.serial * 10 +
        ' km</text></g>',
    );
  }
  const rideCSS = `<style>
@media(prefers-reduced-motion:no-preference){
.clouds{animation:driftBack 68s steps(320) infinite}
.hills{animation:driftBack 28s steps(320) infinite}
.sleepers{animation:rails .5s steps(16) infinite}
.verge{animation:country 4s steps(160) infinite}
.windowTrees{animation:pass 2s steps(42) infinite}
.windmill{animation:turn 7s steps(48) infinite}
.wheel{animation:turn 2.16s steps(24) infinite}
.driver{animation:turn 2.95s steps(32) infinite}
.rod{animation:linkage 2.95s linear infinite}
.engine{animation:ride .9s steps(2) infinite}
.carriage{animation:ride .9s steps(2) -.4s infinite}
.puff{animation:steam 3.2s steps(15) infinite}
.steam1{animation-delay:-.8s}
.steam2{animation-delay:-1.6s}
.steam3{animation-delay:-2.4s}
.depart{animation:depart .72s steps(12) both}
}
@keyframes driftBack{to{transform:translateX(-320px)}}
@keyframes country{to{transform:translateX(-160px)}}
@keyframes rails{to{transform:translateX(-16px)}}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes linkage{from{transform:rotate(0deg) translateY(-7px) rotate(0deg)}to{transform:rotate(360deg) translateY(-7px) rotate(-360deg)}}
@keyframes ride{50%{transform:translateY(-1px)}}
@keyframes steam{from{transform:translate(281px,56px) scale(.55);opacity:.8}25%{transform:translate(271px,43px) scale(1.1);opacity:1}60%{transform:translate(248px,28px) scale(1.6);opacity:.82}to{transform:translate(212px,8px) scale(2);opacity:0}}
@keyframes pass{to{transform:translateX(-42px)}}
@keyframes depart{from{transform:translateX(-18px)}to{transform:translateX(0)}}
</style>`;
  function scene(options = {}) {
    const p = art(),
      j = journey(options),
      view = viewOf(options.view);
    p.add(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 170" width="1280" height="680" role="img" shape-rendering="crispEdges"><title>SNFX-Train · ' +
        j.station +
        ' · ' +
        j.serial * 10 +
        ' km · ' +
        stops[j.region].name +
        '</title>',
    );
    if (options.animated !== false && j.total) p.add(motion + rideCSS);
    sky(p, view, j.region);
    landscape(p, j.region, view);
    track(p, j.region, view);
    p.start(0, 0, 1, 'depart');
    train(p, colorOf(options.color), view, j.region);
    p.end(2);
    ticket(p, j);
    p.add('</svg>');
    return p.svg();
  }
  function updater(user, options) {
    if (typeof pet.source !== 'function') return null;
    const config = JSON.stringify({
      user: pet.login(user),
      view: viewOf(options.view),
      color: colorOf(options.color),
      animated: options.animated !== false,
    });
    return `/* SNFX-Train · MIT · JadeJung15. See LICENSE. */
(${pet.source()})(globalThis);
const pet = module.exports;
(${makeTrain.toString()})(globalThis, pet);
const config = ${config};
const fs = require('node:fs');
const output = require('node:path').join(__dirname, 'snfx-train.svg');
module.exports.lookup(config.user, AbortSignal.timeout(15000)).then(({ total, repos }) => {
  const svg = module.exports.scene({ ...config, total, repos });
  const file = fs.lstatSync(output, { throwIfNoEntry: false });
  if (file && (!file.isFile() || file.nlink !== 1 ||
    !fs.readFileSync(output, 'utf8').includes('<title>SNFX-Train · '))) {
    throw Error('Check snfx-train.svg. Expected a train image.');
  }
  fs.writeFileSync(output, svg);
  console.log('Updated snfx-train.svg with', total, 'commits. Review the image before committing.');
}).catch(error => { console.error('Update failed', error.message); process.exitCode = 1; });
`;
  }

  const api = { journey, stops, scene, stamp, colors, views, lookup, updater };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Train = api;
})(globalThis, typeof module !== 'undefined' ? require('../pet/pet.js') : globalThis.Pet);
