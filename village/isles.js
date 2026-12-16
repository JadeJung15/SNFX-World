// Tile simulation shared by taps, walk input, the mini map and the renderer.
(function (root) {
  'use strict';
  const V = typeof module !== 'undefined' ? require('./voyage') : root.Voyage;
  const W = 33,
    H = 23,
    U = 20,
    view = [400, 270];
  const delta = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ],
    center = (x, y) => [x * U + 10, y * U + 10],
    key = (x, y) => y * W + x;
  const tile = ([x, y]) => [Math.floor(x / U), Math.floor(y / U)];
  const distance = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const hash = (x, y, z) => {
    const n = Math.imul(x * 773 + y * 1231 + z * 4127 + 449, 15731);
    return ((Math.imul(n ^ (n >>> 7), 113693) >>> 7) & 65535) / 65536;
  };
  const sites = [
    [14, 12],
    [9, 6],
    [22, 17],
    [19, 12],
    [13, 5],
    [7, 15],
    [20, 16],
    [8, 11],
    [25, 10],
    [23, 3],
  ];
  const start = center(16, 14);
  const inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const walkable = (map, x, y) => inside(x, y) && map.cells[key(x, y)] <= 1;
  function route(map, from, to) {
    const [x, y] = tile(from),
      goal = tile(to);
    if (!walkable(map, x, y) || !walkable(map, ...goal)) return [];
    const queue = [key(x, y)],
      prev = new Int16Array(W * H).fill(-1),
      end = key(...goal);
    prev[queue[0]] = queue[0];
    for (let n = 0; n < queue.length && prev[end] < 0; n++) {
      const v = queue[n];
      for (const [dx, dy] of delta) {
        const a = (v % W) + dx,
          b = Math.floor(v / W) + dy,
          k = key(a, b);
        if (walkable(map, a, b) && prev[k] === -1) {
          prev[k] = v;
          queue.push(k);
        }
      }
    }
    if (prev[end] < 0) return [];
    const path = [];
    for (let n = end; n !== queue[0]; n = prev[n]) path.push(center(n % W, Math.floor(n / W)));
    path.push(center(x, y));
    return path.reverse();
  }
  function move(map, p, dx, dy) {
    const n = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 3);
    const can = (x, y) => [-4, 4].every((a) => [-3, 3].every((b) => walkable(map, ...tile([x + a, y + b]))));
    for (let i = 0; i < n; i++) {
      if (can(p[0] + dx / n, p[1])) p[0] += dx / n;
      if (can(p[0], p[1] + dy / n)) p[1] += dy / n;
    }
    return p;
  }
  function camera(p) {
    return p.map((n, j) => Math.round(Math.max(0, Math.min((j ? H : W) * U - view[j], n - view[j] / 2))));
  }
  function build(z, v, state, page = 0) {
    const hall = z >= 12,
      island = z < 6,
      cave = z >= 9 && !hall,
      unsealed = !!(v.seals & (1 << z)),
      claimed = !!(v.chests & (1 << z));
    const cells = new Uint8Array(W * H),
      points = [],
      set = (x, y, n) => {
        if (inside(x, y)) cells[key(x, y)] = n;
      };
    const mark = (type, i, x, y) => points.push({ type, i, x, y, p: center(x, y) });
    const map = { z, hall, island, cave, unsealed, claimed, cells, points, page, pages: 1 };
    const road = (x, y, a, b) => {
      for (let j = Math.min(y, b); j <= Math.max(y, b); j++)
        for (let i = Math.min(x, a); i <= Math.max(x, a); i++) set(i, j, 1);
    };
    if (hall) {
      const top = 4 + Math.max(0, 4 - V.size(v));
      map.top = top;
      cells.fill(5);
      road(4, top, 28, 20);
      for (let y = top + 1; y < 21; y++) for (let x = 5; x < 28; x++) set(x, y, 0);
      road(15, top, 17, 20);
      road(4, 14, 28, 14);
      mark('guide', z % 2, 16, 10);
      mark('gate', z === 12 ? 18 : z - 1, 4, 14);
      mark('gate', z === 18 ? 12 : z + 1, 28, 14);
      mark('desk', z - 12, 16, 18);
      const collection = v.donated.filter((i) => V.category(i) === z - 12);
      map.capacity = 2 * V.size(v);
      map.pages = Math.max(1, Math.ceil(collection.length / map.capacity));
      map.page = page % map.pages;
      for (let n = 0; n < map.capacity; n++) {
        const x = [12, 20, 8, 24][n % 4],
          y = [12, 17, 7][Math.floor(n / 4)];
        const i = collection[n + map.page * map.capacity];
        set(x, y, 6);
        mark('case', i ?? -1, x, y + 1);
      }
      return map;
    }
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const r = hash(x, y, z),
          dist = ((x - 16) / 15) ** 2 + ((y - 11) / 10.6) ** 2;
        const border = x < 2 || x > 30 || y < 2 || y > 20;
        const bank = island && (dist > 1.03 + (r - 0.5) * 0.14 || border);
        const pool =
          ((x - 8) / (z === 10 ? 6 : 3.4)) ** 2 + ((y - 9) / (1.4 + 0.27 * (z % 4))) ** 2 < 1 ||
          ((x - 22) / (z % 2 ? 3 : 4.2)) ** 2 + ((y - 14) / 2.1) ** 2 < 1;
        const stream =
          z === 0 || z === 2 || z === 3 || z === 4
            ? Math.abs(y - (z === 3 ? 6 : 14) - Math.sin(x * 0.6) * 1.5) < 0.8 && (z % 2 ? x > 16 : x < 12)
            : false;
        const creek = (z === 7 || z === 10 || z === 6) && x === 12 + Math.round(Math.sin(y * 0.45) * 2);
        let kind =
          bank || pool || creek || stream ? 2 : border || r < 0.11 ? (cave ? 4 : 3) : r < 0.145 ? 4 : 0;
        set(x, y, kind);
      }
    road(16, 6, 16, 19);
    road(7, 12, 26, 12);
    road(9, 6, 20, 6);
    road(7, 17, 24, 17);
    road(9, 6, 9, 12);
    road(7, 12, 7, 17);
    road(24, 11, 24, 17);
    road(26, 7, 26, 12);
    if (island) {
      road(16, 18, 16, 21);
      mark('port', z, 16, 21);
    } else {
      const id = z - 6;
      if (id % 3 !== 2) {
        road(26, 12, 31, 12);
        mark('gate', z + 1, 31, 12);
      }
      if (id % 3) {
        road(1, 12, 7, 12);
        mark('gate', z - 1, 1, 12);
      }
      if (id < 3) {
        road(16, 18, 16, 21);
        mark('gate', z + 3, 16, 21);
      } else {
        road(16, 1, 16, 6);
        mark('gate', z - 3, 16, 1);
      }
    }
    // A sealed rock garden has only one entrance even when the coastline changes.
    for (let y = 1; y <= 5; y++)
      for (let x = 21; x <= 28; x++) set(x, y, x === 21 || x === 28 || y === 1 || y === 5 ? 4 : 0);
    if (unsealed) {
      road(26, 3, 26, 7);
      mark(claimed ? 'find' : 'chest', 122 + 3 * z, 26, 3);
    } else mark('lock', z, 26, 7);
    for (const [j, [x, y]] of sites.entries()) {
      const i = z * 10 + j;
      set(x, y, 0);
      if (V.appears(i, state, unsealed)) mark('species', i, x, y);
    }
    mark('find', 120 + z * 3, 12, 15);
    mark('mine', 121 + z * 3, 22, 10);
    road(12, 15, 12, 17);
    road(22, 10, 26, 10);
    road(13, 5, 13, 6);
    road(8, 11, 8, 12);
    road(20, 16, 20, 17);
    road(25, 10, 26, 10);
    // Keep the landing clear, flank the northern trail with a habitat landmark.
    road(14, 14, 18, 14);
    for (let x = 14; x <= 18; x++) for (let y = 15; y <= 16; y++) set(x, y, 0);
    for (let x = 17; x <= 19; x++) set(x, 10, 7);
    for (const a of points) {
      if (!walkable(map, a.x, a.y)) set(a.x, a.y, 1);
      if (!route(map, start, a.p).length) throw Error('Disconnected ' + z + ' ' + a.x + ',' + a.y);
    }
    return map;
  }
  const api = {
    W,
    H,
    U,
    view,
    center,
    key,
    tile,
    distance,
    hash,
    start,
    walkable,
    route,
    move,
    camera,
    build,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Isles = api;
})(globalThis);
