/* SNFX-Pet · one renderer for the meadow, the README and the local updater. */
(function makePet(root) {
  'use strict';
  const hour = 3600000;
  function login(input) {
    const name = String(input).trim().replace(/^@/, '');
    if (!/^[a-z0-9](?:[a-z0-9]|-(?=[a-z0-9])){0,38}$/i.test(name)) throw Error('name');
    return name;
  }
  function progress(total) {
    if (!Number.isSafeInteger(total) || total < 0) throw Error('data');
    const level = Math.floor((1 + Math.sqrt(1 + 1.6 * total)) / 2);
    const floor = ((level - 1) * level * 5) / 2;
    const next = (level * (level + 1) * 5) / 2;
    return { level, earned: total - floor, need: next - floor, next };
  }
  function mood(data, now = Date.now()) {
    if (data.total === 0) return 'sleep';
    const age = (now - data.last) / hour;
    return age >= 48 ? 'sleep' : age >= 24 ? 'play' : 'eat';
  }
  async function lookup(input, signal, request = fetch) {
    const user = login(input);
    const time = new Date().toISOString().slice(0, 19) + 'Z';
    const params = new URLSearchParams({
      q: 'author:' + user + ' is:public author-date:<=' + time,
      sort: 'author-date',
      order: 'desc',
      per_page: 1,
    });
    const get = async (path) => {
      const res = await request('https://api.github.com/' + path, {
        headers: { Accept: 'application/vnd.github+json' },
        credentials: 'omit',
        signal,
      });
      if (res.status === 429 || res.status === 403) throw Error('limit');
      if (res.status === 422 || res.status === 404) throw Error('unknown');
      if (!res.ok) throw Error('network');
      return res.json();
    };
    const search = 'search/commits?' + params;
    let response = await get(search);
    // A timeout on GitHub can return HTTP 200 with only partial results.
    if (response.incomplete_results && !signal?.aborted) response = await get(search);
    const total = response.total_count;
    if (response.incomplete_results || !Array.isArray(response.items)) throw Error('data');
    progress(total);
    if (!total) {
      const profile = await get('users/' + user);
      if (profile.login?.toLowerCase() !== user.toLowerCase()) throw Error('unknown');
      return { user, total: 0, last: null };
    }
    const last = Date.parse(response.items[0]?.commit?.author?.date);
    if (!Number.isFinite(last)) throw Error('data');
    return { user, total, last };
  }
  const clean = (s) =>
    String(s)
      .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '')
      .trim();
  function nickname(name) {
    const s = clean(name);
    if (!s || Array.from(s).length > 12) throw Error('nickname');
    return s;
  }
  const xml = (s) =>
    clean(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&apos;');
  // SNFX-Profile b7300f8 by JadeJung15 (MIT). Shared palettes and landscape drawing.
  const colors = {
    spring: [
      '9586e5',
      'ffb7ce',
      'fff1c0',
      'b597da',
      '8b76bc',
      '6c62a0',
      '504675',
      'e58aba',
      'ffa7c5',
      'ffd1d1',
      'fff4dc',
      '688b87',
      '89b587',
      'c5d98e',
      'e796c7',
    ],
    summer: [
      '469ffa',
      '8cdeed',
      'fff4b6',
      '7ec5d0',
      '56a8bb',
      '45869a',
      '33516f',
      '24898c',
      '49b892',
      '8bdd89',
      'e3ffa4',
      '237572',
      '58ac68',
      'a9e571',
      'ffd069',
    ],
    autumn: [
      'ac7dd4',
      'ff927e',
      'ffde93',
      'cc799f',
      'a56887',
      '805268',
      '643c59',
      'bb5346',
      'eb7546',
      'ffac48',
      'ffe591',
      '8c5b49',
      'd59248',
      'ffd464',
      'ffe58c',
    ],
    winter: [
      '333577',
      '777bd7',
      'ffb9dd',
      '897dc4',
      '5e60a4',
      '485386',
      '363569',
      '617abe',
      '9babec',
      'ccedff',
      'ffffff',
      '829eda',
      'bdd9fc',
      'f5fdff',
      'ffffff',
    ],
  };
  function random(seed) {
    let n = seed;
    return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function art() {
    const parts = [];
    const add = (t) => parts.push(t);
    function path(d, c, o = 1) {
      if (d) add('<path d="' + d + '" fill="#' + c + '"' + (o === 1 ? '' : ' opacity="' + o + '"') + '/>');
    }
    function rect(x, y, w, h, c, o = 1) {
      path('M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'Z', c, o);
    }
    function start(x, y, k = 1, cl = '') {
      add(
        '<g transform="translate(' +
          x +
          ' ' +
          y +
          ') scale(' +
          k +
          ')">' +
          (cl ? '<g class="' + cl + '">' : ''),
      );
    }
    const end = (n = 1) => add('</g>'.repeat(n));
    function sprite(p, ink) {
      const runs = {};
      p.forEach((row, y) => {
        for (const m of row.matchAll(/(.)\1*/g)) {
          const c = m[1],
            w = m[0].length;
          if (c !== '.') runs[c] = (runs[c] || '') + 'M' + m.index + ' ' + y + 'h' + w + 'v1h-' + w + 'Z';
        }
      });
      for (const [c, d] of Object.entries(runs)) path(d, ink[c]);
    }
    return { add, path, rect, start, end, sprite, svg: () => parts.join('') };
  }
  function landscape(season, night, card) {
    const [sky, pink, sun, hill, far, mid, near, leaf1, leaf2, leaf3, leaf4, soil, grass, turf, petal] = night
      ? [
          '292857',
          '5f559a',
          'd28fb7',
          '897dc4',
          '5e60a4',
          '485386',
          '363569',
          '754881',
          'aa729c',
          'd29bbf',
          'ffdef3',
          '404b72',
          '56688e',
          '7896ab',
          'ffc1d4',
        ]
      : colors[season];
    const { add, path, rect, start, end, svg } = art();
    const rng = random(4212),
      pick = (n) => Math.floor(rng() * n);
    const winter = season === 'winter',
      W = 400;
    add(
      '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#' +
        sky +
        '"/><stop offset=".44" stop-color="#' +
        pink +
        '"/><stop offset=".7" stop-color="#' +
        sun +
        '"/><stop offset="1" stop-color="#' +
        hill +
        '"/></linearGradient>' +
        '<linearGradient id="shade" x2="1" y2="0"><stop stop-color="#201c48" stop-opacity=".84"/><stop offset=".31" stop-color="#2c2353" stop-opacity=".78"/><stop offset=".66" stop-color="#2c2559" stop-opacity="0"/></linearGradient>' +
        '<radialGradient id="light"><stop stop-color="#fff9bd" stop-opacity=".88"/><stop offset="1" stop-color="#fff1c0" stop-opacity="0"/></radialGradient></defs>',
    );
    add(
      '<rect width="400" height="158" rx="0" fill="url(#sky)"/><circle cx="' +
        (card ? 224 : 261) +
        '" cy="58" r="57" fill="url(#light)"/><g shape-rendering="crispEdges">',
    );
    function disc(x, y, r, col) {
      let a = '';
      for (let j = -r; j < r; j++) {
        const w = Math.round(Math.sqrt(r * r - (j + 0.5) ** 2));
        a += 'M' + (x - w) + ' ' + (y + j) + 'h' + w * 2 + 'v1h-' + w * 2 + 'Z';
      }
      path(a, col);
    }
    if (night || winter) {
      const mx = card ? 222 : 196;
      let moon = '';
      for (let y = -16; y < 16; y++) {
        const r = Math.round(Math.sqrt(256 - (y + 0.5) ** 2));
        const cut = Math.round(Math.sqrt(Math.max(0, 196 - (y + 4.5) ** 2)));
        const right = cut ? Math.min(r, 6 - cut) : r;
        if (right > -r) moon += 'M' + (mx - r) + ' ' + (34 + y) + 'h' + (right + r) + 'v1H' + (mx - r) + 'Z';
      }
      path(moon, 'fff7d3');
    } else {
      disc(card ? 224 : 261, 58, 21, 'ffdcaf');
      disc(card ? 224 : 261, 57, 20, 'fff7d3');
    }
    for (let j = 0; j < 43; j++) rect(pick(W), pick(76), 1 + pick(2), 1, 'fff4da', 0.75);
    for (const [x, y, k] of [
      [18, 46, 1.2],
      [129, 24, 0.62],
      [228, 62, 0.72],
      [295, 24, 0.62],
      [160, 55, 1],
      [58, 13, 0.6],
      [309, 53, 1],
      [360, 28, 1],
    ]) {
      start(x, y, k);
      path(
        'M-39 2h12v-4h7v-4h6v-5h11v-4H8v5h6v6h8v4h11v2h16v3h-88z m-9 6h25v2h-25zm59 0h17v1H11z',
        night ? 'cbb6df' : 'fff5da',
        night ? 0.29 : 0.63,
      );
      path('M-26 2h10v-3h10v-4H7v3h7v4h13v3h-53z', 'ffbfcb', 0.45);
      end();
    }
    function ridge(y0, amp, col, phase) {
      let line = 'M0 159';
      for (let x = 0; x < W; x += 2) {
        const y =
          Math.round(
            y0 +
              amp *
                (0.5 * Math.sin((x + phase) * 0.08) +
                  0.26 * Math.cos((x - phase) * 0.21) +
                  0.55 * Math.sin(x * 0.034 + phase)),
          ) + pick(2);
        line += 'V' + y + 'h2';
      }
      path(line + 'V159Z', col);
    }
    ridge(81, 14, hill, 3);
    ridge(90, 13, far, 42);
    ridge(102, 10, mid, 61);
    for (let x = 5; x < 400; x += 4) {
      let y = 98 + Math.round(Math.sin(x * 0.032) * 5) + pick(8);
      start(x, y, 0.3 + pick(4) * 0.09);
      path('M0 0h2v5h2v3h2v4H4v2h3v3h2v2H4v2h4v3h3v3H-9v-3h3v-3h4v-2h-5v-2h2v-3h3v-2h-2V8h2V5h2Z', near);
      end();
    }
    ridge(112, 6, near, 55);
    rect(0, 114, 400, 44, mid);
    for (let j = 0; j < 60; j++) rect(pick(390), 115 + pick(34), pick(15) + 2, 1, j % 3 ? hill : pink, 0.5);
    for (let j = 0; j < 14; j++) rect(244 + pick(22), 114 + pick(28), pick(16) + 2, 1, sun, 0.8);
    function tuft(x, y, k) {
      start(x, y, k);
      path('M-17 6v-9h5v-7h6v-5h10v2h6v5h5v6h3v10h-5v5H4v2H-7v-4h-7V6Z', leaf1);
      path('M-17 4v-9h4v-6h7v-5H5v2h6v5h4v5h2v7h-5v4H5v-2h-7v4h-9v-6Z', leaf2);
      path('M-16 -3v-4h3v-5h7v-5H4v2h7v5h3v5H7v4H3v-4h-7v4h-6v-4Z', leaf3);
      for (let j = 0; j < 16; j++)
        rect(-12 + pick(22), -12 + pick(16), 1 + pick(3), 1 + pick(2), j % 3 ? leaf4 : leaf1, 0.78);
      end();
    }
    path('M396 0h-14v31h-6v15h-9v7h-11v-8h-7v-8h-7v17h8v8h13v17h-7v24h-9v18h-10v11h63V0Z', '513455');
    path('M389 0h-5v37h-5v11h-7v6h-6v3h8v10h-5v24h-5v18h-7v14h13v-13h4V93h5V65h5V51h5Z', '91506b');
    path('M397 55h-7v27h-5v24h-8v14h15v-18h5Z', '72425e');
    for (const [x, y, k] of [
      [399, 22, 1.8],
      [368, 21, 1.6],
      [334, 18, 1.25],
      [318, 4, 1.2],
      [351, 1, 1.35],
      [389, 0, 1.6],
      [354, 39, 0.68],
      [397, 61, 0.9],
      [0, 5, 1.4],
      [28, 1, 1],
      [8, 26, 0.85],
      [400, 109, 1.3],
      [365, 115, 0.75],
      [241, 124, 0.64],
      [222, 138, 1.1],
    ])
      tuft(x, y, k);
    path('M0 132h170v6h49v-5h27v-6h25v-4h31v-3h60v4h38v34H0Z', soil);
    path('M0 131h170v6h49v-6h27v-6h25v-4h31v-3h60v3h38v9h-32v4h-63v3h-53v5h-29v6h-90v-3H0Z', grass);
    path('M211 132h35v-7h25v-4h31v-3h61v3h37v4h-45v-2h-48v3h-32v3h-23v5h-41z', turf);
    for (let j = 0; j < 130; j++) {
      const x = pick(400),
        y = (x < 230 ? 140 : x < 276 ? 132 : 126) + pick(29);
      rect(x, y, 2 + pick(6), 1 + pick(2), [grass, turf, near, soil][pick(4)], 0.7);
    }
    for (let j = 0; j < 35; j++) {
      const x = 214 + pick(185),
        y = (x < 252 ? 137 : 129) + pick(19);
      if (x > 282 && x < 353 && y < 140) continue;
      rect(x, y, 1, 4, soil);
      rect(x - 1, y - 1, 3, 2, j % 3 ? 'fff9d5' : petal);
      rect(x, y - 2, 1, 4, j % 3 ? 'fff9d5' : petal);
      rect(x, y - 1, 1, 1, 'ffa055');
    }
    for (const [x, y] of [
      [219, 22],
      [292, 27],
      [244, 15],
      [193, 43],
      [164, 13],
      [273, 97],
      [356, 82],
      [229, 78],
      [376, 98],
    ]) {
      start(x, y, 1, 'star');
      path('M0 -4h1v3h1v1h2v1H2v1H1v3H0V2h-1V1h-2V0h2v-1h1Z', 'fffbd6');
      end(2);
    }
    for (let j = 0; j < 22; j++) {
      const x = 205 + pick(198),
        y = pick(142);
      if (x > (card ? 252 : 210) && x < (card ? 362 : 324) && y > 32 && y < 120) continue;
      start(x, y, 1, j % 2 ? 'fall' : 'fall2');
      path('M0 0h3v2H1v1h-2V1h1z', winter ? 'ffffff' : petal);
      end(2);
    }
    return svg();
  }
  // Bori uses SNFX-Profile's fox colors. Each row is one sprite scanline.
  const tones = ['8859ec', 'ff678d', 'ff9251', '29b890', '459bff', '43507a'];
  const ink = {
    '#': '36223e',
    f: 'ff9148',
    s: 'db5835',
    h: 'ffbf68',
    w: 'fff7e6',
    p: 'ff9b9d',
    c: 'ffd8ad',
    b: '944855',
    r: 'ff507c',
    d: 'c7315c',
    g: '61b97f',
    t: '357768',
    l: 'f0d6ff',
    y: 'ffda63',
    x: 'ffffff',
    j: 'ff808b',
    v: 'bd97ff',
    k: 'ffb5ab',
  };
  function sprite(rows, colors = ink) {
    const p = art();
    p.sprite(rows, colors);
    return p.svg();
  }
  const at = (sprite, x, y, scale = 1, cls = '') => {
    const p = art();
    p.start(x, y, scale, cls);
    p.add(sprite);
    p.end(cls ? 2 : 1);
    return p.svg();
  };
  function pair(sprite, x, y) {
    return at(sprite, x, y) + '<g transform="translate(1 0) scale(-1 1)">' + at(sprite, x, y) + '</g>';
  }
  const heart = sprite(['.dd..dd.', 'drrddrrd', 'dxrrrrrd', 'drrrrrrd', '.drrrrd.', '..drrd..', '...dd...']);
  const berry = sprite([
    '...tt.t...',
    '..tggggt..',
    '.ddtgttdd.',
    'dxxrgrrrrd',
    'dxrrryrrrd',
    'drryrrryrd',
    '.drrryrrd.',
    '.dryrrrdd.',
    '..drrrdd..',
    '...dddd...',
  ]);
  // Keep the palette and animal keys in sync with the SNFX-Profile village.
  const coats = {
    fox: ink,
    cat: { ...ink, f: '9691cc', s: '68639d', h: 'c3bcf5', c: 'dfd7fa' },
    rabbit: { ...ink, f: 'fff4ef', s: 'dca8c2', h: 'ffffff', w: 'ffffff', c: 'ffd9dc' },
    puppy: { ...ink, f: 'df925a', s: '9b543d', h: 'ffcc87' },
  };
  const buddies = Object.freeze(Object.keys(coats));
  const buddy = (key) => (buddies.includes(key) ? key : 'fox');

  // These rows replace the top of the fox head. Rows run from the left ear
  // to the center seam, with eyes, cheeks and paws at shared coordinates.
  const crowns = {
    cat: [
      '...##..............',
      '..#hh##............',
      '..#hhh###..........',
      '.#hhffff##.........',
      '.#hfppfff##...#####',
      '.#hfpppffff###hhhhh',
      '.#hfppppfffhhhhhsss',
      '.#hfpppppfhhssfffss',
      '.#hfpppffhhffssfffs',
      '.#hfffffhhfffssfffs',
      '.#hffffhhfffffsfffs',
      '..#fffhhfffffffffff',
    ],
    rabbit: [
      '...................',
      '...................',
      '...................',
      '................###',
      '............####hhh',
      '.........###hhhhhhh',
      '.......##hhhhffffff',
      '......#hhhhffffffff',
      '.....#hhhffffffffff',
      '....#hhffffffffffff',
      '...#hhfffffffffffff',
      '...#hffffffffffffff',
    ],
    puppy: [
      '...................',
      '...................',
      '................###',
      '............####hhh',
      '.........###hhhhhww',
      '.......##hhhhhfffww',
      '......#hhhhffffffww',
      '.....#hhfffffffffww',
      '....#hhffffffffffww',
      '...#hhffffffffffwww',
      '...#hfffffffffffwww',
      '...#hfffffffffffwww',
    ],
  };
  const longEar = sprite(
    [
      '...####.....',
      '..#hhhh#....',
      '.#hhfff##...',
      '.#hfpppf#...',
      '.#hfppppf#..',
      '.#hfppppf#..',
      '.#hfppppf#..',
      '.#hfppppf#..',
      '..#fppppff#.',
      '..#fppppff#.',
      '..#ffpppff#.',
      '...#fpppff#.',
      '...#ffppff#.',
      '...#ffffff#.',
      '....#fffff#.',
      '.....#ffff#.',
      '......####..',
    ],
    coats.rabbit,
  );
  const floppyEar = sprite(
    [
      '.........####',
      '.......##hhff',
      '......#hhfffs',
      '.....#hhffss#',
      '....#hhffsss#',
      '...#hhffsss#.',
      '..#hhffssss#.',
      '..#hffsssss#.',
      '.#hffsssss#..',
      '.#hffsssss#..',
      '#hffssssss#..',
      '#ffssssss#...',
      '#ffssssss#...',
      '#fsssssss#...',
      '#sssssss#....',
      '.#ssssss#....',
      '..##sss#.....',
      '....###......',
    ],
    coats.puppy,
  );
  function face(state, level, pet) {
    const coat = coats[pet];
    // Mirror the fur, but keep the eye highlights on the same side.
    const left = [
      '....###............',
      '...#hhh##..........',
      '..#hhffhf##........',
      '..#hffffff##.......',
      '..#hffwwwfff#....#.',
      '..#hfwwwwwfff####hh',
      '..#hfwpppwwfffhhhhh',
      '..#ffwppppwfhhhhfff',
      '..#ffwpppfhhhhfffff',
      '..#ffwpffhhffffffff',
      '..#fffhhhhfffffffff',
      '...#fhhffffffffffff',
      '...#hffffffffffffff',
      '..#hfffffffffffffff',
      '..#ffffffffffffffff',
      '.#fffffffffffffffff',
      '.#fffffffffffffffff',
      '.#fffffffffffffffff',
      '#ffffffffffffffffff',
      '#fffffwwfffffffffff',
      '.#fwwwwwwwwffffffww',
      '#wwwwwwwwwwwwwwwwww',
      '#wwwwwwwwwwwwwwwwww',
      '.##wwwwwwwwwwwwwwww',
      '..#cwwwwwwwwwwwwwww',
      '...##cwwwwwwwwwwwww',
      '.....##ccwwwwwwwwww',
      '.......###ccccccccc',
      '..........#########',
    ];
    if (pet !== 'fox') left.splice(0, crowns[pet].length, ...crowns[pet]);
    const fur = left.map((row) => row + row.at(-1) + Array.from(row).reverse().join(''));
    if (pet === 'fox') {
      fur[3] = '..#hffffff##....##....#....##ffffffh#..';
      fur[4] = '..#hffwwwfff####hh####h####fffwwwffh#..';
      fur[5] = '..#hfwwwwwfffhhhhhhhhhhhhhhhfwwwwwfh#..';
    }
    const eye = sprite(['.###.', '#xx##', '#xx##', '#####', '###x#', '#bbb#', '.###.']);
    const shut = sprite(['#...#', '.###.']);
    const smiling = sprite(['.###.', '##.##', '#...#']);
    const blush = sprite(['.pppp.', 'pkpkpp', '.pppp.']);
    const p = art();
    if (pet === 'rabbit') p.add(pair(longEar, -16, -8));
    p.add(at(sprite(fur, coat), -19, 0));
    if (pet === 'puppy') {
      p.add(pair(floppyEar, -23, 4));
      p.add(
        at(
          sprite(
            [
              '...ssss...',
              '..ssssss..',
              '.ssssssss.',
              'ssssssssss',
              'ssssssssss',
              'ssssssssss',
              'ssssssssss',
              '.ssssssss.',
              '..ssssss..',
              '...ssss...',
            ],
            coat,
          ),
          -14,
          11,
        ),
      );
      p.add(
        at(
          sprite([
            '....wwwww....',
            '....wwwww....',
            '....wwwww....',
            '....wwwww....',
            '...wwwwwww...',
            '..wwwwwwwww..',
            '.wwwwwwwwwww.',
            'wwwwwwwwwwwww',
            'wwwwwwwwwwwww',
          ]),
          -6,
          12,
        ),
      );
    } else if (pet === 'cat') {
      p.add(pair(sprite(['ss..', 'ssss', '.ss.'], coat), -17, 15));
      p.add(at(sprite(['...w...', '..www..', '.wwwww.', 'wwwwwww']), -3, 17));
    } else if (pet === 'fox') p.add(pair(sprite(['.hh.', 'hh..']), -12, 11));
    p.add(pair(blush, -15, 20));
    if (state === 'love' || state === 'sleep') p.add(pair(state === 'sleep' ? shut : smiling, -11, 17));
    else {
      p.add('<g class="look">' + at(eye, -11, 14) + at(eye, 7, 14) + '</g>');
      p.add('<g class="blink" opacity="0">' + pair(shut, -11, 17) + '</g>');
    }
    if (pet === 'cat') p.add(pair(sprite(['###....', '...####', '.......', '..#####', '##.....']), -22, 19));
    if (pet === 'rabbit') p.add(at(sprite(['ddd', '.d.']), -1, 20));
    else if (pet === 'puppy') p.add(at(sprite(['.###.', '#x###', '.###.', '..#..']), -2, 18));
    else p.add(at(sprite(['###', '.#.']), -1, 20));
    const excited = state === 'eat' || state === 'love';
    const mouth =
      pet === 'puppy' && state !== 'sleep'
        ? ['#..#..#', '.#####.', '.#ppp#.', '.#prp#.', '..###..']
        : excited
          ? ['#.#.#', '.###.', '.#r#.', '..#..']
          : ['#.#.#', '.#.#.'];
    p.add(at(sprite(mouth), -Math.floor(mouth[0].length / 2), 22));
    if (level >= 3) {
      p.add(
        at(
          sprite(
            [
              '.......tt',
              '..###.tgt',
              '.#www#gt.',
              '##www##tt',
              '#wwywww#t',
              '#wyyyww#.',
              '.##ww##..',
              '..#ww#...',
              '...##....',
            ],
            { ...ink, w: level >= 5 ? 'ff9bba' : ink.w },
          ),
          9,
          6,
        ),
      );
    }
    return p.svg();
  }
  const tail = sprite([
    '.............###..',
    '...........##ww#..',
    '..........#wwww#..',
    '........##wwwww#..',
    '.......#wwwwwww#..',
    '......#wwwwwwww#..',
    '......#wwwwwwwc#..',
    '.....#hwwfwwwfw#..',
    '.....#hffhfwfffc#.',
    '....#hhfffffffff#.',
    '...#hhfffffffffs#.',
    '..#hhffffffffffs#.',
    '.#hfffffffffffss#.',
    '#fffffffffffsss#..',
    '#fffffffffsss##...',
    '#sssssssss###.....',
    '.#########........',
  ]);
  const paw = sprite(['..###..', '.#www#.', '#wwwww#', '#wwwww#', '#cwwwc#', '.##c##.', '..##...']);
  const foot = sprite([
    '..####..',
    '.#wwww#.',
    '#wwpwpw#',
    '#wpwwww#',
    '#wwwppw#',
    '#cwpppw#',
    '.#cwwc#.',
    '..####..',
  ]);
  const fruit = sprite([
    '....tt....tt...',
    '..ttggttttgt...',
    '.drtggggggtdd..',
    'drrrttggttrrrd.',
    'dxxrrrttrrryrrd',
    'dxxryrrrrrrrrrd',
    'drrrrrrryrrrrdd',
    '.dryrrrrrrrydd.',
    '.ddrryrrrrrrdd.',
    '..ddrrrrryrdd..',
    '...ddrrrrrdd...',
    '.....ddrdd.....',
    '.......d.......',
  ]);
  const spark = sprite(['..w..', '..w..', 'wwyww', '..w..', '..w..']);
  const tails = {
    fox: tail,
    cat: at(
      sprite(
        [
          '.........####..',
          '........#hhhh#.',
          '.......#hhfffs#',
          '.......#hffffs#',
          '.......#ssssss#',
          '.......#ssssss#',
          '........#hfffs#',
          '........#hfffs#',
          '........#hfffs#',
          '........#sssss#',
          '.......#ssssss#',
          '......#hhfffs#.',
          '....##hhffffs#.',
          '..##ssfffffs#..',
          '##hhsssffss#...',
          'ffffsssss##....',
          'sssssss##......',
          '#######........',
        ],
        coats.cat,
      ),
      0,
      -1,
    ),
    rabbit: at(
      sprite(
        [
          '....####....',
          '..##hhhh##..',
          '.#hhhhhhhf#.',
          '.#hhffffhf#.',
          '#hhfffffffc#',
          '#hffffffffc#',
          '#fffffffffc#',
          '#ffffffffcs#',
          '.#cfffffcs#.',
          '.#ccccccss#.',
          '..##ssss##..',
          '....####....',
        ],
        coats.rabbit,
      ),
      0,
      5,
    ),
    puppy: at(
      sprite(
        [
          '......#####....',
          '....##wwwww#...',
          '...#wwwwwwww#..',
          '..#wwwwwcccwf#.',
          '..#wwc##wwfffs#',
          '..#wc#..#hfffs#',
          '...##...#hfffs#',
          '.......#hhfffs#',
          '......#hhffffs#',
          '....##hhffffs#.',
          '..##hhfffffss#.',
          '##hhffffffss#..',
          'ffffffffss##...',
          'ssssssss##.....',
          '########.......',
        ],
        coats.puppy,
      ),
      0,
      2,
    ),
  };
  function companion(state, color, level, pet) {
    const p = art(),
      colors = { ...ink, a: color };
    const nap = state === 'sleep',
      happy = state === 'love',
      food = state === 'eat';
    if (nap) {
      p.add(
        at(
          sprite([
            '..#######################################..',
            '.#lllllllllllllllllllllllllllllllllllllll#.',
            '#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#',
            '#ccccccccccccccccccccccccccccccccccccccccc#',
            '.#########################################.',
          ]),
          -27,
          36,
        ),
      );
      p.add(at(face(state, level, pet), -7, 10, 1, 'breathe'));
      p.add(
        at(
          sprite(
            [
              '...###########.........',
              '..#wwwaaaaaaaa###......',
              '..#wwlaaaaaaaaaaa##....',
              '..#wwlaaaaaaaaaaaaa#...',
              '..#wwlaaaaaaaaaaaaaa#..',
              '..#wwlaaaaaaaaaaaaaa#..',
              '..#wwlaaaaaaaaaaaaaaa#.',
              '.#wwlaaaaaaaaaaaaaaaa#.',
              '.#wwlaaaaaaaaaaaaaaaa#.',
              '.#wwlaaaaaaaaaaaaaaaaa#',
              '.#wlaaaaaaaaaaaaaaaaaa#',
              '#wwlaaaaaaaaaaaaaaaaaa#',
              '#wwlaaaaaaaaaaaaaaaaaa#',
              '#wwlaaaaaaaaaaaaaaaaaa#',
              '#llaaaaaaaaaaaaaaaaaaa#',
              '#aaaaaaaaaaaaaaaaaaaaa#',
              '#aaaaaaaaaaaaaaaaaaaa#.',
              '.####################..',
            ],
            colors,
          ),
          6,
          23,
        ),
      );
      p.add(at(spark, 17, 26));
      p.add(at(spark, 21, 33, 0.8));
      p.add(at(spark, 13, 34, 0.6));
      const z = sprite(['wwwww', '...w.', '..w..', '.w...', 'wwwww']);
      p.add(at(z, 14, 13, 1, 'float'));
      p.add(at(z, 21, 5, 1.5, 'float'));
      const snooze = sprite(['..####..', '.#wwww#.', '#wwwwww#', '#wcwwcw#', '.######.']);
      p.add(at(snooze, -21, 36));
      p.add(at(snooze, -3, 36));
    } else {
      p.add(at(tails[pet], 10, 23, 1, 'wag'));
      const torso = sprite(
        [
          '.....###############.....',
          '...##fffffffffffffff##...',
          '..#ffffffwwwwwwwffffff#..',
          '..#ffffwwwwwwwwwwwffff#..',
          '.#ffffwwwwwwwwwwwwwffff#.',
          '.#sfffwwwwwwwwwwwwwfffs#.',
          '#ssfffwwwwwwwwwwwwwfffss#',
          '#ssfffwwwwwwwwwwwwwfffss#',
          '#sssffwwwwwwwwwwwwwffsss#',
          '.#sssfwwwwwwwwwwwwwfsss#.',
          '..##ssccwwwwwwwwwccss##..',
          '....###ccccccccccc###....',
          '.......###########.......',
        ],
        coats[pet],
      );
      p.add(at(torso, -12, 28));
      p.add(
        at(
          sprite(
            [
              '.#####################.',
              '#laaaaaaaaaaaaaaaaaaal#',
              '#aaaaaaaaaaaaaaaaaaaaa#',
              '.##aaaaaaaaaaaaaaaaa##.',
              '...######aaa########...',
              '........#ala#..........',
              '........#aaa#..........',
              '.........###...........',
            ],
            colors,
          ),
          -11,
          26,
        ),
      );
      p.add(pair(foot, -12, 33));
      p.add(at(face(state, level, pet), 0, 0, 1, food ? 'bite' : 'breathe'));
      if (food) p.add(at(at(fruit, -7, 27) + pair(paw, -11, 29), 0, 0, 1, 'snack'));
      else if (happy) p.add(pair(foot, -13, 26));
      else p.add(pair(paw, -8, 30));
    }
    return p.svg();
  }
  const motion = `<style>
    @media (prefers-reduced-motion:no-preference) {
      .look{animation:eyes 5.2s steps(1) infinite}
      .blink{animation:blink 5.2s steps(1) infinite}
      .breathe{animation:nod 2.8s steps(2) infinite}
      .wag{animation:wag 2.8s steps(3) infinite}
      .snack{animation:snack 3.3s steps(2) infinite}
      .bite{animation:bite 3.3s steps(2) infinite}
      .float{animation:float 2.4s steps(4) infinite}
      .star{animation:star 2s ease-in-out infinite alternate}
      .fall{animation:drift 7s linear infinite}
      .fall2{animation:drift 9s linear -4s infinite}
    }
    @keyframes eyes{93%{opacity:0}96%{opacity:1}}
    @keyframes blink{93%{opacity:1}96%{opacity:0}}
    @keyframes nod{50%{transform:translateY(-1px)}}
    @keyframes wag{50%{transform:translate(1px,-2px)}}
    @keyframes snack{33%,50%{transform:translateY(-2px)}}
    @keyframes bite{33%,50%{transform:translateY(1px)}42%{transform:translateY(0)}}
    @keyframes float{50%{transform:translateY(-3px)}}
    @keyframes star{from{opacity:.32}to{opacity:1}}
    @keyframes drift{0%{transform:translate(20px,-10px);opacity:0}25%,75%{opacity:1}100%{transform:translate(-26px,25px);opacity:0}}
  </style>`;
  const fields = new Map();
  function picnic(center, night) {
    const p = art();
    p.start(center, 0);
    const colors = night ? ['9e8bd4', '7967ae', 'b999df'] : ['ffd9cb', 'fc9db0', 'f3799b'];
    for (let row = 0; row < 5; row++) {
      const x = -57 - row * 4;
      const w = (-x * 2) / 18;
      for (let col = 0; col < 18; col++) {
        const a = Math.round(x + w * col),
          b = Math.round(x + w * (col + 1));
        p.rect(a, 120 + row * 5, b - a, 5, colors[(col % 2) + (row % 2)]);
      }
    }
    p.path('M-51 132h10v-3h84v3h10v4H41v2h-80v-2h-12Z', '463456', 0.32);
    p.end();
    return p.svg();
  }
  const words = {
    ko: ['냠냠', '산책 중', '꿈나라', '쓰담쓰담', '공개 커밋'],
    en: ['Munching', 'Exploring', 'Napping', 'Happy', 'public commits'],
    ja: ['もぐもぐ', 'お散歩', 'お昼寝', 'ごきげん', '公開コミット'],
  };
  function profilePanel(data, options, state, color) {
    const { level, earned, need } = progress(data.total);
    const profile = options.profile;
    const { add, svg } = art();
    add('<rect width="400" height="158" fill="url(#shade)"/>');
    function text(s, x, y, size, c = 'ffffff') {
      add(
        `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" font-family="Consolas,monospace" fill="#${c}">${xml(s)}</text>`,
      );
    }
    const name = nickname(options.name);
    const [, , , , commits] = words[options.lang] || words.en;
    const moodText = (words[options.lang] || words.en)[['eat', 'play', 'sleep', 'love'].indexOf(state)];
    if (profile) {
      const user = '@' + login(data.user);
      const title = user.length <= 21 ? [user] : [user.slice(0, 20), user.slice(20)];
      title.forEach((t, i) =>
        text(t, 20, title.length === 1 ? 36 : 25 + i * 13, Math.min(18, Math.floor(255 / t.length))),
      );
      if (![profile.count, profile.stars].every((n) => Number.isSafeInteger(n) && n >= 0)) throw Error('data');
      text(profile.count + (profile.count === 1 ? ' REPO' : ' REPOS'), 22, 53, 8.6, 'f7f1ff');
      add(
        at(
          sprite(['....y....', '...yyy...', 'yyyyyyyyy', '.yyyyyyy.', '..yyyyy..', '..yy.yy..', '.yy...yy.']),
          91,
          46,
        ),
      );
      text(profile.stars + (profile.stars === 1 ? ' STAR' : ' STARS'), 106, 53, 8.6, 'ffe597');
    }

    if (!profile) {
      text('SNFX  /  PET', 22, 32, 9, 'ffe7fb');
      text(name, 21, 58, Math.min(19, Math.floor(164 / Array.from(name).length)));
    }
    const y = profile ? 68 : 70;
    add(
      `<rect x="21" y="${y}" width="39" height="14" rx="4" fill="#211534"/><rect x="21" y="${y}" width="39" height="14" rx="4" fill="#${color}" fill-opacity=".56"/>`,
    );
    text('LV ' + level, 25, y + 10, level > 99 ? 6 : 8);
    text(
      profile ? name + ' · ' + moodText : moodText,
      66,
      y + 10,
      profile ? Math.min(9, Math.floor(133 / (Array.from(name).length + moodText.length + 2))) : 9,
      'fff2e3',
    );
    text('PET XP   ' + earned + ' / ' + need, 22, y + 31, 8, 'fdf2ff');
    add(`<rect x="22" y="${y + 37}" width="147" height="5" rx="2.5" fill="#433e68"/>`);
    if (earned)
      add(`<rect x="22" y="${y + 37}" width="${(147 * earned) / need}" height="5" rx="2.5" fill="#ffe095"/>`);
    add(at(berry, 22, y + 49, 1.18));
    const countText =
      options.lang === 'ko'
        ? '공개 커밋 ' + data.total + '개'
        : options.lang === 'ja'
          ? '公開コミット ' + data.total + ' 件'
          : data.total + ' ' + (data.total === 1 ? 'public commit' : commits);
    text(countText, 39, y + 58, 8.6, 'fff2e3');
    return svg();
  }
  function scene(data, options, state = mood(data), card = false) {
    const { level } = progress(data.total);
    const color = tones[options.color] || tones[0];
    const dictionary = words[options.lang] || words.en;
    const label = dictionary[['eat', 'play', 'sleep', 'love'].indexOf(state)];
    const night = state === 'sleep';
    const season = Object.hasOwn(colors, options.season) ? options.season : 'spring';
    const key = season + '-' + night + '-' + card;
    if (!fields.has(key)) fields.set(key, landscape(season, night, card));
    const desc =
      (card && options.profile ? '@' + login(data.user) + ' · ' : '') +
      xml(nickname(options.name)) +
      ' · Lv.' +
      level +
      ' · ' +
      label +
      ' · ' +
      data.total +
      ' ' +
      dictionary[4];
    const x = card ? 306 : 269,
      k = (card ? 2.35 : 2.6) * (level === 1 ? 0.88 : level === 2 ? 0.94 : 1);
    const y = Math.round(133 - 41 * k);
    let art =
      fields.get(key) +
      picnic(x, night) +
      at(companion(state, color, level, buddy(options.pet)), night ? x + 4 : x - 4, y, k);
    if (!night) {
      art += at(heart, x - 67, y + 8, 1.65, 'float');
      if (state === 'love')
        art += at(heart, x + 48, y + 25, 1.8, 'float') + at(heart, x + 64, y + 13, 1, 'star');
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" ' +
      (card
        ? 'width="1200" height="474" viewBox="0 0 400 158"'
        : 'width="960" height="600" viewBox="146.6 0 252.8 158"') +
      ' role="img" aria-label="' +
      desc +
      '"><title>' +
      desc +
      '</title>' +
      motion +
      art +
      '</g>' +
      (card ? profilePanel(data, options, state, color) : '') +
      '</svg>'
    );
  }
  function card(data, options, now) {
    return scene(data, options, mood(data, now), true);
  }
  const validName = (name) => {
    try {
      return typeof name === 'string' && login(name) === name;
    } catch {
      return false;
    }
  };
  function snapshot(user, rows) {
    if (!validName(user) || !Array.isArray(rows)) throw Error('data');
    const seen = new Set();
    const repos = rows.filter(
      (x) =>
        x &&
        !x.fork &&
        !x.archived &&
        !x.private &&
        (!x.visibility || x.visibility === 'public') &&
        x.owner?.login?.toLowerCase() === user.toLowerCase() &&
        /^[A-Za-z0-9_.-]{1,100}$/.test(x.name) &&
        typeof x.name === 'string' &&
        !['.', '..'].includes(x.name) &&
        !seen.has(x.name) &&
        seen.add(x.name),
    );
    return {
      user,
      count: repos.length,
      stars: repos.reduce(
        (n, x) =>
          n + (Number.isSafeInteger(x.stargazers_count) && x.stargazers_count > 0 ? x.stargazers_count : 0),
        0,
      ),
      names: repos.slice(0, 6).map((x) => x.name),
    };
  }
  async function lookupProfile(name, signal) {
    if (!validName(name)) throw Error('name');
    const url =
      'https://api.github.com/users/' + name + '/repos?type=owner&sort=pushed&direction=desc&per_page=100';
    const res = await fetch(url, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal,
      redirect: 'error',
    });
    if (!res.ok)
      throw Error(res.status === 404 ? 'missing' : [403, 429].includes(res.status) ? 'limit' : 'network');
    const rows = await res.json();
    const canonical =
      Array.isArray(rows) &&
      rows.find((r) => r?.owner?.login?.toLowerCase() === name.toLowerCase())?.owner.login;
    return snapshot(canonical || name, rows);
  }
  function house(name, index, opt) {
    const { season, animate } = opt,
      theme = season;
    const [sky, pink, sun, hill, far, mid, near, leaf1, leaf2, leaf3, leaf4, soil, grass, turf] = colors[theme];
    const { add, path, rect, start, end, sprite, svg } = art();
    const roof = ['fe8791', '7cb8fd', 'ad8cef', '56c7bd', 'ffb664', 'f18bcc'][index % 6];
    add(
      '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="234" viewBox="0 0 160 78" role="img"><title>' +
        xml(name) +
        '</title><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="#' +
        sky +
        '"/><stop offset=".76" stop-color="#' +
        pink +
        '"/></linearGradient></defs>',
    );
    if (animate)
      add(
        '<style>@media(prefers-reduced-motion:no-preference){.glow{animation:light 2s ease-in-out infinite alternate}}@keyframes light{to{opacity:.4}}</style>',
      );
    add('<rect width="160" height="78" rx="6" fill="url(#bg)"/><g shape-rendering="crispEdges">');
    const rng = random(index + 7);
    for (let k = 0; k < 23; k++)
      rect(4 + Math.floor(rng() * 150), 4 + Math.floor(rng() * 35), 2, 1, 'fffae5', 0.84);
    for (const [x, y] of [
      [22, 23],
      [52, 9],
      [135, 13],
      [114, 26],
    ]) {
      start(x, y, 1, 'glow');
      path('M0 0h1v2h2v1H1v2H0V3h-2V2h2Z', 'fff7ce');
      end(2);
    }
    path('M0 36h14v-6h9v-3h12v5h7v2h13v5h35v-4h20v-4h14v-6h12v5h12v5h12v10H0Z', far);
    rect(0, 39, 160, 16, grass);
    rect(0, 40, 160, 3, turf);
    rect(0, 48, 160, 3, soil);
    for (const x of [35, 48, 110, 125]) {
      start(x, 45, 1);
      rect(-1, -13, 3, 13, near);
      path('M-8 -5v-3h-2v-7h3v-5h4v-3h7v4h4v4h2v8H6v2Z', leaf1);
      path('M-10 -12v-5h3v-4h4v-3h7v4h4v4h2v3H5v3H0v-3h-4v2h-3v-1Z', leaf3);
      rect(-4, -18, 3, 2, leaf4);
      end();
    }
    rect(62, 23, 36, 24, near);
    rect(64, 25, 32, 20, 'ffdfa8');
    for (let j = 0; j < 9; j++) {
      const k =
        index % 3 === 1
          ? Math.round(13 - Math.sqrt(169 - (12 - j * 1.5) ** 2))
          : index % 3 === 2
            ? 2
            : 16 - j * 2;
      rect(58 + k, 9 + j * 2, 44 - 2 * k, 2, j === 8 ? near : roof);
      rect(58 + k, 9 + j * 2, 3, 2, 'fff2cc');
    }
    if (index % 3 === 2) for (let j = 0; j < 9; j++) rect(59 + j * 5, 20, 5, 7, j % 2 ? 'fff0d6' : roof);
    if (index % 3 === 0) {
      rect(86, 7, 5, 9, near);
      rect(85, 6, 7, 3, roof);
    }
    rect(75, 32, 10, 14, near);
    rect(77, 34, 6, 12, mid);
    rect(81, 39, 1, 2, 'ffec91');
    for (const x of [66, 87]) {
      rect(x, 31, 7, 9, near);
      start(x + 1, 32, 1, 'glow');
      rect(0, 0, 5, 7, 'fff586');
      end(2);
      rect(x + 3, 32, 1, 7, near);
    }
    rect(74, 46, 12, 3, 'fff1ce');
    rect(71, 49, 18, 3, 'fae8b7');
    for (let k = 0; k < 24; k++)
      rect(
        (k < 12 ? 5 : 97) + Math.floor(rng() * 56),
        43 + Math.floor(rng() * 9),
        2,
        2,
        k % 3 ? 'ffdd75' : 'fff8fa',
      );
    end();
    add('<path d="M0 54H160V72Q160 78 154 78H6Q0 78 0 72Z" fill="#292547"/>');
    const t = name.length > 21 ? name.slice(0, 19) + '…' : name;
    add(
      '<text x="80" y="69" text-anchor="middle" fill="#fff9ff" font-family="monospace" font-weight="bold" font-size="' +
        Math.min(10, 210 / t.length) +
        '">' +
        xml(t) +
        '</text></svg>',
    );
    return svg()
      .replace('id="bg"', 'id="bg-' + index + '"')
      .replace('url(#bg)', 'url(#bg-' + index + ')');
  }
  // The village uses the same eligibility rules and building sprites as SNFX-Profile.
  function publicProfile(data, profile) {
    const user = login(data.user);
    if (
      !profile ||
      login(profile.user).toLowerCase() !== user.toLowerCase() ||
      !Number.isSafeInteger(profile.count) ||
      profile.count < 0 ||
      !Number.isSafeInteger(profile.stars) ||
      profile.stars < 0 ||
      !Array.isArray(profile.names) ||
      profile.names.length !== Math.min(6, profile.count) ||
      new Set(profile.names).size !== profile.names.length ||
      !profile.names.every(
        (n) => typeof n === 'string' && /^[a-zA-Z0-9_.-]{1,100}$/.test(n) && !['.', '..'].includes(n),
      )
    )
      throw Error('data');
    return { user, count: profile.count, stars: profile.stars, names: [...profile.names] };
  }
  function profileSet(data, options, profile, now) {
    const p = publicProfile(data, profile);
    const season = Object.hasOwn(colors, options.season) ? options.season : 'spring';
    const files = { 'snfx/profile.svg': card(data, { ...options, profile: p, season }, now) };
    const root = 'https://github.com/' + p.user,
      width = p.names.length === 1 ? 48 : p.names.length === 2 ? 49 : 32;
    let text = '[![' + p.user + ' · SNFX-Pet](./snfx/profile.svg)](' + root + ')\n';
    if (p.names.length) text += '\n<p align="center">\n';
    p.names.forEach((n, i) => {
      const file = 'snfx/home-' + (i + 1) + '.svg';
      files[file] = house(n, i, { season, animate: true });
      text +=
        '<a href="' +
        root +
        '/' +
        n +
        '"><img src="./' +
        file +
        '" width="' +
        width +
        '%" alt="' +
        n +
        '"></a>';
      if (i === 2 && p.names.length > 3) text += '<br>\n';
    });
    if (p.names.length) text += '\n</p>\n';
    return { files, text, profile: p };
  }
  function updater(user, options) {
    const settings = JSON.stringify({
      user: login(user),
      name: nickname(options.name),
      pet: buddy(options.pet),
      color: tones[options.color] ? Number(options.color) : 0,
      lang: options.lang,
      season: options.season,
    });
    return (
      '/* SNFX-Pet · MIT · JadeJung15. See LICENSE. */\n(' +
      makePet.toString() +
      ')(globalThis);\nconst config = ' +
      settings +
      ';\n' +
      `const fs = require('node:fs');
const path = require('node:path');
const output = path.join(__dirname, 'snfx-pet.svg');
module.exports.lookup(config.user, AbortSignal.timeout(15000)).then(data => {
  const image = module.exports.card(data, config);
  const file = fs.lstatSync(output, {throwIfNoEntry: false});
  if (file && (!file.isFile() || file.nlink !== 1)) throw Error('Check the output file.');
  fs.writeFileSync(output, image);
  console.log('Updated snfx-pet.svg. Check the result before committing.');
}).catch(error => { console.error('Update failed', error.message); process.exitCode=1; });
`
    );
  }
  const icon = (key) => {
    const pet = buddy(key);
    const box = pet === 'rabbit' ? '-23 -10 47 41' : pet === 'fox' ? '-21 -2 43 33' : '-24 -2 49 33';
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
      box +
      '" shape-rendering="crispEdges">' +
      face('play', 3, pet) +
      '</svg>'
    );
  };
  const api = {
    // SNFX-World shares the same drawing primitives and character sprites.
    studio: { art, random, at, companion, paw, heart, berry, landscape, motion, sprite },
    // Embed the identical lookup and sprites in Garden's offline update.cjs.
    source: () => makePet.toString(),
    buddies,
    profileSet,
    publicProfile,
    snapshot,
    lookupProfile,
    icon,
    updater,
    lookup,
    login,
    nickname,
    progress,
    mood,
    tones,
    scene,
    card,
    berry,
    heart,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Pet = api;
})(globalThis);
