// One shared plan drives painting, collision tests, the map, and walking directions.
(function (root) {
  'use strict';
  const west = 1728,
    W = 2 * west,
    H = 864;
  const home = { x: 552, y: 456 };
  const friends = ['fox', 'cat', 'rabbit', 'puppy'];
  const seasons = ['spring', 'summer', 'autumn', 'winter'],
    times = ['day', 'sunset', 'night'],
    skies = ['clear', 'rain', 'snow'];
  const places = [
    ['Profile', 382, 302, 140, 112],
    ['Pet', 168, 396, 132, 108],
    ['Room', 536, 142, 136, 101],
    ['Garden', 396, 619, 152, 108],
    ['Aquarium', 961, 218, 174, 121],
    ['Cafe', 682, 304, 133, 107],
    ['Train', 643, 708, 172, 117],
    ['Sky', 189, 160, 149, 113],
    ['Farm', 948, 608, 152, 116],
  ].map(([name, x, y, w, h]) => ({ name, key: name.toLowerCase(), x, y, w, h, door: { x, y: y + 22 } }));
  const street = [
    [1312, 207],
    [1552, 207],
    [1312, 427],
    [1552, 427],
    [1312, 652],
    [1552, 652],
  ].map(([x, y], shop) => ({ shop, x, y, w: 150, h: 122, door: { x, y: y + 29 } }));
  const piers = [
    { x: 155, y: 585, w: 150, h: 90, door: { x: 235, y: 580 }, exp: 1 },
    { x: 940, y: 369, w: 146, h: 99, door: { x: 940, y: 402 }, exp: 2 },
  ];
  const trails = [
    [737, 197],
    [140, 655],
    [1634, 681],
    [1432, 430],
  ].map(([x, y], j) => ({ x, y: y - 15, w: 36, h: 24, shop: 6 + j, door: { x, y } }));
  const roads = [
    [1160, 432, 1432, 432],
    [1432, 236, 1432, 681],
    ...[236, 456, 681].map((y) => [1220, y, 1640, y]),
    [180, 200, 548, 200],
    [188, 182, 188, 430],
    [536, 166, 536, 360],
    [536, 200, 850, 200],
    [850, 200, 850, 246],
    [850, 246, 966, 246],
    [381, 298, 381, 429],
    [682, 305, 682, 431],
    [132, 432, 984, 432],
    [956, 240, 956, 432],
    [396, 434, 396, 490],
    [294, 488, 396, 488],
    [294, 488, 294, 656],
    [294, 652, 570, 652],
    [566, 440, 566, 732],
    [560, 734, 1014, 734],
    [704, 431, 704, 549],
    [704, 543, 852, 543],
    [850, 543, 850, 647],
    [850, 648, 950, 648],
    [950, 627, 950, 735],
    [564, 543, 713, 543],
    [645, 732, 645, 752],
    [986, 430, 986, 490],
    [374, 341, 536, 341],
    [608, 340, 682, 340],
  ];
  const blocks = [],
    water = [],
    trees = [],
    fences = [],
    lamps = [],
    benches = [];
  function block(x, y, w, h, type) {
    blocks.push({ x, y, w, h, type });
  }
  function lake(x, y, w, h) {
    water.push({ x, y, w, h });
    block(x, y, w, h, 'water');
  }
  const bridges = [200, 432, 543, 734];
  let edge = 0;
  for (const y of bridges) {
    lake(765, edge, 60, y - 24 - edge);
    edge = y + 24;
  }
  lake(765, edge, 60, H - edge);
  for (const y of bridges) for (const j of [-1, 1]) block(756, y + j * 23 - 2, 78, 4, 'fence');
  for (const r of [
    [825, 291, 231, 74],
    [878, 277, 141, 15],
    [846, 365, 187, 16],
    [743, 324, 22, 62],
    [725, 338, 18, 37],
    [756, 14, 9, 121],
    [825, 21, 17, 100],
    [735, 592, 30, 73],
    [825, 592, 10, 73],
    [79, 530, 142, 82],
    [101, 518, 102, 12],
    [93, 612, 101, 17],
  ])
    lake(...r);
  for (const a of [...places, ...street]) block(a.x - a.w / 2, a.y - a.h * 0.63, a.w, a.h * 0.63, 'building');
  block(533, 367, 86, 42, 'fountain');
  block(544, 357, 64, 61, 'fountain');
  block(16, 763, W - 32, 90, 'track');
  const beds = [
    ...[275, 502, 722].flatMap((y) => [1228, 1349, 1468, 1589].map((x) => [x, y, 52, 15])),
    [452, 384, 38, 22],
    [658, 384, 38, 22],
    [471, 469, 44, 20],
    [627, 469, 44, 20],
    [319, 320, 31, 15],
    [712, 318, 26, 15],
    [312, 566, 15, 57],
    [468, 567, 24, 59],
    [1033, 539, 45, 78],
    [855, 493, 77, 23],
    [89, 194, 50, 17],
    [229, 191, 40, 16],
  ];
  for (const b of beds) block(...b, 'flowers');
  for (const row of [
    [1224, 296, 62],
    [1344, 296, 62],
    [1462, 296, 62],
    [1584, 296, 62],
    [1224, 523, 62],
    [1344, 523, 62],
    [1462, 523, 62],
    [1584, 523, 62],
    [415, 260, 76],
    [255, 254, 40],
    [36, 458, 134],
    [474, 634, 55],
    [338, 679, 155],
    [866, 383, 124],
    [850, 687, 68],
    [1000, 687, 96],
    [1070, 419, 44],
    [36, 288, 47],
    [324, 90, 99],
    [844, 132, 29],
    [240, 714, 151],
    [612, 172, 92],
    [97, 640, 93],
    [633, 505, 45],
    [1019, 101, 56],
  ]) {
    fences.push(row);
    block(row[0], row[1] - 7, row[2], 8, 'fence');
  }
  for (const pos of [
    [1216, 219],
    [1630, 219],
    [1216, 474],
    [1644, 474],
    [1216, 662],
    [1644, 662],
    [1404, 389],
    [1458, 607],
    [442, 411],
    [708, 412],
    [471, 458],
    [682, 456],
    [316, 348],
    [601, 200],
    [495, 184],
    [89, 425],
    [242, 421],
    [883, 252],
    [1046, 250],
    [337, 649],
    [481, 652],
    [845, 456],
    [863, 671],
    [1024, 638],
    [522, 702],
    [733, 713],
    [103, 170],
    [274, 171],
    [750, 176],
    [840, 176],
    [750, 518],
    [839, 518],
  ]) {
    lamps.push(pos);
    block(pos[0] - 5, pos[1] - 5, 10, 6, 'lamp');
  }
  for (const pos of [
    [1312, 292],
    [1552, 292],
    [1312, 519],
    [1552, 519],
    [476, 362],
    [655, 365],
    [144, 500],
    [875, 407],
    [652, 484],
    [513, 599],
    [1050, 305],
    [222, 221],
    [461, 222],
  ]) {
    benches.push(pos);
    block(pos[0] - 17, pos[1] - 8, 34, 10, 'bench');
  }
  block(1033, 487, 62, 39, 'mill');
  function tree(x, y, k = 1) {
    trees.push([x, y, k]);
    block(x - 12 * k, y - 13 * k, 24 * k, 15 * k, 'tree');
  }
  for (let x = 18; x < W; x += 38) {
    if (x < 745 || x > 854) tree(x, 35 + (x % 19), 1.18);
  }
  for (let y = 73; y < 758; y += 38) {
    tree(17, y, 1.1);
    tree(W - 16, y + 7, 1.15);
    if (Math.abs(y - 425) > 39) tree(1136, y + 7, 1.15);
    if (y % 76 === 35 && Math.abs(y - 425) > 49) {
      tree(1180, y, 1.15);
      tree(1670, y, 1.2);
    }
  }
  for (const [x, y, k] of [
    [1214, 120, 1.05],
    [1402, 152, 0.95],
    [1461, 140, 1.12],
    [1656, 121, 1.1],
    [1216, 343],
    [1645, 357],
    [1201, 598],
    [1652, 619],
    [1401, 740],
    [1485, 744],
    [60, 129, 1.3],
    [87, 148],
    [295, 119, 1.2],
    [330, 110],
    [441, 154, 1.22],
    [633, 127, 1.28],
    [700, 115],
    [735, 144],
    [847, 173],
    [1081, 145],
    [1104, 187],
    [1093, 245, 1.2],
    [1107, 356],
    [1081, 379],
    [1071, 449, 1.17],
    [71, 358],
    [253, 348],
    [276, 388, 1.22],
    [305, 295],
    [466, 299, 1.25],
    [608, 287, 1.12],
    [710, 365, 0.78],
    [93, 495],
    [210, 493, 1.15],
    [245, 531],
    [62, 599],
    [235, 625, 1.2],
    [90, 713],
    [164, 685],
    [203, 704],
    [439, 729],
    [506, 700],
    [334, 483, 1.12],
    [480, 531, 0.86],
    [523, 547, 1.1],
    [610, 532],
    [725, 608, 0.96],
    [489, 730, 0.9],
    [889, 461],
    [997, 455, 1.18],
    [1089, 630],
    [1063, 674],
    [1021, 713],
    [305, 165],
    [229, 254],
    [728, 483, 0.93],
    [88, 219],
    [40, 416],
    [495, 407, 0.81],
    [421, 483, 0.85],
    [617, 154],
    [375, 132],
    [652, 155],
    [881, 101],
  ])
    tree(x, y, k);
  // Two connected halves keep the original map scale. Paths between parcels are permanent easements.
  const districts = Array.from({ length: 6 }, (_, j) => ({
    x: west + Math.floor(j / 2) * 576,
    y: (j % 2) * 368,
    j,
  }));
  const plots = Array.from({ length: 48 }, (_, lot) => {
    const region = Math.floor(lot / 8),
      base = districts[region],
      x = base.x + 72 + 144 * (lot % 4),
      y = base.y + 136 + (lot % 8 >= 4 ? 166 : 0);
    return { lot, region, x, y, w: 104, h: 96, door: { x, y: y + 30 } };
  });
  for (const a of plots) {
    block(a.x - 44, a.y - 56, 88, 57, 'parcel');
    for (const k of [-1, 1]) block(a.x + k * 49 - 7, a.y - 22, 14, 27, 'garden');
  }
  for (const { x, y } of districts) {
    for (const [offset, height] of [
      [7, 138],
      [194, 119],
      [358, 8],
    ])
      block(x + 271, y + offset, 34, height, 'brook');
    for (const dx of [8, 144, 432, 562])
      for (const dy of [79, 250]) block(x + dx - 10, y + dy - 13, 20, 15, 'grove');
  }
  // Projects unlock a second crossing. Keep the main road connected even in an empty save.
  let crossing = 0;
  const latest = [];
  function setCrossings(mask) {
    if (mask !== crossing) {
      crossing = mask;
      decorate(latest);
    }
  }
  function reachable(plot) {
    const district = districts[plot.region];
    // The plot doorstep joins the through road at exactly y+30.
    const start = { x: district.x + 32, y: district.y + 332 };
    const path = route(start, plot.door);
    return free(plot.door.x, plot.door.y) && path.length > 0 && distance(path.at(-1), plot.door) < 1;
  }
  const grid = new Uint8Array(W * H);
  // Inflate every footprint by the radius of the player's feet.
  for (const b of blocks) {
    const x = Math.max(0, Math.floor(b.x - 6)),
      end = Math.min(W, Math.ceil(b.x + b.w + 6));
    for (let y = Math.max(0, Math.floor(b.y - 4)); y < Math.min(H, Math.ceil(b.y + b.h + 4)); y++)
      grid.fill(1, y * W + x, y * W + end);
  }
  const fixed = blocks.length,
    terrain = grid.slice();
  const fixedFree = (x, y) => x >= 26 && x < W - 26 && y >= 48 && y < 758 && !terrain[y * W + x];
  // Keep the original grid stable for preview checks, including moves and undo.
  function decorate(footprints) {
    if (footprints !== latest) latest.splice(0, latest.length, ...footprints);
    blocks.length = fixed;
    grid.set(terrain);
    const missing = districts
      .filter((a) => !(crossing & (1 << a.j)))
      .map((a) => ({ x: a.x + 271, y: a.y + 144, w: 34, h: 51 }));
    for (const { x, y, w, h } of [...footprints, ...missing]) {
      blocks.push({ x, y, w, h, type: 'decor' });
      for (let row = y - 4; row < y + h + 4; row++) grid.fill(1, row * W + x - 6, row * W + x + w + 6);
    }
  }
  decorate([]);
  function free(x, y) {
    return x >= 26 && x < W - 26 && y >= 48 && y < 758 && !grid[Math.round(y) * W + Math.round(x)];
  }
  const distance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
  function clear(a, b) {
    if (!free(b.x, b.y)) return false;
    // Slab intersections use the same rounded pixels as the occupancy map.
    const dx = b.x - a.x,
      dy = b.y - a.y;
    for (const box of blocks) {
      const x = Math.floor(box.x - 6) - 0.501,
        r = Math.ceil(box.x + box.w + 6) - 0.499;
      const y = Math.floor(box.y - 4) - 0.501,
        d = Math.ceil(box.y + box.h + 4) - 0.499;
      if (
        Math.max(a.x, b.x) < x ||
        Math.min(a.x, b.x) > r ||
        Math.max(a.y, b.y) < y ||
        Math.min(a.y, b.y) > d
      )
        continue;
      if (!dx || !dy) return false;
      const nearX = ((dx > 0 ? x : r) - a.x) / dx,
        farX = ((dx > 0 ? r : x) - a.x) / dx;
      const nearY = ((dy > 0 ? y : d) - a.y) / dy,
        farY = ((dy > 0 ? d : y) - a.y) / dy;
      if (Math.max(nearX, nearY) <= Math.min(farX, farY)) return false;
    }
    return true;
  }
  // Reachable-nearest BFS on an eight-pixel lattice. Simplify only with a clear line of sight.
  function route(start, target, step = 8) {
    const cols = W / step,
      rows = H / step;
    function point(i) {
      return { x: (i % cols) * step, y: Math.floor(i / cols) * step };
    }
    if (!Number.isFinite(target?.x) || !Number.isFinite(target?.y)) return [];
    if (free(target.x, target.y) && clear(start, target)) return [{ x: target.x, y: target.y }];
    const from = new Int32Array(cols * rows).fill(-1),
      queue = new Int32Array(from.length);
    let front = 0,
      back = 0,
      best = -1,
      score = Infinity;
    const init = Math.round(start.x / step) + Math.round(start.y / step) * cols;
    for (let y = -1; y <= 1; y++)
      for (let x = -1; x <= 1; x++) {
        const id = init + x + y * cols,
          p = point(id);
        if (free(p.x, p.y) && clear(start, p)) {
          from[id] = -2;
          queue[back++] = id;
        }
      }
    while (front < back) {
      const id = queue[front++],
        p = point(id),
        d = distance(p, target);
      if (d < score) {
        score = d;
        best = id;
        if (d < step && clear(p, target)) break;
      }
      for (const delta of [1, -1, cols, -cols]) {
        const i = id + delta;
        if (from[i] !== -1) continue;
        const q = point(i);
        if (!free(q.x, q.y)) continue;
        from[i] = id;
        queue[back++] = i;
      }
    }
    // At a tight bend the normal grid can miss the only opening. Retry at foot resolution.
    if (step > 1 && (best < 0 || (free(target.x, target.y) && !clear(point(best), target))))
      return route(start, target, 1);
    if (best < 0) return [];
    const raw = [];
    for (let i = best; i >= 0; i = from[i]) raw.push(point(i));
    if (clear(raw[0], target)) raw.unshift({ x: target.x, y: target.y });
    const result = [];
    let here = start;
    for (let i = raw.length - 1; i >= 0; i--) {
      if (i && clear(here, raw[i - 1])) continue;
      result.push(raw[i]);
      here = raw[i];
    }
    return result;
  }
  function actor(id, pos) {
    return {
      id,
      x: pos.x,
      y: pos.y,
      dir: 'down',
      moving: false,
      running: false,
      phase: 0,
      path: [],
      greeting: 0,
    };
  }
  function advance(a, dt, dx = 0, dy = 0, run = false, speed) {
    const oldX = a.x,
      oldY = a.y,
      manual = dx || dy;
    if (manual) a.path = [];
    let budget = Math.min(dt, 0.1) * (speed ?? (run ? 164 : 88));
    while (budget > 0) {
      const goal = a.path[0];
      if (!manual && !goal) break;
      if (goal) {
        dx = goal.x - a.x;
        dy = goal.y - a.y;
      }
      const len = Math.hypot(dx, dy);
      if (goal && len < 0.01) {
        a.path.shift();
        continue;
      }
      const travel = Math.min(budget, 2, goal ? len : Infinity);
      const x = a.x + (dx / len) * travel,
        y = a.y + (dy / len) * travel;
      if (free(x, y)) {
        a.x = x;
        a.y = y;
      } else if (manual && free(x, a.y)) a.x = x;
      else if (manual && free(a.x, y)) a.y = y;
      else {
        a.path = [];
        break;
      }
      budget -= travel;
    }
    const x = a.x - oldX,
      y = a.y - oldY;
    a.moving = Math.abs(x) + Math.abs(y) > 0.01;
    a.running = !!run && a.moving;
    if (a.moving) {
      a.dir = Math.abs(x) > Math.abs(y) ? (x < 0 ? 'left' : 'right') : y < 0 ? 'up' : 'down';
      a.phase += Math.hypot(x, y) * 0.205;
    } else if (manual)
      a.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
    a.greeting = Math.max(0, a.greeting - dt);
  }
  const entrance = (p) =>
    [...places, ...street, ...trails].find(
      (a) => Math.abs(p.x - a.x) <= 33 && p.y >= a.y && p.y <= a.y + 44,
    ) || piers.find((a) => distance(p, a.door) < 24);
  function restore(s = {}) {
    const pick = (list, k) => (list.includes(k) ? k : list[0]);
    return {
      id: pick(friends, s?.id),
      ...(Number.isFinite(s?.x) && Number.isFinite(s?.y) && free(s.x, s.y) ? { x: s.x, y: s.y } : home),
      season: pick(seasons, s?.season),
      time: pick(times, s?.time),
      weather: pick(skies, s?.weather),
      music: s?.music === true,
      effects: s?.effects !== false,
      run: s?.run === true,
      lang: pick(['ko', 'en', 'ja'], s?.lang),
    };
  }
  const api = {
    west,
    districts,
    plots,
    reachable,
    setCrossings,
    W,
    H,
    places,
    street,
    trails,
    piers,
    home,
    roads,
    bridges,
    water,
    trees,
    lamps,
    fences,
    beds,
    benches,
    blocks,
    free,
    fixedFree,
    decorate,
    clear,
    distance,
    route,
    actor,
    advance,
    entrance,
    restore,
    friends,
    times,
    skies,
    seasons,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Town = api;
})(globalThis);
