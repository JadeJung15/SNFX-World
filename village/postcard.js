// A portable panoramic postcard. All artwork, including Pet's original faces, is inline.
(function (root) {
  'use strict';
  const pet = typeof module !== 'undefined' ? require('../pet/pet.js') : root.Pet;
  const escape = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  function postcard({
    name,
    source,
    level,
    stage,
    places,
    season = 'spring',
    time = 'day',
    layout = [],
    bonds = [],
    theme = -1,
    wear = 0,
    home = null,
  }) {
    const G = typeof module !== 'undefined' ? require('./goods.js') : root.VillageGoods;
    const A = typeof module !== 'undefined' ? require('./atelier.js') : root.VillageAtelier;
    const festive = Number.isInteger(theme) && theme >= 0 && theme <= 5;
    const colors23 = ['#ff8bb6', '#6ce4ff', '#ff8935', '#ef4962', '#ffce53', '#ff96bc'];
    const night = time === 'night',
      sunset = time === 'sunset',
      snow = season === 'winter',
      autumn = season === 'autumn';
    const ink = '#482f50',
      cream = '#fff2c4',
      gold = '#ffd05b',
      red = '#ed5361',
      white = '#fffbed',
      wood = '#ae6246';
    const sky = night
      ? ['#191455', '#6558bb', '#f19abe']
      : sunset
        ? ['#6545ac', '#ff8c91', '#ffdc96']
        : ['#438fdc', '#83def8', '#fff0be'];
    const turf = snow ? '#e8f6ff' : night ? '#44928b' : autumn ? '#edb55f' : '#a6da69';
    const leaf = snow ? '#b2daf3' : night ? '#468d94' : autumn ? '#f58342' : '#72bd58';
    const water = night ? '#494eaf' : '#4fbfd9';
    const rng = pet.studio.random(881);
    let s =
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 232" width="1024" height="464" shape-rendering="crispEdges"><title>SNFX World · ' +
      escape(name) +
      ' · Lv. ' +
      level +
      '</title><desc>' +
      escape(source) +
      ' · Profile, Pet, Room, Garden, Aquarium, Cafe, Train, Sky, Farm · Bori, Nabi, Mochi, Dubu</desc>';
    s +=
      '<defs><linearGradient id="horizon" x2="0" y2="1"><stop stop-color="' +
      sky[0] +
      '"/><stop offset=".62" stop-color="' +
      sky[1] +
      '"/><stop offset="1" stop-color="' +
      sky[2] +
      '"/></linearGradient></defs>';
    s +=
      '<style>@media(prefers-reduced-motion:no-preference){.glint{animation:shine 2.4s steps(4) infinite alternate}.pals{animation:hop 2s steps(2) infinite alternate}.rail{animation:ride 20s linear infinite}@keyframes shine{to{opacity:.33}}@keyframes hop{to{transform:translateY(-2px)}}@keyframes ride{from{transform:translateX(-166px)}to{transform:translateX(412px)}}}</style>';
    if (festive)
      s +=
        '<style>@media(prefers-reduced-motion:no-preference){.snowdrop{animation:drift 4s steps(12) infinite alternate}.rockets{animation:bloom 2.2s steps(8) infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes drift{to{transform:translate(8px,13px)}}@keyframes bloom{from{transform:scale(.38);opacity:.38}to{transform:scale(1);opacity:1}}}</style>';
    function path(d, c) {
      s += '<path fill="' + c + '" d="' + d + '"/>';
    }
    function b(x, y, w, h, c) {
      path('M' + Math.round(x) + ' ' + Math.round(y) + 'h' + w + 'v' + h + 'h-' + w + 'Z', c);
    }
    function framed(x, y, w, h, c, d = ink) {
      b(x, y, w, h, d);
      b(x + 1, y + 1, w - 2, h - 2, c);
    }
    function ball(x, y, r, c) {
      b(x - r + 2, y - r, 2 * r - 4, 2 * r, c);
      b(x - r, y - r + 2, 2 * r, 2 * r - 4, c);
      b(x - r + 1, y - r + 1, 2 * r - 2, 2 * r - 2, c);
    }
    function star(x, y, c) {
      b(x - 2, y, 5, 1, c);
      b(x, y - 2, 1, 5, c);
    }
    function text(x, y, v, color, size = 7) {
      s +=
        '<text text-anchor="middle" font-family="Verdana, sans-serif" font-size="' +
        size +
        '" font-weight="bold" fill="' +
        color +
        '" x="' +
        x +
        '" y="' +
        y +
        '">' +
        escape(v) +
        '</text>';
    }
    function tree(x, y, pink) {
      b(x - 2, y - 14, 5, 15, ink);
      b(x - 1, y - 11, 3, 12, wood);
      const c = pink && !snow ? (night ? '#c66b9b' : '#ff9bb1') : leaf;
      for (const [dx, dy, r] of [
        [-5, -13, 7],
        [5, -14, 7],
        [0, -22, 8],
      ]) {
        ball(x + dx, y + dy, r + 1, '#305969');
        ball(x + dx, y + dy - 1, r, c);
        b(x + dx - 4, y + dy - r, 6, 2, snow ? white : pink ? '#ffddca' : '#cdec80');
        b(x + dx + 1, y + dy - r + 3, 3, 2, snow ? white : pink ? cream : '#b0d550');
        for (let j = 0; j < 4; j++)
          b(
            x + dx + Math.round(rng() * 9) - 5,
            y + dy + Math.round(rng() * 7) - 4,
            2,
            2,
            j % 2 ? '#ffffff52' : '#41504836',
          );
      }
    }
    function flowers(y, count) {
      let petals = ['', '', '', ''],
        cores = '';
      for (let j = 0; j < count; j++) {
        const x = Math.floor(rng() * 512),
          v = y - Math.floor(rng() * 12);
        petals[j % 4] += 'M' + (x - 2) + ' ' + v + 'h5v2h-5ZM' + x + ' ' + (v - 1) + 'v4h2v-4Z';
        cores += 'M' + x + ' ' + v + 'h1v1h-1Z';
      }
      petals.forEach((d, i) => path(d, [cream, red, '#ff91b4', gold][i]));
      path(cores, wood);
    }
    b(0, 0, 512, 100, 'url(#horizon)');
    ball(447, 25, 14, cream);
    ball(447, 25, 12, night ? white : gold);
    if (night) ball(453, 20, 11, sky[0]);
    s += '<g class="glint">';
    for (let j = 0; j < 19 + stage * 3; j++) star(Math.floor(rng() * 510), Math.floor(rng() * 48), white);
    s += '</g>';
    for (let [x, y] of [
      [9, 30],
      [110, 42],
      [356, 28],
      [476, 39],
    ]) {
      const c = night ? '#9074c5' : '#fff3ef';
      b(x, y, 46, 4, c);
      b(x + 7, y - 4, 29, 6, c);
      b(x + 14, y - 8, 13, 7, c);
      b(x - 12, y + 7, 24, 2, c);
    }
    for (let i = 0; i < 3; i++) {
      let d = 'M0 103';
      for (let x = 0; x <= 512; x += 4)
        d += 'V' + Math.round(49 + i * 14 + Math.sin(x * 0.043 + i) * 9 + Math.cos(x * 0.071) * 4) + 'h4';
      path(d + 'V105H0Z', (night ? ['#6864a5', '#4c548e', '#295379'] : ['#a2b9d8', '#78b3b4', '#559a84'])[i]);
    }
    b(0, 89, 512, 143, turf);
    for (let k = 0; k < 42; k++) tree(k * 13, 94 + (k % 4) * 2, season === 'spring' && k % 3 === 0);
    b(0, 100, 512, 10, '#ffd492');
    b(0, 109, 512, 2, wood);
    b(0, 111, 512, 19, water);
    b(0, 132, 512, 3, leaf);
    for (let k = 0; k < 48; k++) b(rng() * 510, 112 + Math.floor(rng() * 17), 6, 1, cream);
    path('M242 129h28v19h8v17h11v20h22v24h-109v-24h20v-22h11v-15h9z', water);
    for (let k = 0; k < 14; k++) b(246 + Math.floor(rng() * 21), 135 + k * 4, 7, 1, white);
    for (let j = 0; j < 2; j++) b(0, 124 + 3 * j, 512, 2, ink);
    for (let j = 0; j < 512; j += 28) b(j, 126, 4, 6, wood);
    s += '<g class="rail">';
    for (let j = 0; j < 4; j++) {
      const x = 149 + j * 20;
      framed(x, 112, 20, 11, j === 3 ? red : '#b54353');
      b(x + 2, 113, 16, 4, gold);
      b(x + 6, 113, 2, 4, ink);
      b(x + 12, 113, 2, 4, ink);
      b(x + 2, 120, 16, 1, cream);
      b(x + 2, 122, 4, 3, ink);
      b(x + 14, 122, 4, 3, ink);
    }
    b(221, 108, 4, 6, ink);
    b(220, 107, 6, 2, ink);
    b(215, 104, 7, 2, white);
    b(210, 102, 4, 2, cream);
    s += '</g>';
    const colors = [
      '#e9616b',
      '#ff974a',
      '#ab73db',
      '#45b88b',
      '#559be8',
      '#e34766',
      '#32839b',
      '#6961bb',
      '#e95242',
    ];
    const names = ['Profile', 'Pet', 'Room', 'Garden', 'Aquarium', 'Cafe', 'Train', 'Sky', 'Farm'];
    function house(i, x, y) {
      const roof = colors[i],
        key = names[i].toLowerCase(),
        rank = places[key].rank;
      s +=
        '<g id="' + key + '" transform="translate(' + x + ' ' + y + ')"><title>SNFX-' + names[i] + '</title>';
      b(-31, -2, 62, 5, '#648567');
      framed(-28, -26, 56, 27, i === 8 ? '#ed8359' : cream);
      b(-25, -22, 50, 2, '#ffbf83');
      b(-27, -3, 54, 3, wood);
      for (const u of [-19, 9]) {
        framed(u, -16, 11, 11, night ? gold : '#8ed8e2');
        b(u + 5, -15, 1, 9, white);
        b(u + 1, -11, 9, 1, white);
        for (let f = 0; f < rank; f++) star(u + f * 4, -5, [red, white, gold][f]);
      }
      framed(-6, -13, 12, 14, wood);
      b(-3, -11, 6, 5, night ? gold : '#9be7ff');
      b(2, -4, 2, 2, gold);
      if (i === 7 || i === 4) {
        ball(0, -29, 20, ink);
        ball(0, -29, 19, roof);
        b(-1, -48, 2, 21, cream);
        for (const dx of [-12, 9]) star(dx, -35, white);
      }
      if (i === 1)
        for (const u of [-12, 12]) {
          ball(u, -43, 7, ink);
          ball(u, -43, 5, '#ffb661');
        }
      if (i === 0 || i === 5) framed(13, -48, 7, 12, wood);
      for (let k = 0; k < 8; k++) {
        b(-23 - k, -43 + k * 2, 46 + 2 * k, 4, ink);
      }
      for (let k = 0; k < 8; k++) {
        b(-21 - k, -42 + k * 2, 42 + 2 * k, 2, roof);
        if (k % 3 === 0) for (let j = -17; j <= 17; j += 9) b(j, -42 + k * 2, 2, 2, '#5b285252');
        if (k % 3 === 1) b(-21 - k, -42 + k * 2, 42 + 2 * k, 1, '#ffffff60');
      }
      framed(-32, -26, 64, 5, snow ? white : roof);
      if ([3, 5, 6].includes(i)) for (let k = -5; k <= 5; k++) b(k * 5 - 2, -25, 5, 6, k % 2 ? white : roof);
      if (i === 8)
        for (let k = 0; k < 10; k++) {
          b(k - 5, -12 + k, 2, 2, cream);
          b(4 - k, -12 + k, 2, 2, cream);
        }
      if (i === 1) {
        ball(0, -33, 4, white);
        for (const v of [-5, -1, 3]) b(v, -40, 3, 3, white);
      }
      if (i === 0) {
        b(-4, -39, 2, 10, white);
        b(-4, -34, 8, 2, white);
        b(3, -38, 2, 6, white);
        star(-3, -39, white);
        star(4, -39, white);
      }
      if (i === 2) {
        ball(0, -36, 6, gold);
        ball(3, -38, 5, roof);
      }
      if (i === 3) {
        for (let k = -2; k <= 2; k++) b(k * 8, -41, 1, 16, cream);
        ball(0, -35, 6, '#ff8da9');
        ball(0, -35, 3, gold);
      }
      if (i === 4) {
        ball(0, -34, 6, '#ff9d52');
        b(5, -37, 4, 6, '#ff9d52');
        b(-4, -36, 2, 2, ink);
        b(1, -39, 2, 10, white);
      }
      if (i === 5) {
        framed(4, -37, 6, 6, roof, cream);
        framed(-7, -39, 13, 10, white);
        b(-5, -37, 9, 2, wood);
        b(-8, -29, 17, 2, white);
      }
      if (i === 6) {
        ball(0, -35, 8, ink);
        ball(0, -35, 6, white);
        b(0, -40, 1, 6, ink);
        b(0, -35, 4, 1, ink);
      }
      if (i === 7) {
        star(0, -36, gold);
        star(-6, -31, white);
        star(6, -40, gold);
      }
      if (i === 8) {
        ball(0, -35, 6, '#ffad34');
        b(0, -43, 4, 4, '#59a44a');
      }
      if (festive) {
        for (let j = -27; j <= 27; j += 6) {
          const h = -24 - Math.round(Math.abs(j) / 5);
          b(j - 2, h, 6, 1, ink);
          b(j, h + 1, 3, 3, (j + 27) % 12 ? colors23[theme] : gold);
          b(j, h + 1, 1, 1, white);
        }
      }
      framed(-17, -22, 34, 9, cream);
      text(0, -15, names[i], ink, 6);
      s += '</g>';
    }
    for (const [i, x] of [
      [7, 49],
      [2, 149],
      [0, 252],
      [4, 361],
      [8, 462],
    ])
      house(i, x, 99);
    for (const x of [0, 93, 107, 198, 304, 412, 425, 512]) tree(x, 103, x % 2 === 0 && stage > 1);
    for (let k = 0; k < 86; k++) b(Math.floor(rng() * 512), 136 + Math.floor(rng() * 29), 4, 1, leaf);
    b(0, 169, 512, 17, '#f1b17b');
    b(0, 171, 512, 13, '#ffdc99');
    for (let i = 0; i < 42; i++) b(i * 13, 173 + (i % 3) * 4, 7, 2, cream);
    for (const [i, x] of [
      [1, 61],
      [3, 162],
      [5, 349],
      [6, 450],
    ])
      house(i, x, 166);
    for (const x of [0, 17, 103, 114, 212, 298, 392, 404, 495, 512]) tree(x, 168, stage >= 2 && x % 2 === 0);
    for (let x = 209; x < 303; x += 8) {
      framed(x, 170, 9, 16, '#e99859');
      b(x + 2, 171, 2, 14, cream);
    }
    for (let x of [210, 300]) {
      framed(x - 1, 147, 4, 30, wood);
      framed(x - 5, 145, 12, 11, gold);
      b(x - 3, 146, 6, 7, cream);
      b(x - 7, 143, 15, 3, ink);
      b(x - 3, 140, 7, 4, ink);
    }
    for (let x of [0, 327]) {
      for (let y of [192, 200]) framed(x, y, 184, 5, '#eeab72');
      for (let i = 0; i < 12; i++) framed(x + 15 * i, 187, 5, 19, cream);
    }
    if (festive) {
      const tiles = typeof module !== 'undefined' ? require('./tiles.js') : root.VillageTiles;
      s += '<g id="festival-' + theme + '">';
      for (const [x, id] of [
        [211, [60, 78, 82, 96, 94, 93][theme]],
        [273, [65, 70, 84, 95, 99, 94][theme]],
      ]) {
        s += '<g transform="translate(' + x + ' 124) scale(1.2)">';
        for (const [a, c, w, h, col] of tiles.tile(id)) b(a, c, w, h, col);
        s += '</g>';
      }
      if (theme === 1 || theme === 4 || theme === 5) {
        for (const x of [86, 423]) {
          s += '<g class="rockets">';
          for (let j = 0; j < 16; j++) {
            const angle = (j * Math.PI) / 8;
            for (const r of [11, 15, 20])
              b(
                x + Math.cos(angle) * r,
                25 + Math.sin(angle) * r,
                2,
                2,
                [gold, white, '#ff8bca', colors23[theme]][j % 4],
              );
          }
          s += '</g>';
        }
      }
      s += '<g class="snowdrop">';
      for (let i = 0; i < 56; i++) {
        const x = (i * 73) % 512,
          y = (i * 47) % 150;
        if ((y > 45 && y < 98) || y >= 123) continue;
        b(x, y, theme === 3 ? 2 : 3, 2, theme === 3 ? white : colors23[theme]);
        if (i % 3 === 1) b(x + 1, y - 1, 1, 4, white);
      }
      s += '</g></g>';
    }
    if (home)
      s +=
        '<g id="cottage" transform="translate(255 169) scale(.46)">' +
        G.svg(A.facade(0, home.house, night, snow)) +
        '</g>';
    flowers(218, 52 + stage * 10);
    for (let i = 0; i < 4; i++) {
      const id = pet.buddies[i],
        x = 190 + i * 44;
      s += '<g id="' + id + '" transform="translate(' + x + ' 215)"><g class="pals">';
      framed(-10, -16, 20, 14, cream);
      framed(-12, -15, 24, 6, colors[i]);
      framed(-10, -5, 8, 6, white);
      framed(2, -5, 8, 6, white);
      s += pet
        .icon(id)
        .replace(
          '<svg ',
          '<svg x="-22" y="' + (i === 2 ? -49 : -41) + '" width="44" height="' + (i === 2 ? 39 : 32) + '" ',
        );
      const row = home?.look[i];
      if (row) s += '<g id="look-' + i + '">' + G.svg(G.outfit(row, i)) + '</g>';
      if (!row?.[0] && !row?.[1] && wear >= 100 && wear <= 103 && Number.isInteger(wear)) {
        framed(-9, -39, 19, 5, colors23[wear - 100]);
        star(0, -39, gold);
      }
      s += '</g></g>';
    }
    for (let i = 0; i < 28; i++) {
      const x = i * 19;
      ball(x, 232, 13, i % 3 ? leaf : '#34806a');
    }
    flowers(232, 52);
    const half = Math.max(
      85,
      Math.min(164, Math.max(Array.from(name).length * 6 + 10, source.length * 2.6 + 20)),
    );
    framed(256 - half, 8, half * 2, 31, ink, cream);
    text(256, 22, name, white, 11);
    text(256, 33, 'Lv. ' + level + '   ·   ' + source, gold, 7);
    for (const x of [247 - half, 265 + half]) star(x, 22, gold);
    for (const [i, n] of bonds.entries())
      if (n > 0) {
        for (let j = 0; j < Math.min(5, n); j++) {
          const x = 179 + i * 44 + j * 5;
          b(x, 218, 1, 2, '#ff7692');
          b(x + 2, 218, 1, 2, '#ff7692');
          b(x + 1, 219, 1, 2, white);
        }
      }
    if (layout.length) {
      const tiles = typeof module !== 'undefined' ? require('./tiles.js') : root.VillageTiles;
      const featured = Math.min(layout.length, 8);
      const rows = Math.ceil((layout.length - featured) / 16),
        height = 232 + rows * 31;
      s = s.replace('512 232"', '512 ' + height + '"').replace('height="464"', 'height="' + height * 2 + '"');
      for (let row = 0; row < rows; row++) {
        const y = 232 + row * 31;
        b(0, y, 512, 31, night ? '#25255d' : '#609456');
        b(0, y + 26, 512, 5, wood);
        b(0, y + 26, 512, 2, cream);
        for (let x = 5; x < 512; x += 29) star(x, y + 6 + (x % 13), gold);
      }
      const sorted = [...layout].sort((a, b) => a.x - b.x || a.y - b.y);
      sorted.forEach(({ i, r, x, y }, index) => {
        const pos = index - featured,
          row = Math.floor(pos / 16),
          size = Math.min(16, sorted.length - featured - row * 16);
        const left = Math.ceil(featured / 2),
          right = featured - left;
        const u =
            pos < 0
              ? index < left
                ? 77 - 19 * left + 38 * index
                : 423 - 19 * right + 38 * (index - left)
              : 256 - 16 * size + (pos % 16) * 32 + 4,
          v = pos < 0 ? 178 : 234 + row * 31;
        if (pos < 0) b(u + 1, 211, 32, 3, '#347961');
        s +=
          '<g id="decor-' +
          i +
          '" transform="translate(' +
          u +
          ' ' +
          v +
          ') scale(' +
          (pos < 0 ? 1.5 : 1) +
          ')"><title>' +
          escape(tiles.names(i, 'en')) +
          ' · ' +
          x +
          ', ' +
          y +
          '</title>';
        for (const [a, c, w, h, color] of tiles.tile(i, r)) b(a, c, w, h, color);
        s += '</g>';
      });
    }
    if (home?.field) {
      const blueprint =
        home.city?.main &&
        (typeof module !== 'undefined' ? require('./city') : root.City).unpack(home.city.main);
      const extra = (home.neighbors ? 60 : 0) + (blueprint ? 243 : 0);
      // Continue the village below the last decoration row. No exhibit obscures a placed tile.
      const art = typeof module !== 'undefined' ? require('./wild.js') : root.TrailArt;
      const h = 232 + Math.max(0, Math.ceil((layout.length - 8) / 16)) * 31;
      s = s
        .replace('512 ' + h + '"', '512 ' + (h + 39 + extra) + '"')
        .replace('height="' + h * 2 + '"', 'height="' + (h + 39 + extra) * 2 + '"');
      s += '<g id="trail-exhibits" transform="translate(0 ' + h + ')">';
      b(0, 0, 512, 39, water);
      for (let n = 0; n < 60; n++)
        b((n * 87) % 510, 4 + ((n * 33) % 35), 4 + (n % 6), 1, n % 2 ? cream : '#71e8e3');
      for (let n = 0; n < 32; n++) {
        b(n * 16, 0, 16, 3, leaf);
        b(n * 16, 3, 6 + (n % 6), 2, cream);
        if (n % 4 === 0) {
          ball(n * 16 + 6, 25, 6, '#46836a');
          ball(n * 16 + 6, 23, 5, '#98c663');
          ball(n * 16 + 6, 19, 3, '#ff93ad');
        }
      }
      const display = home.field.display;
      function sprite(j, x, y, size) {
        const id = display[j] === -1 ? [0, 144, 339][j] : display[j];
        s +=
          '<g class="pals"><g transform="translate(' +
          x +
          ' ' +
          y +
          ') scale(' +
          size +
          ')">' +
          G.svg(art.icon(id)) +
          '</g></g>';
      }
      for (let x of [15, 184, 352]) {
        framed(x, 3, 80, 27, wood);
        for (let k = 0; k < 8; k++) framed(x + 10 * k, 1, 10, 24, '#edab69', wood);
        for (let u of [x + 1, x + 72]) framed(u, 19, 7, 14, wood);
      }
      for (let n = 0; n < 17; n++) b(68 + n * 3, 19 - n, 5, 2, ink);
      b(118, 3, 1, 16, white);
      framed(116, 15, 5, 7, red);
      sprite(0, 144, 30, 1.13);
      for (let u of [198, 236, 370, 410]) framed(u, 13, 6, 18, wood);
      framed(194, 16, 52, 8, cream);
      framed(365, 16, 55, 8, cream);
      sprite(1, 219, 17, 0.94);
      sprite(2, 391, 17, 0.75);
      if (home.field.voyage) {
        const VA = typeof module !== 'undefined' ? require('./voyage-art') : root.VoyageArt;
        s +=
          '<g id="harbor-museum"><g transform="translate(308 38) scale(.51)">' +
          G.svg(VA.boat(home.field.voyage.boat)) +
          '</g><g transform="translate(473 38) scale(.4)">' +
          G.svg(VA.museum(night)) +
          '</g></g>';
      }
      for (let k = 0; k < 3; k++) {
        star(157 + k * 135, 8, gold);
        star(169 + k * 135, 29, white);
      }
      s += '</g>';
      if (home.neighbors)
        s += (typeof module !== 'undefined' ? require('./porch') : root.Porch).panorama(
          home.neighbors,
          h + 39,
          night,
          season,
        );
      if (blueprint)
        s +=
          '<g id="city-plan" transform="translate(0 ' +
          (h + 39 + (home.neighbors ? 60 : 0)) +
          ')">' +
          (typeof module !== 'undefined' ? require('./avenue') : root.Avenue).svg(
            blueprint,
            { season, time },
            -1,
            [],
            true,
          ) +
          '</g>';
    }
    return s + '</svg>';
  }
  if (typeof module !== 'undefined') module.exports = postcard;
  else root.VillagePostcard = postcard;
})(globalThis);
