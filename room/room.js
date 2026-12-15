// SNFX-Room · the same scene is used by the editor, the world map and the README.
(function (root) {
  'use strict';
  const pet = typeof module !== 'undefined' ? require('../pet/pet.js') : root.Pet;
  const { art, random, at, companion, paw, heart, berry, motion, sprite } = pet.studio;
  const themes = {
    lavender: ['ebdefe', 'd9c5f9', 'b49ae7', '8263cc', '604498', 'fff8f5', 'ffc3df', 'f480b2'],
    rose: ['ffe1e0', 'ffcdcf', 'fa9ebe', 'eb6699', 'ad4b79', 'fff6e7', 'f4c9f7', 'ad85ea'],
    mint: ['d4f7ea', 'b5eadf', '67cfc7', '3d9eaa', '346888', 'fffbe8', 'ffdaab', 'f48b7c'],
    midnight: ['5b547e', '4f486f', '8c84cc', '56529d', '353764', 'e2e1fa', 'e6b6ed', 'bb79bd'],
  };
  const skies = {
    dawn: ['8ea2f8', 'ffadd4', 'ffe298', 'cf89b2', '985e9b', '734b87'],
    day: ['65bbfc', '97e3ff', 'ffefd7', '85bced', '6895ca', '4966a5'],
    sunset: ['755ddb', 'ff87a7', 'ffda8b', 'cc7096', 'a05798', '633d81'],
    night: ['1a1a4c', '414396', 'b47bcd', '5a51a1', '393a7a', '292853'],
  };
  const gifts = [1, 5, 10, 20, 30, 50];
  const period = (h) => (h < 5 || h >= 20 ? 'night' : h < 8 ? 'dawn' : h < 17 ? 'day' : 'sunset');
  const choose = (v, arr, d) => (arr.includes(v) ? v : d);
  const normalize = (p = {}, h = new Date().getHours()) => ({
    time: choose(p.time, Object.keys(skies), period(h)),
    theme: choose(p.theme, Object.keys(themes), 'lavender'),
    weather: choose(p.weather, ['clear', 'rain', 'snow'], 'clear'),
    action: choose(p.action, ['code', 'rest', 'listen'], 'code'),
    pet: choose(p.pet, pet.buddies, 'fox'),
    total: Number.isSafeInteger(p.total) && p.total >= 0 ? p.total : 0,
    animated: p.animated !== false,
  });
  const css = `<style>@media (prefers-reduced-motion:no-preference){
    .rain{animation:rain .85s steps(17) infinite}.snow{animation:snow 5s steps(30) infinite}
    .typing{animation:type .48s steps(2) infinite alternate}.tap{animation:type .48s steps(2) infinite alternate-reverse}
    .cursor{animation:care 1.1s steps(2) infinite}.steam{animation:vapor 2.8s steps(6) infinite}
    .tune{animation:notes 2.4s steps(8) infinite}.groove{animation:spin 2.1s steps(12) infinite;transform-origin:0 0}
    .bounce{animation:type .68s steps(2) infinite alternate}
    }@keyframes rain{to{transform:translate(-5px,17px)}}@keyframes snow{to{transform:translate(4px,25px)}}
    @keyframes type{to{transform:translateY(2px)}}@keyframes care{50%{opacity:0}}
    @keyframes vapor{from{opacity:0}40%{opacity:1}to{transform:translate(2px,-6px);opacity:0}}
    @keyframes notes{0%{opacity:0}30%,70%{opacity:1}100%{transform:translate(5px,-10px);opacity:0}}
    @keyframes spin{to{transform:rotate(360deg)}}</style>`;
  function scene(settings = {}, hour, minute) {
    const now = new Date();
    const live = settings.time === 'auto';
    if (hour === undefined) {
      hour = now.getHours();
      minute = now.getMinutes();
    }
    const { pet: key, theme, time, weather, total, action, animated } = normalize(settings, hour);
    const [wall, wall2, accent, main, shade, white, soft, bright] = themes[theme];
    const [sky, cloud, horizon, far, mid, near] = skies[time];
    const night = time === 'night',
      dark = theme === 'midnight',
      sleep = action === 'rest',
      music = action === 'listen';
    const unlocked = gifts.map((n) => total >= n);
    const p = art(),
      { add, rect: r, path: d, svg } = p,
      rand = random(450),
      pick = (n) => Math.floor(rand() * n);
    const ink = '422b52',
      wood = 'ce7d72',
      oak = 'f0a675',
      rim = 'ffdd9f',
      cream = 'fff5cf',
      pink = 'ff8794',
      gold = 'ffbf55';
    const box = (x, y, w, h, c, b = ink) => {
      r(x, y, w, h, b);
      r(x + 1, y + 1, w - 2, h - 2, c);
    };
    function edge(x, y, w, h, c, k = 2) {
      r(x + k, y, w - 2 * k, h, c);
      r(x, y + k, w, h - 2 * k, c);
    }
    function round(x, y, w, h, c) {
      edge(x, y, w, h, ink);
      edge(x + 1, y + 1, w - 2, h - 2, c, 1);
    }
    function dot(x, y, size, c) {
      let shape = '';
      for (let j = -size; j <= size; j++) {
        let a = Math.round(Math.sqrt(size * size - j * j));
        shape += 'M' + (x - a) + ' ' + (y + j) + 'h' + (a * 2 + 1) + 'v1h-' + (a * 2 + 1) + 'Z';
      }
      d(shape, c);
    }
    function light(x, y, w, h = w) {
      add('<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + h + '" fill="url(#warm)"/>');
    }
    function sparkle(x, y, c = cream) {
      r(x - 2, y, 5, 1, c);
      r(x, y - 2, 1, 5, c);
    }
    const leaf = sprite(['..gggg', '.glggs', 'glgggs', 'ggggs.', 'ggss..', 'ss....'], {
      g: '59b797',
      s: '37746e',
      l: 'aeea91',
    });
    const flower = sprite(['..pp..', '.pppp.', 'ppyypp', 'ppyypp', '.pppp.', '..pp..'], { p: pink, y: cream });
    const note = sprite(['..#####', '..#...#', '..#...#', '..#..##', '.##.###', '###..#.', '.#.....'], {
      '#': bright,
    });
    function vine(x, y, len) {
      for (let j = 0; j < len; j += 4) {
        r(x, y + j, 1, 5, '3f676a');
        add(at(leaf, x - (j % 8 ? 5 : 0), y + j, 1));
      }
      if (len > 20) add(at(flower, x - 2, y + len - 2));
    }
    function pot(x, y, k = 1) {
      p.start(x, y, k);
      r(-1, -17, 2, 10, '37746e');
      add(at(leaf, 0, -17));
      add(at(leaf, 0, -12));
      add('<g transform="scale(-1 1)">' + at(leaf, 0, -15) + at(leaf, 0, -10) + '</g>');
      box(-5, -7, 11, 7, bright);
      box(-6, -9, 13, 4, soft);
      r(-3, -4, 2, 3, white);
      r(2, -4, 2, 3, shade);
      p.end();
    }
    function plank(x, y, w) {
      box(x, y, w, 6, wood);
      r(x + 1, y + 1, w - 2, 2, rim);
      r(x + 3, y + 6, w - 6, 2, shade, 0.36);
    }
    function books(x, y, n) {
      for (let j = 0; j < n; j++) {
        let h = 9 + pick(7),
          w = 4 + pick(3);
        box(x, y - h, w, h, [main, bright, '53bba9', gold, soft][j % 5]);
        r(x + 1, y - h + 3, w - 2, 1, white);
        r(x + 1, y - 3, w - 2, 1, rim);
        x += w - 1;
      }
    }
    add(
      '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="680" viewBox="0 0 320 170" role="img" shape-rendering="crispEdges"><title>SNFX-Room · ' +
        key +
        ' · ' +
        action +
        ' · ' +
        time +
        ' · ' +
        weather +
        ' · ' +
        total +
        ' public commits</title>',
    );
    if (animated) add(motion + css);
    add(
      `<defs><linearGradient id="outside" x2="0" y2="1"><stop stop-color="#${sky}"/><stop offset=".56" stop-color="#${cloud}"/><stop offset="1" stop-color="#${horizon}"/></linearGradient><radialGradient id="warm"><stop stop-color="#fff6a1" stop-opacity=".68"/><stop offset="1" stop-color="#ffb485" stop-opacity="0"/></radialGradient><clipPath id="glass"><rect x="23" y="18" width="104" height="74"/></clipPath></defs>`,
    );
    // Wallpaper and maple floorboards
    r(0, 0, 320, 170, wall);
    for (let x = 1; x < 320; x += 8) r(x, 0, 2, 121, wall2, 0.65);
    for (let y = 5; y < 120; y += 12)
      for (let x = y % 8 === 5 ? 3 : 11; x < 320; x += 16) r(x, y, 2, 2, accent, 0.42);
    r(0, 0, 320, 4, shade);
    r(0, 4, 320, 3, accent);
    r(0, 7, 320, 1, white);
    r(0, 112, 320, 8, shade);
    r(0, 113, 320, 4, accent);
    r(0, 114, 320, 1, white);
    for (let y = 120; y < 170; y += 9) {
      r(0, y, 320, 9, dark ? '846083' : 'e3a08e');
      r(0, y, 320, 1, dark ? '594260' : 'b17071');
      r(0, y + 1, 320, 1, dark ? 'ac7991' : 'ffc395');
      for (let x = pick(50); x < 320; x += 52) r(x, y, 1, 9, dark ? '594260' : 'b17071');
      for (let i = 0; i < 13; i++) r(pick(320), y + 3 + pick(5), 2 + pick(9), 1, cream, 0.19);
    }
    if (night) r(0, 0, 320, 170, '28205b', 0.28);
    // Deep window, city and changing weather.
    box(18, 13, 115, 84, shade);
    box(20, 15, 111, 80, white);
    add('<g clip-path="url(#glass)"><rect x="23" y="18" width="104" height="74" fill="url(#outside)"/>');
    if (weather === 'rain') r(23, 18, 104, 74, '495588', 0.28);
    for (let j = 0; j < 48; j++) r(23 + pick(104), 18 + pick(41), 1, 1, cream, night ? 0.9 : 0.44);
    if (night) {
      light(97, 35, 19);
      dot(97, 35, 8, cream);
      dot(101, 32, 7, sky);
      sparkle(48, 32);
      sparkle(84, 26);
      sparkle(114, 47);
    } else {
      light(96, 40, 24);
      dot(96, 40, 9, cream);
    }
    for (let j = 0; j < 8; j++) {
      const x = 20 + pick(86),
        y = 23 + pick(32);
      r(x, y, 18, 2, 'ffefdc', 0.32);
      r(x + 6, y - 2, 9, 2, 'ffefdc', 0.32);
      r(x + 8, y - 3, 4, 1, 'ffefdc', 0.32);
    }
    for (const [layer, top, col] of [
      [0, 53, far],
      [1, 60, mid],
      [2, 71, near],
    ]) {
      let x = 20;
      while (x < 128) {
        let w = 7 + pick(8),
          y = top + pick(14);
        r(x, y, w, 94 - y, col);
        if (pick(2)) {
          r(x + 2, y - 3, w - 5, 3, col);
          r(x + 4, y - 6, 1, 5, col);
        }
        for (let i = x + 2; i < x + w - 1; i += 4)
          for (let j = y + 3; j < 90; j += 5)
            if (pick(3)) r(i, j, 2, 2, pick(4) ? cream : 'ffaba6', night ? 0.95 : 0.47);
        x += w + 1;
      }
    }
    if (weather !== 'clear') {
      const snow = weather === 'snow',
        step = snow ? 25 : 17;
      add('<g class="' + weather + '">');
      for (let j = 0; j < 19; j++) {
        const x = 20 + pick(111),
          y = pick(step);
        for (let k = -1; k < 6; k++) {
          const yy = 12 + y + k * step;
          if (snow) r(x, yy, j % 3 ? 1 : 2, j % 3 ? 1 : 2, 'ffffff', 0.96);
          else {
            r(x, yy, 1, 3, 'ecfbff', 0.6);
            r(x - 1, yy + 3, 1, 3, 'ecfbff', 0.46);
          }
        }
      }
      p.end();
    }
    d('M24 61L64 18H71L24 69ZM25 74L77 18H80L25 78Z', 'ffffff', 0.12);
    p.end();
    box(72, 16, 5, 77, white);
    box(21, 50, 109, 4, white);
    plank(12, 92, 126);
    for (const flip of [false, true]) {
      if (flip) add('<g transform="translate(150 0) scale(-1 1)">');
      d('M11 12H46V21H43V31H40V39H37V48H34V58H31V69H34V80H38V90H42V103H10Z', ink);
      d('M12 13H44V21H41V31H38V39H35V48H32V58H29V69H32V80H36V90H40V101H12Z', accent);
      d('M13 14H21V40H19V86H22V100H13ZM28 14H35V29H32V41H29V52H26V38H28Z', main);
      d('M22 14H25V41H23V60H21V41H22ZM35 14H41V22H38V30H35Z', white, 0.8);
      box(10, 60, 23, 5, gold);
      add(at(heart, 24, 59));
      if (flip) p.end();
    }
    plank(7, 9, 136);
    if (unlocked[0]) pot(42, 92, 1.12);
    if (unlocked[1]) {
      books(87, 92, 5);
      add(at(berry, 103, 72, 0.82));
    }
    // Reading nook, quilt and pillow
    edge(3, 135, 111, 23, shade, 6);
    edge(5, 137, 107, 19, soft, 5);
    for (let x = 13; x < 108; x += 9) r(x, 152, 4, 1, bright);
    round(7, 92, 14, 55, wood);
    r(9, 96, 4, 42, oak);
    dot(14, 93, 6, ink);
    dot(14, 93, 4, rim);
    round(14, 111, 89, 31, wood);
    round(14, 108, 91, 25, cream);
    r(17, 123, 85, 8, soft);
    r(17, 125, 85, 3, white);
    round(17, 100, 39, 20, white);
    edge(21, 104, 30, 6, 'ffffff', 2);
    edge(21, 115, 27, 3, soft, 1);
    round(47, 106, 58, 31, main);
    edge(49, 108, 54, 22, accent, 2);
    r(49, 109, 54, 3, white, 0.52);
    r(53, 106, 5, 29, white);
    r(58, 107, 2, 28, soft);
    for (let x = 65; x < 100; x += 13) {
      sparkle(x, 116);
      sparkle(x + 5, 126);
    }
    round(96, 105, 12, 43, wood);
    r(98, 110, 3, 34, oak);
    dot(101, 106, 5, ink);
    dot(101, 106, 3, rim);
    if (sleep) add(at(companion('sleep', main, 3, key), 53, 67, 1.35));
    if (!sleep && unlocked[3]) {
      round(24, 102, 20, 16, bright);
      add(at(heart, 28, 105, 1.45));
    }
    // Wall shelves and hanging garland
    plank(241, 36, 73);
    books(247, 36, 5);
    pot(301, 36, 1.17);
    if (unlocked[2]) {
      round(275, 20, 16, 16, white);
      r(277, 22, 12, 12, soft);
      add(at(berry, 278, 23));
      vine(311, 38, 24);
    }
    if (unlocked[4]) {
      plank(260, 63, 35);
      books(266, 63, 3);
      pot(286, 63, 0.81);
    }
    if (unlocked[5]) {
      round(148, 22, 24, 24, oak);
      box(150, 24, 20, 20, soft);
      add(at(heart, 153, 28, 1.8));
    }
    for (let j = 0; j < 174; j++) {
      const x = 146 + j,
        y = 8 + Math.round(9 * Math.abs(Math.sin(j / 27)));
      r(x, y, 1, 1, ink);
      if (j % 13 === 5) {
        r(x, y + 1, 1, 3, ink);
        light(x, y + 5, 7);
        edge(x - 1, y + 3, 3, 5, cream, 1);
      }
    }
    // Large wall clock
    dot(208, 35, 16, ink);
    dot(208, 35, 15, main);
    dot(208, 35, 13, white);
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6;
      r(208 + Math.round(Math.cos(a) * 11), 35 + Math.round(Math.sin(a) * 11), 1, 1, shade);
    }
    const mins = live && Number.isFinite(minute) ? minute : 0;
    const hand = live ? hour + mins / 60 : { dawn: 6, day: 11, sunset: 18, night: 22 }[time];
    for (let j = 0; j <= 7; j++)
      r(
        208 + Math.round(Math.sin((hand * Math.PI) / 6) * j),
        35 - Math.round(Math.cos((hand * Math.PI) / 6) * j),
        1,
        1,
        ink,
      );
    for (let j = 0; j <= 9; j++)
      r(
        208 + Math.round(Math.sin((mins * Math.PI) / 30) * j),
        35 - Math.round(Math.cos((mins * Math.PI) / 30) * j),
        1,
        1,
        ink,
      );
    dot(208, 35, 1, bright);
    // Turntable and record cabinet
    edge(251, 133, 68, 9, shade, 3);
    box(256, 96, 58, 42, wood);
    box(260, 105, 50, 28, ink);
    books(261, 132, 5);
    box(285, 109, 23, 23, soft);
    dot(296, 120, 9, ink);
    dot(296, 120, 7, shade);
    dot(296, 120, 3, gold);
    plank(253, 97, 64);
    round(257, 77, 55, 20, accent);
    box(264, 80, 38, 14, shade);
    for (let j = 0; j < 6; j++) {
      r(268 + j * 6, 81, 2, 12, main);
      r(269 + j * 6, 82, 1, 10, soft);
    }
    round(255, 87, 57, 11, bright);
    r(257, 89, 53, 3, soft);
    r(298, 93, 5, 2, cream);
    r(305, 93, 3, 2, ink);
    edge(259, 84, 31, 7, ink, 2);
    edge(262, 85, 25, 3, '75628f', 1);
    edge(271, 85, 7, 4, gold, 1);
    r(297, 80, 3, 9, ink);
    r(286, 81, 12, 2, white);
    r(286, 81, 2, 6, white);
    if (music) {
      for (const [x, y] of [
        [252, 76],
        [302, 72],
        [265, 73],
      ])
        add(at(note, x, y, 1.2, 'tune'));
      p.start(296, 120, 1, 'groove');
      r(-1, -7, 3, 2, white);
      r(-1, 6, 3, 2, white);
      p.end(2);
    }
    if (unlocked[1]) {
      pot(307, 159, 1.62);
      vine(316, 0, 38);
    }
    // Rug and chair
    edge(103, 137, 158, 29, shade, 10);
    edge(105, 139, 154, 25, accent, 9);
    edge(111, 142, 142, 19, white, 8);
    edge(115, 144, 134, 15, soft, 6);
    for (let i = 126; i < 246; i += 12) r(i, 150, 5, 2, white);
    round(147, 68, 50, 61, shade);
    round(150, 70, 44, 56, accent);
    round(145, 126, 55, 9, main);
    box(168, 135, 7, 13, ink);
    round(150, 145, 42, 5, ink);
    dot(154, 150, 3, ink);
    dot(187, 150, 3, ink);
    // Desk lamp, writing desk and laptop
    box(117, 112, 12, 40, wood);
    r(119, 118, 4, 32, oak);
    box(218, 112, 26, 40, wood);
    for (let j = 0; j < 3; j++) {
      box(220, 118 + j * 10, 22, 10, oak);
      r(228, 121 + j * 10, 6, 2, ink);
    }
    if (!sleep) {
      const pose = music ? 'love' : 'play';
      add(at(companion(pose, main, 3, key), 169, 55, 1.54, music ? 'bounce' : ''));
      if (music) {
        for (let j = 0; j < 12; j++) r(148 + j * 4, 50 + Math.floor((j - 5.5) ** 2 * 0.46), 5, 4, ink);
        for (const x of [133, 193]) {
          round(x, 68, 13, 18, main);
          round(x + 3, 71, 7, 11, soft);
        }
        add(at(note, 136, 55, 1.2, 'tune'));
        add(at(note, 202, 55, 1.2, 'tune'));
      }
    }
    plank(111, 112, 139);
    r(112, 108, 137, 5, rim);
    r(112, 111, 137, 2, oak);
    r(111, 108, 139, 1, ink);
    r(122, 78, 3, 29, ink);
    r(124, 79, 2, 27, gold);
    round(115, 104, 18, 5, shade);
    d('M112 82V78H115V72H117V67H130V72H132V78H135V82Z', ink);
    d('M113 80V78H116V72H118V68H129V72H131V78H134V80Z', gold);
    r(119, 68, 4, 12, cream);
    if (!sleep) {
      light(124, 83, 26);
      r(115, 81, 17, 2, cream);
    }
    round(196, 81, 48, 29, ink);
    round(197, 82, 46, 26, '53437b');
    box(200, 85, 40, 20, '302851');
    r(201, 86, 38, 3, '7161a0');
    r(202, 87, 2, 1, pink);
    r(205, 87, 2, 1, gold);
    r(208, 87, 2, 1, '75efbb');
    if (sleep) {
      add(at(heart, 216, 93));
    } else if (music) {
      for (let j = 0; j < 10; j++) {
        let h = 3 + pick(10);
        p.start(204 + j * 3, 103, 1, j % 2 ? 'tap' : 'typing');
        r(0, -h, 2, h - 1, j % 3 ? soft : gold);
        p.end(2);
      }
    } else {
      for (let j = 0; j < 5; j++) {
        let x = 204 + (j === 0 || j === 4 ? 0 : 4),
          y = 91 + j * 3;
        r(x, y, 6, 1, 'ff85bd');
        r(x + 8, y, 8 + j, 1, j % 2 ? '81efcf' : 'ffdf81');
        if (j < 4) r(x + 19 + j, y, 5, 1, 'bbb3ff');
        else add(at(sprite(['xx', 'xx']), x + 22, y - 1, 1, 'cursor'));
      }
    }
    round(192, 108, 56, 5, soft);
    r(213, 109, 13, 1, shade);
    round(141, 105, 49, 7, soft);
    for (let y = 106; y < 111; y += 2) for (let x = 144; x < 188; x += 4) r(x, y, 3, 1, shade);
    if (!sleep && !music) {
      add(at(paw, 150, 98, 1.36, 'typing'));
      add(at(paw, 173, 98, 1.36, 'tap'));
    }
    if (unlocked[0]) {
      round(130, 100, 7, 8, white);
      round(119, 97, 14, 13, soft);
      r(122, 98, 8, 2, wood);
      add(at(heart, 122, 101, 0.82));
      add(at(sprite(['..w', '.w.', 'w..', '.w.', '..w', '.w.']), 125, 89, 1, 'steam'));
    }
    if (unlocked[2]) {
      vine(4, 0, 45);
      vine(10, 0, 21);
    }
    if (unlocked[3]) {
      add(at(berry, 84, 143, 1.58));
      add(at(berry, 73, 150, 1.14));
    }
    if (unlocked[4]) {
      round(256, 145, 30, 12, ink);
      round(258, 141, 30, 12, main);
      r(261, 145, 20, 3, white);
      round(260, 134, 25, 10, bright);
      r(262, 137, 18, 3, cream);
    }
    if (unlocked[5]) {
      light(231, 34, 9);
      sparkle(231, 34);
      light(56, 93, 9);
      sparkle(56, 93);
    }
    add('</svg>');
    return svg();
  }
  const api = { scene, period, normalize, gifts, themes, skies };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Room = api;
})(globalThis);
