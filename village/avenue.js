// Original tile and sprite atlas. The same stamp functions draw the canvas, album and vector exports.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    C = node ? require('./city') : root.City,
    G = node ? require('./goods') : root.VillageGoods,
    A = node ? require('./porch') : root.Porch,
    I = node ? require('./interior') : root.VillageInterior;
  const { ink, wood, toast, white, cream, rose, gold, leaf, brush } = G,
    { X, Y, W, H, range, at, ground, path, elevation, wet, district, front } = C;
  const words = (a, b, c) => {
    const t = [a, b, c].map((s) => s.split(','));
    if (!t.every((q) => q.length === t[0].length)) throw Error('city translation');
    return t[0].map((_, j) => t.map((r) => r[j]).join('|'));
  };
  const names = [
    ...words(
      '시계 광장,분수 공원,초등학교,놀이터,운동장,동물 카페,시장,영화관,사진관,소방서,숲 도서관,야외 공연장,병원,피크닉 공원,나비 온실,풍차,곡물 창고,농산물 직판장,과수원,치즈 공방,천문대,호텔,온천,놀이공원,미술관,여객 터미널,수산 시장,등대,해양 박물관,바다 전망대,수목원,조각 정원,공연 광장,시청,음악 학교,빵집,우체국,꽃집,기차역,자전거 대여소,야영장,전망 탑,눈꽃 극장,목공소,동물 병원,수영장,차밭,제과 학교,기상 관측소,유리 공방,섬 연구소,별빛 궁전',
      'Clock plaza,Fountain park,School,Playground,Sports field,Café,Market,Cinema,Photo studio,Fire station,Forest library,Amphitheatre,Hospital,Picnic park,Butterfly house,Windmill,Granary,Farm market,Orchard,Dairy,Observatory,Hotel,Hot spring,Funfair,Gallery,Ferry terminal,Fish market,Lighthouse,Marine museum,Lookout,Arboretum,Sculpture garden,Music square,City hall,Music school,Bakery,Post office,Florist,Train station,Bike rental,Campground,View tower,Snow theatre,Workshop,Animal clinic,Pool,Tea field,Pastry school,Weather station,Glass studio,Island lab,Star palace',
      '時計広場,噴水公園,小学校,遊び場,運動場,動物カフェ,市場,映画館,写真館,消防署,森の図書館,野外劇場,病院,ピクニック公園,蝶の温室,風車,穀物庫,直売所,果樹園,チーズ工房,天文台,ホテル,温泉,遊園地,美術館,旅客ターミナル,魚市場,灯台,海洋博物館,海の展望台,植物園,彫刻の庭,音楽広場,市役所,音楽学校,パン屋,郵便局,花屋,駅,貸自転車,キャンプ場,展望塔,雪の劇場,木工所,動物病院,プール,茶畑,製菓学校,気象台,ガラス工房,島の研究所,星の宮殿',
    ),
    ...words(
      '소나무,전나무,가문비,잣나무,측백,낙엽송,단풍나무,벚꽃나무,은행나무,자작나무,대나무,왕대,매화,수양버들,느티나무,밤나무,참나무,동백,사과나무,배나무,복숭아,감나무,귤나무,레몬나무,자두나무,망고나무,야자수,올리브,무화과,모과',
      'Pine,Fir,Spruce,Korean pine,Cedar,Larch,Maple,Cherry,Ginkgo,Birch,Bamboo,Giant bamboo,Plum blossom,Willow,Zelkova,Chestnut,Oak,Camellia,Apple,Pear,Peach,Persimmon,Mandarin,Lemon,Plum,Mango,Palm,Olive,Fig,Quince',
      '松,モミ,トウヒ,五葉松,ヒノキ,カラマツ,カエデ,桜,イチョウ,白樺,竹,マダケ,梅,柳,ケヤキ,栗,ナラ,椿,リンゴ,梨,桃,柿,ミカン,レモン,スモモ,マンゴー,ヤシ,オリーブ,イチジク,カリン',
    ),
    ...words(
      '데이지,장미,민들레,해바라기,수국,라벤더,튤립,제비꽃,달맞이꽃,양귀비,백합,은방울꽃,코스모스,안개꽃,진달래,수선화,작약,국화,카네이션,금잔화,고사리,이끼,클로버,보리,갈대,야생초,강아지풀,산딸기,억새,로즈메리,빨간 버섯,표고,송이,느타리,양송이,꾀꼬리버섯,팽이,별버섯,달버섯,빛버섯',
      'Daisy,Rose,Dandelion,Sunflower,Hydrangea,Lavender,Tulip,Violet,Primrose,Poppy,Lily,Lily of the valley,Cosmos,Baby’s breath,Azalea,Daffodil,Peony,Chrysanthemum,Carnation,Marigold,Fern,Moss,Clover,Barley,Reed,Meadow grass,Foxtail,Raspberry,Silver grass,Rosemary,Red cap,Shiitake,Pine mushroom,Oyster mushroom,Button cap,Chanterelle,Enoki,Star cap,Moon cap,Glow cap',
      'デイジー,バラ,タンポポ,ヒマワリ,アジサイ,ラベンダー,チューリップ,スミレ,月見草,ヒナゲシ,ユリ,スズラン,コスモス,カスミソウ,ツツジ,水仙,シャクヤク,菊,カーネーション,キンセンカ,シダ,コケ,クローバー,大麦,アシ,野草,エノコログサ,木苺,ススキ,ローズマリー,赤キノコ,シイタケ,マツタケ,ヒラタケ,マッシュルーム,アンズタケ,エノキ,星キノコ,月キノコ,光キノコ',
    ),
    ...words(
      '조약돌,강돌,현무암,수정,자수정,호박석,장미석,화강암,산호석,이끼 바위,새둥지,벌통,나비집,다람쥐집,연꽃 수반,오리 연못,반딧불이 등,달 토끼상,물레방아,여우 석상,가로등,통나무 등,풍경,들꽃 울타리,나무 벤치,등나무 의자,그네,정자,꽃 아치,쉼터',
      'Pebbles,River stones,Basalt,Quartz,Amethyst,Amber,Rose quartz,Granite,Coral rock,Moss rock,Nest,Beehive,Butterfly box,Squirrel house,Lotus bowl,Duck pool,Firefly light,Moon rabbit,Waterwheel,Fox statue,Streetlight,Log lantern,Wind chime,Flower fence,Wood bench,Wicker chair,Swing,Gazebo,Flower arch,Shelter',
      '小石,川石,玄武岩,水晶,紫水晶,琥珀,紅水晶,花崗岩,珊瑚石,苔石,鳥の巣,蜂の巣,蝶の家,リスの家,蓮鉢,アヒル池,蛍の灯,月兎,水車,狐の像,街灯,丸太灯,風鈴,花柵,ベンチ,籐椅子,ブランコ,東屋,花アーチ,休憩所',
    ),
  ];
  const colors = ['#d56b68', '#4fa899', '#9d83c6', '#e99d52', '#5f8fc6', '#c775a1', '#76aa59', '#765a7c'];
  const accents = ['#ffabb5', '#8ce3c0', '#d0bbfc', '#ffcd70', '#9acaf3', '#ffc6ec', '#c5e883', '#c4acdc'];
  const blossoms = [
    white,
    '#ef6282',
    '#ffe254',
    '#ffa630',
    '#99adff',
    '#b977e6',
    '#fb8e91',
    '#ce84fe',
    '#fdf5bb',
    '#ff554e',
  ];
  const S = 24,
    shadow = '#48365342';
  const stamp = (i, angle = 0) => ({ x: X(i) * S + 12, y: Y(i) * S + 12, angle });
  const round = (B, x, y, w, h, c) => {
    for (let j = 0; j < h; j += 2) {
      const d = Math.max(
        1,
        Math.round((w * Math.sqrt(Math.max(0, 1 - (((j + 1) / h) * 2 - 1) ** 2))) / 4) * 2,
      );
      B.b(x - d, y + j, d * 2, 2, c);
    }
  };
  const cache = new Map();
  function object(k, r, color, state, frame = 0, age = 2) {
    const night = state.time === 'night',
      ice = state.season === 'winter',
      fall = state.season === 'autumn',
      pink = state.season === 'spring',
      key = [k, r, color, state.season, night, frame, age].join('.');
    if (cache.has(key)) return cache.get(key);
    if (cache.size > 1700) cache.clear();
    const B = brush(),
      { a, b, f, o, dot } = B;
    const hue = colors[k % 8],
      light = accents[k % 8],
      house = k >= C.home,
      roof = colors[color % 8],
      wall = accents[(color >> 3) % 8],
      pane = night ? '#ffdb7a' : accents[(color >> 6) % 8],
      sign = colors[(color >> 9) % 8];
    const shadow = '#48365342';
    if (C.isBuilding(k)) {
      o(-32, -3, 64, 8, shadow);
      if (k >= C.garden) {
        f(-32, -32, 64, 33, leaf, wood, 2);
        b(-29, -28, 58, 23, ice ? '#d5edf5' : '#aade7e');
        for (const x of [-27, -18, 18, 27]) {
          f(x - 2, -39, 5, 39, cream);
          f(x - 3, -40, 7, 5, sign);
        }
        for (let j = 0; j < 12; j++) {
          let x = (j % 6) * 8 - 21,
            y = -12 - Math.floor(j / 6) * 13;
          b(x, y, 2, 8, leaf);
          dot(x, y, blossoms[(k + color + (j % 3)) % 10], 3);
          b(x, y, 2, 2, gold);
        }
        f(-10, -8, 20, 11, toast);
        b(-7, -6, 14, 4, light);
      } else if ([1, 3, 4, 11, 13, 18, 23, 30, 31, 32, 40, 45, 46].includes(k)) {
        f(-32, -32, 64, 34, cream, wood, 2);
        f(-29, -28, 58, 26, [1, 45].includes(k) ? '#58cad9' : '#90cf76', leaf);
        for (const x of [-27, 27]) {
          f(x - 2, -34, 4, 32, wood);
          for (let j = 0; j < 4; j++) dot(x, -31 + j * 8, blossoms[(k + j) % 10]);
        }
        if (k === 1 || k === 31) {
          f(-4, -35, 8, 27, toast);
          f(-17, -25, 34, 6, white);
          f(-9, -39, 18, 7, cream);
          dot(0, -45, gold, 4);
          for (let j = 0; j < 10; j++)
            for (const n of [-1, 1]) b(n * (4 + j * 2), -36 + j * j * 0.31, 3, 5, k === 1 ? '#dbffff' : gold);
        } else if (k === 23) {
          f(-3, -40, 6, 35, wood);
          for (let j = 0; j < 14; j++) {
            const h = ((j + frame * 0.17) * Math.PI) / 7;
            const x = Math.cos(h) * 23,
              y = Math.sin(h) * 23 - 39;
            f(x - 5, y - 4, 11, 9, colors[j % 8]);
            b(x - 2, y - 3, 5, 4, cream);
            for (let n = 0; n < 7; n++) b((x * n) / 7, -39 + Math.sin(h) * n * 3, 2, 2, wood);
          }
          dot(0, -38, gold, 5);
        } else if (k === 4 || k === 45) {
          f(-22, -23, 44, 17, k === 4 ? leaf : '#6cbfe6', white);
          b(-1, -24, 2, 17, white);
          for (const x of [-20, 14]) f(x, -16, 6, 7, cream);
        } else if (k === 3 || k === 40) {
          for (let j = 0; j < 12; j++) f(-20 + j, -37 + j * 2, 40 - j * 2, 6, k === 3 ? rose : gold);
          for (let j = 0; j < 8; j++) b(7 + j * 2, -23 + j * 2, 6, 4, white);
          f(-9, -17, 15, 12, wood);
        } else if (k === 11 || k === 32) {
          f(-24, -44, 48, 34, ink);
          f(-26, -13, 52, 9, toast);
          for (let j = 0; j < 7; j++) f(-25 + j * 7, -48, 9, 11, j % 2 ? gold : rose);
          for (let j = -1; j <= 1; j++) {
            b(14 * j, -31, 2, 12, gold);
            o(14 * j - 5, -22, 7, 5, cream);
          }
        } else
          for (let j = -1; j <= 1; j++)
            for (let l = 0; l < 2; l++) {
              o(j * 16 - 6, -25 + l * 11, 14, 8, k === 13 ? cream : leaf);
              dot(j * 16, -24 + l * 11, blossoms[(k + l) % 10], 3);
            }
      } else {
        const w = r % 2 ? 21 : 30,
          h = house ? 31 : 30 + (k % 3) * 5;
        f(-w, -h, w * 2, h, wall, ink, 2);
        b(-w + 2, -h + 1, 2 * w - 4, 7, shadow);
        f(-w - 1, -5, w * 2 + 2, 6, toast);
        if (k === 27 || k === 41 || k === 15 || k === 51) {
          f(-13, -61, 26, 40, k === 27 ? white : wall, ink, 2);
          f(-15, -64, 30, 8, roof);
          for (const q of [-1, 1]) f(q * 6 - 3, -54, 7, 10, pane);
        }
        if ([14, 20, 48, 50].includes(k)) {
          round(B, 0, -h - 34, 46, 40, ink);
          round(B, 0, -h - 32, 42, 38, k === 20 ? '#7977b8' : pane);
          b(-3, -h - 32, 5, 27, white);
          for (let j = 0; j < 13; j++) b(7 + j, -h - 23 - j, 6, 6, wood);
          f(14, -h - 37, 11, 8, gold);
        } else {
          f(9, -h - 22, 9, 18, toast);
          f(7, -h - 24, 13, 5, cream);
        }
        const peak = house ? 6 : 4 + (k % 4);
        for (let j = 0; j < peak; j++) {
          const l = w - (peak - 1 - j) * 3 + 3,
            y = -h - peak * 3 + j * 3;
          f(-l, y, l * 2, 7, ice && j < peak - 2 ? '#bcdbe8' : roof);
          b(-l + 2, y + 1, l * 2 - 4, 1, ice ? white : '#ffffff80');
        }
        for (const s of [-1, 1]) {
          const x = s * (w - 10);
          f(x - 6, -24, 12, 13, pane, wood, 2);
          b(x - 4, -18, 8, 1, cream);
          b(x, -22, 1, 10, cream);
          f(x - 8, -11, 16, 4, toast);
          for (let j = -1; j <= 1; j++) dot(x + j * 5, -12, blossoms[(k + r) % 10]);
        }
        f(-8, -21, 16, 22, sign, ink, 2);
        f(-5, -18, 10, 8, pane);
        b(3, -6, 3, 3, gold);
        f(-10, -2, 20, 4, cream);
        if (r)
          for (let j = 0; j < 5; j++) b((r === 1 ? -1 : r === 3 ? 1 : 0) * (w + 1), -4 - j * 3, 4, 3, sign);
        if ([5, 6, 8, 9, 17, 19, 22, 25, 26, 35, 37, 39, 43, 47].includes(k))
          for (let j = -3; j <= 3; j++) f(((w - 4) / 3) * j - 4, -h, 9, 10, j % 2 ? cream : roof);
        const y = -h - 8;
        f(-11, y - 9, 22, 18, white, ink, 2);
        if (k === 0 || k === 38) {
          o(-6, y - 6, 12, 12, sign);
          b(0, y - 5, 1, 6, white);
          b(0, y, 5, 1, white);
        } else if ([12, 44].includes(k)) {
          b(-2, y - 6, 5, 12, rose);
          b(-6, y - 2, 13, 5, rose);
        } else if (k === 5 || k === 19) {
          f(-6, y - 4, 10, 8, toast);
          f(3, y - 3, 5, 5, sign);
          b(-2, y - 7, 2, 3, rose);
        } else if (k === 7 || k === 8) {
          f(-7, y - 5, 14, 10, sign);
          b(-2, y - 3, 5, 5, white);
          b(5, y - 6, 2, 2, gold);
        } else if (house) {
          o(-4, y - 2, 9, 7, hue);
          for (let j = -1; j <= 1; j++) dot(j * 5, y - 4, hue);
        } else
          for (let j = -1; j <= 1; j++) {
            b(
              j * 5 - 2,
              y - ((k + (j + 1) * 3) % 6),
              4,
              6 + ((k + (j + 1) * 3) % 6),
              colors[(k + j + 4) % 8],
            );
            dot(j * 5, y - 3, gold);
          }
        if (k === 15) {
          for (let j = 0; j < 4; j++)
            for (let n = 2; n < 26; n++) {
              const h = ((j + frame / 8) * Math.PI) / 2;
              b(Math.cos(h) * n - 2, -40 + Math.sin(h) * n, 5, 3, n < 9 ? wood : cream);
            }
          dot(0, -39, gold, 4);
        }
        if (house) {
          for (const n of [-1, 1]) {
            f(n * 24 - 7, -6, 14, 7, wood);
            for (let j = -1; j <= 1; j++)
              dot(n * 24 + j * 4, -7 - (j % 2) * 2, blossoms[(k + color) % 10], 3);
          }
        }
      }
    } else {
      o(-10, -2, 20, 5, shadow);
      const bend = frame === 1 ? 1 : frame === 3 ? -1 : 0;
      if (C.tree(k)) {
        const h = 17 + age * 8 + (k % 7);
        f(-3, -h, 7, h, toast);
        b(-2, -h, 2, h - 1, k === 61 ? white : wood);
        const top = ice
          ? '#e2f7ff'
          : fall
            ? ['#f79d52', '#e96e59', '#f9bf59'][k % 3]
            : pink && [59, 64, 69, 72].includes(k)
              ? '#ffb9cc'
              : ['#8fce66', '#a9d968', '#6bbf7b', '#95d779'][k % 4];
        const shade = ice ? '#77a9c8' : fall ? '#ba6550' : top === '#ffb9cc' ? '#d8799a' : '#42816b';
        if (k === 62 || k === 63) {
          for (let j = -1; j <= 1; j++) {
            f(j * 6 - 2, -h + j * 5, 5, h - j * 5, leaf);
            for (let n = 1; n < 4; n++) {
              b(j * 6 - 3, -n * 8, 7, 2, gold);
              o(j * 6 + bend, -h + n * 4, 10, 3, top);
            }
          }
        } else if (k < 58) {
          for (let j = 0; j <= 2; j++)
            for (let v = 0; v < 5; v++) {
              const w = age * 2 + j * 2 + v * 2;
              b(bend - w - 1, -h - 14 + j * 7 + v * 3, 2 * w + 2, 6, ink);
              b(bend - w, -h - 13 + j * 7 + v * 3, 2 * w, 4, v < 3 ? top : shade);
            }
        } else {
          const w = 20 + age * 7 + (k % 3) * 2;
          round(B, bend, -h - 13, w + 4, h + 8, ink);
          round(B, bend, -h - 11, w, h + 4, shade);
          round(B, bend - 1, -h - 10, w - 3, h - 3, top);
          for (const side of [-1, 1]) {
            const x = bend + side * Math.floor(w * 0.3);
            round(B, x, -h + 1 + side, Math.floor(w * 0.48), h * 0.59, ink);
            round(B, x, -h + 2 + side, Math.floor(w * 0.48) - 3, h * 0.56, shade);
            round(B, x - 1, -h + 1 + side, Math.floor(w * 0.48) - 4, h * 0.44, top);
            b(x - 3, -h + 4 + side, 6, 2, '#ffffff82');
          }
          round(B, bend - 2, -h - 9, w - 9, h * 0.7, top);
          b(bend - 7, -h - 7, 8, 2, '#ffffffa0');
          b(bend - 9, -h - 5, 4, 2, '#ffffff88');
          for (let n = 0; n < 8; n++) {
            const x = -w / 3 + ((n * 7 + k) % (w * 0.66)),
              y = -h + ((k + 3 * n) % Math.max(7, h - 9));
            if (k >= 70 && n % 2 === 0 && !ice) dot(x + bend, y, blossoms[(k + 1) % 10], 3);
            else b(x + bend, y, 4, 2, n % 2 ? shade : '#fffacc99');
          }
        }
      } else if (k < 122) {
        for (let j = -1; j <= 1; j++) {
          const x = j * 6 + bend,
            y = -4 - ((k + j * 3 + 5) % 6) - age * 2;
          b(x, y, 2, -y, leaf);
          o(x - 3, -5, 7, 4, leaf);
          if (k < 102) {
            dot(x, y, blossoms[(k - 82) % 10], 2 + Math.floor((k - 82) / 10));
            b(x, y, 2, 2, gold);
          } else if (k < 112) {
            o(x - 3, y, 7, 6, k === 109 ? rose : hue);
            b(x, y, 3, 2, leaf);
          } else {
            f(x - 2, y, 5, -y, cream);
            o(x - 5, y - 4, 11, 6, hue);
            b(x - 2, y - 2, 2, 2, white);
          }
        }
      } else if (k === 130) {
        for (let j = -2; j <= 2; j++) {
          f(j * 4 - 2, -6 - j * j, 5, 9, rose);
          b(j * 4 - 2, -8 - j * j, 4, 3, '#ffb795');
        }
        o(-10, -3, 20, 5, toast);
      } else if (k < 132) {
        for (let j = 0; j < 3; j++) {
          const h = 4 + ((k + j * 3) % 8);
          f(-10 + j * 6, -h, 9, h, k % 3 === 0 ? light : '#8f91ac');
          b(-8 + j * 6, -h + 1, 4, 2, white);
        }
      } else if (k === 132) {
        o(-10, -8, 21, 10, wood);
        o(-9, -8, 18, 7, toast);
        for (const x of [-5, 1]) o(x, -10, 5, 7, cream);
      } else if (k === 133) {
        for (let j = 0; j < 5; j++) f(-8 + Math.abs(j - 2), -17 + 3 * j, 17 - 2 * Math.abs(j - 2), 5, gold);
        b(-2, -8, 5, 5, wood);
      } else if (k === 140) {
        f(-11, -4, 23, 6, '#60cde7');
        for (let n = 0; n < 16; n++) {
          const a = ((n + frame * 0.5) * Math.PI) / 8;
          b(Math.cos(a) * 10 - 2, -12 + Math.sin(a) * 10, 5, 5, wood);
          if (n % 2 === 0) for (let j = 0; j < 9; j++) b(Math.cos(a) * j, -12 + Math.sin(a) * j, 2, 2, toast);
        }
        dot(0, -11, gold, 2);
      } else if (k === 141 || k === 139) {
        f(-10, -6, 21, 7, '#b6adbf');
        o(-8, -19, 16, 16, cream);
        for (const s of [-1, 1]) {
          f(s * 6 - 2, -26, 5, k === 139 ? 12 : 7, cream);
          b(s * 4, -13, 2, 2, ink);
        }
        b(-1, -10, 3, 2, rose);
      } else if (k === 148) {
        for (const x of [-10, 9]) {
          f(x - 1, -24, 4, 24, toast);
          b(x * 0.66, -21, 2, 15, wood);
        }
        f(-12, -25, 25, 5, wood);
        f(-8, -8, 17, 5, gold);
      } else if (k === 150) {
        for (const x of [-10, 9]) {
          f(x - 1, -21, 4, 21, leaf);
          for (let j = 0; j < 3; j++) dot(x, -4 - j * 7, blossoms[1 + j], 3);
        }
        o(-13, -26, 26, 8, leaf);
        for (let j = -1; j <= 1; j++) dot(7 * j, -22, rose, 3);
      } else if (k === 136 || k === 137) {
        o(-12, -8, 24, 11, '#68cddd');
        o(-8, -7, 9, 5, leaf);
        dot(4, -9, k === 136 ? rose : gold, 4);
        b(7, -9, 4, 2, toast);
      } else if ([138, 142, 143, 144].includes(k)) {
        f(-2, -26, 5, 26, wood);
        f(-6, -30, 13, 11, night ? gold : cream, ink, 2);
        f(-8, -33, 17, 5, hue);
        b(-1, -27, 2, 5, white);
      } else if (k === 146 || k === 147 || k === 145) {
        for (let n of [-1, 1]) f(n * 8 - 1, -13, 4, 14, toast);
        for (let n = 0; n < 3; n++) f(-11, -14 + n * 4, 24, 5, k === 146 ? toast : light);
      } else {
        for (let s of [-1, 1]) f(s * 7 - 2, -17, 5, 17, wood);
        f(-11, -22, 23, 9, hue);
        o(-7, -18, 15, 7, light);
        dot(0, -12, gold, 3);
        if (k < 142) f(-6, -13, 13, 11, cream);
      }
    }
    cache.set(key, a);
    return a;
  }

  function vehicle(m, frame = 0) {
    const B = brush(),
      { b, f, o, dot } = B;
    const color = ['#4eba98', '#ea6059', '#e27259', '#64689b', '#4b9fda', '#f5a64b'][m];
    if (m === 1) {
      for (let s of [-1, 1]) {
        o(s * 10 - 6, -10, 12, 12, ink);
        o(s * 10 - 4, -8, 8, 8, cream);
        b(s * 10 - 1, -5, 3, 3, wood);
      }
      f(-11, -11, 21, 5, rose);
      b(8, -17, 3, 13, ink);
      b(5, -17, 9, 3, wood);
      b(-6, -7 + frame, 6, 2, gold);
    } else {
      const w = [21, 13, 24, 30, 23, 15][m],
        y = m === 5 ? -11 : 0;
      if (m === 2 || m === 5) {
        f(-2, -34 + y, 4, 14, wood);
        f(-8, -35 + y, 16, 5, toast);
      }
      for (let n of [-1, 1]) if (m < 4) o(n * (w - 8) - 4, -6, 9, 9, ink);
      f(-w, -22 + y, w * 2, 20, color, ink, 2);
      f(-w + 1, -25 + y, 2 * w - 2, 5, cream);
      for (let i = 0; i < Math.floor(w / 6); i++) f(-w + 4 + i * 12, -19 + y, 10, 9, '#bde4ef');
      b(-w + 2, y - 9, w * 2 - 4, 3, gold);
      dot(w - 3, -6 + y, cream);
      if (m === 4) {
        for (let j = 0; j < 4; j++) b(-26 + j * 3, -7 + j * 2, 52 - 6 * j, 3, j % 2 ? wood : cream);
        b(-27, -1, 55, 2, white);
        f(-3, -33, 6, 10, wood);
        f(-2, -35, 13, 7, rose);
      }
      if (m === 3) {
        f(10, -32, 9, 10, ink);
        o(10 + frame * 2, -39, 10, 6, cream);
      }
    }
    return B.a;
  }
  const seasonColor = (z, s) =>
    s === 'winter'
      ? ['#d7eff5', '#dfeef4', '#c1e3ec', '#eedabc', '#eee2f5', '#aedddf'][z]
      : s === 'autumn'
        ? ['#efb875', '#e8bb7c', '#d2bf6d', '#eda858', '#cfb778', '#9fcf92'][z]
        : ['#aadf89', '#bbd98a', '#81cb88', '#e9c16f', '#bcd985', '#a2d99e'][z];
  const landColor = (t, s, i) =>
    [
      seasonColor(district(i), s),
      '#dfaf75',
      '#ffe19d',
      '#c3b8af',
      '#ebf6ff',
      '#52bcd2',
      '#308ac6',
      '#53cedc',
    ][ground(t)];
  const roadColors = [
    '',
    '#dbb87c',
    '#ad98a0',
    '#c99068',
    '#b77a4f',
    '#716784',
    '#daa169',
    '#7ec7a4',
    '#99797a',
    '#e4a965',
  ];
  function tile(tiles, i, state) {
    const B = brush(),
      { b, o } = B,
      t = tiles[i],
      r = path(t),
      h = elevation(t),
      fill = landColor(t, state.season, i);
    b(0, 0, S, S, fill);
    if (wet(t)) {
      b(i % 13, 4 + (i % 16), 9, 2, '#a6f2ec');
      if (ground(t) === 7) for (let j = 0; j < 3; j++) b(3 + j * 7, 0, 3, 24, '#96e8ef');
    } else {
      for (let j = 0; j < 3; j++)
        b((i * 13 + j * 7) % 20, (i * 23 + j * 11) % 21, 3, 2, j ? '#58394114' : '#ffffff55');
      if (h) b(0, 0, S, S, '#fffacc40');
      const seed = (X(i) * 79 + Y(i) * 113 + i * i) % 137;
      if (!r && ground(t) === 0 && seed % 3 === 0) {
        const x = (seed % 15) + 2,
          y = (seed % 12) + 5;
        b(x, y, 8, 3, '#409d6026');
        b(x + 1, y - 2, 2, 4, '#406a533e');
        b(x + 4, y - 4, 2, 5, '#406a533e');
        if (seed % 2 === 0) {
          b(x + 3, y - 5, 4, 3, state.season === 'winter' ? white : blossoms[seed % 10]);
          b(x + 4, y - 5, 2, 2, gold);
        }
      }
      if (!r && ground(t) === 1 && district(i) === 3) {
        for (let j = 3; j < 24; j += 8) {
          b(0, j, S, 3, '#b78955');
          b(0, j - 1, S, 1, '#ffcf95');
          if (seed % 2) {
            b(j, j - 4, 5, 5, leaf);
            b(j + 2, j - 7, 3, 4, '#fdd665');
          }
        }
      }
    }

    const dirs = [
      [0, -1],
      [-1, 0],
      [1, 0],
      [0, 1],
    ];
    for (const [dx, dy] of dirs) {
      const n = at(X(i) + dx, Y(i) + dy);
      if (n < 0) continue;
      const other = tiles[n],
        coast = wet(t) && !wet(other),
        cliff = h > elevation(other);
      if (coast || cliff || (!wet(t) && !wet(other) && ground(t) > ground(other))) {
        const width = cliff ? 7 : 3,
          x = dx === 1 ? S - width : 0,
          y = dy === 1 ? S - width : 0,
          shade = cliff ? '#b27958' : coast ? '#fff2b4' : landColor(other, state.season, n);
        b(x, y, dx ? width : S, dy ? width : S, shade);
        for (let j = 0; j < 4; j++) {
          const q = (i + j * 17) % 4;
          b(dx ? x - dx * q : 6 * j, dy ? y - dy * q : 6 * j, dx ? width : 6, dy ? width : 6, shade);
          if (cliff) b(dx ? x + 1 : 6 * j, dy ? y + 1 : j * 6, dx ? 3 : 4, dy ? 3 : 4, '#e9b978');
        }
      }
    }
    if (r) {
      const col = roadColors[r],
        has = (x, y) => path(tiles[at(X(i) + x, Y(i) + y)]) > 0;
      const l = has(-1, 0),
        u = has(0, -1),
        right = has(1, 0),
        down = has(0, 1),
        vert =
          r === 4
            ? path(tiles[i - W]) === 4 || path(tiles[i + W]) === 4
            : (u && down && !(l && right)) || (!l && !right);
      const range = (x, y, w, h, c) => (vert ? b(y, x, h, w, c) : b(x, y, w, h, c));
      const x = l ? 0 : 2,
        y = u ? 0 : 2,
        w = 24 - x - (right ? 0 : 2),
        height = 24 - y - (down ? 0 : 2);
      b(x, y, w, height, '#956c56');
      b(x + !l, y + !u, w - !l - !right, height - !u - !down, col);
      if ([3, 4, 6, 8, 9].includes(r))
        for (let j = 0; j < 24; j += 6) {
          range(j, 2, 1, 20, wood);
          range(j + 1, 3, 2, 18, '#ffdcab');
        }
      if (r === 8 || r === 2)
        for (const n of [5, 17]) {
          range(0, n, 24, 3, ink);
          range(0, n, 24, 1, white);
        }
      if (r === 4) for (const n of [0, 21]) range(0, n, 24, 3, wood);
      if (r === 5) {
        for (const n of [1, 17]) range(0, n, 24, 6, ink);
        range(1, 9, 5, 3, cream);
      }
      if (r === 1 || r === 7) {
        range(5, 11, 9, 2, cream);
        if (u && down && l && right) for (let j = 0; j < 4; j++) range(4 + j * 5, 2, 2, 20, cream);
      }
    }
    return B.a;
  }
  function world(plan, g, sim, state) {
    const chunks = new Map();
    const tiles = plan.tiles;
    const groups = Array.from({ length: 60 }, () => []);
    const bucket = (i) => Math.floor(X(i) / 12) + 8 * Math.floor(Y(i) / 12);
    for (const q of plan.things) groups[bucket(q[1])].push(q);
    const get = (cx, cy) => {
      const tag = cx + cy * 8;
      if (chunks.has(tag)) return chunks.get(tag);
      const image = document.createElement('canvas');
      image.width = image.height = S * 12;
      const ctx = image.getContext('2d');
      for (let x = 0; x < 12; x++)
        for (let y = 0; y < 12; y++)
          G.paint(ctx, tile(tiles, at(cx * 12 + x, cy * 12 + y), state), x * S, y * S);
      if (chunks.size >= 20) chunks.delete(chunks.keys().next().value);
      chunks.set(tag, image);
      return image;
    };
    let lastRain = state.weather === 'rain' ? 0 : -100;
    function draw(ctx, cam, t, overlay, playerId, look, festival) {
      const w = ctx.canvas.width,
        h = ctx.canvas.height,
        ox = Math.round(cam.x * S - w / 2),
        oy = Math.round(cam.y * S - h / 2);
      const lo = Math.max(0, Math.floor(ox / S) - 3),
        hi = Math.min(W, Math.ceil((ox + w) / S) + 3),
        top = Math.max(0, Math.floor(oy / S) - 2),
        bottom = Math.min(H, Math.ceil((oy + h) / S) + 5);
      const night = state.time === 'night',
        rain = state.weather === 'rain',
        frame = Math.floor(t * 3) % 4;
      if (rain) lastRain = t;
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#5dbbd1';
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.translate(-ox, -oy);
      const b = (x, y, w, h, c) => {
        ctx.fillStyle = c;
        ctx.fillRect(Math.round(x), Math.round(y), w, h);
      };
      const list = [],
        lights = [],
        add = (x, y, fn) => {
          if (x > ox - 80 && x < ox + w + 80 && y > oy - 24 && y < oy + h + 95) list.push([y, fn]);
        };
      const now = Date.now() / 60000;
      for (let cy = Math.floor(top / 12); cy < Math.ceil(bottom / 12); cy++)
        for (let cx = Math.floor(lo / 12); cx < Math.ceil(hi / 12); cx++) {
          ctx.drawImage(get(cx, cy), cx * 12 * S, cy * 12 * S);
          for (const [k, i, r, color, birth] of groups[cy * 8 + cx]) {
            const x = X(i) * S + 12,
              y = Y(i) * S + 20;
            const age = birth ? Math.min(2, Math.max(0, Math.floor((now - birth) * 2))) : 2;
            const lean = C.tree(k) || (k >= 82 && k < 112) ? Math.round(Math.sin(t * 2 + i)) : 0;
            add(x, y, () => {
              if (sim.player.y >= Y(i) - 2 && sim.player.y < Y(i) && Math.abs(sim.player.x - X(i)) < 2)
                ctx.globalAlpha = 0.47;
              G.paint(
                ctx,
                object(k, r, color, state, k === 15 || k === 23 || k === 140 || C.tree(k) ? frame : 0, age),
                x + lean,
                y,
              );
              if (k >= C.home) G.paint(ctx, A.animal(C.resident(k) % 40), x, y - 36, 0.39);
              ctx.globalAlpha = 1;
            });
            if (night && (C.isBuilding(k) || [138, 142, 143].includes(k))) lights.push([x, y - 20]);
          }
        }
      for (let y = top; y < bottom; y++)
        for (let x = lo; x < hi; x++) {
          const i = at(x, y),
            v = tiles[i],
            u = x * S,
            z = y * S;
          if (wet(v) && !path(v)) {
            b(u + ((x * 7 + Math.floor(t * 5)) % 16), z + 11 + Math.sin(t * 2 + i) * 3, 8, 2, '#cffbf3');
            if (ground(v) === 7)
              for (let j = 0; j < 4; j++) b(u + 6 * j, z + ((frame * 6 + j * 5) % 20), 3, 5, white);
            if (i % 13 === 1) {
              const px = u + 8 + Math.sin(t + i) * 5;
              b(px, z + 9, 8, 4, ink);
              b(px - 3, z + 8, 3, 6, ink);
              b(px + 5, z + 9, 2, 2, white);
            }
            if (i % 29 === 2) {
              const py = z + 10 + Math.sin(t) * 2;
              b(u + 8, py, 9, 6, cream);
              b(u + 13, py - 4, 5, 6, gold);
              b(u + 17, py - 2, 4, 2, toast);
            }
            if (i % 31 === 5) {
              b(u + 3, z + 7, 10, 7, leaf);
              b(u + 5, z + 5, 5, 5, rose);
            }
          } else if (!path(v) && t - lastRain < 36 && i % 12 === 7) b(u + 3, z + 14, 16, 4, '#83cad699');
          if (overlay.grid) {
            b(u, z, S, 1, '#6044552c');
            b(u, z, 1, S, '#6044552c');
          }
        }
      if (overlay.grid) for (const n of g.doors) b(X(n) * S + 7, Y(n) * S + 6, 11, 9, '#fff9ad');
      for (const { m, route, l, r } of g.links) {
        if (m === 5 || overlay.routes) {
          ctx.strokeStyle = m === 5 ? wood : colors[m];
          ctx.lineWidth = m === 5 ? 2 : 3;
          ctx.beginPath();
          for (const i of route) ctx.lineTo(X(i) * S + 12, Y(i) * S + 10 - (m === 5 ? 42 : 0));
          ctx.stroke();
        }
        for (const i of [l, r]) {
          const x = X(i) * S + 5,
            y = Y(i) * S + 13;
          if (m === 4) {
            for (let j = 0; j < 4; j++) {
              b(x + j * 5 - 2, y + 4, 4, 10, toast);
              b(x + j * 5 - 2, y + 12, 5, 2, wood);
            }
          }
          if (m === 0 || m === 3) {
            b(x - 7, y - 2, 16, 3, wood);
            b(x - 6, y - 18, 2, 18, wood);
            b(x - 9, y - 21, 21, 5, ink);
            b(x - 7, y - 21, 17, 3, m ? rose : leaf);
          }
          b(x, y - (m === 5 ? 42 : 15), 2, m === 5 ? 42 : 15, ink);
          b(x - 4, y - 17, 11, 9, ink);
          b(x - 3, y - 16, 9, 7, colors[m]);
          b(x - 1, y - 14, 5, 2, cream);
        }
      }
      const car = (v, passenger) => {
        const x = Math.round(v.x * S + 12),
          y = Math.round(v.y * S + 16);
        add(x, y, () => {
          ctx.save();
          ctx.translate(x, y);
          if (v.face === 'left') ctx.scale(-1, 1);
          G.paint(ctx, vehicle(v.m, frame));
          if (v.paused) b(15, -29, 5, 5, rose);
          if (passenger !== undefined) drawFriend(passenger, 0, v.m === 1 ? -8 : v.m === 5 ? -25 : -16, 0.52);
          ctx.restore();
        });
      };
      function drawFriend(id, x, y, scale, step = 0, act = 1) {
        if (id < 0) I.draw(ctx, [{ x, y, scale, angle: 0, art: I.buddy(playerId, look, t, step) }]);
        else G.paint(ctx, A.animal(id % 40, step ? frame : 0, act, rain, -1, festival), x, y, scale);
      }
      for (const v of sim.cars) car(v);
      for (const a of [...sim.residents, sim.player]) {
        if (a.ride) {
          car(a.ride, a.id);
          continue;
        }
        const x = Math.round(a.x * S + 12),
          y = Math.round(a.y * S + 16);
        add(x, y, () => {
          const act = a.moving
            ? 1
            : { music: 11, shop: 3, picnic: 4, photo: 5, rest: 12, work: 2, garden: 2 }[a.activity] || 1;
          b(x - 8, y - 2, 16, 4, shadow);
          ctx.save();
          ctx.translate(x, y);
          if (a.face === 'left') ctx.scale(-1, 1);
          drawFriend(
            a.id,
            0,
            act === 11 ? -Math.round(2 * Math.abs(Math.sin(t * 5))) : 0,
            a.id < 0 ? 0.73 : 0.65,
            a.moving ? Math.sin(t * 13) : 0,
            act,
          );
          ctx.restore();
          if (a.id < 0) {
            b(x - 4, y - 42, 9, 3, gold);
            b(x - 2, y - 39, 5, 2, cream);
          } else if (!a.moving && a.activity === 'garden') {
            b(x + 9, y - 13, 9, 6, '#56c9ef');
            b(x + 15, y - 16, 7, 4, '#7be8ff');
            for (let j = 0; j < 4; j++) b(x + 20 + j * 3, y - 14 + ((j + frame) % 4) * 3, 2, 2, '#80f8ff');
          } else if (!a.moving && act === 11) {
            b(x + 8, y - 33, 3, 8, ink);
            b(x + 4, y - 27, 6, 4, ink);
          } else if (!a.moving && act === 5) b(x + 8, y - 16, frame === 1 ? 7 : 4, 4, white);
        });
      }
      list.sort((a, b) => a[0] - b[0]);
      for (const [, fn] of list) fn();
      if (night || state.time === 'sunset' || rain)
        b(ox, oy, w, h, night ? '#28235088' : rain ? '#45649c40' : '#ef776342');
      if (night)
        for (const [x, y] of lights) {
          const fog = ctx.createRadialGradient(x, y, 2, x, y, 27);
          fog.addColorStop(0, '#fff39da8');
          fog.addColorStop(1, '#ffbd4900');
          b(x - 27, y - 27, 54, 54, fog);
          for (const dx of [-20, 20]) b(x + dx, y, 3, 5, '#fff3a4');
        }
      for (let j = 0; j < 18; j++) {
        const x = ox + ((j * 115 + Math.floor(t * 5)) % w),
          y = oy + Math.sin(t + j) * 10 + ((j * 83) % h);
        if (night) b(x, y, 3, 3, gold);
        else if (j % 3 === 0) {
          b(x, y, 4, 3, ink);
          b(x - 3, y - frame, 3, 4, j % 2 ? gold : white);
          b(x + 4, y - frame, 3, 4, j % 2 ? gold : white);
        } else if (j % 3 === 1) {
          b(x, y, 4, 3, rose);
          b(x + 4, y + frame, 4, 3, white);
        } else if (j === 2 || j === 11) {
          b(x, y, 5, 2, ink);
          b(x + 5, y + 2, 3, 2, ink);
          b(x + 8, y, 5, 2, ink);
        }
      }
      if (!rain && t - lastRain < 36)
        for (let n = 0; n < 5; n++)
          for (let j = -52; j <= 52; j++)
            b(ox + w / 2 + 2 * j, oy + 15 + n * 4 + (j * j) / 42, 3, 5, colors[n] + '88');
      if (rain || state.weather === 'snow' || state.season === 'spring')
        for (let j = 0; j < (rain ? 170 : 48); j++)
          b(
            ox + ((j * 73 + t * 12) % w),
            oy + ((j * 137 + t * (rain ? 165 : 17)) % h),
            rain ? 1 : 3,
            rain ? 7 : 2,
            rain ? '#cdf2ff9f' : state.weather === 'snow' ? white : '#ffafc8',
          );
      if (overlay.ghost) overlay.ghost(ctx, b);
      ctx.restore();
    }
    return { draw };
  }

  function overview(ctx, p, sim, s) {
    const w = ctx.canvas.width / W,
      h = ctx.canvas.height / H;
    const dot = (i, c, r = 1) => {
      ctx.fillStyle = c;
      ctx.fillRect(X(i) * w - ((r - 1) * w) / 2, Y(i) * h - ((r - 1) * h) / 2, w * r, h * r);
    };
    p.tiles.forEach((v, i) => dot(i, roadColors[path(v)] || landColor(v, s.season, i)));
    for (const [k, i] of p.things) dot(i, C.isBuilding(k) ? colors[k % 8] : leaf, C.isBuilding(k) ? 2 : 1);
    for (const i of p.stars) dot(i, gold, 2);
    if (sim) {
      for (const a of sim.residents) dot(a.i, ink);
      dot(sim.player.i, white, 3);
      dot(sim.player.i, rose, 2);
    }
  }
  function svg(p, state, z = -1, crew = [], mini = false) {
    const x0 = z < 0 ? 0 : (z % 3) * 32,
      y0 = z < 0 ? 0 : Math.floor(z / 3) * 30,
      w = z < 0 ? W : 32,
      h = z < 0 ? H : 30;
    let out = '',
      defs = '',
      serial = 0;
    const used = new Map(),
      night = state.time === 'night';
    const draw = (key, get, x, y, scale = 1, hop = false) => {
      if (!used.has(key)) {
        const id = 'ct' + serial++;
        used.set(key, id);
        defs += '<g id="' + id + '">' + G.svg(get()) + '</g>';
      }
      out +=
        '<g transform="translate(' +
        x +
        ' ' +
        y +
        ') scale(' +
        scale +
        ')"><use ' +
        (hop ? 'class="pals" ' : '') +
        'href="#' +
        used.get(key) +
        '" xlink:href="#' +
        used.get(key) +
        '"/></g>';
    };
    const rows = {};
    const rect = (x, y, w, h, c) =>
      (rows[c] = (rows[c] || '') + 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z');
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        const i = at(x, y),
          v = p.tiles[i],
          r = path(v),
          u = x * S,
          b = y * S;
        if (!mini) {
          draw(
            't' + district(i) + '-' + (i % 3) + '-' + v + '-' + C.next[i].map((n) => p.tiles[n]).join('.'),
            () => tile(p.tiles, i, state),
            u,
            b,
          );
          continue;
        }
        const tone = (n) => (path(n) ? roadColors[path(n)] : landColor(n, state.season, i));
        const fill = tone(v);
        let run = 1;
        while (
          x + run < x0 + w &&
          district(i + run) === district(i) &&
          !wet(v) &&
          !wet(p.tiles[i + run]) &&
          !elevation(v) &&
          !elevation(p.tiles[i + run]) &&
          tone(p.tiles[i + run]) === fill
        )
          run++;
        rect(u, b, S * run, S, fill);
        x += run - 1;
        if (r) {
          if (r === 8 || r === 2) rect(u, b + 10, S * run, 4, ink);
        } else if (wet(v)) rect(u + 3, b + 9, 13, 2, white);
        if (elevation(v) > elevation(p.tiles[i + W] || 0)) rect(u, b + 18, S, 6, toast);
      }
    const flat = Object.entries(rows)
      .map(([c, d]) => '<path fill="' + c + '" d="' + d + '"/>')
      .join('');
    if (mini) out += '<path fill="none" stroke="' + cream + '" stroke-width="6" d="M0 240H2304M0 960H2304"/>';
    for (const [k, i, r, color] of [...p.things].sort((a, b) => a[1] - b[1])) {
      if (z >= 0 && district(i) !== z) continue;
      const { x, y } = stamp(i);
      if (mini) {
        if (C.isBuilding(k)) {
          const shape =
            k >= C.garden || [1, 4, 11, 13, 23, 30, 31, 32].includes(k)
              ? 'garden'
              : k >= C.home
                ? 'house'
                : 'roof';
          draw(
            shape + color,
            () => {
              const B = brush(),
                { f, b, o } = B;
              f(-31, -30, 62, 32, shape === 'garden' ? leaf : accents[(color >> 3) % 8], ink, 3);
              if (shape === 'garden') {
                o(-21, -26, 42, 20, '#72d9eb');
                b(-4, -38, 8, 29, white);
                f(-14, -27, 28, 6, gold);
              } else {
                for (let j = 0; j < 5; j++)
                  f(-19 - j * 4, -54 + 5 * j, 38 + j * 8, 9, colors[color % 8], ink, 2);
                f(-7, -17, 14, 20, wood);
                for (const dx of [-22, 11]) f(dx, -21, 12, 14, night ? gold : white, ink, 2);
              }
              return B.a;
            },
            x,
            y + 9,
            1.46,
          );
        } else if (C.tree(k))
          draw(
            'tree' + (k % 5),
            () => {
              const B = brush(),
                { f, o, b } = B;
              f(-4, -19, 9, 22, wood);
              o(-17, -39, 34, 32, ink);
              o(
                -14,
                -37,
                28,
                27,
                state.season === 'winter' ? '#f2faff' : k % 5 === 4 ? '#ffabc7' : '#5eb477',
              );
              b(-7, -33, 10, 5, cream);
              return B.a;
            },
            x,
            y,
            1.2,
          );
        else if (k < 132) {
          out += '<path fill="' + blossoms[k % 10] + '" d="M' + (x - 5) + ' ' + (y - 8) + 'h12v12h-12z"/>';
        }
        continue;
      }
      draw([k, r, color].join('-'), () => object(k, r, color, state), x, y + 8);
    }
    const network = C.graph(p).links;
    for (const [l, [m, i, j]] of p.lines.entries()) {
      const line = network[l].route;
      const pos = stamp(line[Math.floor(line.length * 0.35)]);
      if (z >= 0 && district(i) !== z && district(j) !== z) continue;
      draw('v' + m, () => vehicle(m), pos.x, pos.y, mini ? 1.6 : 1, true);
    }
    if (!mini)
      crew.forEach((id, n) => {
        const house = p.things.find((q) => q[0] === C.home + id);
        const j = z >= 0 ? n : Math.floor(n / 6),
          loc = z >= 0 ? z : n % 6;
        const i = house
          ? front(house)
          : at((loc % 3) * 32 + 2 + ((j * 7) % 28), Math.floor(loc / 3) * 30 + [10, 18, 12, 7, 24][j % 5]);
        if (z >= 0 && district(i) !== z) return;
        draw('n' + id, () => A.animal(id % 40), X(i) * S + 12, Y(i) * S + 16, 0.7, true);
      });
    if (night || state.time === 'sunset')
      out += '<rect width="2304" height="1440" fill="' + (night ? '#29254d66' : '#ff94543a') + '"/>';
    if (night)
      for (const [k, i] of p.things)
        if (C.isBuilding(k) || k === 142)
          out += '<circle cx="' + (X(i) * S + 9) + '" cy="' + (Y(i) * S - 2) + '" r="5" fill="#ffe38c"/>';
    const head = mini
      ? '<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="243" preserveAspectRatio="none"'
      : '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
        w * S * (z < 0 ? 1 : 2) +
        '" height="' +
        h * S * (z < 0 ? 1 : 2) +
        '"';
    return (
      head +
      ' viewBox="' +
      [x0 * S, y0 * S, w * S, h * S].join(' ') +
      '" shape-rendering="crispEdges"><defs>' +
      defs +
      '</defs>' +
      (mini
        ? ''
        : '<style>@media(prefers-reduced-motion:no-preference){.pals{animation:hop 2.8s steps(3) infinite}@keyframes hop{50%{transform:translateY(-3px)}}}</style>') +
      flat +
      out +
      '</svg>'
    );
  }
  const api = { S, names, colors, accents, object, vehicle, tile, world, overview, svg };
  if (node) module.exports = api;
  else root.Avenue = api;
})(globalThis);
