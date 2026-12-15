/* SNFX Profile Generator · pure rendering functions shared by the editor and the portable updater */
(function foxEngine(root) {
  'use strict';
  const buddies = ['fox', 'cat', 'rabbit', 'puppy'];
  const seasons = ['spring', 'summer', 'autumn', 'winter'];
  const accents = ['#8859ec', '#ff678d', '#ff9251', '#29b890', '#459bff', '#43507a'];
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
  const pal = {
    fox: ['ff9148', 'db5835', 'ffbf68'],
    cat: ['9691cc', '68639d', 'c3bcf5'],
    rabbit: ['fff4ef', 'dca8c2', 'ffffff'],
    puppy: ['df925a', '9b543d', 'ffcc87'],
  };
  const ears = {
    fox: [
      '...##...............##...',
      '..#hh##...........##hh#..',
      '..#hfff#.........#fffh#..',
      '..#ffwff##.....##ffwff#..',
      '..#ffwwfff#####fffwwff#..',
      '..#ffppwffhhhhhhfwppff#..',
      '..#ffpppfffffffffpppff#..',
      '..#ffpffffffffffffffpf#..',
    ],
    cat: [
      '.........................',
      '...##...............##...',
      '..#hh##...........##hh#..',
      '..#fpph##.......##hppf#..',
      '..#fpppph#######hppppf#..',
      '..#fppffhhsfhfshhffppf#..',
      '..#fpfffffsfffsfffffpf#..',
      '..#fffffffsfffsfffffff#..',
    ],
    rabbit: [
      '.....####.......####.....',
      '....#hhhh#.....#hhhh#....',
      '....#fppf#.....#fppf#....',
      '....#fppf#.....#fppf#....',
      '....#fppf#.....#fppf#....',
      '....#fppf#.....#fppf#....',
      '....#fppf#.....#fppf#....',
      '....#fppf#######fppf#....',
      '....#fppfffffffffppf#....',
      '....#fffffffffffffff#....',
      '...#fffffffffffffffff#...',
    ],
    puppy: [
      '.........................',
      '.......###########.......',
      '.....##ffffhhhffff##.....',
      '...##ssffffhhhffffss##...',
      '..#ssssffffhhhffffssss#..',
      '.#sssssfffhhwhhfffsssss#.',
      '.#ssssffffhhwhhffffssss#.',
      '#sssssffffwwwwwffffsssss#',
    ],
  };
  const head = [
    '..#fffffffffffffffffff#..',
    '.#fffffffffffffffffffff#.',
    '.#ffffhhfffffffffhhffff#.',
    '.#fffffffffffffffffffff#.',
    '.#ffff##fffffffff##ffff#.',
    '.#fwff##fffffffff##ffwf#.',
    '#fwwwf##fffffffff##fwwwf#',
    '#wwpppwwwwwwwwwwwwwpppww#',
    '.#wwppwwwww###wwwwwppww#.',
    '..#wwwwwwwww#wwwwwwwww#..',
    '...##wwwww##w##wwwww##...',
    '.....##wwwwwwwwwww##.....',
    '.......###########.......',
  ];
  const body = [
    '......#aaaaaaaaaaa#.....',
    '.....#laaaaaaaaaaal#....',
    '.....##aaaallaaaaa##....',
    '....#ff####aa#####ff#...',
    '....#fffww#aa#wwwfff#...',
    '....#fffww#al#wwwfff#...',
    '....#sff#ww##www#ffs#...',
    '....#ssf#wwwwwww#fss#...',
    '.....#ww#ff###ff#ww#....',
    '.....#wwwww#.#wwwww#....',
    '......#####...#####.....',
  ];
  const tails = {
    fox: [
      '........###',
      '......##ww#',
      '.....#wwww#',
      '....#wwwww#',
      '....#hwwww#',
      '....#fhwwf#',
      '...#ffhfws#',
      '..#fffffs#.',
      '.#fffffss#.',
      '#fffffss#..',
      '#sssss##...',
      '.#####.....',
    ],
    cat: [
      '.......##..',
      '......#ss#.',
      '......#ff#.',
      '......#ff#.',
      '......#ss#.',
      '......#ss#.',
      '.....#fff#.',
      '....#fff#..',
      '..##sss#...',
      '.#ffss#....',
      '#fff##.....',
      '.###.......',
    ],
    rabbit: ['....####..', '...#wwww#.', '..#wwwwww#', '..#wwwwws#', '...#wwws#.', '....####..'],
    puppy: [
      '......###..',
      '.....#wwf#.',
      '.....#wff#.',
      '.....#fff#.',
      '....#fffs#.',
      '..##fffss#.',
      '.#ffffss#..',
      '#ssss###...',
      '.####......',
    ],
  };
  function escapeXml(x) {
    return String(x).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c],
    );
  }
  const validName = (s) =>
    typeof s === 'string' && /^(?!-)(?!.*--)[a-z\d-]{1,39}$/i.test(s) && !s.endsWith('-');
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
          n +
          (Number.isSafeInteger(x.stargazers_count) && x.stargazers_count > 0 ? x.stargazers_count : 0),
        0,
      ),
      names: repos.slice(0, 6).map((x) => x.name),
    };
  }
  async function lookup(name, signal) {
    if (!validName(name)) throw Error('name');
    const url =
      'https://api.github.com/users/' +
      name +
      '/repos?type=owner&sort=pushed&direction=desc&per_page=100';
    const res = await fetch(url, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal,
      redirect: 'error',
    });
    if (!res.ok)
      throw Error(
        res.status === 404 ? 'missing' : [403, 429].includes(res.status) ? 'limit' : 'network',
      );
    const rows = await res.json();
    const canonical =
      Array.isArray(rows) &&
      rows.find((r) => r?.owner?.login?.toLowerCase() === name.toLowerCase())?.owner.login;
    return snapshot(canonical || name, rows);
  }
  function progress(d) {
    const score = d.count * 2 + d.stars,
      level = 1 + Math.floor(Math.sqrt(score / 2));
    const badges = [d.count >= 1, d.count >= 3, d.stars >= 1, d.stars >= 10];
    return {
      level,
      badges,
      score,
      next: 2 * level ** 2,
      ratio: (score - 2 * (level - 1) ** 2) / (4 * level - 2),
    };
  }
  function seasonAt(date = new Date()) {
    return seasons[Math.floor(((date.getUTCMonth() + 10) % 12) / 3)];
  }
  function fixed(opts) {
    const { pet, season, accent } = opts;
    if (!buddies.includes(pet) || ![...seasons, 'auto'].includes(season) || !accents.includes(accent))
      throw Error('style');
    return {
      pet,
      season,
      accent,
      animate: opts.animate !== false,
      village: opts.village !== false,
      badges: opts.badges !== false,
    };
  }
  function random(seed) {
    let n = seed;
    return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function art() {
    const parts = [];
    const add = (t) => parts.push(t);
    function path(d, c, o = 1) {
      if (d)
        add('<path d="' + d + '" fill="#' + c + '"' + (o === 1 ? '' : ' opacity="' + o + '"') + '/>');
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
          if (c !== '.')
            runs[c] = (runs[c] || '') + 'M' + m.index + ' ' + y + 'h' + w + 'v1h-' + w + 'Z';
        }
      });
      for (const [c, d] of Object.entries(runs)) path(d, ink[c]);
    }
    return { add, path, rect, start, end, sprite, svg: () => parts.join('') };
  }
  function petArt(pet, accent, level = 1, face = false) {
    const [f, s, h] = pal[pet],
      ink = { f, s, h, '#': '36223e', w: 'fff7e6', p: 'ff9b9d', a: accent.slice(1), l: 'f0d6ff' };
    const { add, rect, start, end, sprite, svg } = art();
    const offset = pet === 'rabbit' ? 3 : 0;
    if (!face) {
      start(17, 31 - tails[pet].length, 1, 'wag');
      sprite(tails[pet], ink);
      end(2);
      start(0, 20);
      sprite(body, ink);
      end();
    }
    start(0, -offset, 1, face ? '' : 'breathe');
    sprite(ears[pet], ink);
    start(0, 8 + offset);
    sprite(head, ink);
    if (pet === 'puppy') {
      for (const x of [0, 21]) {
        rect(x, 0, 4, 5, '36223e');
        rect(x + 1, 0, 2, 4, s);
      }
    }
    if (pet === 'cat') {
      for (const x of [0, 21]) {
        rect(x, 7, 4, 1, '36223e');
        rect(x, 9, 4, 1, '36223e');
      }
    }
    if (!face) {
      add('<g class="blink" opacity="0">');
      for (const x of [6, 17]) rect(x, 4, 2, 2, f);
      end();
    }
    end();
    if (!face && level >= 3) {
      start(9, -2);
      sprite(
        level >= 5
          ? ['y..y..y', 'yyyyyyy', 'yypyywy', 'yyyyyyy', '.......']
          : ['....ggg', 'gg..gg.', '.ggg...', '...g...', '...g...'],
        { y: 'ffcf49', p: 'ff678d', g: '62bc75', w: 'fff8c6' },
      );
      end();
    }
    end(face ? 1 : 2);
    return svg();
  }
  function avatar(pet, accent = accents[0]) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -4 27 26" shape-rendering="crispEdges">' +
      petArt(pet, accent, 1, true) +
      '</svg>'
    );
  }
  function scene(opt, d, mini = false) {
    const { pet, accent, animate, badges } = fixed(opt);
    const season = opt.season === 'auto' ? seasonAt() : opt.season;
    const [sky, pink, sun, hill, far, mid, near, leaf1, leaf2, leaf3, leaf4, soil, grass, turf, petal] =
      colors[season];
    const { add, path, rect, start, end, sprite, svg } = art();
    const rng = random(4212),
      pick = (n) => Math.floor(rng() * n);
    const { score, level, next, ratio, badges: earned } = progress(d);
    const winter = season === 'winter';
    const W = 400;
    add(
      '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="474" viewBox="0 0 400 158" role="img"><title>' +
        escapeXml(d.user) +
        ' · ' +
        pet +
        ' · Level ' +
        level +
        ' · ' +
        d.count +
        (d.count === 1 ? ' repo' : ' repos') +
        ' · ' +
        d.stars +
        (d.stars === 1 ? ' star' : ' stars') +
        '</title>',
    );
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
    if (animate && !mini)
      add(
        '<style>@media(prefers-reduced-motion:no-preference){.blink{animation:blink 5.2s steps(1) infinite}.breathe{animation:nod 2.8s infinite ease-in-out}.wag{animation:wag 2.8s infinite ease-in-out}.star{animation:star 2s ease-in-out infinite alternate}.fall{animation:drift 7s linear infinite}.fall2{animation:drift 9s linear -4s infinite}}' +
          '@keyframes blink{0%,92%,100%{opacity:0}93%,96%{opacity:1}}@keyframes nod{50%{transform:translateY(-.6px)}}@keyframes wag{50%{transform:translate(1px,-1px)}}@keyframes star{from{opacity:.32}to{opacity:1}}@keyframes drift{0%{transform:translate(20px,-10px);opacity:0}25%,75%{opacity:1}100%{transform:translate(-26px,25px);opacity:0}}</style>',
      );
    add(
      '<rect width="400" height="158" rx="0" fill="url(#sky)"/><circle cx="261" cy="58" r="57" fill="url(#light)"/><g shape-rendering="crispEdges">',
    );
    function disc(x, y, r, col) {
      let a = '';
      for (let j = -r; j < r; j++) {
        const w = Math.round(Math.sqrt(r * r - (j + 0.5) ** 2));
        a += 'M' + (x - w) + ' ' + (y + j) + 'h' + w * 2 + 'v1h-' + w * 2 + 'Z';
      }
      path(a, col);
    }
    disc(261, 58, 21, 'ffdcaf');
    disc(261, 57, 20, 'fff7d3');
    if (winter) disc(267, 51, 16, pink);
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
        'fff5da',
        0.63,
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
    for (let j = 0; j < 60; j++)
      rect(pick(390), 115 + pick(34), pick(15) + 2, 1, j % 3 ? hill : pink, 0.5);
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
    if (!mini) {
      path('M283 130v-2h8v-2h46v2h12v2h-6v2h-51v-2Z', near, 0.48);
      start(284, 54, 2.4);
      add(petArt(pet, accent, level));
      end();
      start(276, 57, 0.9, 'breathe');
      path('M0 0h4v2h2V0h4v2h2v4h-2v2H8v2H6v2H4v-2H2V8H0V6h-2V2h2z', 'ff507c');
      rect(0, 2, 2, 2, 'fff4f8');
      end(2);
    }
    for (let j = 0; j < 22; j++) {
      const x = 205 + pick(198),
        y = pick(142);
      if (x > 277 && x < 352 && y > 67 && y < 124) continue;
      start(x, y, 1, j % 2 ? 'fall' : 'fall2');
      path('M0 0h3v2H1v1h-2V1h1z', winter ? 'ffffff' : petal);
      end(2);
    }
    end();
    if (!mini) {
      add('<rect width="400" height="158" fill="url(#shade)"/>');
      function text(t, x, y, size, c, weight = 700, mono = false) {
        add(
          '<text x="' +
            x +
            '" y="' +
            y +
            '" font-family="' +
            (mono ? 'Consolas, monospace' : 'Verdana, sans-serif') +
            '" font-weight="' +
            weight +
            '" fill="#' +
            c +
            '" font-size="' +
            size +
            '">' +
            escapeXml(t) +
            '</text>',
        );
      }
      function round(x, y, w, h, r, c) {
        add(
          '<rect x="' +
            x +
            '" y="' +
            y +
            '" width="' +
            w +
            '" height="' +
            h +
            '" rx="' +
            r +
            '" fill="#' +
            c +
            '"/>',
        );
      }
      round(21, 19, 38, 14, 4, '211534');
      add(
        '<rect x="21" y="19" width="38" height="14" rx="4" fill="' + accent + '" fill-opacity=".56"/>',
      );
      text('LV ' + level, 26, 29, 8, 'ffffff', 700, true);
      text(pet.toUpperCase() + '  /  ' + season.toUpperCase(), 65, 29, 8, 'fff2e3', 700, true);
      const size = Math.min(19, Math.floor(258 / Math.min(22, d.user.length + 1)));
      const lines = d.user.length > 21 ? ['@' + d.user.slice(0, 20), d.user.slice(20)] : ['@' + d.user];
      lines.forEach((t, i) =>
        text(t, 20, lines.length === 1 ? 59 : 49 + i * 13, size, 'ffffff', 700, true),
      );
      text(score + ' XP  /  ' + next + ' XP', 22, 75, 8, 'fdf2ff', 700, true);
      round(22, 81, 147, 5, 2.5, '433e68');
      if (ratio > 0) round(22, 81, 147 * ratio, 5, 2.5, 'ffe095');
      text(d.count + (d.count === 1 ? ' REPO' : ' REPOS'), 22, 103, 8.6, 'f7f1ff', 700, true);
      text(d.stars + (d.stars === 1 ? ' STAR' : ' STARS'), 99, 103, 8.6, 'ffe597', 700, true);
      path('M91 96h2v2h3v2h-2v3h-2v-1h-1v1h-2v-3h-1v-2h3Z', 'ffe597');
      if (badges) {
        const emblems = [
          'M0 1h4v2h5v6H0Z',
          'M0 0h4v4H0ZM5 0h4v4H5ZM0 5h4v4H0ZM5 5h4v4H5Z',
          'M4 0h2v3h4v2H8v2h1v3H6V8H4v2H1V7h1V5H0V3h4Z',
          'M0 1l3 3 2-4 2 4 3-3-1 8H1Z',
        ];
        earned.forEach((b, i) => {
          const x = 31 + i * 26;
          add(
            '<circle cx="' +
              x +
              '" cy="124" r="9" fill="#282345" stroke="#' +
              (b ? ['9fe8c6', 'b6d7ff', 'ffda80', 'ff9eb8'][i] : '8984a5') +
              '"/>',
          );
          start(x - 5, 119);
          path(emblems[i], b ? ['9fe8c6', 'b6d7ff', 'ffda80', 'ff9eb8'][i] : '8984a5');
          end();
        });
      }
    }
    add('</svg>');
    return mini
      ? svg()
          .replaceAll('id="sky"', 'id="sky-' + season + '"')
          .replaceAll('url(#sky)', 'url(#sky-' + season + ')')
          .replaceAll('id="light"', 'id="light-' + season + '"')
          .replaceAll('url(#light)', 'url(#light-' + season + ')')
          .replaceAll('id="shade"', 'id="shade-' + season + '"')
      : svg();
  }
  function house(name, index, opt) {
    const { season, animate } = fixed(opt),
      theme = season === 'auto' ? seasonAt() : season;
    const [sky, pink, sun, hill, far, mid, near, leaf1, leaf2, leaf3, leaf4, soil, grass, turf] =
      colors[theme];
    const { add, path, rect, start, end, sprite, svg } = art();
    const roof = ['fe8791', '7cb8fd', 'ad8cef', '56c7bd', 'ffb664', 'f18bcc'][index % 6];
    add(
      '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="234" viewBox="0 0 160 78" role="img"><title>' +
        escapeXml(name) +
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
        escapeXml(t) +
        '</text></svg>',
    );
    return svg()
      .replace('id="bg"', 'id="bg-' + index + '"')
      .replace('url(#bg)', 'url(#bg-' + index + ')');
  }
  function generate(d, options) {
    if (!validName(d.user)) throw Error('name');
    if (
      ![d.count, d.stars].every((x) => Number.isSafeInteger(x) && x >= 0) ||
      !Array.isArray(d.names) ||
      d.names.length > 6
    )
      throw Error('data');
    const opt = fixed(options),
      url = 'https://github.com/' + d.user;
    const files = { 'fox/profile.svg': scene(opt, d) };
    let text =
      '[![' +
      d.user +
      ' · ' +
      opt.pet +
      ' · Lv. ' +
      progress(d).level +
      '](./fox/profile.svg)](' +
      url +
      ')\n';
    if (opt.village && d.names.length) {
      text += '\n<p align="center">\n';
      const width = d.names.length === 1 ? '45%' : d.names.length === 2 ? '48%' : '33%';
      d.names.forEach((name, i) => {
        if (typeof name !== 'string' || !/^[\w.-]{1,100}$/.test(name) || ['.', '..'].includes(name))
          throw Error('repo');
        const file = 'fox/home-' + (i + 1) + '.svg';
        files[file] = house(name, i, opt);
        text +=
          '<a href="' +
          url +
          '/' +
          name +
          '"><img src="./' +
          file +
          '" width="' +
          width +
          '" alt="' +
          name +
          '"></a>';
        if ((i + 1) % 3 === 0 && i < d.names.length - 1) text += '<br>\n';
      });
      text += '\n</p>\n';
    }
    return { files, text };
  }
  const api = {
    buddies,
    seasons,
    accents,
    seasonAt,
    progress,
    fixed,
    snapshot,
    lookup,
    validName,
    avatar,
    scene,
    house,
    generate,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.Fox = api;
    root.FOX_SOURCE = '(' + foxEngine.toString() + ')(globalThis);';
  }
})(globalThis);
