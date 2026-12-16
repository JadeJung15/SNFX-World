// Paint in whole world pixels. Never touch the collider grid or the save file.
(function (root) {
  const ink = '#4d3051',
    gold = '#ffcf49',
    white = '#fffee5',
    red = '#ed466c',
    mint = '#61e5c1',
    blue = '#76ddff';
  const palettes = [
    ['#ff91b1', '#ffeae0', '#eb618b'],
    [blue, gold, '#3c92ce'],
    ['#ff8b34', gold, '#dc4325'],
    [red, mint, '#19866f'],
    [red, gold, '#ac4570'],
    ['#ff78b0', blue, '#9e5bd8'],
  ];
  const round = Math.round;
  function box(g, x, y, w, h, c) {
    g.fillStyle = c;
    g.fillRect(round(x), round(y), w, h);
  }
  function star(g, x, y, c, r = 2) {
    box(g, x - r, y, 2 * r + 1, 1, c);
    box(g, x, y - r, 1, 2 * r + 1, c);
    box(g, x - 1, y - 1, 3, 3, c);
    box(g, x, y, 1, 1, white);
  }
  function string(g, x, y, w, k, t) {
    const c = palettes[k];
    for (let u = 0; u <= w; u += 2) {
      const v = y + round(Math.sin((Math.PI * u) / w) * 8);
      box(g, x + u, v, 2, 2, ink);
      if (u % 12 === 4) {
        const lit = Math.sin(t * 2 + u + x) > 0;
        box(g, x + u - 3, v + 1, 7, 6, ink);
        box(g, x + u - 2, v + 2, 5, 4, lit ? gold : c[((u - 4) / 12) % 3]);
        box(g, x + u - 1, v + 2, 2, 2, white);
        if (lit) box(g, x + u, v + 7, 1, 2, white);
      }
    }
  }
  function plaza(g, t, scene, night, list) {
    const k = scene.theme;
    for (const [x, y, i] of [
      [469, 399, [60, 78, 80, 90, 98, 93][k]],
      [678, 399, [65, 70, 82, 96, 99, 94][k]],
      [494, 486, [62, 79, 89, 95, 92, 62][k]],
      [644, 487, [63, 72, 84, 92, 94, 79][k]],
    ]) {
      list.push({ x, y, w: 40, h: 48, paint: () => VillageTiles.paint(g, { x, y, i, r: 0 }, t, night) });
    }
    if (k === 1)
      for (const [x, y, i] of [
        [858, 383, 78],
        [945, 382, 77],
        [977, 383, 70],
        [1013, 381, 78],
        [907, 349, 79],
      ]) {
        list.push({
          x,
          y,
          w: 40,
          h: 48,
          paint: () =>
            VillageTiles.paint(
              g,
              { x, y: y + (i === 79 ? round(2 * Math.sin(t * 3)) : 0), i, r: 0 },
              t,
              night,
            ),
        });
      }
    for (const p of scene.spots) {
      const { x, y, id, i, found } = p;
      if (found && id === 6) continue;
      list.push({
        x,
        y,
        w: 42,
        h: 49,
        paint: () => {
          const hop = round(2 * Math.sin(t * 3));
          if (id === 6) {
            box(g, x - 14, y - 16, 29, 18, ink);
            box(g, x - 12, y - 14, 25, 14, '#b54636');
            box(g, x - 13, y - 21, 27, 10, ink);
            box(g, x - 11, y - 19, 23, 6, '#ff8142');
            box(g, x - 11, y - 17, 23, 2, gold);
            for (const u of [-10, 7]) box(g, x + u, y - 20, 4, 20, gold);
            box(g, x - 3, y - 13, 7, 7, white);
            box(g, x - 1, y - 11, 3, 4, ink);
          } else {
            VillageTiles.paint(g, { x, y: y + ([0, 5].includes(id) ? hop : 0), i, r: 0 }, t, night);
            if (id === 2 || id === 3) {
              box(g, x - 18, y - 39, 36, 4, ink);
              for (let u = 0; u < 6; u++) box(g, x - 18 + u * 6, y - 38, 6, 6, u % 2 ? white : red);
            }
          }
          if (!found) {
            const v = y + (id === 6 ? -31 : -46) + hop;
            star(g, x, v, ink, 6);
            star(g, x, v, gold, 5);
            star(g, x + 13, v + 6, white);
          }
        },
      });
    }
  }
  function costume(g, a, main, scene, t) {
    const k = scene.theme;
    const w = main ? scene.wear : 0;
    const [c, d] = palettes[w ? w - 100 : k];
    const b = (x, y, u, v, col) => box(g, x, y, u, v, col);
    if (w) {
      b(-8, -12, 17, 8, ink);
      b(-7, -12, 15, 7, c);
      b(-8, -12, 17, 2, white);
      b(0, -9, 2, 3, gold);
      if (w === 100) {
        for (let x = -10; x <= 10; x += 5) {
          b(x - 2, -36, 6, 5, c);
          b(x, -38, 2, 8, d);
          b(x, -34, 2, 2, gold);
        }
      } else if (w === 101) {
        b(-11, -40, 22, 6, white);
        b(-13, -36, 26, 3, '#4582c6');
        star(g, 0, -38, gold);
      } else if (w === 102) {
        b(-13, -39, 24, 6, '#b24439');
        b(-9, -42, 17, 5, c);
        b(-5, -44, 4, 3, ink);
        star(g, 7, -37, gold);
      } else {
        for (let j = 0; j < 8; j++) b(-10 + j, -35 - j, 21 - j * 2, 2, red);
        b(-12, -36, 25, 4, white);
        star(g, 0, -44, white, 3);
      }
    } else if (!main) {
      star(g, 12, -33, c, 4);
      star(g, 12, -33, d);
      if (!a.moving && !a.idleNap) {
        let y = -9 + round(2 * Math.sin(4 * t + a.x));
        b(14, y - 5, 2, 9, ink);
        b(12, y - 12, 6, 8, c);
        b(13, y - 11, 4, 5, d);
        if (k === 1 || k === 4) star(g, 15, y - 14, gold, 3);
      }
    }
    if (a.idleNap && !a.moving && a.greeting <= 0) {
      for (let j = 0; j < 2; j++) {
        const x = 15 + j * 6,
          y = -43 - j * 8 + round(2 * Math.sin(t * 2));
        b(x, y, 5, 1, white);
        b(x + 2, y + 1, 2, 2, white);
        b(x, y + 3, 5, 1, white);
      }
    }
    if (a.play > 0) {
      const x = 21,
        y = -45 + round(Math.sin(t * 7) * 4);
      b(x, y, 3, 8, ink);
      b(x, y, 6, 2, ink);
      b(x - 4, y + 6, 5, 4, c);
    }
  }
  function burst(g, x, y, r, phase, c) {
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8,
        R = r * (1 - (1 - phase) ** 3) * (i % 2 ? 0.72 : 1);
      for (let j = 0; j < 3; j++) {
        const d = R * (1 - j * 0.12),
          u = x + d * Math.cos(a),
          v = y + d * Math.sin(a) + phase * phase * 22;
        box(g, u, v, j ? 2 : 3, j ? 2 : 3, j === 0 ? white : c[i % 3]);
        if (!j && i % 4 === 0) star(g, u, v, c[i % 3], 3);
      }
    }
  }
  function air(g, x, y, t, scene, night, player) {
    const k = scene.theme,
      c = palettes[k],
      w = g.canvas.width,
      h = g.canvas.height;
    const b = (u, v, a, d, col) => box(g, x + u, y + v, a, d, col);
    const portrait = w < 390 && h > 390;
    if (scene.spots.some((p) => p.id === 7)) {
      g.globalAlpha = 0.52;
      for (let j = 0; j < 7; j++)
        for (let u = -146; u < 146; u += 3) {
          const r = 152 - 4 * j;
          if (Math.abs(u) < r)
            b(
              w / 2 + u,
              (portrait ? 244 : 168) - Math.sqrt(r * r - u * u),
              4,
              5,
              [red, '#ffa83d', gold, mint, blue, '#8885ff', '#da8bfb'][j],
            );
        }
      g.globalAlpha = 1;
    }
    if (scene.spots.some((p) => p.id === 8))
      for (let j = 0; j < 5; j++) {
        const u = ((j * 137 + t * 87) % (w + 150)) - 60,
          v = ((t * 41 + 37 * j) % (h * 0.49 + 100)) - 56;
        if (v > h * 0.42) continue;
        for (let l = 0; l < 13; l++) b(u - l * 2, v - l, 3, 1, l < 5 ? white : '#b5cfff99');
        star(g, x + u, y + v, white, 3);
      }
    if ((k === 1 || k === 4) && night) {
      for (let j = 0; j < 3; j++) {
        const p = (t * 0.36 + j * 0.37) % 1;
        if (p > 0.85) continue;
        g.globalAlpha = Math.min(1, (0.85 - p) * 3);
        burst(
          g,
          x + w * (0.25 + j * 0.25),
          y + (portrait ? Math.round(h * 0.31) : 52) + (portrait ? -32 : 37) * (j % 2),
          Math.min(66, w * 0.17),
          p,
          [c[j], gold, '#ff97bb'],
        );
        g.globalAlpha = 1;
      }
    }
    if (k !== 1)
      for (let j = 0; j < 36; j++) {
        const u = ((j * 97 + t * (k === 3 ? 7 : 16)) % (w + 40)) - 20 + 9 * Math.sin(t + j),
          v = ((j * 63 + t * (11 + (j % 9))) % (h + 10)) - 4;
        if (k === 3) {
          if (j % 4 === 0) star(g, x + u, y + v, white);
          else b(u, v, 2, 2, white);
        } else {
          b(u, v, 4, 2, c[j % 3]);
          b(u + round(Math.sin(j + t) * 2), v - 2, 3, 3, j % 2 ? c[0] : c[1]);
          if (k === 2) b(u + 3, v - 3, 1, 3, ink);
        }
      }
    if (scene.stampTime > 0) {
      const f = 1 - scene.stampTime / 2.6;
      for (let i = 0; i < 15; i++)
        star(
          g,
          player.x + Math.sin(i * 2.4) * (24 + f * 55),
          player.y - 15 - 65 * f + Math.cos(i * 2.4) * 24,
          [gold, white, c[0]][i % 3],
          3,
        );
    }
  }
  function house(g, a, t, scene) {
    string(g, Math.round(a.x - a.w / 2), a.y - 65, a.w, scene.theme, t);
  }
  root.VillageParade = { plaza, costume, air, house };
})(globalThis);
