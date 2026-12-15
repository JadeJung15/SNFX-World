// SNFX-Sky · one renderer for the observatory, World map and README updater.
(function makeSky(root, pet) {
  'use strict';
  const { art, at, sprite, companion, paw, berry, random, motion } = pet.studio;
  const views = {
    sunset: ['442570', 'af497d', 'ff9166', 'ffdc99', 'c55579', '823d6d', '562b5b', '321d48', 'fff1bd'],
    night: ['080e3d', '1e327b', '4868b5', 'faadd5', '5350a1', '363773', '232558', '151336', 'a7eeff'],
    galaxy: ['120b46', '45248e', '9461d4', 'ffbdd9', '824ea2', '48397c', '2a2766', '171344', 'ffaeed'],
    aurora: ['081838', '07386c', '357b95', 'baf1cd', '417690', '245276', '1f2c57', '0b203a', '7dffdf'],
  };
  const objects = [
    { id: 'fox', need: 1, x: 43, y: 35, color: 'ffd184' },
    { id: 'cat', need: 4, x: 111, y: 64, color: '9eeaff' },
    { id: 'rabbit', need: 9, x: 179, y: 32, color: 'ffd0f6' },
    { id: 'puppy', need: 16, x: 249, y: 60, color: 'fff39c' },
    { id: 'moon', need: 0, x: 328, y: 30 },
    { id: 'meteor', need: 3, x: 21, y: 79 },
    { id: 'planet', need: 7, x: 342, y: 81 },
    { id: 'comet', need: 12, x: 278, y: 19 },
    { id: 'wish', need: 25, x: 99, y: 16 },
  ];
  const viewOf = (v) => (Object.hasOwn(views, v) ? v : 'galaxy');
  const natural = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
  const text = (value, max) =>
    typeof value === 'string'
      ? value
          .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ')
          .trim()
          .slice(0, max)
      : '';
  const valid = (name) =>
    typeof name === 'string' && /^[a-zA-Z0-9_.-]{1,100}$/.test(name) && name !== '.' && name !== '..';
  // Read only names, star counts and display metadata from the same public page.
  async function lookup(input, signal, request = fetch) {
    const name = pet.login(input);
    const [commits, response] = await Promise.all([
      pet.lookup(name, signal, request),
      request(
        'https://api.github.com/users/' + name + '/repos?type=owner&sort=pushed&direction=desc&per_page=100',
        { credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal },
      ),
    ]);
    if (!response.ok)
      throw Error(
        [403, 429].includes(response.status) ? 'limit' : response.status === 404 ? 'unknown' : 'network',
      );
    const rows = await response.json();
    if (!Array.isArray(rows)) throw Error('data');
    const seen = new Set(),
      repos = [];
    for (const row of rows) {
      if (
        !row ||
        row.private !== false ||
        (row.visibility && row.visibility !== 'public') ||
        String(row.owner?.login).toLowerCase() !== name.toLowerCase() ||
        !valid(row.name) ||
        seen.has(row.name)
      )
        continue;
      seen.add(row.name);
      repos.push({
        name: row.name,
        stars: natural(row.stargazers_count),
        language: text(row.language, 48),
        description: text(row.description, 160),
      });
    }
    return { user: name, total: commits.total, repos };
  }
  function chart({ total = 0, repos = [], page = 0 } = {}) {
    total = natural(total);
    const list = Array.isArray(repos) ? repos.filter((r) => valid(r?.name)).slice(0, 100) : [];
    const pages = Math.max(1, Math.ceil(list.length / 4));
    page = Math.min(natural(page), pages - 1);
    const section = list.slice(page * 4, page * 4 + 4);
    const found = objects.map((o) => total >= o.need);
    // Each field has four compass points. A short page wraps around its own repositories.
    const slots = objects.slice(0, 4).map((_, i) => (section.length ? section[i % section.length] : null));
    return {
      total,
      pages,
      page,
      slots,
      found,
      stars: list.reduce((n, r) => n + natural(r.stars), 0),
      next: Math.min(...objects.map((o) => o.need).filter((n) => n > total)),
    };
  }
  const light = (stars) => 1 - 1 / (1 + Math.log2(1 + natural(stars)) * 0.22);
  const white = 'fffbe0',
    ink = '211641',
    honey = 'ffbf59';
  const palette = {
    '#': ink,
    w: white,
    y: honey,
    o: 'ed7e42',
    a: '8eefff',
    b: '558ad2',
    p: 'ff99ca',
    r: 'cd4972',
    v: '8451b1',
    l: 'cbb7ff',
    t: '87465d',
    d: '403865',
    c: 'f1b882',
    g: '69dfb1',
  };
  const px = (rows, colors) => sprite(rows, { ...palette, ...colors });
  const cross = px(['..w..', '..w..', 'wwwww', '..w..', '..w..']);
  const gem = px(['...w...', '...w...', '..www..', 'wwwwwww', '..www..', '...w...', '...w...']);
  function glow(p, x, y, r, color, opacity) {
    p.add(
      '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        r +
        '" fill="url(#' +
        color +
        ')" opacity="' +
        opacity +
        '"/>',
    );
  }
  function defs(p, view) {
    const [a, b, c, d] = views[view];
    p.add(
      '<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#' +
        a +
        '"/><stop offset=".43" stop-color="#' +
        b +
        '"/><stop offset=".78" stop-color="#' +
        c +
        '"/><stop offset="1" stop-color="#' +
        d +
        '"/></linearGradient>',
    );
    for (const [id, col] of Object.entries({
      pearl: 'fff3b0',
      orchid: 'ff8ce9',
      ice: '70eaff',
      mint: '6fffcd',
      lamp: 'ff9944',
      indigo: '473ef5',
    }))
      p.add(
        '<radialGradient id="' +
          id +
          '"><stop stop-color="#' +
          col +
          '"/><stop offset=".42" stop-color="#' +
          col +
          '" stop-opacity=".42"/><stop offset="1" stop-color="#' +
          col +
          '" stop-opacity="0"/></radialGradient>',
      );
    p.add('</defs><path d="M0 0H384V121H0Z" fill="url(#dusk)"/>');
  }
  // Collect small pixel runs by color to keep the exported SVG light.
  function dust() {
    const paths = new Map();
    function dot(x, y, w = 1, h = w, fill = white) {
      paths.set(
        fill,
        (paths.get(fill) || '') +
          'M' +
          Math.round(x) +
          ' ' +
          Math.round(y) +
          'h' +
          w +
          'v' +
          h +
          'h-' +
          w +
          'Z',
      );
    }
    return {
      dot,
      draw(p, alpha = 1) {
        for (const [fill, d] of paths) p.path(d, fill, alpha);
      },
    };
  }
  function galaxy(p) {
    const rng = random(2331),
      grain = dust(),
      fine = dust();
    for (let i = 0; i < 23; i++) {
      const x = i * 14 - 8,
        y = 111 - i * 5.6 + Math.sin(i * 0.74) * 5;
      glow(p, x, y, 32 + rng() * 17, i % 2 ? 'orchid' : 'ice', 0.26);
      glow(p, x + 2, y + 5, 14 + rng() * 14, 'orchid', 0.37);
    }
    for (let i = 0; i < 970; i++) {
      const x = rng() * 330;
      const delta = rng() + rng() + rng() - 1.5;
      const y = 108 - x * 0.397 + Math.sin(x * 0.055) * 5 + delta * 27;
      const w = 1 + Math.floor(rng() * rng() * 7);
      if (y < 0 || y > 112) continue;
      grain.dot(x, y, w, Math.ceil(w * 0.62), ['ffe4fc', 'd3b9ff', 'fa9df9', '79e2ff', '765cf8'][i % 5]);
      if (i % 3 === 0) fine.dot(x + 2, y + 4, 1, 1, i % 2 ? white : 'e6d4ff');
    }
    grain.draw(p, 0.24);
    p.add('<g class="flare delay">');
    fine.draw(p, 0.82);
    p.end();
  }
  function curtains(p) {
    const strips = dust();
    for (let i = 0; i < 2; i++) {
      const q = art();
      for (let x = -10; x < 395; x += 3) {
        const y = Math.round(
          51 + i * 18 + 15 * Math.sin(x / 32 + i * 0.5) + 10 * Math.cos(x / 19 + i * 2) - x * 0.045,
        );
        const h = Math.round(29 + 15 * Math.sin(x / 6) ** 2 + 11 * Math.cos(x / 13));
        const shade = i ? '79ffcc' : '7fc6ff';
        for (let j = 0; j < 6; j++)
          q.rect(x, y - Math.floor((h * (j + 1)) / 6), 3, Math.ceil(h / 6), shade, 0.4 - j * 0.064);
        strips.dot(x, y, 3, 2, i ? 'b9ffda' : 'a4ecff');
        if (x % 9 === 2) glow(q, x, y - 7, 22, i ? 'mint' : 'ice', 0.21);
      }
      p.add(at(q.svg(), 0, 0, 1, i ? 'ribbon' : 'ribbon reverse'));
    }
    strips.draw(p, 0.52);
  }
  function firmament(p, total, view) {
    const rng = random(231),
      background = dust();
    for (let i = 0; i < 310; i++) {
      const x = Math.floor(rng() * 383),
        y = Math.floor(rng() * 107);
      if (i % 19 === 0) p.add(at(cross, x, y, 0.64, i % 2 ? 'spark' : 'spark delay'));
      else background.dot(x, y, 1, 1, ['fff7db', 'ecd0ff', '9cd7ff'][i % 3]);
    }
    background.draw(p, view === 'sunset' ? 0.46 : 0.65);
    // One light for every indexed commit. Keep the newest 96 in view.
    for (let n = Math.max(1, total - 95); n <= total; n++) {
      const r = random(Math.imul(n, 2654435761));
      const x = 5 + Math.floor(r() * 374),
        y = 5 + Math.floor(r() * 93);
      const newest = n === total;
      if (newest || n % 6 === 0) glow(p, x, y, newest ? 9 : 5, 'pearl', 0.69);
      p.add(
        at(
          newest ? gem : cross,
          x - (newest ? 3 : 1),
          y - (newest ? 3 : 1),
          newest ? 1 : 0.58,
          n % 2 ? 'spark delay' : 'spark',
        ),
      );
    }
  }
  function mist(p, view) {
    const shade = views[view][8];
    for (const [x, y, k] of [
      [-6, 72, 0.8],
      [68, 88, 0.59],
      [194, 82, 0.83],
      [300, 61, 0.62],
      [352, 48, 0.7],
    ]) {
      const q = art();
      for (const [u, v, w] of [
        [0, 8, 71],
        [7, 5, 50],
        [16, 2, 26],
        [21, 0, 13],
        [52, 7, 18],
        [38, 14, 45],
        [13, 13, 15],
      ])
        q.rect(u, v, w, v === 8 ? 4 : 3, shade, 0.31);
      q.rect(14, 12, 53, 1, 'fff3dc', 0.37);
      p.add(at(q.svg(), x, y, k, x % 3 ? 'haze' : 'haze reverse'));
    }
  }
  const moon = px(
    [
      '.......yyyyyy.......',
      '.....yywwwwy........',
      '....ywwwwwy.........',
      '...ywwwwwy..........',
      '..ywwwwwy...........',
      '.ywwwwwy............',
      '.ywwwywy............',
      'ywwwwwwwy...........',
      'ywwywwwwy...........',
      'ywwwwwwwy...........',
      'ywwwwwwwwy..........',
      'ywwwwwwwwwy.........',
      '.ywywwwwwwwyy.....yy',
      '.ywwyywwwwwwwyyyyywy',
      '..ywwwwwwwwwwwwwwwy.',
      '...ywwwwywwwwwwwwy..',
      '....yywwwwwwwwwyy...',
      '......yyyyyyyy......',
    ],
    { y: 'ffda7f', w: 'fff9c5' },
  );
  const planet = px(
    [
      '........####.........',
      '......##pppp##.......',
      '.....#llpppppp#....yy',
      '....#llaalllpp#..yycy',
      '....#vvlaaallll#yycy.',
      '...#lvvvvllaaaaycyy..',
      '...#pllvvvvvyycyy....',
      '...#pppllyycyypp#....',
      '...#ppyycyyvvllp#....',
      '..yyycyyplllvvvl#....',
      '.ycyyplppaaalll#.....',
      'ycy..#llppppaaa#.....',
      'yy....##llppp##......',
      '........#####........',
    ],
    { '#': '674d9d', c: 'fffacc', y: 'ffd295' },
  );
  const wish = px([
    '.......y.......',
    '......ywy......',
    '......ywy......',
    '.....ywwwy.....',
    'yyyyywwwwwyyyyy',
    'ywwwwwwwwwwwwwy',
    '.yyww#www#wwyy.',
    '...ywpwwwpwy...',
    '...ywwwwwwwy...',
    '..ywwwyyywwwy..',
    '..ywyy...yywy..',
    '..yy.......yy..',
  ]);
  const comet = px([
    '...........pww',
    '.........ppww.',
    '......llwwp...',
    '....alwwp.....',
    '..aaawp.......',
    '.awwwa........',
    'awwwwl........',
    '.awwa.........',
    '..aa..........',
  ]);
  const streak = px([
    '...........w',
    '.........wa.',
    '.......wap..',
    '.....wap....',
    '..w.wa......',
    '.www........',
    'wwwww.......',
    '.www........',
    '..w.........',
  ]);
  function bodies(p, found) {
    const { add } = p;
    glow(p, 328, 30, 35, 'pearl', 0.59);
    add(at(moon, 309, 14, 1.9, 'moonrise') + at(gem, 334, 20, 1.23, 'spark'));
    if (found[5]) {
      for (const [x, y, k] of [
        [14, 71, 1.6],
        [130, 11, 1.4],
        [357, 38, 1.1],
      ]) {
        add(at(streak, x, y, k, x === 14 ? 'meteor' : 'meteor delay'));
      }
    }
    if (found[6]) {
      glow(p, 342, 81, 19, 'orchid', 0.58);
      add(at(planet, 322, 67, 1.9, 'float'));
    }
    if (found[7]) add(at(comet, 268, 10, 1.8, 'visitor'));
    if (found[8]) {
      glow(p, 99, 16, 17, 'pearl', 0.67);
      add(at(wish, 89, 8, 1.36, 'float'));
    }
  }

  // Constellations are drawn as pixel line segments with hand-placed anchor stars.
  const outlines = [
    [
      [-24, -17],
      [-8, -9],
      [8, -9],
      [24, -17],
      [21, 1],
      [13, 10],
      [0, 19],
      [-13, 10],
      [-21, 1],
    ],
    [
      [-21, -17],
      [-7, -9],
      [7, -9],
      [21, -17],
      [23, 3],
      [15, 13],
      [0, 16],
      [-15, 13],
      [-23, 3],
    ],
    [
      [-16, -4],
      [-18, -21],
      [-12, -25],
      [-6, -21],
      [-4, -6],
      [4, -6],
      [7, -22],
      [14, -25],
      [18, -19],
      [16, -3],
      [22, 6],
      [17, 16],
      [0, 20],
      [-17, 16],
      [-22, 6],
    ],
    [
      [-13, -13],
      [0, -16],
      [13, -13],
      [23, -12],
      [28, 1],
      [24, 11],
      [17, 7],
      [13, 15],
      [0, 18],
      [-13, 15],
      [-17, 7],
      [-24, 11],
      [-28, 1],
      [-23, -12],
    ],
  ];
  const seeds = [
    [
      [-19, -8],
      [-8, 3],
      [6, -5],
      [18, 6],
    ],
    [
      [-21, 3],
      [-9, -10],
      [8, 4],
      [20, -4],
    ],
    [
      [-16, 3],
      [-4, -9],
      [7, -1],
      [17, -12],
    ],
    [
      [-15, -5],
      [-9, 9],
      [8, 7],
      [16, -4],
    ],
  ];
  function sign(i, complete, stars) {
    const p = art(),
      col = objects[i].color,
      b = light(stars);
    const { rect, add } = p;
    const points = complete ? outlines[i] : seeds[i];
    const line = 'M' + points.map((pt) => pt.join(' ')).join('L') + (complete ? 'Z' : '');
    add(
      '<path d="' +
        line +
        '" fill="#15103f" fill-opacity="' +
        (complete ? 0.75 : 0) +
        '" stroke="#281857" stroke-width="2.1" opacity=".77"/>',
    );
    add(
      '<path d="' +
        line +
        '" fill="none" stroke="#' +
        col +
        '" stroke-width="1" opacity="' +
        (0.76 + 0.24 * b) +
        '"/>',
    );
    if (complete) {
      if (i === 3)
        for (const direction of [-1, 1])
          add(
            '<path d="M' +
              direction * 13 +
              ' -13l' +
              direction * 4 +
              ' 20" stroke="#' +
              col +
              '" opacity=".85"/>',
          );
      const y = i === 2 ? 6 : 1;
      for (const x of [-8, 7]) {
        rect(x, y, 2, 3, white);
        rect(x, y, 1, 1, 'ffffff');
        rect(x + (x < 0 ? -4 : 3), y + 4, 3, 1, 'ff99bd');
      }
      rect(-2, y + 4, 4, 1, col);
      rect(-1, y + 5, 2, 1, col);
      if (i === 1) for (const k of [-1, 1]) for (const d of [2, 6]) rect(k === 1 ? 15 : -28, d, 13, 1, col);
    }
    for (const [n, [x, y]] of points.entries()) {
      const k = (n % 3 ? 0.64 : 1) + b * 0.48;
      const r = 5 + 12 * b;
      glow(p, x, y, r, i % 2 ? 'ice' : 'pearl', 0.55 + 0.43 * b);
      add(
        at(
          px(['..w..', '..w..', 'wwwww', '..w..', '..w..'], { w: col }),
          x - 2.5 * k,
          y - 2.5 * k,
          k,
          n % 2 ? 'flare' : 'flare delay',
        ),
      );
      rect(x - 1, y - 1, 2, 2, 'ffffff');
    }
    return p.svg();
  }
  function constellations(p, j) {
    for (let i = 0; i < 4; i++) {
      const { x, y, id } = objects[i],
        repo = j.slots[i];
      if (!j.found[i] && !repo) continue;
      p.add(
        '<g data-sign="' +
          id +
          '">' +
          (repo ? '<title>' + repo.name + ' · ' + natural(repo.stars) + ' stars</title>' : ''),
      );
      p.add(at(sign(i, j.found[i], repo?.stars), x, y));
      p.end();
    }
  }
  function icon(i) {
    const symbols = [moon, streak, planet, comet, wish];
    const k = [1.34, 1.98, 1.4, 1.98, 1.78];
    const inside = i < 4 ? at(sign(i, true, 0), 20, 16, 0.56) : at(symbols[i - 4], 7, 4, k[i - 4]);
    return (
      '<svg viewBox="0 0 40 31" shape-rendering="crispEdges" aria-hidden="true">' +
      inside.replace(/<circle[^>]+\/>/g, '') +
      '</svg>'
    );
  }
  function pine(p, x, y, k, color, lit) {
    p.start(x, y, k);
    p.rect(-1, 8, 3, 20, color);
    for (let j = 0; j < 3; j++)
      for (let n = 0; n < 4; n++) {
        const w = 1 + j + n * 2;
        p.rect(-w, j * 6 + n * 2, 2 * w + 1, 3, color);
        if (lit) p.rect(-w, j * 6 + n * 2, Math.max(1, (w * 0.65) | 0), 1, lit, 0.66);
      }
    p.end();
  }
  function village(p, x, y, k, roof) {
    p.start(x, y, k);
    const { rect } = p;
    rect(-9, 1, 19, 12, ink);
    rect(-8, 2, 17, 10, 'd48679');
    rect(4, -7, 3, 9, ink);
    for (let i = 0; i < 6; i++) {
      rect(-12 + i * 2, 2 - i * 2, 25 - 4 * i, 3, ink);
      rect(-11 + i * 2, 2 - i * 2, 23 - 4 * i, 2, roof);
      rect(-11 + i * 2, 2 - i * 2, 3, 1, 'ffca86');
    }
    rect(-6, 6, 4, 4, 'fff588');
    rect(2, 5, 4, 8, '683554');
    rect(3, 6, 2, 3, 'ffcc66');
    glow(p, -4, 8, 8, 'lamp', 0.79);
    p.end();
  }
  function littleTrain(p) {
    const q = art(),
      { rect, add } = q;
    for (let i = 0; i < 3; i++) {
      const x = i * 18;
      rect(x, 2, 17, 7, ink);
      rect(x + 1, 3, 15, 5, 'ff745c');
      rect(x, 1, 17, 2, '55497a');
      for (let w = 0; w < 3; w++) rect(x + 2 + w * 5, 3, 3, 3, w === 1 ? white : honey);
      rect(x + 2, 9, 3, 2, ink);
      rect(x + 12, 9, 3, 2, ink);
    }
    rect(54, 0, 9, 10, ink);
    rect(55, 1, 7, 8, 'ff685a');
    rect(56, 1, 5, 5, sunlight);
    rect(63, 4, 9, 6, 'f34b46');
    rect(68, 1, 3, 5, ink);
    rect(67, 0, 5, 1, honey);
    rect(72, 6, 2, 3, sunlight);
    rect(55, 9, 15, 2, ink);
    glow(q, 74, 7, 7, 'lamp', 0.83);
    for (let j = 0; j < 4; j++) rect(67 - 4 * j, -3 - 2 * j, 3 + j, 2 + j, white, 0.85 - 0.13 * j);
    p.add(at(q.svg(), 25, 112, 1, 'localTrain'));
  }
  const sunlight = 'fff78d';
  function valley(p, view) {
    const [, , , , far, mid, near, base, accent] = views[view];
    const { rect, add } = p,
      rng = random(823);
    for (let layer = 0; layer < 3; layer++) {
      const rock = [far, mid, near][layer];
      let last = 0;
      for (let x = 0; x < 384; x += 4) {
        const y =
          97 +
          layer * 10 +
          Math.round(6 * Math.sin(x / 12 + layer * 7) + 7 * Math.cos(x / 25 + layer * 2) + (rng() - 0.5) * 4);
        rect(x, y, 4, 153 - y, rock);
        if (y <= last && layer < 2) rect(x, y, 4, 3, accent, 0.38);
        last = y;
      }
    }
    // A moonlit inlet, distant houses and the viaduct at the foot of the hill.
    rect(0, 123, 384, 42, mid);
    rect(0, 124, 384, 3, accent, 0.32);
    for (let j = 0; j < 82; j++)
      rect(Math.floor(rng() * 383), 127 + Math.floor(rng() * 32), 3 + Math.floor(rng() * 12), 1, accent, 0.4);
    for (let i = 0; i < 14; i++)
      rect(
        315 - Math.floor(rng() * 13),
        126 + i * 2,
        8 + Math.floor(rng() * 21),
        1,
        'ffe7b3',
        0.73 - i * 0.038,
      );
    for (let x = 0; x < 384; x += 6) {
      const y = 110 + Math.floor(rng() * 9);
      pine(p, x, y, 0.55, near);
      if (rng() > 0.28) rect(x, 122, 2, 1, sunlight);
    }
    for (const x of [48, 106, 165, 202, 268, 304, 320, 359])
      village(p, x, 115 + (x % 6), 0.57, x % 3 ? 'd6597c' : '8581cb');
    rect(0, 123, 154, 4, base);
    rect(0, 123, 154, 1, 'b895ba');
    for (let x = 0; x < 146; x += 23) {
      rect(x, 126, 5, 21, base);
      rect(x - 2, 126, 9, 3, base);
      rect(x - 5, 126, 15, 1, base);
    }
    // Clip the moving train to the bridge.
    add('<svg width="154" height="146" overflow="hidden">');
    littleTrain(p);
    add('</svg>');
    for (const [x, y, k] of [
      [287, 129, 0.9],
      [305, 124, 1.08],
      [330, 129, 0.98],
      [350, 120, 1.17],
      [371, 125, 0.92],
    ])
      village(p, x, y, k, x % 2 ? 'ee635f' : '887acc');
    for (let x = 0; x < 384; x += 8) {
      const y = Math.floor(147 + 5 * Math.sin(x / 10));
      pine(p, x, y, 0.7, near);
      rect(x, y + 12, 8, 45, near);
    }
    for (const [x, y, k] of [
      [3, 90, 2.9],
      [19, 119, 1.9],
      [38, 133, 1.5],
      [345, 140, 1.32],
      [366, 116, 2.14],
      [382, 87, 3.1],
    ])
      pine(p, x, y, k, base, mid);
  }
  function hill(p, view) {
    const [, , , , , mid, near, base, accent] = views[view];
    const { rect, add } = p,
      rng = random(8874);
    const edge = (x) => Math.round(145 + 29 * Math.pow((x - 192) / 192, 2));
    for (let x = 0; x < 384; x += 4) {
      const y = edge(x);
      rect(x, y, 4, 204 - y, base);
      rect(x, y, 4, 7, near);
      rect(x, y, 4, 2, mid);
    }
    const d = dust();
    for (let i = 0; i < 298; i++) {
      const x = rng() * 384,
        y = edge(x) + rng() * 45;
      d.dot(x, y, 2 + Math.floor(rng() * 5), 1, [mid, near, '3e518f'][i % 3]);
    }
    d.draw(p, 0.7);
    for (let i = 0; i < 32; i++) {
      const x = Math.round(rng() * 380),
        y = edge(x) + Math.round(7 + rng() * 32);
      if (x > 70 && x < 304 && y < 184) continue;
      add(at(px(['.p.', 'pyp', '.p.', '.g.'], { p: i % 2 ? 'ffaddd' : 'b598fa' }), x, y, 1.2));
    }
    for (let i = 0; i < 18; i++) {
      const x = i < 9 ? i * 7 : 321 + (i - 9) * 7,
        y = edge(x) + Math.floor(rng() * 16);
      add(
        at(
          px(['..w..', '.www.', 'wwyww', '.www.', '..w..', '.g.g.', '..g..', '..g..'], {
            w: ['ffafcf', 'b69cff', 'ffc870'][i % 3],
            g: '589796',
          }),
          x,
          y,
          1.28,
        ),
      );
    }
    for (let i = 0; i < 20; i++) {
      const x = Math.floor(rng() * 384),
        y = 137 + Math.floor(rng() * 62);
      glow(p, x, y, 6, 'pearl', 0.55);
      add(at(cross, x - 1, y - 1, 0.58, i % 2 ? 'fly' : 'fly delay'));
    }
  }
  function stargazers(p) {
    const { add, rect } = p;
    // Picnic rug and moonlit edges.
    for (let j = 0; j < 5; j++) {
      rect(80 - 3 * j, 166 + 5 * j, 224 + 6 * j, 5, j % 2 ? '724580' : '9a5794');
      for (let i = 0; i < 16; i++) rect(82 + i * 14, 166 + j * 5, 6, 5, 'ffaecc', 0.31);
    }
    rect(68, 191, 248, 2, 'ff99be');
    for (const [who, x, y, scarf] of [
      ['cat', 100, 141, '88ccec'],
      ['fox', 150, 136, '6a9bee'],
      ['rabbit', 239, 137, 'c598ed'],
      ['puppy', 288, 142, 'ef6b87'],
    ]) {
      rect(x - 17, y + 39, 36, 5, ink, 0.7);
      p.add(at(companion(who === 'cat' ? 'love' : 'play', scarf, who === 'fox' ? 1 : 3, who), x, y, 0.99));
    }
    // Bori's brass telescope, eyepiece, glass and tripod.
    for (let j = 0; j < 14; j++)
      for (const n of [-1, 1]) {
        rect(187 + n * j, 155 + j * 2, 5, 3, ink);
        rect(188 + n * j, 155 + j * 2, 2, 3, 'de8a59');
      }
    rect(187, 157, 5, 22, ink);
    rect(188, 158, 2, 21, 'ac6683');
    // Three concentric brass sections, with a continuous dark silhouette.
    const tube = art();
    for (let j = 0; j < 15; j++) {
      const x = 162 + j * 4,
        y = 155 - j * 2,
        h = j < 3 ? 6 : j < 10 ? 12 : 16;
      rect(x - 1, y - h / 2 - 1, 7, h + 3, ink);
      const ring = [2, 3, 8, 10, 13, 14].includes(j);
      tube.rect(x, y - h / 2, 4, h, ring ? 'ed963d' : '51448c');
      tube.rect(x, y - h / 2, 4, ring ? 5 : 3, ring ? 'ffe783' : 'a59fe3');
      tube.rect(x, y + h / 2 - 3, 4, 3, ring ? 'bd5743' : '383066');
    }
    add(tube.svg());
    for (let j = 0; j < 4; j++) {
      rect(215 + j * 2, 117 + j * 4, 9, 6, ink);
      rect(216 + j * 2, 118 + j * 4, 7, 4, honey);
      rect(220 + j * 2, 118 + j * 4, 3, 4, '9eefff');
    }
    rect(184, 148, 10, 10, ink);
    rect(186, 150, 6, 6, honey);
    rect(187, 151, 3, 3, white);
    add(at(gem, 216, 113, 1.18, 'spark') + at(paw, 158, 158, 1));
    // A camping lantern, open notebook and a strawberry snack.
    glow(p, 65, 177, 22, 'lamp', 0.88);
    add(
      at(
        px([
          '...####...',
          '..#....#..',
          '..#....#..',
          '.########.',
          '.#oyyyyo#.',
          '.#ywwwwy#.',
          '.#ywwwwy#.',
          '.#ywwwwy#.',
          '.#oyyyyo#.',
          '##########',
          '#tttoottt#',
          '##########',
        ]),
        57,
        168,
        1.6,
      ),
    );
    add(
      at(
        px([
          '.#######.#######.',
          '#wwwcccw#wwwcccc#',
          '#wttttww#ctttttc#',
          '#wwwwwww#cwwwwwc#',
          '#wtttwww#cttwwwc#',
          '#wwwcccw#cwwwwwc#',
          '########.########',
        ]),
        184,
        182,
        1.47,
      ),
    );
    add(at(berry, 264, 180, 1.14));
  }

  const skyMotion = `<style>
 @media(prefers-reduced-motion:no-preference){
  .spark{animation:shimmer 2.6s steps(4) infinite alternate}
  .flare{animation:shine 2.2s steps(4) infinite alternate}
  .moonrise{animation:hang 9s steps(6) infinite alternate}
  .haze{animation:clouds 18s steps(26) infinite alternate}
  .ribbon{animation:curtain 6s ease-in-out infinite alternate}
  .meteor{animation:shoot 7s steps(48) infinite}
  .visitor{animation:orbit 9s steps(10) infinite alternate}
  .localTrain{animation:crossing 20s steps(245) -9s infinite}
  .fly{animation:firefly 4s steps(9) infinite alternate}
  .delay{animation-delay:-3.65s}
  .reverse{animation-direction:alternate-reverse}
 }
 @keyframes shimmer{0%{opacity:.24}to{opacity:1}}
 @keyframes shine{from{opacity:.64}to{opacity:1}}
 @keyframes hang{to{transform:translateY(-3px)}}
 @keyframes clouds{from{transform:translateX(-12px)}to{transform:translateX(14px)}}
 @keyframes curtain{from{opacity:.65;transform:translate(-4px,-4px)}to{opacity:1;transform:translate(6px,2px)}}
 @keyframes shoot{0%{opacity:0;transform:translate(37px,-25px)}6%,25%{opacity:1}30%,80%{transform:translate(0,0);opacity:.78}100%{transform:translate(-9px,8px);opacity:0}}
 @keyframes orbit{to{transform:translate(-10px,5px)}}
 @keyframes crossing{from{transform:translateX(-105px)}to{transform:translateX(130px)}}
 @keyframes firefly{0%{opacity:.35}to{transform:translate(5px,-7px);opacity:1}}
 </style>`;
  function scene(options = {}) {
    const p = art(),
      j = chart(options),
      view = viewOf(options.view);
    p.add(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 204" width="1536" height="816" role="img" shape-rendering="crispEdges"><title>SNFX-Sky · ' +
        j.total +
        ' commits · ' +
        j.stars +
        ' stars</title>',
    );
    defs(p, view);
    if (options.animated !== false) p.add(motion + skyMotion);
    if (view === 'galaxy') galaxy(p);
    if (view === 'aurora') curtains(p);
    firmament(p, j.total, view);
    mist(p, view);
    bodies(p, j.found);
    valley(p, view);
    constellations(p, j);
    hill(p, view);
    stargazers(p);
    p.add('</svg>');
    return p.svg();
  }
  function updater(user, options) {
    if (typeof pet.source !== 'function') return null;
    const config = JSON.stringify({
      user: pet.login(user),
      view: viewOf(options.view),
      page: natural(options.page),
      animated: options.animated !== false,
    });
    return `/* SNFX-Sky · MIT · JadeJung15. See LICENSE. */
(${pet.source()})(globalThis);
const pet = module.exports;
(${makeSky.toString()})(globalThis, pet);
const config = ${config};
const fs = require('node:fs');
const output = require('node:path').join(__dirname, 'snfx-sky.svg');
module.exports.lookup(config.user, AbortSignal.timeout(15000)).then(({ total, repos }) => {
  const svg = module.exports.scene({ ...config, total, repos });
  const file = fs.lstatSync(output, { throwIfNoEntry: false });
  if (file && (!file.isFile() || file.nlink !== 1 ||
    !fs.readFileSync(output, 'utf8').includes('<title>SNFX-Sky · '))) {
    throw Error('Check snfx-sky.svg. Expected a sky image.');
  }
  fs.writeFileSync(output, svg);
  console.log('Updated snfx-sky.svg with', total, 'commits. Review the image before committing.');
}).catch(error => { console.error('Update failed', error.message); process.exitCode = 1; });
`;
  }

  const api = { chart, objects, scene, icon, light, views, lookup, updater };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Sky = api;
})(globalThis, typeof module !== 'undefined' ? require('../pet/pet.js') : globalThis.Pet);
