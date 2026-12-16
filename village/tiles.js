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
두부 조각상|Dubu statue|ドゥブの像
벚꽃 찻집|Petal teahouse|桜茶屋
꽃잎 아치|Petal arch|花びらの門
봄밤 등롱|Blossom lantern|花灯籠
삼색 경단|Spring dumplings|三色団子
새싹 수레|Sprout wagon|若葉の荷車
꽃 토끼|Blossom bunny|花うさぎ
벚꽃 바람개비|Petal pinwheel|桜の風車
꿀벌 집|Beehive|ミツバチの家
분홍 꽃우산|Rose parasol|花傘
딸기 피크닉|Strawberry hamper|苺ピクニック
바다 매점|Beach kiosk|海の家
산호 아치|Coral arch|珊瑚の門
해파리 등불|Jelly lamp|クラゲランプ
파도 빙수|Wave ice|波のかき氷
레몬 수레|Lemon wagon|レモンワゴン
파도 물개|Surf seal|波乗りアザラシ
별 불꽃|Star rocket|星花火
모래성|Sandcastle|砂のお城
바다 파라솔|Beach parasol|ビーチパラソル
수박 보트|Melon boat|すいかボート
단풍 빵집|Maple bakery|もみじベーカリー
포도 덩굴문|Vine arch|葡萄のアーチ
호박 랜턴|Pumpkin lamp|かぼちゃランプ
밤 몽블랑|Chestnut cake|モンブラン
사과 수레|Apple wagon|りんごの荷車
도토리 다람쥐|Acorn squirrel|どんぐりリス
단풍 연|Maple kite|もみじ凧
버섯 오두막|Mushroom hut|きのこの家
허수아비|Scarecrow|かかし
풍년 바구니|Harvest basket|豊作かご
눈꽃 선물집|Snow gift booth|雪の贈り物屋
겨울 리스문|Wreath arch|リースの門
고드름 램프|Icicle lamp|氷柱ランプ
딸기 눈케이크|Snow cake|苺の雪ケーキ
선물 썰매|Gift sleigh|贈り物のそり
눈사람 가족|Snow family|雪だるまの家族
성탄 트리|Christmas tree|クリスマスツリー
진저브레드 집|Cookie house|お菓子の家
별빛 양말|Star stocking|星の靴下
소원 종|Wishing bell|願いの鐘`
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
  const lit = [4, 20, 26, 28, 31, 35, 39, 47, 49, 51, 53, 54, 55, 62, 72, 82, 92, 96, 99];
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
    if (i >= 100) {
      // Miniatures for the festival wardrobe, separate from the placeable tiles.
      const a = [pink, water, light, red][i - 100],
        c = [berry, blue, '#aa3f2e', dark][i - 100];
      for (let x of [3, 16]) f(x, 15, 5, 6, c);
      f(6, 13, 12, 10, c);
      b(7, 14, 10, 6, a);
      b(8, 14, 8, 2, milk);
      b(9, 14, 6, 1, c);
      b(6, 20, 12, 2, white);
      star(12, 18, gold);
      if (i === 100) {
        f(2, 6, 20, 4, leaf);
        for (let x of [4, 8, 12, 16, 20])
          bud(x, x === 12 ? 4 : x % 8 === 0 ? 5 : 7, x % 8 === 0 ? peach : pink);
      }
      if (i === 101) {
        orb(12, 6, 8, 4, white);
        f(3, 7, 18, 5, blue);
        b(4, 8, 16, 1, milk);
        star(12, 6, gold);
        b(6, 14, 2, 4, white);
        b(16, 14, 2, 4, white);
      }
      if (i === 102) {
        f(9, 1, 4, 5, wood);
        orb(11, 7, 10, 4, c);
        o(9, 6, 7, 3, a);
        b(4, 6, 5, 1, peach);
        star(17, 8, gold);
      }
      if (i === 103) {
        for (let j = 0; j < 7; j++) {
          b(11 - j, 3 + j, 3 + 2 * j, 2, ink);
          b(12 - j, 3 + j, 1 + 2 * j, 1, red);
        }
        f(3, 9, 18, 4, white);
        star(13, 3, milk);
        heart(12, 14, red);
      }
    } else if (i >= 60) {
      const k = Math.floor((i - 60) / 10),
        a = [pink, water, '#f99429', red][k],
        c = [berry, blue, '#ac3832', dark][k],
        d = [peach, mint, gold, '#aef3ff'][k];
      function charm(x, y) {
        if (k === 0) bud(x, y, pink);
        if (k === 1) star(x, y, gold);
        if (k === 2) {
          orb(x, y, 3, 3, a);
          b(x, y - 3, 1, 6, c);
          b(x, y - 4, 2, 2, leaf);
        }
        if (k === 3) {
          f(x - 3, y - 2, 7, 6, red);
          b(x - 3, y - 1, 7, 1, gold);
          b(x, y - 2, 1, 6, gold);
          heart(x, y - 5, gold);
        }
      }
      switch (i % 10) {
        case 0:
          for (const x of [3, 18]) rail(x, 5);
          f(2, 14, 20, 9, c);
          b(3, 16, 18, 2, a);
          f(1, 13, 22, 4, light);
          for (const x of [7, 15]) charm(x, 11);
          f(3, 3, 18, 5, c);
          f(1, 5, 22, 4, ink);
          for (let j = 0; j < 5; j++) {
            b(2 + j * 4, 5, 4, 3, j % 2 ? milk : a);
            b(3 + j * 4, 8, 2, 1, j % 2 ? light : c);
          }
          b(4, 4, 16, 1, d);
          heart(11, 17, milk);
          break;
        case 1:
          arch(c);
          b(3, 6, 18, 1, d);
          for (let y of [11, 16, 20]) {
            b(4, y, 1, 2, a);
            b(19, y, 1, 2, a);
          }
          for (let x of [4, 8, 12, 16, 20]) {
            if (k === 2) {
              o(x, 8, 2, x === 12 ? 4 : 2, purple);
              b(x - 2, 5, 4, 2, leaf);
            } else charm(x, x === 12 ? 5 : 7);
          }
          break;
        case 2:
          f(6, 20, 12, 3, c);
          rail(11, 11);
          orb(12, 10, 7, 7, a);
          b(7, 7, 9, 5, d);
          b(7, 7, 4, 2, white);
          star(12, 10, milk);
          if (k === 2) {
            b(8, 8, 2, 3, ink);
            b(14, 8, 2, 3, ink);
            b(10, 12, 4, 1, c);
            b(12, 2, 2, 3, dark);
          } else if (k === 1) {
            for (const x of [6, 9, 15, 18]) b(x, 13, 1, 7, x % 2 ? mint : lilac);
          } else {
            f(7, 3, 11, 3, c);
            f(7, 15, 11, 3, c);
            b(11, 1, 3, 2, gold);
            if (k === 3) for (const x of [7, 10, 14, 17]) b(x, 17, 1, x % 2 ? 3 : 5, d);
          }
          break;
        case 3:
          f(2, 19, 20, 4, c);
          b(3, 20, 18, 1, white);
          if (!k) {
            for (const x of [8, 16]) {
              b(x, 1, 1, 18, wood);
              for (let j = 0; j < 3; j++) orb(x, 5 + j * 5, 3, 3, [pink, milk, mint][j]);
            }
          }
          if (k === 1) {
            orb(12, 14, 9, 6, blue);
            orb(12, 11, 8, 5, water);
            o(11, 8, 6, 4, white);
            b(14, 3, 2, 6, red);
            star(8, 11, milk);
          }
          if (k === 2) {
            for (let j = 0; j < 5; j++) f(4 + j, 17 - j * 3, 16 - j * 2, 4, j % 2 ? light : wood);
            orb(12, 4, 3, 3, wood);
            b(11, 2, 2, 1, milk);
          }
          if (k === 3) {
            f(4, 8, 16, 12, milk);
            b(5, 14, 14, 2, pink);
            f(3, 8, 18, 5, white);
            for (let x of [7, 12, 17]) orb(x, 6, 2, 3, red);
            star(12, 4, gold);
          }
          break;
        case 4:
          if (k === 3) {
            b(3, 21, 18, 2, wood);
            b(1, 19, 3, 3, wood);
            b(4, 17, 16, 4, c);
          } else for (let x of [6, 17]) wheel(x, 20);
          f(2, 11, 20, 8, c);
          b(3, 13, 18, 2, a);
          b(2, 15, 20, 1, milk);
          for (let j = 0; j < 3; j++) {
            const x = 6 + j * 6,
              y = 9 - (j % 2) * 3;
            if (k === 1 || k === 2) {
              orb(x, y, 3, 3, k === 1 ? gold : red);
              b(x, y - 4, 3, 2, leaf);
              b(x - 1, y - 1, 1, 1, white);
            } else charm(x, y);
          }
          break;
        case 5:
          if (k === 0)
            for (const x of [6, 13]) {
              f(x, 1, 5, 11, white);
              b(x + 2, 3, 1, 6, pink);
            }
          if (k === 1) orb(5, 19, 4, 2, water);
          if (k === 2) {
            orb(18, 14, 5, 7, wood);
            o(18, 13, 2, 4, light);
          }
          orb(11, 18, 7, 5, k === 2 ? light : white);
          orb(11, 12, 7, 6, k === 2 ? light : white);
          for (let x of [8, 14]) b(x, 11, 1, 2, ink);
          b(10, 13, 3, 1, k === 3 ? light : wood);
          b(6, 14, 2, 1, peach);
          b(14, 14, 2, 1, peach);
          if (!k) bud(16, 8, pink);
          if (k === 1) {
            b(2, 14, 5, 1, ink);
            b(17, 14, 5, 1, ink);
            b(5, 18, 13, 2, blue);
          }
          if (k === 2) {
            for (let x of [5, 14]) f(x, 4, 4, 4, wood);
            orb(10, 19, 3, 3, wood);
            b(7, 17, 7, 2, milk);
          }
          if (k === 3) {
            f(6, 2, 11, 5, red);
            b(4, 6, 15, 2, dark);
            b(6, 17, 10, 2, red);
            orb(19, 19, 4, 4, white);
            b(18, 18, 1, 1, ink);
            b(21, 18, 1, 1, ink);
          }
          break;
        case 6:
          rail(11, 9);
          f(6, 21, 13, 3, c);
          if (k === 0) {
            for (let j = 0; j < 6; j++) {
              b(12 + j, 3 + j, 2, 6, pink);
              b(5 + j, 10 + j, 2, 6, berry);
              b(5 + j, 8 - j, 6, 2, peach);
              b(12 + j, 15 - j, 6, 2, red);
            }
            star(12, 10, gold);
          }
          if (k === 1) {
            f(8, 7, 9, 11, blue);
            roof(1, red);
            star(12, 12, white);
            star(4, 17, gold);
            star(20, 9, mint);
          }
          if (k === 2) {
            for (let j = -6; j <= 6; j++) {
              let w = 6 - Math.abs(j);
              b(12 - w, 9 + j, w * 2 + 1, 1, j < 0 ? red : gold);
              b(12, 9 + j, 1, 1, wood);
            }
            b(6, 9, 13, 1, wood);
            heart(16, 15, red);
          }
          if (k === 3) {
            for (let y of [6, 10, 14])
              for (let j = 0; j < 6; j++) {
                const w = j + y / 2 - 3;
                b(12 - w, y + j, w * 2 + 1, 1, j === 5 ? white : j === 4 ? dark : leaf);
              }
            star(12, 4, gold);
            for (let [x, y] of [
              [9, 11],
              [15, 13],
              [8, 17],
              [11, 15],
              [16, 17],
              [13, 9],
            ])
              b(x, y, 2, 2, x % 2 ? gold : red);
          }
          break;
        case 7:
          if (!k) {
            for (let j = -3; j <= 3; j++)
              f(4 + Math.abs(j), 11 + j * 2, 16 - 2 * Math.abs(j), 4, j % 2 ? light : gold);
            orb(12, 14, 3, 3, ink);
            f(3, 20, 18, 3, wood);
            bud(4, 17, white);
          } else {
            f(4, 10, 16, 13, k === 1 ? light : wood);
            f(10, 16, 5, 7, c);
            if (k === 1) {
              for (let x of [3, 9, 15]) f(x, 6, 6, 9, milk);
              b(11, 1, 1, 6, ink);
              b(12, 1, 5, 3, red);
            }
            if (k === 2) {
              orb(12, 9, 10, 6, red);
              o(8, 8, 2, 2, milk);
              o(16, 6, 2, 2, milk);
              b(5, 12, 14, 2, peach);
            }
            if (k === 3) {
              roof(4, red);
              b(3, 10, 18, 2, white);
              for (let x = 5; x <= 19; x += 3) b(x, 12, 2, 3, d);
              heart(12, 6, white);
            }
          }
          break;
        case 8:
          rail(11, 8);
          f(5, 21, 14, 3, wood);
          if (k <= 1) {
            for (let j = 0; j < 8; j++) {
              b(9 - j, 4 + j, 6 + j * 2, 1, c);
              b(10 - j, 4 + j, 4 + 2 * j, 1, a);
              b(11 - Math.floor(j / 3), 4 + j, 2 + 2 * Math.floor(j / 3), 1, white);
            }
            for (let x of [3, 7, 11, 15, 19]) b(x, 12, 3, 2, x === 11 ? milk : a);
            if (!k) bud(12, 4, pink);
            else star(12, 4, gold);
          }
          if (k === 2) {
            f(2, 12, 20, 4, wood);
            f(7, 12, 10, 8, red);
            orb(12, 9, 5, 4, milk);
            f(7, 2, 10, 5, light);
            b(4, 6, 16, 2, wood);
            b(10, 9, 1, 2, ink);
            b(14, 9, 1, 2, ink);
          }
          if (k === 3) {
            f(5, 4, 10, 12, red);
            f(6, 12, 14, 8, red);
            b(7, 13, 7, 3, red);
            f(4, 3, 12, 5, white);
            b(16, 13, 3, 6, white);
            star(10, 11, milk);
          }
          break;
        case 9:
          if (!k) {
            f(1, 15, 22, 8, pink);
            for (let x of [3, 9, 15]) b(x, 16, 3, 6, milk);
            f(5, 10, 14, 8, light);
            for (let x of [7, 12, 17]) {
              orb(x, 10, 2, 3, red);
              b(x - 1, 6, 3, 2, leaf);
            }
          }
          if (k === 1) {
            orb(12, 16, 10, 6, dark);
            o(12, 15, 9, 5, mint);
            o(12, 14, 8, 4, red);
            for (let x of [8, 12, 16]) b(x, 14, 1, 2, ink);
            b(12, 3, 1, 9, wood);
            for (let j = 0; j < 7; j++) b(13, 3 + j, j + 1, 1, white);
          }
          if (k === 2) {
            f(5, 5, 14, 14, wood);
            b(6, 6, 12, 9, milk);
            f(3, 13, 18, 10, wood);
            b(4, 16, 16, 2, light);
            for (let x of [6, 12, 18]) charm(x, x === 12 ? 9 : 13);
          }
          if (k === 3) {
            orb(12, 19, 3, 4, wood);
            orb(12, 13, 7, 7, gold);
            f(3, 16, 18, 4, light);
            b(7, 11, 2, 5, milk);
            heart(9, 4, red);
            heart(15, 4, red);
            star(12, 7, white);
          }
      }
    } else if (i === 0 || i === 42) {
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
