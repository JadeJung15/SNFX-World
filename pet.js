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
  // Original Bori artwork. Coordinates inside the face are relative to the nose bridge.
  const tones = ['f35879', '43baac', '9a79ee', '4186da'];
  const ink = '#693640',
    cocoa = '#884336',
    cream = '#fff9e9';
  const rect = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#${c}"/>`;
  const draw = (d, fill, line = 'none', width = 1) =>
    `<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const oval = (x, y, rx, ry, fill, line = 'none', width = 1) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${line}" stroke-width="${width}"/>`;
  const dot = (x, y, r, fill) => oval(x, y, r, r, fill);
  const wrap = (content, transform = '', cls = '') =>
    `<g transform="${transform}">${cls ? '<g class="' + cls + '">' + content + '</g>' : content}</g>`;
  const at = (content, x = 0, y = 0, k = 1, angle = 0, cls = '') =>
    wrap(content, `translate(${x} ${y}) rotate(${angle}) scale(${k})`, cls);
  const both = (content) => content + wrap(content, 'scale(-1 1)');
  const gradient = (id, colors, radial = false) => {
    const kind = radial ? 'radialGradient' : 'linearGradient';
    return (
      '<' +
      kind +
      ' id="' +
      id +
      '" ' +
      (radial ? '' : 'x2="0" y2="1"') +
      '>' +
      colors
        .map((s, i) => '<stop offset="' + (100 * i) / (colors.length - 1) + '%" stop-color="' + s + '"/>')
        .join('') +
      '</' +
      kind +
      '>'
    );
  };
  function paints() {
    return (
      gradient('coat', ['#ffd175', '#ffa24e', '#ff874e', '#f87844']) +
      gradient('belly', ['#fffef3', '#fff4df', '#ffdbbe']) +
      gradient('ear', ['#ff898d', '#ffc3bd', '#fff1d8']) +
      gradient('pupil', ['#3b2030', '#512633', '#8d4030', '#dd8142']) +
      gradient('berry', ['#ff95a0', '#ff5272', '#ee345b']) +
      gradient('blush', ['#ff8993', '#ffac9f', '#ffdbc0'], true) +
      gradient('dusk', ['#393678', '#9277ba', '#efb2c4'])
    );
  }
  const shine = draw('M0 -4 Q.5 -.5 3.5 0Q.5 .45 0 4Q-.5 .5 -3.5 0Q-.5 -.5 0 -4Z', '#fffef1');
  const smallHeart =
    draw('M0 4C-11 -2 -3 -8 0 -3C3 -8 11 -2 0 4Z', '#ff6a8b', '#ce4665', 0.55) +
    oval(-2.8, -2.1, 1, 0.65, '#ffe8e5');
  const heart = at(smallHeart, 4, 3.5, 0.65);
  function flower(light = '#fffcde', shadow = '#ffd4ba', center = '#ffb134') {
    let petals = '';
    for (let i = 0; i < 5; i++)
      petals += at(draw('M0 0C-5 -2 -3 -7 0 -5.8C3 -7 5 -2 0 0', light, shadow, 0.38), 0, 0, 1, i * 72);
    return petals + dot(0, 0, 2, center) + dot(-0.65, -0.7, 0.65, '#fff4ad');
  }
  const fruit =
    draw(
      'M-16 -4C-16 -14 -9 -16 0 -13C9 -16 16 -13 16 -4C16 5 6 16 0 16C-6 16 -16 5 -16 -4Z',
      'url(#berry)',
      '#a83246',
      1.18,
    ) +
    draw('M-13 -5Q-12 -11 -8 -11', 'none', '#ffd4cb', 2.7) +
    dot(-13.5, -0.5, 1, '#fff0db') +
    [
      [-9, -3],
      [-5, 2],
      [1, -3],
      [8, -4],
      [9, 2],
      [3, 6],
      [-3, 9],
      [0.5, 12],
      [-9, 5],
      [11, -8],
      [-5, -7],
    ]
      .map(([x, y]) => oval(x, y, 0.8, 1.18, '#fff59a'))
      .join('') +
    draw('M0 -14Q-2 -17 1 -18', 'none', '#55804b', 2.15) +
    draw(
      'M0 -14Q-9 -21 -12 -14L-6 -12Q-10 -11 -10 -7Q-4 -7 -1 -11Q0 -5 4 -6Q5 -10 3 -12Q9 -9 12 -11Q11 -15 5 -15Q8 -16 8 -18Q3 -18 0 -14Z',
      '#8fcb69',
      '#488149',
      0.9,
    ) +
    draw('M-8 -14L-4 -14M-5 -10L-3 -12', 'none', '#d8ee86', 1.1);
  const berry = at(fruit.replace('url(#berry)', '#ff5d75'), 5, 5.6, 0.26, -12);
  function eye(state) {
    if (state === 'sleep') return draw('M-5 -1Q0 4 5 -1M3 .5l1 1.2', 'none', ink, 1.8);
    if (state === 'love') return draw('M-5 1Q-.5 -6 5 1', 'none', ink, 2.2);
    return (
      '<g class="blink">' +
      oval(0, 0, 5.65, 6.85, 'url(#pupil)', '#4f2930', 1) +
      oval(-0.5, 1, 3.7, 4.1, '#482332') +
      oval(-1.75, -2.9, 2.2, 2.14, '#fffefa') +
      dot(2.5, 0.25, 0.95, 'white') +
      oval(0.7, 4.4, 1.65, 0.8, '#ffbf78') +
      dot(-2.2, 3.4, 0.64, '#fff4cb') +
      '</g>'
    );
  }
  function face(state, level) {
    const sleep = state === 'sleep',
      happy = state === 'love';
    const ear =
      draw('M-38 -6Q-46 -24 -42 -44C-40 -55 -35 -55 -28 -50Q-16 -43 -10 -30Z', 'url(#coat)', cocoa, 1.65) +
      draw('M-36 -15Q-43 -33 -37 -45Q-34 -47 -28 -41L-17 -28Z', 'url(#ear)', '#ce683f', 1.08) +
      draw('M-37 -19L-37 -31L-33 -28L-31 -36L-27 -30L-23 -32L-21 -24Z', cream) +
      draw('M-40 -42Q-39 -49 -36 -49', 'none', '#ffeaab', 1.5);
    const shape =
      'M-38 -14Q-34 -26 -15 -31Q-18 -35 -22 -34Q-15 -40 -5 -34Q-5 -37 -8 -40Q1 -40 5 -33Q10 -37 14 -36Q12 -34 11 -32Q31 -30 38 -14Q43 -6 43 2Q46 5 49 4Q48 9 44 11Q48 11 49 14Q46 17 41 18Q43 19 43 21Q30 32 0 32Q-30 32 -43 21Q-43 19 -41 18Q-46 17 -49 14Q-48 11 -44 11Q-48 9 -49 4Q-46 5 -43 2Q-43 -6 -38 -14Z';
    const muzzle =
      'M-47 7C-40 6 -32 5 -26 9C-18 14 -14 13 -8 10Q0 5 8 10C14 13 18 14 26 9C32 5 40 6 47 7L42 12L47 14L39 18L42 21Q27 31 0 31Q-27 31 -42 21L-39 18L-47 14L-42 12Z';
    let head =
      both(ear) +
      draw(shape, 'url(#coat)', cocoa, 1.8) +
      draw('M-32 -18Q-24 -28 -11 -29L-14 -33Q-9 -33 -4 -30L-3 -36L3 -29Q-19 -28 -32 -18', '#ffdc89') +
      draw(muzzle, 'url(#belly)') +
      draw(shape, 'none', cocoa, 1.75);
    head += both(
      oval(-28, 13.3, 8.6, 4.65, 'url(#blush)') +
        draw('M-31 12l-1 2m4 -2 -1 2m4 -2 -1 2', 'none', '#f67483', 1.05) +
        draw('M-24 -6Q-21 -8.8 -18 -8', 'none', '#fff2bf', 2.7) +
        oval(-32, -2, 1.8, 1.2, '#ffc175') +
        dot(-28, -3, 0.8, '#ffe5a2'),
    );
    for (const x of [-18, 18]) head += at(eye(state), x, sleep ? 7 : 5.5);
    head +=
      draw('M-3 10Q0 8.6 3 10Q3.5 11.4 0 13Q-3.5 11.4 -3 10Z', ink, ink, 0.55) +
      oval(-1, 10.45, 0.8, 0.42, '#dc8b79');
    if (happy || state === 'eat') {
      head +=
        draw('M-4 15Q-3 23 0 23Q3 23 4 15Z', '#753340', ink, 0.9) +
        draw('M-2.7 20Q0 17 2.7 20Q0 25 -2.7 20', '#ff90a0');
    }
    head += draw('M-5 14Q-3.2 17 0 14Q3.2 17 5 14', 'none', ink, 1.22);
    if (level >= 3) {
      head += at(
        draw('M-1 0Q-5 -9 4 -12Q7 -4 -1 0M3 0Q8 -8 15 -5Q12 1 3 0', '#88bf67', '#689750', 0.98) +
          at(flower(level >= 5 ? '#ff9fbb' : '#fff6dc', '#bf6844', '#ffb329'), 0, 0, 1.5, 14) +
          at(flower('#ffafb9', '#ce6763', '#fff0a3'), 8, 6, 0.76, 13),
        28,
        -22,
        1,
        -6,
      );
    }
    return head;
  }
  function fox(state, color, level) {
    const sleeping = state === 'sleep',
      happy = state === 'love',
      eating = state === 'eat';
    const tail =
      draw(
        'M13 53C21 29 39 42 43 16Q43 13 46 18Q51 15 51 1C75 15 74 40 58 53Q38 67 13 53Z',
        'url(#coat)',
        cocoa,
        1.9,
      ) +
      draw('M44 18L47 20Q52 17 52 3Q69 16 67 33L61 30L61 35L53 28L50 33L46 27L40 29Z', 'url(#belly)') +
      draw('M51 1C75 15 74 40 58 53Q38 67 13 53', 'none', cocoa, 1.9) +
      draw('M40 54Q50 53 57 46', 'none', '#ffb361', 3.4);
    const foot =
      oval(0, 0, 9.3, 10.2, 'url(#belly)', cocoa, 1.5) +
      oval(0, 2.4, 4.25, 3.3, '#ff9b99') +
      dot(-4, -1.9, 1.65, '#ffaba1') +
      dot(0, -3.7, 1.8, '#ffaba1') +
      dot(4, -1.9, 1.65, '#ffaba1');
    if (sleeping) {
      let z = draw('M-3 -3H3L-3 3H3', 'none', '#fff4ae', 1.75);
      return (
        oval(-17, 50, 50, 11, '#e4cffa', '#9d7caa', 1.3) +
        draw('M-14 55Q-19 4 29 1C54 -1 66 20 66 45Q63 59 23 60Z', '#' + color, '#653f68', 1.8) +
        draw('M7 13Q45 -6 59 31Q51 24 44 31Q30 17 7 24Z', '#ffffff42') +
        at(face('sleep', level), -16, 24, 0.98, -6, 'breath') +
        draw('M11 57Q30 36 22 8Q27 2 33 5Q43 30 25 59Z', '#fff6dd', '#976578', 1.1) +
        at(shine, 47, 24, 1.6) +
        at(shine, 52, 39, 1.1) +
        at(shine, 37, 46, 0.92) +
        [-34, 13]
          .map((x) =>
            at(oval(0, 0, 7, 4.6, cream, cocoa, 1.3) + draw('M-2 1v3M2 1v3', 'none', '#e39671', 0.9), x, 56),
          )
          .join('') +
        at(z, 23, -9, 0.78, -9, 'float') +
        at(z, 34, -16, 1.15, 8, 'float late') +
        at(z, 48, -24, 1.5, 10, 'float later')
      );
    }
    let art =
      at(tail, 12, -1, 0.96, 0, 'tail') +
      oval(0, 38, 29, 23, 'url(#coat)', cocoa, 1.8) +
      oval(0, 43, 19, 16, 'url(#belly)') +
      draw('M12 34Q23 32 33 47L28 56Q15 51 12 34Z', '#' + color, cocoa, 1.25) +
      draw('M26 50l4 -5', 'none', '#ffffffb0', 2.8) +
      oval(0, 30, 28, 8.8, '#' + color, cocoa, 1.6) +
      draw('M-22 32Q0 38 23 31', 'none', '#ffffff77', 1.8) +
      both(at(foot, -21.5, 52, 0.99, -28)) +
      at(face(state, level), 0, 0, 1, happy ? -7 : -2, eating ? 'bite' : 'breath');
    if (eating) {
      const paws = both(
        at(
          oval(0, 0, 6.4, 7.9, 'url(#belly)', cocoa, 1.35) +
            draw('M0 -4l1 -2M3 -2l1 -2', 'none', '#e6926c', 1.05),
          -15,
          40,
          1,
          25,
        ),
      );
      art += at(at(fruit, 0, 39, 1.04, -39) + paws, 0, 0, 1, 0, 'snack');
    } else {
      art += both(at(foot, happy ? -22 : -11, happy ? 32 : 40, 0.69, happy ? -25 : 18));
      art += at(smallHeart, 0, 38, 1.1);
    }
    return art;
  }
  function meadow(night) {
    const sky = ['#9edffc', '#e4f9f8', '#fff5d9'];
    const trees = night
      ? ['#805e9f', '#af74af', '#cb8bbc', '#efadd4']
      : ['#f28baa', '#ffaabe', '#ffc4d2', '#ffdfdf'];
    const grass = night ? ['#6d83a3', '#405c85', '#3c486e'] : ['#c4e997', '#a4d988', '#71bc83'];
    const white = night ? '#ffeeba' : '#fffdfa';
    let out =
      '<defs>' +
      paints() +
      gradient('sky', sky) +
      gradient('lawn', grass) +
      '<pattern id="check" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="skewX(-17)"><rect width="9" height="9" fill="#fff6e7"/><path d="M0 0h4.5v9H0ZM0 0h9v4.5H0Z" fill="#ff769e" fill-opacity=".37" fill-rule="evenodd"/><path d="M0 0h4.5v4.5H0Z" fill="#ff97ac"/></pattern></defs>' +
      '<rect width="240" height="150" fill="url(#' +
      (night ? 'dusk' : 'sky') +
      ')"/>';
    let random = 99;
    const rand = (n) => ((random = (random * 16807) % 2147483647) / 2147483647) * n;
    const cloud = draw(
      'M0 0C-8 0 -6 -8 1 -8Q4 -17 14 -12C25 -34 43 -21 41 -12Q50 -16 53 -8C66 -11 66 1 57 0Z',
      '#ffffffce',
    );
    if (night) {
      out += draw('M166 15A13 13 0 1 0 181 32Q162 33 166 15Z', '#ffefaa');
      for (let i = 0; i < 46; i++) out += dot(rand(240), rand(70), rand(0.56) + 0.18, white);
    } else {
      out +=
        at(cloud, 29, 45, 0.85, 0, 'drift') +
        at(cloud, 143, 25, 0.53, 0, 'drift') +
        at(cloud, 160, 57, 1.06, 0, 'drift');
    }
    out +=
      draw('M0 60Q32 47 83 74Q119 90 155 63Q197 40 240 64V114H0Z', night ? '#786799' : '#a8d9ba') +
      draw('M0 58Q48 90 93 77Q141 68 170 78Q203 93 240 60V116H0Z', night ? '#66669c' : '#83c8a0');
    for (let i = 0; i < 30; i++) out += dot(i * 9, 84 + rand(4), rand(6) + 7, night ? '#595789' : '#72b590');
    out += draw('M0 84Q45 90 110 86Q175 82 240 87V120H0Z', night ? '#9a9ad1' : '#a0e1eb');
    for (let i = 0; i < 26; i++) {
      const x = rand(235),
        y = 88 + rand(10);
      out += draw('M' + x + ' ' + y + 'h' + (1 + rand(9)), 'none', '#fffaf280', 0.7);
    }
    out += draw('M0 90Q61 101 106 98T240 91V150H0Z', 'url(#lawn)');
    for (const side of [1, -1]) {
      let tree =
        draw('M0 23H13C5 36 53 17 55 9Q55 35 21 39Q12 75 35 99L0 105Z', night ? '#664e75' : '#b66b59') +
        draw('M6 29Q9 69 20 91', 'none', night ? '#936784' : '#dd8c69', 6);
      for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 10; i++) {
          const x = i * 8 + rand(5) - 6;
          const y = 55 - 1.02 * x + rand(7) - j * 9;
          tree += dot(x, y, 12 + rand(8), trees[j]);
          if (j > 0) tree += dot(x + 6, y + 10, rand(3) + 1, trees[Math.min(3, j + 1)]);
        }
      }
      for (let i = 0; i < 15; i++) {
        const x = rand(57),
          y = rand(60 - x);
        tree += at(flower('#ffebef', '#ffb4c2', '#ff9f9b'), x, y, 0.28 + rand(0.35), rand(45));
      }
      for (let i = 0; i < 10; i++) tree += dot(i * 5, 94 + rand(8), rand(5) + 6, night ? '#455b7f' : '#77c58d');
      for (let i = 0; i < 12; i++)
        tree += at(
          flower(i % 3 ? '#fffadb' : '#ffc2d0', '#ffffff55', '#ffbc4e'),
          rand(48),
          94 + rand(12),
          rand(0.3) + 0.24,
        );
      out += wrap(tree, side === 1 ? '' : 'translate(240 0) scale(-1 1)');
    }
    for (let i = 0; i < 120; i++) {
      out += oval(rand(240), 100 + rand(48), rand(1.9) + 0.7, 0.55, i % 2 ? '#fffbd96b' : '#45845335');
    }
    out +=
      oval(121, 122, 82, 14, night ? '#26325960' : '#60874640') +
      draw(
        'M66 107Q115 104 171 107Q175 107 177 110L200 132Q203 136 194 136Q117 141 47 136Q38 136 45 131Z',
        night ? '#bc9ad7' : 'url(#check)',
        night ? '#ffd3ee' : '#fff5d9',
        1.1,
      );
    if (night) for (let x = 62; x < 196; x += 8) out += dot(x, 132 + Math.cos(x) * 1.4, 0.8, '#efd4ff');
    for (let i = 0; i < 20; i++) {
      const x = i % 2 ? rand(39) : 240 - rand(39);
      out += at(
        flower(i % 4 ? '#fff7dd' : '#ffa6b7', '#f4c689', '#ffbb42'),
        x,
        108 + rand(33),
        0.33 + rand(0.45),
        rand(42),
      );
    }
    for (const x of [0, 240]) {
      out += dot(x, 151, 21, grass[2]) + dot(x + (x ? -20 : 20), 156, 16, grass[1]);
      for (let k = 0; k < 5; k++) {
        out += at(
          flower(k % 2 ? '#ffb2c5' : '#fff7e0', '#fbaaba', '#ffa227'),
          x + (x ? -1 : 1) * rand(35),
          137 + rand(14),
          0.46 + rand(0.7),
          rand(90),
        );
      }
    }
    for (let i = 0; i < 19; i++) {
      const x = i % 2 ? rand(73) : 168 + rand(72);
      out += at(
        draw('M0 -2Q4 0 0 2Q-3 2 -1.5 -1L-.6 -.5Z', night ? '#e2bbee' : '#ff9eba'),
        x,
        17 + rand(117),
        0.6 + rand(0.6),
        rand(150),
        'petal p' + (i % 4),
      );
    }
    for (const [x, y, s] of [
      [58, 53, 1.1],
      [61, 59, 0.46],
      [174, 63, 0.78],
      [177, 57, 0.48],
      [53, 86, 0.68],
      [83, 16, 0.48],
      [131, 15, 0.69],
      [190, 85, 0.7],
      [152, 38, 0.7],
    ])
      out += at(shine, x, y, s, 0, 'twinkle');
    return out;
  }
  const motion = `<style>
  @media (prefers-reduced-motion:no-preference){
    .breath{animation:breathe 3.2s ease-in-out infinite}
    .tail{transform-origin:19px 46px;animation:wag 2.9s ease-in-out infinite}
    .blink{animation:blink 5.4s ease-in-out infinite}
    .snack{animation:nibble 3.3s ease-in-out infinite}
    .bite{animation:chew 3.3s ease-in-out infinite}
    .twinkle{animation:glow 2.6s ease-in-out infinite}
    .petal{animation:fall 9s ease-in-out infinite}.p1{animation-delay:-2s}.p2{animation-delay:-4s}.p3{animation-delay:-7s}
    .float{animation:rise 3.2s ease-in-out infinite}.late{animation-delay:-1s}.later{animation-delay:-2s}
    .drift{animation:drift 18s ease-in-out infinite alternate}
  }
  @keyframes breathe{50%{transform:translateY(1.55px) rotate(1.5deg)}}
  @keyframes wag{50%{transform:rotate(-7deg)}}
  @keyframes blink{0%,31%,35%,94%,98%,100%{transform:scaleY(1)}33%,96%{transform:scaleY(.08)}}
  @keyframes nibble{28%,54%{transform:translateY(-3.4px)}40%{transform:translateY(-1.7px)}}
  @keyframes chew{28%,54%{transform:translateY(2.1px) rotate(1.8deg)}40%{transform:translateY(0)}}
  @keyframes fall{0%{opacity:0;transform:translate(-8px,-12px)}22%,75%{opacity:.95}100%{opacity:0;transform:translate(12px,24px) rotate(120deg)}}
  @keyframes rise{50%{transform:translateY(-3.8px) rotate(5deg)}}
  @keyframes glow{50%{opacity:.4;transform:scale(.68)}}
  @keyframes drift{to{transform:translateX(7px)}}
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
    const k = level === 1 ? 0.75 : level === 2 ? 0.81 : 0.865;
    let art = fields.get(night) + oval(121, 125, night ? 55 : 43, 6.5, night ? '#56418263' : '#bd4d5252');
    art += at(fox(state, color, level), night ? 122 : 115, 127 - 60 * k, k);
    if (!night) {
      art += at(smallHeart, 161, 44, state === 'love' ? 1.6 : 1.05, 15, 'float');
      if (state === 'love')
        art +=
          at(smallHeart, 65, 57, 1.45, -14, 'float late') + at(smallHeart, 171, 34, 0.92, 22, 'float later');
    }
    const height = card ? 182 : 150;
    if (card) {
      art +=
        '<g font-family="Trebuchet MS, Verdana, sans-serif" font-size="7" fill="#482842">' +
        rect(0, 150, 240, 32, 'fff9f5') +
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
        '<rect x="9" y="170" width="111" height="5" rx="2.5" fill="#efdbd7"/>' +
        '<rect x="9" y="170" width="' +
        (111 * earned) / need +
        '" height="5" rx="2.5" fill="#' +
        color +
        '"/>' +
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
      '<g shape-rendering="geometricPrecision">' +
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
  const icon = () =>
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-53 -55 106 92"><defs>' +
    paints() +
    '</defs>' +
    face('play', 3) +
    '</svg>';
  const api = { icon, updater, lookup, login, nickname, progress, mood, tones, scene, card, berry, heart };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Pet = api;
})(globalThis);
