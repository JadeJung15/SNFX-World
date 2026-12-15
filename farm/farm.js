// SNFX-Farm · the same field in the editor, on the map and in a profile README.
(function makeFarm(root, pet) {
  'use strict';
  const { art, at, sprite, random, companion, heart, berry, motion } = pet.studio;
  const seasons = ['spring', 'summer', 'autumn', 'winter'],
    times = ['day', 'sunset', 'night'],
    skies = ['clear', 'rain', 'snow'];
  const crops = ['berry', 'carrot', 'tomato', 'corn', 'potato', 'pumpkin'];
  const animals = ['chick', 'hen', 'cow', 'sheep', 'duck'],
    goods = ['egg', 'milk', 'wool'],
    sites = ['barn', 'orchard', 'pond', 'glass', 'mill'];
  const groups = [crops, animals, goods, sites];
  const items = groups.flat();
  const needs = [1, 2, 3, 4, 5, 6, 0, 3, 8, 14, 12, 3, 8, 14, 4, 9, 12, 18, 24];
  const capacity = 36;
  const count = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
  function settings(o) {
    const select = (list, key) => (list.includes(key) ? key : list[0]);
    return {
      season: select(seasons, o.season),
      time: select(times, o.time),
      weather: select(skies, o.weather),
      animated: o.animated !== false,
    };
  }
  // Planting numbers run from 1 to total. Reusing a patch automatically banks its old crop.
  function farm(o = {}) {
    const total = count(o.total),
      watered = o.wateredAt === total && total > 0,
      fed = o.fedAt === total;
    const first = Math.max(0, total - capacity);
    const picked = Math.max(first, Math.min(count(o.picked), Math.max(0, total - 2)));
    const ripe = Math.max(0, total - 3 + Number(watered) - picked);
    const planted = Math.min(total, capacity);
    const plots = Array.from({ length: capacity }, (_, i) => {
      if (i >= planted) return -1;
      const age = (total - 1 - i) % capacity;
      return total - age <= picked ? -2 : Math.min(3, age + Number(watered));
    });
    const basket = crops.map((_, i) => Math.floor(picked / 6) + Number(i < picked % 6));
    const bonus = goods.map((_, i) => Math.min(count(o.bonus?.[i]), Math.max(0, total - needs[11 + i] + 1)));
    const pantry = bonus.map(
      (n, i) => n + (total < needs[11 + i] ? 0 : 1 + Math.floor((total - needs[11 + i]) / 6)),
    );
    const found = items.filter((_, i) => total >= needs[i]);
    const next = Math.min(...needs.filter((v) => v > total));
    return { total, picked, ripe, basket, pantry, bonus, plots, found, next, watered, fed, ...settings(o) };
  }
  function care(o, action) {
    const f = farm(o);
    if (action === 'water' && f.total && !f.watered) return { ...o, wateredAt: f.total };
    if (action === 'pick' && f.ripe) return { ...o, picked: f.picked + 1 };
    if (action === 'feed' && !f.fed)
      return { ...o, fedAt: f.total, bonus: f.bonus.map((n, i) => n + Number(f.found.includes(goods[i]))) };
    return o;
  }
  function record(o) {
    const f = farm(o);
    return {
      total: f.total,
      picked: f.picked,
      bonus: f.bonus,
      wateredAt: f.watered ? f.total : null,
      fedAt: f.fed ? f.total : null,
    };
  }
  const ink = '4e3347',
    cream = 'fff5ce';
  const colors = {
    '#': ink,
    w: 'fffcee',
    c: 'ffe6c0',
    p: 'ff9ca0',
    r: 'e9474c',
    s: 'bc334d',
    o: 'fa8542',
    y: 'ffcb47',
    a: 'fff589',
    l: '9ce855',
    g: '49ae54',
    d: '247456',
    b: '975345',
    e: 'ce8156',
    u: '7fe6f4',
    v: '518ccc',
    t: 'e1cee1',
    k: '57465d',
    m: 'f2b471',
    x: 'aca1c2',
  };
  const stamp = (rows, palette = {}) => sprite(rows.split(' '), { ...colors, ...palette });
  const pics = {
    berry: stamp(
      '....#..#.... ..##lg#g##.. .#ggglggdg#. ..#dggdgg#.. .#rppprrrs#. #rpwprrarrs# #rprrarrars# #rarrarrrss# .#rrarrass#. .#rsrrrsss#. ..#ssrsss#.. ...######...',
    ),
    carrot: stamp(
      '......##.##. ....##lg#lg# ....#lgggg#. .....#dgd##. ...####d##.. ..#mmyooo#.. ..#ymmooo#.. .#mmooobb#.. .#mboooo#... #yooobb#.... #mmoo##..... #oo##....... .##.........',
    ),
    tomato: stamp(
      '......#..... ...##lg##... .##gdgdlg##. #rppggrdrrs# #pwprrrrrrs# #pprrrrrrrs# #rrrrrrrrrs# #rrrrrrrrss# .#rrrrrsss#. ..########..',
    ),
    corn: stamp(
      '.....###.... ....#aya#... ...#ayyay#.. ...#yayyy#.. ..#ayyaya#.. #.#yyayay#.# #g#ayayyy#g# #lg#yyy##lg# .#lg#y#llg#. .#glg#lggd#. ..#dggggd#.. ...######...',
    ),
    potato: stamp(
      '......####... ...###cmmm#.. ..#ccmmmemb#. .#mmmmeemmb#. #mcemmmmmeb#. #mmmmemmeeeb# #mmeemmeebbb# .#eeeebbb##.. ..#######....',
    ),
    pumpkin: stamp(
      '.....##....... ....#gd###.... .###ggdgg###.. #ooyooooyyyo#. #myoymmoymyob# #yyoymyoymyob# #moomyooymoob# #moomyoomooob# .#ooooooobbb#. ..#bbobbbbb#.. ...########...',
    ),
    sprout: stamp(
      '........##.. .###..##lg#. #llg##llgd#. #gllg#ggd#.. .#ggd#dd#... ..###g##.... .....g#..... .....d#.....',
    ),
    flower: stamp('..ppp.. ..pwp.. ppyaypp pwyaywp ..pwp.. ..ppp..'),
    chick: stamp(
      '....##..... ...#yy#.... ..##ay###.. .#aayyyyy#. #wayyyyyyy# #yy#yyy#yy# #ypyoooypy# #wyyyyyyyy# .#wcyyyyc#. ..#######.. ...o...o...',
    ),
    hen: stamp(
      '.......###.... .....##rrr#... .....#rrsr#... ....##wwww##.. ...#wwwwwwww#. .#.#ww#ww#ww#. #w##wppyoopp#. #wwwwwwrrwww#. .#wtwwwswwww#. .#wtccwwwwwc#. ..#ttcwwccc#.. ...########... .....o..o.....',
    ),
    cow: stamp(
      '....##........##.... ...#ym#......#my#... .###cc########cc###. #pp#wwwwwwwwkkkk#pp# .##wwkkwwwwwwkkkw##. ..#wkkkwwwwwwwkkw#.. ..#wkk#wwwwww#www#.. ..#wpwwppppppwwpw#.. ..#wwpprpppprppww#.. ...#wppppppppppw#... ....##wppppppw##.... ....#k########w#.... ...#wkw#yay#wwkw#... ...#www##y##wkkw#... ....#kk#....#kk#....',
    ),
    sheep: stamp(
      '.....###.###...... ...##www#www##.... ..#wwwwwwwwwww#... .#wwwcwwwwwcwww#.. #kc#bbbbbbbbbb#ck# .##bmmbbbbbbmmb##. ..#bb#bbbbbb#bb#.. .#wbppbbkkbbppbw#. .#wwbbbmmbbbbwww#. ..#wwbbbbbbwwww#.. .#wwwwwwcwwwwwww#. ..#wcwwwwwcwwwc#.. ...##cccccwcc##... ....#kk#..#kk#....',
    ),
    duck: stamp(
      '...#####...... ..#wwwww#..... .#wwwwwww#..#. .#w#ww#ww#.#w# #oooowppww#ww# .##owwwwwwww#. ..#wwwwttwww#. ...#wwwcccc#.. ....#######...',
    ),
    egg: stamp('...###... ..#www#.. .#wwwwc#. .#wwwwc#. #wwwwwwc# #wwwwwcc# #wwwwccc# .#ccccc#. ..#####..'),
    milk: stamp(
      '..######.. ..#rrrr#.. ..#cccc#.. .#wwwwww#. #wwwwwwwc# #wuuvvvvc# #wuvwwvvc# #wuvwwvvc# #wuuvvvvc# #wwwwwwcc# .########.',
    ),
    wool: stamp(
      '....###..... ..##www##... .#wwtwww##.. #wtwwwwwtw#. #wwwttwwwww# .#wwwwwtww#. #wtwwwwwwww# .#wwwtwwcc#. ..##cc####.. ....##......',
    ),
    barn: stamp(
      '....#####.... ...#rrrrr#... ..#rrcccrr#.. .#rocrrrcor#. #rocrrrrrcor# .#rrwwwwwrr#. .#rrwbbbwrr#. .#rrwbcbwrr#. .#rrwbbbwrr#. .###########.',
    ),
    orchard: stamp(
      '....#####.... ..##llggg##.. .#llrlglggg#. #lggrggggrgg# #glgggrggggd# .#gggrrggdd#. ..###gbd###.. .....#b#..... .....#b#..... ....#bbb#....',
    ),
    pond: stamp(
      '...##.....g.. ..#gg#...gg.. ...gd...dg... .##uuuuuuu##. #uvwwwuvvvuu# #uuvvvvllvvu# .##uuvvvvu##. ...#######...',
    ),
    glass: stamp(
      '.....##..... ....#ww#.... ...#cuuw#... ..#cuuwuu#.. .#uuuuwuuu#. #wwwwwwwwww# .#uwuuwuuw#. .#lgwlgwlg#. .##########.',
    ),
    mill: stamp(
      '..#.......#.. .#y#..s..#y#. .#cy#rsr#yc#. ..#cy###yc#.. ...##yoy##... ..#ry###yr#.. .#cy#cvc#yc#. .#y#wcvcw#y#. ..##wwwww##.. ...#wwbww#... ..#########..',
    ),
    can: stamp(
      '.........###.... ..########uu##.. ..#uwwuuuuu#vu#. ..#uuuuuuuu#.v#. .##uvvvvvvv#vu#. #uuvvvvvvvv###.. #v#vvvvvvvv#.... .#.########.....',
    ),
    basket: stamp(
      '..###########.. .#ymyymyymyym#. #bbbbbbbbbbbbb# .#memeememeem#. .#bbbbbbbbbbb#. .#mmemmemmemm#. ..###########..',
    ),
  };
  function icon(key) {
    if (!Object.hasOwn(pics, key)) return '';
    const large = key === 'cow' || key === 'sheep';
    return (
      '<svg aria-hidden="true" viewBox="0 0 24 20" shape-rendering="crispEdges">' +
      at(pics[key], large ? 2 : 4, large ? 2 : 3, large ? 1 : 1.26) +
      '</svg>'
    );
  }

  // Palette order: distant ridge, near ridge, grass, light grass, shade, leaves, fruit.
  const fields = {
    spring: [
      '94bad1',
      '6fb799',
      'b9e47b',
      'e0f492',
      '75be6a',
      ['ca5777', 'ef7697', 'ffa6ba', 'ffd3d0'],
      'fc5164',
    ],
    summer: [
      '76b8cb',
      '48a688',
      '91d86a',
      'c1f173',
      '4dad67',
      ['247255', '43994e', '80c94a', 'bcdf56'],
      'ff5942',
    ],
    autumn: [
      'cca1a2',
      'd87a57',
      'edba59',
      'ffda6b',
      'd79546',
      ['a54846', 'd35031', 'f48535', 'ffbf45'],
      'fa4546',
    ],
    winter: [
      'a3b8dc',
      '819fc1',
      'deefff',
      'fffaff',
      'a3d1ed',
      ['43688b', '5e91a4', 'badff1', 'fffafe'],
      'e14463',
    ],
  };
  function landscape(p, f) {
    const { add, rect, path } = p,
      [far, mid, grass, lite, shade] = fields[f.season],
      rng = random(559);
    const sky =
      f.time === 'night'
        ? ['161650', '524399', 'ee8eb7']
        : f.time === 'sunset'
          ? ['93569d', 'ff8a73', 'ffe995']
          : f.weather === 'rain'
            ? ['7093bb', 'aacae9', 'e0eeed']
            : ['60c8fa', 'a9e4f8', 'fff3c5'];
    add(
      '<defs><linearGradient id="farmSky" x2="0" y2="1"><stop stop-color="#' +
        sky[0] +
        '"/><stop offset=".58" stop-color="#' +
        sky[1] +
        '"/><stop offset="1" stop-color="#' +
        sky[2] +
        '"/></linearGradient></defs><path fill="url(#farmSky)" d="M0 0H384V84H0Z"/>',
    );
    if (f.time === 'night') {
      for (let i = 0; i < 110; i++)
        rect(Math.floor(rng() * 384), Math.floor(rng() * 49), 1, 1, 'fffacd', rng() > 0.45 ? 1 : 0.5);
      add(
        '<path d="M115 12L128 17L144 12L140 24L130 30L119 24Z" fill="none" stroke="#ffdfbe" opacity=".68"/>',
      );
      for (const [x, y] of [
        [115, 12],
        [128, 17],
        [144, 12],
        [140, 24],
        [130, 30],
        [119, 24],
        [250, 8],
        [224, 27],
        [305, 14],
      ]) {
        add(at(stamp('.w. waw .w.'), x - 1, y - 1, 1, 'star'));
      }
    }
    const cx = f.time === 'sunset' ? 199 : 184,
      cy = f.time === 'sunset' ? 34 : 21;
    add('<circle cx="' + cx + '" cy="' + cy + '" r="19" fill="#fff5ba" opacity=".2"/>');
    add(
      at(
        stamp(
          '....aaaaa.... ..aawwwwwaa.. .awwwwwwwwwa. .awwwwwwwwwa. awwwwwwwwwwwa awwwwwwwwwwwa awwwwwwwwwwwa awwwwwwwwwwwa awwwwwwwwwwwa .awwwwwwwwwa. .awwwwwwwwwa. ..aawwwwwaa.. ....aaaaa....',
          { w: f.time === 'night' ? 'fff6ba' : 'fffadf' },
        ),
        cx - 12,
        cy - 12,
        1.8,
      ),
    );
    if (f.time === 'night')
      add('<circle cx="' + (cx + 5) + '" cy="' + (cy - 4) + '" r="10" fill="#342874"/>');
    for (const [x, y, k] of [
      [-12, 20, 1.5],
      [92, 24, 1],
      [145, 6, 0.6],
      [211, 13, 1.5],
      [313, 13, 1.4],
      [359, 36, 0.8],
    ]) {
      const c = art(),
        t = f.time === 'sunset' ? 'ffd49e' : 'fffdf0';
      for (const [a, b, w, h] of [
        [0, 9, 45, 3],
        [5, 5, 13, 4],
        [12, 2, 16, 8],
        [16, 0, 9, 4],
        [27, 5, 11, 6],
        [47, 10, 5, 2],
      ])
        c.rect(a, b, w, h, t);
      c.rect(4, 11, 36, 2, 'ffcdd4');
      c.rect(8, 14, 14, 1, t);
      add(
        '<g opacity="' +
          (f.time === 'night' ? 0.22 : 0.84) +
          '">' +
          at(c.svg(), x, y, k, 'farmCloud') +
          '</g>',
      );
    }
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 384; i += 4) {
        const y = Math.round(
          49 + 14 * j + (7 + j * 3) * Math.sin(i / 25 + j * 10) + 4 * Math.cos(i / 12) + rng() * 3,
        );
        rect(i, y, 4, 88 - y, j ? mid : far);
        rect(i, y, 4, 2, cream, 0.24);
      }
    }
    rect(0, 78, 384, 126, grass);
    for (let i = 0; i < 384; i += 4) {
      const y = Math.round(76 + 6 * Math.sin(i / 35) + rng() * 4);
      rect(i, y, 4, 18, shade);
      rect(i, y, 4, 3, lite);
    }
    for (let i = 0; i < 380; i++) {
      const x = Math.floor(rng() * 384),
        y = 94 + Math.floor(rng() * 105);
      rect(x, y, Math.ceil(rng() * 5), rng() > 0.6 ? 2 : 1, i % 3 ? lite : shade, 0.69);
    }
    // Cargo train, with strawberry crates from the farm.
    for (let x = 0; x < 384; x += 28) {
      rect(x, 65, 6, 17, '816070');
      rect(x + 1, 65, 3, 17, 'bd8d87');
      rect(x - 2, 68, 10, 3, '916261');
    }
    rect(0, 64, 384, 4, ink);
    rect(0, 64, 384, 1, 'ffe2b0');
    const cars = art();
    for (let j = 0; j < 4; j++) {
      const x = j * 22;
      cars.rect(x, 6, 23, 4, ink);
      cars.rect(x + 1, 5, 20, 4, j === 3 ? 'ff915d' : 'de554e');
      for (let i = 0; i < 2; i++) {
        cars.rect(x + 4 + i * 12, 9, 4, 3, ink);
        cars.rect(x + 5 + i * 12, 10, 2, 1, 'ffc664');
      }
      if (j === 3) {
        cars.rect(x + 2, -3, 11, 10, ink);
        cars.rect(x + 4, -1, 7, 5, 'ffedac');
        cars.rect(x + 16, 0, 3, 6, ink);
        cars.rect(x + 15, 0, 5, 2, ink);
      } else {
        for (let i = 0; i < 3; i++)
          cars.add(at(f.total ? pics[crops[(j + (f.total % 6)) % 6]] : berry, x + 1 + 6 * i, 0, 0.5));
        cars.rect(x + 2, 5, 17, 1, 'ffd686');
      }
    }
    for (let i = 0; i < 5; i++) cars.rect(80 - i * 5, -4 - i * 2, 4 + i, 3, 'fff5e1', 0.89 - 0.14 * i);
    add(at(cars.svg(), 119, 52, 1, 'produceTrain'));
    path(
      'M249 81h14v10h-9v9h-26v11h-17v18h-28v18h21v57h-30v-60h-15v-12h27v-18h17v-12h12v-7h18v-7h16Z',
      'f6c27b',
    );
    for (let x = 0; x < 384; x += 16) {
      rect(x, 89, 17, 4, 'b97448');
      rect(x, 89, 17, 2, cream);
      rect(x, 95, 17, 3, 'a85a3f');
      rect(x, 95, 17, 1, cream);
      rect(x, 86, 5, 16, 'a85a3f');
      rect(x, 86, 4, 13, 'ffe0a3');
      rect(x + 1, 84, 2, 3, cream);
    }
  }
  function tree(p, f, x, y, k, fruit = false) {
    const q = art(),
      { rect, add } = q,
      tones = fields[f.season][5],
      rng = random(213);
    rect(-15, -2, 32, 4, '55334a', 0.28);
    rect(-4, -29, 9, 30, ink);
    rect(-3, -29, 5, 29, 'a7573f');
    rect(-2, -20, 2, 18, 'd28144');
    for (const [cx, cy, r] of [
      [-11, -25, 11],
      [9, -25, 12],
      [0, -29, 14],
      [-8, -37, 10],
      [9, -37, 9],
      [0, -43, 10],
    ]) {
      for (let j = 0; j < 4; j++) {
        const d = r - j * 1.6,
          a = Math.ceil(d),
          b = Math.round(d * 0.63);
        for (const [w, h] of [
          [a, b],
          [b, a],
        ])
          rect(cx - w, cy - h - j * 2, w * 2, h * 2, tones[j]);
      }
    }
    for (let i = 0; i < 60; i++) {
      const dx = Math.floor(rng() * 32) - 16,
        dy = Math.floor(rng() * 22) - 44;
      rect(dx, dy, 2 + (i % 3), 2, tones[i % 4], 0.7);
    }
    if (fruit)
      for (const [a, b] of [
        [-16, -33],
        [6, -38],
        [-6, -48],
        [-3, -27],
        [11, -28],
      ])
        add(at(pics.tomato, a, b, 0.53));
    p.add(at(q.svg(), x, y, k));
  }
  function barn(p, f) {
    const q = art(),
      { path, rect, add } = q;
    rect(-3, 48, 80, 5, '603942', 0.33);
    path('M0 23L15 5H56L72 23V50H0Z', ink);
    rect(2, 23, 68, 25, 'bb3841');
    rect(2, 24, 41, 24, 'ee5746');
    for (let x = 3; x < 69; x += 5) rect(x, 24, 2, 24, '822f40', 0.35);
    path('M0 24L8 9L21 3L35 9L44 24Z', 'ec5a42');
    for (let x of [2, 40, 68]) rect(x, 23, 3, 26, cream);
    rect(1, 23, 41, 3, cream);
    rect(1, 46, 70, 3, cream);
    rect(10, 27, 25, 23, cream);
    rect(12, 29, 21, 21, '863644');
    for (let j = 0; j < 2; j++) {
      rect(13 + j * 10, 30, 9, 19, 'ae4343');
      path('M' + (13 + j * 10) + ' 30l9 16v3l-9-16z', cream);
      path('M' + (13 + j * 10) + ' 46l9-16v4l-9 16z', cream);
    }
    for (const [x, y] of [
      [17, 12],
      [51, 29],
    ]) {
      rect(x - 1, y - 1, 12, 10, cream);
      rect(x, y, 10, 8, f.time === 'day' ? '633d56' : 'ffbd44');
      rect(x + 4, y, 2, 8, cream);
      rect(x, y + 3, 10, 2, cream);
    }
    path('M-4 25L5 7L20 0H51L65 7L76 25H41L33 11L21 5L9 11L2 26Z', ink);
    path('M21 2H51L63 8H34Z', 'ff9174');
    path('M35 9H64L72 22H42Z', 'a23144');
    for (let j = 0; j < 4; j++) rect(38 + j * 2, 11 + j * 3, 26, 1, 'e35444');
    path('M-2 24L7 8L21 2L34 8L43 24H40L32 10L21 5L9 10L1 24Z', f.season === 'winter' ? 'f7ffff' : cream);
    if (f.season === 'winter') path('M21 2H51L63 8H34Z M38 10H64L66 13H39Z', 'f1fcff');
    add(at(pics.berry, 18, 20, 0.73));
    p.add(at(q.svg(), 227, 37, 1.13));
  }
  function windmill(p, f) {
    const { rect, path, add } = p;
    rect(30, 92, 53, 5, ink, 0.25);
    path('M31 94L39 34H72L81 94Z', ink);
    path('M34 92L42 36H70L78 92Z', 'de9467');
    path('M34 92L42 36H62L66 92Z', 'fff3c2');
    for (let i = 0; i < 17; i++) rect(42 + ((i * 11) % 20), 49 + ((i * 17) % 40), 4, 2, 'de9761', 0.55);
    rect(46, 74, 16, 19, ink);
    rect(48, 76, 12, 17, '995349');
    rect(57, 84, 2, 2, 'fbc442');
    rect(50, 55, 10, 11, ink);
    rect(52, 56, 6, 9, 'ffbf48');
    rect(54, 56, 2, 9, cream);
    rect(51, 59, 8, 2, cream);
    rect(31, 69, 50, 4, ink);
    rect(31, 69, 50, 2, 'ef9952');
    for (let i = 31; i < 80; i += 6) rect(i, 64, 2, 6, 'a95636');
    rect(30, 63, 52, 2, 'f9c97c');
    path('M28 40L38 24L54 15L70 21L83 40Z', ink);
    path('M32 37L40 25L54 17L68 23L78 37Z', 'e5554a');
    path('M54 17L68 23L78 37H65Z', 'b03949');
    if (f.season === 'winter') path('M34 35L40 25L54 17L68 23L71 27L54 21L42 28L38 35Z', 'fffeff');
    const sails = art();
    for (let j = 0; j < 4; j++) {
      sails.add('<g transform="rotate(' + (j * 90 + 32) + ')">');
      sails.rect(-1, -36, 3, 38, ink);
      sails.rect(0, -36, 1, 37, 'f6ad65');
      sails.rect(1, -36, 8, 24, ink);
      sails.rect(2, -35, 6, 22, cream);
      for (let i = 0; i < 5; i++) sails.rect(2, -32 + i * 4, 6, 1, 'd99858');
      sails.rect(4, -35, 1, 22, 'd99858');
      sails.end();
    }
    add(at(sails.svg(), 55, 44, 1, 'millWheel'));
    rect(51, 40, 9, 9, ink);
    rect(52, 41, 7, 7, 'fb8c49');
    rect(53, 42, 4, 4, 'ffe084');
  }
  function greenhouse(p) {
    const q = art(),
      { rect, path, add } = q;
    rect(0, 13, 53, 20, '317473');
    rect(1, 14, 51, 17, '74d6c4');
    path('M0 14L12 1H41L53 14Z', '377c85');
    path('M2 13L12 3H40L51 13Z', '8be0df');
    for (let i = 0; i < 5; i++) {
      rect(1 + i * 10, 14, 2, 18, cream);
      rect(4 + i * 10, 16, 3, 7, 'bdffec');
      add(at(pics.sprout, 3 + i * 10, 24, 0.62));
      if (i < 4) path('M' + (i * 10 + 2) + ' 13l10-10h2l-10 10Z', cream);
    }
    rect(12, 1, 30, 2, cream);
    rect(0, 12, 53, 2, cream);
    rect(1, 29, 51, 3, 'ad6958');
    rect(21, 17, 11, 15, '247474');
    rect(23, 19, 7, 12, '388886');
    p.add(at(q.svg(), 306, 58, 1.1));
  }
  function pond(p) {
    p.path('M302 113h8v-5h10v-4h38v4h11v6h5v13h-9v5h-49v-5h-12Z', '409889');
    p.path('M304 114h8v-5h11v-3h33v4h10v6h5v9h-8v5h-46v-5h-10Z', '67d8db');
    for (let i = 0; i < 11; i++)
      p.rect(315 + ((i * 23) % 39), 110 + ((i * 11) % 17), 4 + (i % 4), 1, cream, 0.84);
    for (let x of [305, 366, 311]) {
      p.rect(x, 103, 2, 16, '478a54');
      p.rect(x - 1, 101 + (x % 3), 4, 7, 'a7533b');
    }
    p.add(at(pics.duck, 325, 104, 1.6, 'float'));
    p.add(at(pics.flower, 352, 119, 1.1));
  }

  function beds(p, f) {
    const { add, rect } = p;
    for (let col = 0; col < 6; col++) {
      const x = 14 + col * 58 + (col >= 3 ? 9 : 0);
      const open = f.total > col;
      rect(x, 157, 55, 42, open ? '964836' : '8f764a');
      rect(x + 2, 154, 51, 47, open ? '8b503a' : '8f764a');
      rect(x + 1, 157, 53, 38, open ? 'da8551' : 'd5ad6e');
      rect(x + 3, 155, 49, 42, open ? 'fdaf65' : 'e2be76');
      for (let row = 0; row < 2; row++) {
        const y = 171 + row * 20;
        rect(x + 2, y - 12, 51, 16, open ? (f.watered ? '7a4041' : 'ad5f3f') : 'b58a5c');
        rect(x + 3, y - 10, 49, 12, open ? (f.watered ? '965143' : 'c57949') : 'cda569');
        for (let j = 0; j < 3; j++) {
          const i = col + 6 * (row * 3 + j),
            stage = f.plots[i],
            u = x + 10 + 17 * j;
          rect(u - 5, y, 11, 2, '793939', 0.72);
          rect(u - 4, y - 1, 8, 1, '873c33', 0.5);
          if (stage === -1) continue;
          if (stage === -2) {
            rect(u - 2, y, 4, 1, 'fbb563');
            continue;
          }
          if (stage === 0) {
            rect(u - 2, y - 3, 4, 3, '6f3e38');
            rect(u - 1, y - 3, 3, 2, 'ffe4b2');
            continue;
          }
          const bit = art();
          bit.add(at(pics.sprout, -6, -8));
          if (stage === 2) bit.add(at(pics.flower, -3, -12, 1));
          if (stage === 3) {
            const k = [1, 1.03, 1.12, 1.15, 1.02, 1][col];
            bit.add(
              at(pics[crops[col]], [-6, -6, -7, -7, -7, -7][col], [-14, -14, -12, -15, -10, -12][col], k),
            );
          }
          add(at(bit.svg(), u, y, 1, i % 2 ? 'sway' : 'sway late'));
          if (f.watered && i % 2 === 0) add(at(stamp('.u. .u. uuw uuu'), u + 5, y - 5, 0.85, 'star'));
        }
      }
    }
  }
  function workers(p, f) {
    const { add, rect } = p;
    for (const [x, y, k, petName, scarf] of [
      [49, 104, 1, 'fox', '36b58c'],
      [133, 104, 1, 'cat', 'ff7185'],
      [216, 101, 1.04, 'rabbit', 'be81e9'],
      [287, 105, 1, 'puppy', '3596ea'],
    ]) {
      rect(x - 16, y + 39, 35, 4, '774246', 0.33);
      add(
        at(
          companion(
            (petName === 'cat' && f.fed) || (petName === 'rabbit' && f.picked) ? 'love' : 'play',
            scarf,
            3,
            petName,
          ),
          x,
          y,
          k,
        ),
      );
    }
    add(at(pics.can, 56, 134, 1.38, 'snack'));
    if (f.watered)
      for (let i = 0; i < 6; i++) add(at(stamp('u uw uu'), 52 - i * 2, 142 + (i % 3) * 3, 0.9, 'float'));
    add(at(pics.basket, 117, 135, 1.22));
    for (let i = 0; i < 6; i++) rect(119 + i * 2, 133 + (i % 2), 2, 2, 'ffde63');
    add(at(pics.carrot, 222, 128, 1.3, 'snack'));
    // Produce ready for the café.
    for (let i = 0; i < 3; i++)
      add(
        at(
          f.picked ? pics[crops[(f.picked + 5 - (i % Math.min(f.picked, 3))) % 6]] : pics.flower,
          293 + i * 8,
          128,
          1,
        ),
      );
    add(at(pics.basket, 290, 137, 1.8));
    if (f.found.includes('cow')) add(at(pics.cow, 155, 102, 1.95, 'breathe'));
    if (f.found.includes('sheep')) add(at(pics.sheep, 239, 101, 1.47, 'breathe'));
    if (f.found.includes('hen')) add(at(pics.hen, 83, 104, 1.9, 'breathe'));
    for (let i = 0; i < (f.total >= 7 ? 3 : 1); i++)
      add(at(pics.chick, 73 + i * 15, 134 + (i % 2) * 4, 1.05, i % 2 ? 'chickHop late' : 'chickHop'));
    if (f.fed) {
      for (const [name, x, y] of [
        ['chick', 88, 122],
        ['cow', 165, 91],
        ['sheep', 252, 91],
        ['duck', 335, 94],
      ]) {
        if (f.found.includes(name)) add(at(heart, x, y, 1.12, 'float'));
      }
      for (let j = 0; j < 9; j++) rect(80 + j * 4, 146 + (j % 3) * 2, 2, 1, 'bc662c');
    }
    for (const [i, name] of goods.entries()) if (f.pantry[i]) add(at(pics[name], 154 + i * 13, 134, 1.1));
  }
  function atmosphere(p, f) {
    const { add, rect } = p,
      rng = random(41);
    if (f.time === 'sunset') rect(0, 0, 384, 204, 'ff6c42', 0.14);
    if (f.time === 'night') rect(0, 0, 384, 204, '181052', 0.32);
    if (f.weather === 'rain') rect(0, 0, 384, 204, '254474', 0.18);
    if (f.time !== 'day') {
      for (const [site, x, y] of [
        ['mill', 55, 61],
        ['barn', 252, 55],
        ['barn', 290, 74],
        ['glass', 321, 82],
        ['glass', 347, 82],
        ['chick', 22, 133],
        ['chick', 358, 142],
      ]) {
        if (!f.found.includes(site)) continue;
        for (const r of [6, 10, 14])
          add('<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffb450" opacity=".13"/>');
        rect(x - 2, y - 3, 4, 6, 'ffe386');
        rect(x - 1, y - 2, 2, 4, 'fffeb0');
      }
      for (let i = 0; i < 26; i++)
        add(at(stamp('.y. ywy .y.'), Math.floor(rng() * 380), 94 + Math.floor(rng() * 104), 0.81, 'star'));
    }
    if (f.weather === 'clear' && f.season === 'summer') return;
    for (let l = 0; l < 2; l++) {
      const q = art();
      for (let i = 0; i < (f.weather === 'clear' ? 13 : 65); i++) {
        const x = Math.floor(rng() * 413),
          y = Math.floor(rng() * 247) - 25;
        if (f.weather === 'rain') q.path('M' + x + ' ' + y + 'l-2 6h1l2-6Z', 'd5f7ff', 0.67);
        else if (f.weather === 'snow' || f.season === 'winter')
          q.rect(x, y, i % 3 ? 2 : 1, 2, 'ffffff', 0.87);
        else q.rect(x, y, 3, 2, f.season === 'spring' ? 'ffb3c1' : 'ef6737', 0.9);
      }
      add(at(q.svg(), 0, 0, 1, (f.weather === 'rain' ? 'drizzle' : 'petals') + (l ? ' late' : '')));
    }
  }
  const animations = `<style>
@media(prefers-reduced-motion:no-preference){
 .millWheel{animation:millTurn 14s linear infinite}
 .sway{animation:cropSway 3.4s steps(4) infinite alternate}
 .chickHop{animation:smallSteps 3.2s steps(9) infinite}
 .farmCloud{animation:cloudPass 20s steps(42) infinite alternate}
 .produceTrain{animation:delivery 28s steps(510) -12s infinite}
 .drizzle{animation:shower 1.15s linear infinite}
 .petals{animation:shower 7s steps(30) infinite}
 .late{animation-delay:-1.6s}
}
@keyframes millTurn{to{transform:rotate(360deg)}}
@keyframes cropSway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
@keyframes smallSteps{0%,100%{transform:translate(0,0)}20%{transform:translate(-2px,-4px)}40%{transform:translate(-4px,0)}70%{transform:translate(3px,-2px)}}
@keyframes cloudPass{from{transform:translateX(-10px)}to{transform:translateX(16px)}}
@keyframes delivery{from{transform:translateX(-210px)}to{transform:translateX(270px)}}
@keyframes shower{0%{opacity:0;transform:translate(8px,-12px)}20%,80%{opacity:1}100%{opacity:0;transform:translate(-12px,27px)}}
</style>`;
  function scene(options = {}) {
    const f = farm(options),
      p = art(),
      { add, rect } = p;
    add(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 204" width="1536" height="816" role="img" shape-rendering="crispEdges"><title>SNFX-Farm · ' +
        f.total +
        ' commits · ' +
        f.picked +
        ' harvested</title>',
    );
    if (f.animated) add(motion + animations);
    landscape(p, f);
    for (const x of [5, 24, 86, 215, 367, 383]) tree(p, f, x, 87, 0.62);
    if (f.found.includes('mill')) windmill(p, f);
    if (f.found.includes('barn')) barn(p, f);
    if (f.found.includes('glass')) greenhouse(p);
    if (f.found.includes('orchard')) {
      tree(p, f, 113, 99, 0.95, true);
      tree(p, f, 17, 104, 1.03, true);
      tree(p, f, 378, 108, 1.19, true);
    }
    if (f.found.includes('pond')) pond(p);
    for (let j = 0; j < 2; j++) {
      const x = j ? 358 : 22;
      rect(x - 2, 133 + j * 9, 4, 11, ink);
      rect(x - 4, 128 + j * 9, 8, 9, ink);
      rect(x - 2, 130 + j * 9, 4, 5, 'ffbc54');
      for (let i = 0; i < 16; i++) {
        const xx = (i * 11) % 26,
          yy = 104 + ((i * 29) % 99);
        const fx = j ? 380 - xx : xx;
        rect(fx, yy, 2, 5, '328553');
        add(
          at(
            pics.flower.replaceAll('ff9ca0', ['ff6684', 'fff9df', 'ffb72b'][i % 3]),
            fx - 3,
            yy - 4,
            1,
            'sway',
          ),
        );
      }
    }
    workers(p, f);
    beds(p, f);
    atmosphere(p, f);
    add('</svg>');
    return p.svg();
  }
  function updater(user, options) {
    if (typeof pet.source !== 'function') return null;
    const config = JSON.stringify({
      user: pet.login(user),
      ...settings(options),
      ...record(options),
    });
    return `/* SNFX-Farm · MIT · JadeJung15. See LICENSE. */
(${pet.source()})(globalThis);
const pet = module.exports;
(${makeFarm.toString()})(globalThis, pet);
const config = ${config};
const fs = require('node:fs');
const output = require('node:path').join(__dirname, 'snfx-farm.svg');
module.exports.lookup(config.user, AbortSignal.timeout(15000)).then(({ total }) => {
  const svg = module.exports.scene({ ...config, total });
  const file = fs.lstatSync(output, { throwIfNoEntry: false });
  if (file && (!file.isFile() || file.nlink !== 1 ||
    !fs.readFileSync(output, 'utf8').includes('<title>SNFX-Farm · '))) {
    throw Error('Check snfx-farm.svg. Expected a farm image.');
  }
  fs.writeFileSync(output, svg);
  console.log('Updated snfx-farm.svg with', total, 'commits. Review the image before committing.');
}).catch(error => { console.error('Update failed', error.message); process.exitCode = 1; });
`;
  }

  const api = {
    farm,
    care,
    record,
    settings,
    items,
    groups,
    needs,
    seasons,
    times,
    skies,
    scene,
    icon,
    lookup: pet.lookup,
    updater,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Farm = api;
})(globalThis, typeof module !== 'undefined' ? require('../pet/pet.js') : globalThis.Pet);
