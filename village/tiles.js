// One set of pixel tiles for the village, catalogue, outing cards and portable SVG.
(function (root) {
  'use strict';
  const labels = `햇살 벤치|Sun bench|日だまりベンチ
찻상|Tea table|お茶のテーブル
빨간 우체통|Postbox|赤いポスト
튤립 화단|Tulip bed|チューリップ
별빛 가로등|Star lamp|星の街灯
하얀 울타리|Picket fence|白い柵
딸기 돗자리|Berry picnic|いちごシート
숲속 텐트|Forest tent|森のテント
나무 그네|Wooden swing|木のブランコ
수련 연못|Lily pond|睡蓮の池
벚꽃나무|Cherry tree|桜の木
사과나무|Apple tree|りんごの木
오렌지나무|Orange tree|みかんの木
라벤더|Lavender|ラベンダー
해바라기|Sunflowers|ひまわり
버섯 가족|Toadstools|きのこ家族
장미 덩굴|Rose trellis|バラのアーチ
새집|Birdhouse|小鳥の家
은행나무|Ginkgo|イチョウ
숲속 통나무|Moss log|苔の丸太
조약돌 분수|Pebble fountain|小石の噴水
빵 수레|Bread cart|パン屋台
찻집 파라솔|Sunshade|パラソル
별 이정표|Star sign|星の道しるべ
파란 자전거|Blue bike|青い自転車
담쟁이 우물|Ivy well|ツタの井戸
모닥불|Campfire|たき火
나비 화분|Butterfly pot|蝶の鉢植え
달 그네|Moon swing|月のブランコ
하트 풍선|Heart balloons|ハート風船
봄꽃 리스|Spring wreath|春のリース
벚꽃 등롱|Sakura lamp|桜の灯籠
수박 가판대|Melon stand|スイカの屋台
바다 튜브|Swim ring|浮き輪
단풍나무|Maple|もみじ
호박 등불|Pumpkin light|かぼちゃ灯り
눈사람|Snow friend|雪だるま
눈꽃 전나무|Frosted fir|雪のモミ
선물 상자|Gift stack|贈り物
축제 아치|Festival arch|お祭りゲート
작은 마을|Profile cottage|村の模型
발바닥 쉼터|Pet nook|肉球の家
독서 소파|Room sofa|読書ソファ
꽃다발 수레|Garden cart|花の荷車
금붕어 어항|Fish bowl|金魚鉢
딸기 케이크|Cafe cake|いちごケーキ
꼬마 기관차|Toy train|ミニ列車
별빛 망원경|Sky telescope|天体望遠鏡
작은 풍차|Farm windmill|小さな風車
초승달 조명|Moonlight|三日月ランプ
은방울꽃|Lily bells|すずらん
물고기 분수|Fish fountain|魚の噴水
라일락 정자|Lilac gazebo|ライラックのあずまや
꿈별 트리|Dream tree|夢の木
무지개 다리|Rainbow arch|虹の橋
별사탕 마차|Candy carriage|星飴の馬車
보리 조각상|Bori statue|ボリの像
나비 조각상|Nabi statue|ナビの像
모찌 조각상|Mochi statue|モチの像
두부 조각상|Dubu statue|ドゥブの像`
    .split('\n')
    .map((row) => row.split('|'));
  const names = (i, lang) => labels[i][['ko', 'en', 'ja'].indexOf(lang)] || labels[i][1];
  const ink = '#50324b',
    wood = '#a05948',
    light = '#ffb963',
    milk = '#fff1c5',
    white = '#fffdf0',
    red = '#e94c65',
    peach = '#ff9d96',
    pink = '#ff81ae',
    berry = '#b43367',
    mint = '#4fd5ac',
    leaf = '#469644',
    dark = '#226759',
    gold = '#ffdc51',
    water = '#55c5ef',
    blue = '#3879bb',
    lilac = '#ab85f4',
    purple = '#7652b6',
    stone = '#9187ac';
  const lit = [4, 20, 26, 28, 31, 35, 39, 47, 49, 51, 53, 54, 55];
  const cache = new Map();
  function tile(i, r = 0) {
    const key = i * 4 + r;
    if (cache.has(key)) return cache.get(key);
    const rects = [];
    const side = r % 2,
      back = r === 2 || r === 3;
    function b(x, y, w, h, c) {
      if (r === 1 || r === 2) x = 24 - x - w;
      if (side) {
        const a = Math.round(12 + (x - 12) * 0.71);
        w = Math.max(1, Math.round(12 + (x + w - 12) * 0.71) - a);
        x = a;
      }
      rects.push([x, y, w, h, c]);
    }
    function f(x, y, w, h, c, edge = ink) {
      b(x, y, w, h, edge);
      b(x + 1, y + 1, w - 2, h - 2, c);
    }
    function o(x, y, a, h, c) {
      b(x - a, y - h + 1, a * 2 + 1, 2 * h - 1, c);
      b(x - a + 1, y - h, a * 2 - 1, h * 2 + 1, c);
    }
    function orb(x, y, a, h, c) {
      o(x, y, a, h, ink);
      o(x, y, a - 1, h - 1, c);
    }
    function star(x, y, c) {
      b(x - 2, y, 5, 1, c);
      b(x, y - 2, 1, 5, c);
      b(x - 1, y - 1, 3, 3, c);
      b(x, y, 1, 1, white);
    }
    function bud(x, y, c) {
      b(x, y, 1, 4, dark);
      b(x + 1, y + 2, 2, 1, leaf);
      o(x, y, 2, 2, berry);
      b(x - 1, y - 2, 3, 4, c);
      b(x - 2, y - 1, 5, 2, c);
      b(x, y - 1, 1, 2, gold);
    }
    function legs() {
      for (const x of [5, 16]) f(x, 16, 3, 7, light);
    }
    function wheel(x, y) {
      orb(x, y, 3, 3, wood);
      o(x, y, 2, 2, milk);
      b(x, y, 1, 1, ink);
    }
    function roof(y, c) {
      for (let j = 0; j < 7; j++) {
        b(10 - j, y + j, 4 + j * 2, 1, ink);
        b(11 - j, y + j, 2 + j * 2, 1, j === 4 ? wood : c);
      }
      b(3, y + 7, 18, 1, ink);
      b(7, y + 5, 4, 1, milk);
    }
    function heart(x, y, c) {
      b(x - 2, y, 2, 2, c);
      b(x + 1, y, 2, 2, c);
      b(x - 1, y + 1, 3, 2, c);
      b(x, y + 3, 1, 1, c);
      b(x - 1, y, 1, 1, white);
    }
    function ring(x, y, c) {
      orb(x, y, 8, 6, c);
      orb(x, y, 4, 2, mint);
      for (const u of [-6, 5]) b(x + u, y - 3, 2, 6, white);
    }
    function rail(x, y) {
      f(x, y, 3, 23 - y, light);
    }
    function arch(c) {
      rail(3, 6);
      rail(18, 6);
      f(2, 5, 20, 4, c);
    }
    function crescent(x, y) {
      for (let j = -5; j <= 5; j++) {
        const w = Math.round(Math.sqrt(31 - j * j));
        b(x - w, y + j, 2 * w - (Math.abs(j) < 4 ? w + 1 : 0), 1, gold);
      }
      star(x + 3, y - 2, white);
    }
    function planter(c) {
      f(4, 17, 16, 6, wood);
      b(5, 18, 14, 2, light);
      for (let a = 0; a < 3; a++) bud(7 + a * 5, 14 - (a % 2) * 2, a === 1 ? milk : c);
    }
    if (i === 0 || i === 42) {
      legs();
      f(3, 11, 18, 8, i ? lilac : light);
      b(4, 14, 16, 1, i ? purple : wood);
      f(2, 17, 20, 4, i ? pink : wood);
      b(3, 18, 18, 1, milk);
      for (const x of [2, 19]) f(x, 15, 3, 6, i ? purple : light);
      if (!back) {
        if (i) f(14, 14, 4, 5, milk);
        else heart(7, 12, red);
      }
    } else if (i === 1 || i === 45) {
      legs();
      f(2, 13, 20, 6, wood);
      b(3, 14, 18, 3, light);
      b(4, 14, 9, 3, peach);
      if (i === 1) {
        f(7, 9, 6, 5, white);
        b(8, 10, 4, 1, wood);
        b(13, 10, 2, 3, ink);
        b(9, 6, 1, 2, white);
        o(17, 12, 2, 1, gold);
      } else {
        f(6, 8, 12, 7, pink);
        b(7, 9, 10, 2, milk);
        b(7, 12, 10, 1, red);
        o(12, 7, 2, 2, red);
        b(12, 4, 2, 2, leaf);
      }
    } else if ([2, 4, 17, 31, 49].includes(i)) {
      rail(10, 9);
      f(7, 21, 9, 3, wood);
      if (i === 2) {
        f(5, 6, 14, 11, red);
        b(6, 6, 12, 1, peach);
        b(4, 10, 2, 6, wood);
        if (!back) {
          b(7, 9, 8, 2, ink);
          f(10, 12, 6, 4, white);
        }
        b(17, 3, 1, 9, ink);
        b(18, 3, 4, 3, gold);
      } else if (i === 17) {
        f(6, 9, 12, 8, light);
        roof(3, red);
        if (!back) orb(12, 12, 2, 2, wood);
        b(9, 15, 5, 1, wood);
      } else if (i === 49) {
        crescent(11, 9);
        star(17, 14, pink);
      } else {
        f(6, 5, 11, 11, i === 4 ? gold : pink);
        f(5, 5, 13, 3, purple);
        b(10, 3, 3, 2, ink);
        b(7, 14, 9, 2, ink);
        star(11, 10, white);
        b(8, 8, 1, 6, milk);
      }
    } else if ([3, 13, 14, 27, 50].includes(i)) {
      planter(i === 13 ? lilac : i === 14 ? gold : i === 50 ? white : pink);
      if (i === 13 || i === 50)
        for (const x of [7, 12, 17]) {
          b(x, 9, 1, 6, dark);
          o(x, 9, 1, 2, i === 13 ? purple : milk);
          b(x, 6, 1, 4, i === 13 ? lilac : white);
        }
      if (i === 14) orb(12, 11, 2, 2, wood);
      if (i === 27) {
        o(9, 6, 2, 2, lilac);
        o(14, 6, 2, 2, pink);
        b(11, 5, 2, 4, ink);
      }
    } else if (i === 5) {
      for (let y of [14, 19]) f(2, y, 20, 3, wood);
      for (let x of [3, 10, 17]) {
        f(x, 11, 4, 12, milk);
        b(x + 1, 10, 2, 1, ink);
      }
      bud(6, 17, peach);
    } else if (i === 6) {
      f(2, 13, 20, 10, red);
      for (let y = 0; y < 2; y++)
        for (let x = 0; x < 6; x++) b(3 + x * 3, 14 + y * 4, 3, 4, (x + y) % 2 ? white : peach);
      orb(8, 15, 4, 3, light);
      o(7, 12, 2, 2, red);
      b(8, 10, 2, 1, leaf);
    } else if (i === 7) {
      for (let j = 0; j < 16; j++) {
        const a = Math.floor(j * 0.61);
        b(10 - a, 6 + j, 4 + 2 * a, 1, ink);
        b(11 - a, 6 + j, 2 + 2 * a, 1, j > 13 ? leaf : mint);
        if (!back && j > 6) b(11 - Math.floor((j - 6) / 2), 6 + j, 2 + j - 6, 1, dark);
      }
      b(1, 22, 22, 1, ink);
      b(11, 2, 1, 5, ink);
      b(12, 2, 5, 3, red);
      star(12, 10, gold);
    } else if ([8, 16, 28, 39, 52, 54].includes(i)) {
      arch(i === 52 ? purple : light);
      if (i === 8 || i === 28) {
        for (const x of [8, 15]) b(x, 7, 1, 11, wood);
        f(7, 17, 10, 4, light);
        if (i === 28) crescent(12, 11);
        else bud(4, 16, red);
      }
      if (i === 52) {
        roof(1, lilac);
        f(2, 20, 20, 3, light);
        f(6, 15, 12, 4, pink);
      }
      if (i === 16)
        for (let x of [4, 11, 18]) {
          bud(x, 6, pink);
          if (x !== 11) bud(x, 14, red);
        }
      if (i === 39)
        for (let x of [5, 10, 15]) {
          b(x, 8, 4, 3, [red, mint, lilac][(x - 5) / 5]);
          b(x + 1, 11, 2, 2, gold);
        }
      if (i === 54)
        for (let j = 0; j < 4; j++) {
          b(5, 6 + j, 14, 2, [red, gold, mint, lilac][j]);
          o(5, 11, 3, 2, white);
          o(19, 11, 3, 2, white);
        }
    } else if ([9, 20, 33, 51].includes(i)) {
      orb(12, 18, 10, 5, stone);
      o(12, 17, 9, 4, water);
      b(6, 18, 9, 1, white);
      if (i === 9) {
        o(9, 16, 4, 2, leaf);
        bud(8, 13, pink);
        o(17, 18, 2, 1, dark);
      } else if (i === 33) ring(12, 14, red);
      else {
        f(10, 9, 4, 10, stone);
        orb(12, 10, 7, 3, stone);
        o(12, 9, 6, 2, water);
        b(11, 4, 2, 7, milk);
        for (const x of [6, 16]) b(x, 10, 2, 7, mint);
        if (i === 51) {
          orb(11, 6, 4, 3, gold);
          b(15, 4, 3, 4, light);
          b(9, 5, 1, 2, ink);
        } else star(12, 4, gold);
      }
    } else if ([10, 11, 12, 18, 34, 37, 53].includes(i)) {
      f(9, 11, 6, 12, wood);
      b(10, 17, 1, 5, light);
      const c = { 10: pink, 18: gold, 34: red, 37: mint, 53: lilac }[i] || '#85cd4b';
      if (i === 37) {
        for (const y of [10, 6, 2]) {
          roof(y, dark);
          b(7, y + 5, 10, 2, white);
        }
        star(12, 3, gold);
      } else {
        orb(12, 12, 9, 5, dark);
        o(7, 10, 6, 6, ink);
        o(16, 10, 6, 6, ink);
        o(12, 7, 7, 6, ink);
        o(7, 10, 5, 5, c);
        o(16, 10, 5, 5, c);
        o(12, 7, 6, 5, c);
        b(7, 5, 7, 1, milk);
        b(9, 4, 3, 1, milk);
        b(3, 13, 17, 2, i === 10 ? berry : i === 53 ? purple : i === 18 || i === 34 ? wood : leaf);
        for (const [x, y] of [
          [6, 10],
          [12, 13],
          [16, 7],
        ]) {
          if (i === 11 || i === 12) {
            o(x, y, 2, 2, i === 11 ? red : light);
            b(x, y - 3, 2, 1, dark);
            b(x - 1, y - 1, 1, 1, white);
          } else star(x, y, i === 53 ? gold : white);
        }
      }
    } else if (i === 15) {
      for (const [x, y, a, c] of [
        [8, 13, 6, red],
        [17, 16, 4, light],
      ]) {
        f(x - 2, y, 5, 23 - y, milk);
        orb(x, y, a, a - 1, c);
        b(x - 3, y - 2, 2, 2, white);
        b(x + 1, y, 2, 2, white);
      }
    } else if (i === 19) {
      f(2, 14, 18, 8, wood);
      orb(18, 18, 4, 4, light);
      b(17, 17, 2, 2, wood);
      b(4, 14, 9, 2, leaf);
      bud(7, 11, milk);
    } else if ([21, 32, 43, 55].includes(i)) {
      f(4, 13, 16, 7, wood);
      b(5, 14, 14, 2, light);
      wheel(6, 20);
      wheel(17, 20);
      rail(3, 8);
      for (let j = 0; j < 5; j++) f(2 + 4 * j, 5, 4, 5, j % 2 ? milk : i === 43 ? lilac : red);
      for (let x of [8, 13, 18]) {
        if (i === 21) orb(x, 13, 2, 2, light);
        if (i === 32) orb(x, 13, 2, 2, mint);
        if (i === 43) bud(x, 12, pink);
        if (i === 55) star(x, 12, gold);
      }
    } else if (i === 22) {
      rail(11, 9);
      roof(4, pink);
      for (let x = 4; x < 20; x += 4) b(x, 11, 3, 2, milk);
      f(6, 17, 12, 3, light);
    } else if (i === 23) {
      rail(10, 6);
      f(3, 7, 17, 6, light);
      b(19, 9, 3, 2, ink);
      star(10, 10, milk);
      bud(5, 18, pink);
    } else if (i === 24) {
      wheel(6, 19);
      wheel(18, 19);
      b(6, 13, 2, 6, blue);
      b(7, 15, 10, 3, water);
      b(16, 9, 2, 10, blue);
      b(14, 9, 5, 2, ink);
      b(4, 12, 6, 2, ink);
      f(17, 11, 5, 5, light);
    } else if (i === 25) {
      arch(wood);
      roof(1, mint);
      orb(12, 19, 9, 4, stone);
      o(12, 17, 7, 2, blue);
      b(11, 9, 1, 6, ink);
      f(9, 12, 6, 5, light);
      bud(18, 12, gold);
    } else if (i === 26) {
      orb(12, 20, 9, 3, stone);
      b(6, 18, 12, 2, wood);
      o(12, 14, 5, 5, red);
      o(14, 9, 2, 4, light);
      o(11, 14, 3, 4, gold);
      b(10, 13, 2, 4, white);
    } else if (i === 29) {
      for (const x of [7, 12, 17]) {
        const y = x === 12 ? 4 : 9;
        b(x, y + 3, 1, 20 - y, wood);
        orb(x, y, 4, 4, x === 12 ? lilac : pink);
        heart(x, y - 1, white);
      }
    } else if (i === 30) {
      rail(11, 13);
      ring(12, 10, leaf);
      for (const x of [6, 12, 18]) bud(x, x === 12 ? 4 : 11, pink);
    } else if (i === 35) {
      orb(12, 16, 9, 7, light);
      b(11, 7, 3, 5, leaf);
      for (const x of [7, 15]) f(x, 13, 3, 4, gold);
      b(9, 19, 7, 2, ink);
      b(12, 19, 2, 1, gold);
    } else if (i === 36) {
      orb(12, 17, 7, 6, white);
      orb(12, 9, 5, 5, white);
      b(7, 13, 11, 2, red);
      f(7, 1, 10, 5, blue);
      b(9, 8, 1, 2, ink);
      b(14, 8, 1, 2, ink);
      b(11, 10, 3, 1, light);
    } else if (i === 38) {
      for (const [x, y, c] of [
        [3, 13, red],
        [12, 13, mint],
        [8, 5, lilac],
      ]) {
        f(x, y, 10, 10, c);
        b(x + 4, y, 2, 10, milk);
        b(x + 1, y + 3, 8, 1, milk);
        heart(x + 5, y - 2, gold);
      }
    } else if (i === 40 || i === 41) {
      f(5, 11, 14, 12, milk);
      roof(4, i === 40 ? lilac : light);
      f(9, 16, 6, 7, wood);
      if (i === 40) f(6, 13, 4, 4, water);
      else heart(12, 11, red);
    } else if (i === 44) {
      f(4, 20, 16, 3, wood);
      orb(12, 14, 8, 7, water);
      f(5, 6, 14, 4, milk);
      o(11, 14, 4, 2, light);
      b(15, 12, 3, 5, red);
      b(9, 13, 1, 2, ink);
      b(6, 11, 1, 5, white);
    } else if (i === 46) {
      f(2, 13, 18, 7, blue);
      f(3, 6, 9, 10, red);
      f(5, 8, 5, 6, water);
      f(14, 8, 5, 7, ink);
      b(15, 5, 3, 2, white);
      wheel(6, 20);
      wheel(16, 20);
    } else if (i === 47) {
      rail(11, 12);
      for (let j = 0; j < 5; j++) f(3 + j * 3, 12 - j * 2, 6, 6, j === 4 ? gold : purple);
      star(5, 5, gold);
      b(6, 20, 12, 2, wood);
    } else if (i === 48) {
      f(6, 10, 12, 13, milk);
      roof(5, red);
      f(10, 17, 4, 6, wood);
      for (let j = 0; j < 8; j++) {
        for (const d of [-1, 1]) {
          b(11 + d * j, 10 + j, 3, 3, ink);
          b(11 + d * j, 10 - j, 3, 3, ink);
        }
      }
      for (let j = 0; j < 8; j++)
        for (const d of [-1, 1]) {
          b(12 + d * j, 11 + j, 1, 1, light);
          b(12 + d * j, 11 - j, 1, 1, milk);
        }
      orb(12, 11, 2, 2, red);
    } else if (i >= 56) {
      const c = [light, stone, white, '#d78951'][i - 56];
      f(3, 19, 18, 5, stone);
      b(5, 20, 14, 1, milk);
      f(8, 12, 8, 8, c);
      for (const x of [5, 15]) f(x, i === 58 ? 1 : 5, 4, i === 59 ? 11 : 9, c);
      orb(12, 12, 7, 6, c);
      o(12, 15, 5, 2, milk);
      if (!back) {
        b(8, 11, 2, 3, ink);
        b(15, 11, 2, 3, ink);
        b(11, 14, 2, 1, ink);
      }
      heart(12, 17, red);
    }
    if (back) b(5, 21, 3, 1, milk);
    cache.set(key, rects);
    return rects;
  }
  function svg(i, r = 0) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 26" shape-rendering="crispEdges" aria-hidden="true">' +
      tile(i, r)
        .map(
          ([x, y, w, h, c]) =>
            '<path fill="' + c + '" d="M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z"/>',
        )
        .join('') +
      '</svg>'
    );
  }
  const images = new Map();
  function paint(g, p, t, night) {
    const { i, r, x, y } = p;
    const key = i * 4 + r;
    if (!images.has(key)) {
      const el = document.createElement('canvas');
      el.width = 24;
      el.height = 26;
      const c = el.getContext('2d');
      for (const [u, v, w, h, color] of tile(i, r)) {
        c.fillStyle = color;
        c.fillRect(u, v, w, h);
      }
      images.set(key, el);
    }
    g.fillStyle = '#36274b44';
    g.fillRect(x - 16, y - 3, 32, 6);
    g.drawImage(images.get(key), x - 20, y - 38, 40, 43);
    if (lit.includes(i)) {
      g.fillStyle = night ? '#fff0a3' : '#fff9ca';
      g.fillRect(x - 3, y - 23 + Math.round(2 * Math.sin(3 * t + x)), 4, 4);
    }
  }
  const api = { names, tile, svg, lit, paint };
  if (typeof module !== 'undefined') module.exports = api;
  else root.VillageTiles = api;
})(globalThis);
