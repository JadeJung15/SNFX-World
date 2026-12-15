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
  const ink = '482842';
  const tones = ['f35879', '43baac', '9a79ee', '4186da'];
  const rect = (x, y, w, h, c) =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#' + c + '"/>';
  const path = (d, c) => '<path fill="#' + c + '" d="' + d + '"/>';
  const group = (content, x = 0, y = 0, cls = '', scale = 1) =>
    '<g transform="translate(' +
    x +
    ' ' +
    y +
    ') scale(' +
    scale +
    ')">' +
    (cls ? '<g class="' + cls + '">' + content + '</g>' : content) +
    '</g>';
  function sprite(rows, palette) {
    const paths = {};
    rows.forEach((row, y) => {
      for (let x = 0, end; x < row.length; x = end) {
        end = x + 1;
        while (row[end] === row[x]) end++;
        const color = palette[row[x]];
        if (color) paths[color] = (paths[color] || '') + 'M' + x + ' ' + y + 'h' + (end - x) + 'v1H' + x + 'Z';
      }
    });
    return Object.entries(paths)
      .map(([c, d]) => path(d, c))
      .join('');
  }
  const heart = sprite(['.dd..dd.', 'drrddrrd', 'dwrrrrrd', 'drrrrrrd', '.drrrrd.', '..drrd..', '...dd...'], {
    d: 'ab3a5d',
    r: 'ff6289',
    w: 'fff7de',
  });
  const berry = sprite(
    [
      '....g.g...',
      '..ggggggg.',
      '..drggdrd.',
      '.dwrgrrrrd',
      'dwwrryrrrd',
      'drryrrrrsd',
      'drrrryrrsd',
      '.drsrrysd.',
      '..drsssd..',
      '...dddd...',
    ],
    { d: ink, r: 'fc4d66', s: 'd63357', w: 'ffede1', g: '398961', y: 'fff69d' },
  );
  const star = path('M2 0h1v2h2v1H3v2H2V3H0V2h2Z', 'fff9b2');
  function fox(state, color, level) {
    const sleeping = state === 'sleep',
      eating = state === 'eat',
      happy = state === 'love';
    const palette = {
      d: ink,
      o: 'ff9136',
      l: 'ffba4d',
      s: 'ea5c2c',
      w: 'fff9dc',
      c: 'ffdcad',
      i: 'ff9196',
      p: 'ff717e',
      b: '943d3d',
      y: 'ffd95a',
    };
    const tail = sprite(
      [
        '............ddd....',
        '..........ddwwwd...',
        '.........dwwwwwd...',
        '........dwwwwwwd...',
        '.......dwwwwwwwd...',
        '......dwwwwwwwwd...',
        '......dwowwwowwd...',
        '.....dloooowooocd..',
        '.....dloooooooood..',
        '....dllooooooossd..',
        '...dlloooooooossd..',
        '..dlooooooooossd...',
        '.dooooooooosssd....',
        'doooooooosssdd.....',
        'dssssssssddd.......',
        '.dddddddd..........',
      ],
      palette,
    );
    let art = group(tail, 6, -17, 'tail');
    const body = sprite(
      [
        '.....ddddddddddd.....',
        '...ddooooooooooodd...',
        '..doooooowwwooooood..',
        '.dooooowwwwwwwoooood.',
        '.doooodwwwwwwwdoooobd',
        'dooooodwwwwwwwdoooosd',
        'dooooodwwwwwwwdoooosd',
        'dsoooobwwwwwwwboooosd',
        'dsoooobwwwwwwwbooossd',
        '.dbbbbdccwwwccdbbbbd.',
        '.dbbbbdcccccccdbbbbd.',
        '..ddddddddddddddddd..',
        '..dwwwd.......dwwwd..',
        '.dwwwwd.......dwwwwd.',
        '.dddddd.......dddddd.',
      ],
      palette,
    );
    art += group(body, -10, -15);
    const ear = sprite(
      [
        '..ddd......',
        '.dllldd....',
        '.dloolld...',
        'dlooooold..',
        'dlwwwooood.',
        'dlwiwwoood.',
        'dlwiiwwoood',
        'dlwiiiwsood',
        'dooiiisoooo',
        'doosiisoooo',
        'dossssooooo',
        'doossoooooo',
        'dosoooooooo',
      ],
      palette,
    );
    let face = group(ear, -15, -26) + '<g transform="translate(16 -26) scale(-1 1)">' + ear + '</g>';
    const head = sprite(
      [
        '.........ddddddddddddd.........',
        '.......doolllllllllllood.......',
        '....doooooooooooooooooooood....',
        '...doooooooooooooooooooooood...',
        '...dooooooollooolloooooooood...',
        '..dooooooollllooolloooooooood..',
        '..doooooooooooooooooooooooood..',
        '.doooooooooooooooooooooooooood.',
        '.doooooooooooooooooooooooooood.',
        '.doooooooooooooooooooooooooood.',
        'dwwooooooooooooooooooooooooowwd',
        'dwwwwooooooooooooooooooooowwwwd',
        'dwwwwwwwoooooowowoooooowwwwwwwd',
        '.dwwwwwwwwowwwwwwwwwowwwwwwwwd.',
        '..dwwwwwwwwwwwwwwwwwwwwwwwwwd..',
        '...ddwwwwwwwwwwwwwwwwwwwwwdd...',
        '.....ddcwwwwwwwwwwwwwwwcdd.....',
        '.......dddcccccccccccddd.......',
        '..........ddddddddddd..........',
      ],
      palette,
    );
    // Let both ear bases blend into the cheeks.
    face += group(head, -15, -19);
    face += path('M-14 -16h5v4h-5zM10 -16h5v4h-5z', palette.o);
    let eyes = '';
    for (const x of [-9, 7]) {
      const closed = path('M0 0h1v1h3v-1h1v2H0Z', ink);
      const smile = path('M1 0h3v1h1v2H4V2H1v1H0V1h1Z', ink);
      const open =
        path('M1 0h2v1h1v4H3v1H1V5H0V1h1Z', ink) + rect(1, 1, 2, 2, 'ffffff') + rect(2, 4, 1, 1, 'ad5759');
      eyes += group(
        sleeping ? closed : happy ? smile : '<g class="blink">' + open + '</g>',
        x - 1,
        sleeping || happy ? -11 : -14,
      );
      face += rect(x - 2, -8, 5, 2, palette.i) + rect(x - 1, -8, 1, 1, 'ffcdc0');
    }
    face += eyes + path('M-1 -9h3v1H1v1H0v-1h-1Z', ink);
    face +=
      happy || eating
        ? path('M-2 -7h5v2H2v1h-3v-1h-1Z', ink) + rect(-1, -6, 3, 1, 'ff8492')
        : path('M0 -7h1v1h2v-1h1v1H3v1H1v-1H0v1h-2v-1h-1v-1h1v1h2Z', ink);
    if (level >= 3) {
      const flower = sprite(['..ddd..', '.dwwwd.', 'dwwwwwd', 'dwwywwd', 'dwwwwwd', '.dwwwd.', '..ddd..'], {
        d: ink,
        w: level >= 5 ? 'ffa4d0' : 'fffbe5',
        y: 'ffae33',
      });
      face += group(flower, 8, -20);
    }
    const scarf =
      path('M-9 -13h19v5H7v4H4v-4H-9Z', ink) +
      rect(-8, -12, 17, 3, color) +
      rect(-6, -12, 5, 1, 'ffded9') +
      rect(5, -9, 2, 4, color) +
      rect(-1, -10, 3, 3, ink) +
      rect(-1, -10, 2, 2, 'ffd04c');
    if (sleeping) {
      art += path('M-20 -6h2v-3h34v2h3v6h-2v2h-36v-2h-1Z', ink) + rect(-19, -6, 37, 5, 'fff3dc');
      art += group(face, -9, -1, 'breath');
      art +=
        path('M4 -15h11v1h3v2h3v3h2v3h1v5h-2v2H-2v-4h3v-5h3Z', ink) +
        path('M5 -14h10v1h2v2h3v3h2v3h1v3h-2v2H-1v-2h3v-5h3Z', color) +
        path('M5 -14h3v7H5v5H3v2h-4v-2h3v-5h3Z', 'fff5da') +
        group(star, 9, -10) +
        group(star, 15, -6);
      art += group(path('M0 0h5v1H4v1H3v1H2v1h3v1H0V4h1V3h1V2h1V1H0Z', 'fff3cc'), 17, -24, 'float');
      art += group(path('M0 0h5v1H4v1H3v1H2v1h3v1H0V4h1V3h1V2h1V1H0Z', 'fff3cc'), 22, -31, 'float', 1.4);
    } else {
      art += scarf + group(face, 0, -12, eating ? 'bite' : 'breath');
      if (eating) {
        art += group(
          group(berry, -5, -16) +
            group(
              sprite(['.ddd.......ddd.', 'dwwwd.....dwwwd', 'dwwwd.....dwwwd', '.ddd.......ddd.'], palette),
              -7,
              -12,
            ),
          0,
          0,
          'snack',
        );
      }
      if (happy) art += group(heart, 16, -36, 'float') + group(heart, -24, -29, 'sparkle', 0.8);
      if (level >= 5) art += group(star, -21, -20, 'sparkle');
    }
    return art;
  }

  // A deterministic meadow means updating the same pet produces an identical file.
  function meadow(night) {
    let seed = 732;
    const rand = (n) => {
      seed = (seed * 16807) % 2147483647;
      return seed % n;
    };
    const t = night
      ? [
          '34346f',
          '655291',
          'c78ab2',
          '9392cc',
          '5f64a1',
          '474385',
          '353f72',
          '27607a',
          '387a82',
          '58a799',
          '537d96',
          '928abb',
          '7896cb',
          'adacce',
        ]
      : [
          '6fcaf4',
          'a3e5fa',
          'fff5cb',
          'fffceb',
          'acdcd8',
          '81c1af',
          '499b85',
          '66b965',
          '96d761',
          'c2e874',
          '73c7e1',
          'c5f9fa',
          'fbe6e5',
          'ffffff',
        ];
    let g =
      '<defs><linearGradient id="sky" x2="0" y2="1">' +
      [0, 1, 2].map((i) => '<stop offset="' + i * 50 + '%" stop-color="#' + t[i] + '"/>').join('') +
      '</linearGradient></defs>' +
      '<rect width="240" height="94" fill="url(#sky)"/>';
    const blob = (x, y, w, h, c) =>
      path(
        'M' +
          (x + 4) +
          ' ' +
          y +
          'h' +
          (w - 8) +
          'v2h3v3h1v' +
          (h - 10) +
          'h-1v3h-3v2H' +
          (x + 4) +
          'v-2h-3v-3h-1v-' +
          (h - 10) +
          'h1v-3h3Z',
        c,
      );
    if (night) {
      for (let i = 0; i < 45; i++) g += rect(rand(240), rand(75), 1, 1, 'fff6c7');
      g += group(star, 72, 16, 'sparkle') + group(star, 154, 43, 'sparkle');
    }
    g += blob(164, 13, 22, 22, night ? 'fff4bc' : 'fff3a1');
    if (night) g += blob(161, 11, 18, 19, t[0]);
    const cloud = path('M0 12h4V9h4V6h7V3h3V1h10v2h4v6h7v2h4v3H0Z', t[3]) + rect(6, 15, 27, 1, t[3]);
    for (const [x, y, k] of [
      [24, 24, 1.3],
      [68, 9, 0.52],
      [142, 27, 0.66],
      [180, 27, 1.26],
      [51, 50, 0.65],
      [194, 13, 0.45],
    ])
      g += group(cloud, x, y, 'drift', k);
    for (let layer = 0; layer < 2; layer++) {
      for (let x = 0; x < 240; x += 3) {
        const y =
          Math.round(
            64 + layer * 11 + Math.sin(x / 16 + layer * 3) * 5 + Math.sin(x / 9) * 3 - 8 * Math.cos(x / 42),
          ) + rand(2);
        g += rect(x, y, 3, 95 - y, t[4 + layer]);
      }
    }
    for (let x = 0; x < 240; x += 6) g += blob(x - 2, 76 + rand(6), 13 + rand(7), 14, t[6]);
    g += rect(0, 86, 240, 13, t[10]) + rect(0, 86, 240, 1, t[11]);
    for (let i = 0; i < 30; i++) g += rect(rand(240), 87 + rand(10), rand(10) + 3, 1, i % 4 ? t[11] : t[5]);
    g += rect(0, 97, 240, 55, t[8]) + rect(0, 98, 240, 5, t[9]) + rect(0, 139, 240, 13, t[7]);
    for (let i = 0; i < 180; i++) {
      const x = rand(240),
        y = rand(52) + 98;
      g += rect(x, y, 2 + rand(6), 1, [t[9], t[7], t[8]][rand(3)]);
      if (i % 5 === 0) g += rect(x + 1, y - 1, 1, 2, t[7]);
    }
    const fence = night ? ['523653', '935875', 'bd7790'] : ['a45742', 'e49b60', 'ffda91'];
    for (let x of [-11, 166]) {
      for (let y of [88, 95])
        g += rect(x, y, 85, 4, fence[0]) + rect(x, y, 85, 2, fence[2]) + rect(x, y + 1, 85, 2, fence[1]);
      for (let i = 0; i < 5; i++) {
        const a = x + i * 19;
        g +=
          rect(a, 84, 6, 20, fence[0]) +
          rect(a + 1, 82, 4, 2, fence[0]) +
          rect(a + 1, 84, 4, 18, fence[1]) +
          rect(a + 2, 83, 2, 1, fence[2]) +
          rect(a + 1, 84, 1, 16, fence[2]) +
          rect(a + 3, 89, 1, 1, fence[0]);
      }
    }
    const bush = (x, y) => {
      let b = '';
      for (let i = 0; i < 6; i++) b += blob(x + i * 6, y + rand(5), 13, 14, t[6]);
      for (let i = 0; i < 12; i++) b += rect(x + rand(38), y + rand(7) + 5, 2, 2, i % 3 ? t[7] : t[9]);
      return b;
    };
    g += bush(0, 91) + bush(31, 96) + bush(176, 95) + bush(207, 89);
    for (const flip of [false, true]) {
      let tree =
        path('M0 38h15v36h2V63h4v-5h6v-7h7v10h-5v5h-4v6h-5v8h-3v20h6v4H0Z', night ? '473754' : '904655') +
        path('M3 49h8v29h-1v11h3v10h4v4H1Z', night ? '734867' : 'bb6656');
      const pink = night
        ? ['594074', '834f85', 'a36899', 'd082aa', 'e8adbc']
        : ['bf5370', 'ee7790', 'ff91a3', 'ffb9ba', 'ffdad0'];
      for (let band = 0; band < 4; band++) {
        for (let x = -10; x < 64; x += 9) {
          const y = Math.round(53 - x * 0.76 + Math.sin(x / 4) * 2) + rand(6) - band * 10;
          tree += blob(x, y, 23, 19, pink[band]) + blob(x + 3, y - 2, 13, 16, pink[band + 1]);
          for (let j = 0; j < 7; j++)
            tree += rect(x + rand(16), y + 6 + rand(9), rand(3) + 1, rand(2) + 1, pink[band + 1]);
        }
      }
      tree += path('M0 0h49v6H32v8H18v7H0Z', pink[3]);
      for (let j = 0; j < 34; j++) tree += rect(rand(38), rand(18), 3, 2, pink[4]);
      g += flip ? '<g transform="translate(240 0) scale(-1 1)">' + tree + '</g>' : tree;
    }
    for (let i = 0; i < 32; i++) {
      const x = rand(234),
        y = 104 + rand(43);
      if (x > 74 && x < 176 && y < 135) continue;
      const c = [t[13], 'ff9ba7', 'ffda5e', t[12]][rand(4)];
      g += group(
        sprite(['..w..', '.www.', 'wwyww', '.www.', '..w.g', '.ggg.', '..g..'], { g: t[6], w: c, y: 'ffad32' }),
        x,
        y,
        '',
        i % 4 ? 1 : 1.5,
      );
    }
    g += bush(-4, 133) + bush(210, 133);
    const cap = sprite(
      [
        '...rrr...',
        '..rwwrr..',
        '.rrwwrrr.',
        'rrrwwwrwr',
        'rwwrrrrrr',
        'sssssssss',
        '..wccw...',
        '..wwww...',
        '..cccc...',
      ],
      { r: 'f45360', s: 'b33c54', w: 'fff4cc', c: 'f7be8b' },
    );
    g += group(cap, 35, 130, '', 1.5) + group(cap, 47, 134) + group(cap, 200, 128, '', 1.3);
    for (let i = 0; i < 12; i++)
      g += group(
        path('M0 1h2V0h1v2H1v1H0Z', night ? 'e9bcde' : 'ff9fad'),
        rand(232),
        rand(120),
        'petal p' + (i % 4),
      );
    return g;
  }
  const motion = `<style>
    @media (prefers-reduced-motion:no-preference) {
      .breath,.bite,.snack,.tail,.float,.petal,.drift,.sparkle,.blink{animation:hop 2.6s steps(2) infinite}
      .tail{animation-name:wag;transform-origin:2px 13px;animation-duration:1.6s}
      .blink{animation:blink 5s steps(1) infinite;transform-origin:2px 3px}
      .snack{animation:snack 1.7s steps(4) infinite}.bite{animation:bite 1.7s steps(3) infinite}
      .petal{animation:petal 9s steps(36) infinite}.p1{animation-delay:-2s}.p2{animation-delay:-4s}.p3{animation-delay:-7s}
      .float{animation:rise 2s steps(9) infinite}.sparkle{animation:shine 1.5s steps(3) infinite}
      .drift{animation:drift 21s linear infinite alternate}
    }
    @keyframes hop{50%{transform:translateY(-1px)}}
    @keyframes wag{50%{transform:rotate(-9deg)}}
    @keyframes blink{93%,97%{transform:scaleY(1)}94%{transform:scaleY(.25)}}
    @keyframes snack{25%,50%{transform:translateY(-4px)}}
    @keyframes bite{25%,46%{transform:translateY(1px)}35%{transform:translateY(2px)}}
    @keyframes petal{0%{opacity:0;transform:translate(0,-18px)}20%,78%{opacity:1}100%{opacity:0;transform:translate(-16px,26px)}}
    @keyframes rise{0%{opacity:0}25%,65%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
    @keyframes shine{50%{opacity:.26}}
    @keyframes drift{to{transform:translateX(10px)}}
  </style>`;
  const fields = new Map();
  const words = {
    ko: ['냠냠', '산책 중', '꿈나라', '쓰담쓰담', '공개 커밋'],
    en: ['Munching', 'Exploring', 'Napping', 'Happy', 'public commits'],
    ja: ['もぐもぐ', 'お散歩', 'お昼寝', 'ごきげん', '公開コミット'],
  };
  function scene(data, options, state = mood(data), card = false) {
    const { level, earned, need } = progress(data.total);
    const name = xml(nickname(options.name)),
      color = tones[options.color] || tones[0];
    const dictionary = words[options.lang] || words.en;
    const label = dictionary[['eat', 'play', 'sleep', 'love'].indexOf(state)];
    const night = state === 'sleep';
    if (!fields.has(night)) fields.set(night, meadow(night));
    const desc = name + ' · Lv.' + level + ' · ' + label + ' · ' + data.total + ' ' + dictionary[4];
    let art = fields.get(night) + path('M89 120h6v-2h48v2h9v4h-6v2H94v-2h-5Z', night ? '30586d' : '65b85e');
    art += group(
      fox(state, color, level),
      night ? 119 : 116,
      122,
      '',
      level === 1 ? 1.45 : level === 2 ? 1.55 : 1.65,
    );
    if (!night) art += group(heart, 112, level === 1 ? 51 : 45, 'float', 1.25);
    const height = card ? 182 : 150;
    if (card) {
      art +=
        '<g font-family="Verdana, sans-serif" font-size="7" fill="#482842">' +
        rect(0, 150, 240, 32, 'fff8e9') +
        '<text x="9" y="163" font-weight="bold">' +
        name +
        ' · Lv.' +
        level +
        '</text><text x="231" y="163" text-anchor="end">' +
        label +
        '</text>' +
        '<text x="231" y="175" font-size="6" text-anchor="end">' +
        data.total +
        ' ' +
        dictionary[4] +
        '</text>' +
        rect(9, 170, 111, 5, 'ebdacc') +
        rect(9, 170, (111 * earned) / need, 5, color) +
        '</g>';
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 ' +
      height +
      '" width="960" height="' +
      height * 4 +
      '" role="img" aria-label="' +
      desc +
      '"><title>' +
      desc +
      '</title>' +
      motion +
      '<g shape-rendering="crispEdges">' +
      art +
      '</g></svg>'
    );
  }
  function card(data, options, now) {
    return scene(data, options, mood(data, now), true);
  }
  function updater(user, options) {
    const settings = JSON.stringify({
      user: login(user),
      name: nickname(options.name),
      color: tones[options.color] ? Number(options.color) : 0,
      lang: options.lang,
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
  const api = { updater, lookup, login, nickname, progress, mood, tones, scene, card, berry, heart };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Pet = api;
})(globalThis);
