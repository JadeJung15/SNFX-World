// Original SNFX pixel patterns. Coordinates are shared by canvas, thumbnails and portable SVG.
(function (root) {
  'use strict';
  const tr = (words, lang) => words.split('|')[{ ko: 0, en: 1, ja: 2 }[lang] ?? 1];
  const shops = [
    '우리 집|Home|わが家',
    '의상점|Tailor|仕立て屋',
    '가구점|Furniture|家具店',
    '잡화점|Sundries|雑貨店',
    '꽃집|Florist|花屋',
    '빵집|Bakery|パン屋',
  ];
  const slots = [
    '모자|Hats|帽子',
    '옷|Clothes|服',
    '신발|Shoes|靴',
    '안경|Glasses|眼鏡',
    '가방|Bags|かばん',
    '장신구|Charms|小物',
  ];
  const rooms = [
    '거실|Living room|リビング',
    '침실|Bedroom|寝室',
    '주방|Kitchen|台所',
    '작업실|Studio|アトリエ',
    '다락방|Loft|屋根裏',
  ];
  const sets = [
    '베레모,리본,야구모자,밀짚모자,왕관,실크햇,셰프모자,새싹핀,벚꽃 화관,선원 모자,도토리 모자,산타 모자,달빛 마법사,여우 귀|Beret,Bow,Baseball cap,Straw hat,Crown,Top hat,Chef hat,Sprout,Petal crown,Sailor cap,Acorn cap,Santa hat,Moon witch,Fox ears|ベレー帽,リボン,野球帽,麦わら帽,王冠,シルク帽,コック帽,若葉,桜の冠,水兵帽,どんぐり帽,サンタ帽,月の魔女,狐耳',
    '줄무늬 티,멜빵바지,후드,조끼,도트 원피스,앞치마,카라 셔츠,망토,꽃잎 드레스,세일러복,체크 코트,눈꽃 니트,별빛 로브,고양이 파자마|Stripe tee,Overalls,Hoodie,Vest,Dot dress,Apron,Polo,Cape,Petal dress,Sailor suit,Plaid coat,Snow knit,Star robe,Kitty PJs|ボーダー,サロペット,パーカー,ベスト,水玉ドレス,エプロン,ポロシャツ,マント,桜ドレス,セーラー,チェックコート,雪ニット,星ローブ,猫パジャマ',
    '캔버스,장화,샌들,털부츠,하이탑,발레화,로퍼,슬리퍼,꽃신,물갈퀴,낙엽 부츠,눈썰매화,날개 운동화,토끼 실내화|Canvas,Rain boots,Sandals,Fur boots,High tops,Ballet flats,Loafers,Slides,Bloom shoes,Flippers,Leaf boots,Skates,Wing shoes,Bunny slippers|スニーカー,長靴,サンダル,毛皮ブーツ,ハイカット,バレエ靴,革靴,スリッパ,花靴,足ひれ,落葉ブーツ,スケート,翼の靴,兎スリッパ',
    '동글이,네모,선글라스,반무테,고글,고양이눈,외알,탐정,벚꽃 렌즈,바다 고글,단풍테,서리테,별안경,강아지 코|Round,Square,Shades,Half frame,Goggles,Cat eye,Monocle,Detective,Blossom,Sea mask,Maple rim,Frost rim,Star eyes,Pup nose|丸眼鏡,角眼鏡,サングラス,半枠,ゴーグル,猫目,片眼鏡,探偵,花レンズ,海マスク,紅葉,霜,星眼鏡,犬の鼻',
    '우편 가방,주머니,책가방,바구니,도시락,카메라,여행 가방,물통,꽃다발,조개 가방,호박 가방,선물 상자,별 지갑,여우 배낭|Satchel,Pouch,School bag,Basket,Lunchbox,Camera,Suitcase,Flask,Bouquet,Shell bag,Pumpkin,Gift box,Star purse,Fox pack|郵便鞄,巾着,ランドセル,かご,弁当,カメラ,旅行鞄,水筒,花束,貝殻,かぼちゃ,プレゼント,星財布,狐リュック',
    '나비넥타이,목도리,방울,진주,헤드폰,브로치,넥타이,천사 날개,벚꽃핀,불꽃 귀걸이,단풍 펜던트,귀마개,반짝 요정,냥이 배지|Bow tie,Scarf,Bell,Pearls,Headset,Brooch,Tie,Angel wings,Cherry pin,Firework drops,Leaf charm,Earmuffs,Fairy,Kitty badge|蝶ネクタイ,マフラー,鈴,真珠,ヘッドホン,ブローチ,ネクタイ,天使の翼,桜ピン,花火ピアス,紅葉ペンダント,耳当て,妖精,猫バッジ',
    '소파,침대,의자,컴퓨터,책장,화분,조명,찻상,스툴,서랍장,시계,인형,식탁,라디오,옷장,오븐,꽃병,케이크,나무,방석|Sofa,Bed,Chair,Computer,Bookshelf,Plant,Lamp,Tea table,Stool,Drawers,Clock,Plush,Table,Radio,Wardrobe,Oven,Vase,Cake,Tree,Pillow|ソファ,ベッド,椅子,パソコン,本棚,鉢植え,ランプ,茶卓,スツール,たんす,時計,ぬいぐるみ,食卓,ラジオ,洋服棚,オーブン,花瓶,ケーキ,木,座布団',
    '꿀빛,산딸기,민트,달빛,축제|Honey,Berry,Mint,Moon,Festival|はちみつ,ベリー,ミント,月光,お祭り',
  ];
  function name(i, l) {
    const n = (k, j) => tr(sets[k], l).split(',')[j];
    return i < 84
      ? n(Math.floor(i / 14), i % 14)
      : i < 200
        ? n(7, Math.floor((i - 100) / 20)) + ' ' + n(6, i % 20)
        : tr(rooms[i - 199], l);
  }
  const ink = '#4a2e46',
    wood = '#99523c',
    toast = '#d78049',
    white = '#fff8db',
    gold = '#ffd467',
    rose = '#ef6780',
    leaf = '#338673',
    cream = '#ffe1a3';
  const dye = [rose, '#35ad9c', '#5f96de', '#9261c4', gold, '#ff8841', '#564768', white],
    roofs = ['#d85250', '#4e91ac', '#9161ae', '#d88a3f', '#3a9380', '#c85e8a'],
    walls = ['#ffdda1', '#ffd0bc', '#bfe5db', '#d6caff', '#e3edb9', '#ffe5cc'];
  function brush() {
    const a = [];
    const b = (x, y, w, h, c) => {
      if (w > 0 && h > 0) a.push([Math.round(x), Math.round(y), Math.round(w), Math.round(h), c]);
    };
    const f = (x, y, w, h, c, d = ink, n = 1) => {
      b(x, y, w, h, d);
      b(x + n, y + n, w - 2 * n, h - 2 * n, c);
    };
    const o = (x, y, w, h, c) => {
      b(x + 1, y, w - 2, h, c);
      b(x, y + 1, w, h - 2, c);
    };
    const dot = (x, y, c, r = 2) => {
      b(x - r, y - 1, 2 * r + 1, 3, c);
      b(x - 1, y - r, 3, 2 * r + 1, c);
      b(x, y, 1, 1, white);
    };
    const add = (art, x = 0, y = 0, scale = 1) => {
      for (const [u, v, w, h, c] of art)
        b(x + u * scale, y + v * scale, Math.max(1, w * scale), Math.max(1, h * scale), c);
    };
    return { a, b, f, o, dot, add };
  }
  function paint(g, a, x = 0, y = 0, scale = 1) {
    for (const [u, v, w, h, c] of a) {
      g.fillStyle = c;
      g.fillRect(
        Math.round(x + u * scale),
        Math.round(y + v * scale),
        Math.ceil(w * scale),
        Math.ceil(h * scale),
      );
    }
  }
  const svg = (a) =>
    a
      .map(
        ([x, y, w, h, c]) =>
          '<path fill="' + c + '" d="M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z"/>',
      )
      .join('');
  function outfit(row, i, { side = false, back = false, step = 0, hop = 0, run = false } = {}) {
    const { a, b, o, f, dot } = brush(),
      [hat, suit, shoe, spec, bag, pin] = row.map((v) => (v % 16) - 1);
    const color = (k) => dye[Math.floor(row[k] / 16) - 1] || dye[(row[k] + k * 2 - 1) % 8],
      y = -37 - [0, 0, 1, -1][i],
      x = side ? 2 : 0;
    if (shoe >= 0)
      for (const j of [-1, 1]) {
        const t = Math.round(step * j * (run ? 6 : 4)),
          u = j * 5 + (side ? t : 0),
          v = Math.min(0, t) + Math.min(hop, 3),
          c = color(2);
        const h = [6, 9, 4, 8, 8, 5, 5, 4, 6, 4, 9, 7, 6, 6][shoe],
          w = shoe === 9 ? 8 : 5;
        f(u - w, v - h, 2 * w + 1, h + 2, c);
        b(u - w + 1, v, 2 * w - 1, 1, shoe === 11 ? '#8acbed' : white);
        if ([1, 3, 4, 10].includes(shoe)) b(u - 4, v - h + 1, 9, 2, shoe === 1 ? gold : white);
        if ([0, 2, 4, 6, 7].includes(shoe))
          b(u - 2, v - h + 2, shoe === 6 ? 5 : 3, 1, shoe === 6 ? gold : ink);
        if ([5, 8, 10].includes(shoe)) dot(u, v - 4, shoe === 8 ? rose : gold);
        if (shoe === 12 || shoe === 13)
          for (let z of [0, 3]) b(u + j * (shoe === 12 ? 5 + z : z) - 1, v - 8 - z, 2, 5, white);
      }
    if (suit >= 0) {
      const c = color(1),
        w = side ? 9 : 11,
        wide = [4, 7, 8, 12].includes(suit);
      f(-w, -15, w * 2 + 1, 12, c);
      if (wide) for (let z = 0; z < 4; z++) f(-w - z, -9 + z * 2, 2 * w + 1 + z * 2, 4, c);
      if ([0, 9, 11].includes(suit)) for (let j = 0; j < 2; j++) b(1 - w, -10 + j * 4, 2 * w - 1, 2, white);
      if ([1, 3, 5].includes(suit)) {
        for (const j of [-1, 1]) b(j * 6 - 1, -14, 3, 10, white);
        b(-6, -10, 13, 7, suit === 3 ? ink : white);
      }
      if ([2, 6, 7, 9].includes(suit))
        for (let j = 0; j < 4; j++) b(-9 + 2 * j, -15 + j, 19 - 4 * j, 2, suit === 2 ? gold : white);
      if ([4, 8, 11, 12].includes(suit))
        for (let j = -1; j <= 1; j++)
          dot(8 * j, -6 + Math.abs(j), suit === 8 ? rose : white, suit === 4 ? 1 : 2);
      if (suit === 10)
        for (let j = -8; j <= 8; j += 5) {
          b(j, -14, 2, 10, wood);
          b(-10, -11, 20, 2, cream);
        }
      if (suit === 13) {
        o(-4, -11, 9, 7, white);
        for (let j of [-1, 1]) {
          b(j * 3, -12, 2, 3, white);
          b(j * 2, -9, 1, 2, ink);
        }
      }
      if (!back && !side && [1, 2, 5, 6, 7].includes(suit)) b(0, -9, 2, 2, suit === 1 ? rose : gold);
    }
    if (hat >= 0) {
      const c = color(0),
        v = y + 3;
      if ([0, 2, 3, 5, 6, 9, 10, 11, 12].includes(hat)) {
        const w = [11, 0, 12, 17, 0, 13, 10, 0, 0, 12, 12, 13, 16][hat];
        f(x - w, v - 3, 2 * w + 1, 5, hat === 11 ? white : c);
        if (hat === 12) {
          for (let n = 0; n < 10; n++) b(x - 10 + n * 2, v - 4 - n, 20 - 2 * n, 2, c);
          dot(x + 9, v - 13, gold);
        } else if (hat === 6) {
          for (let n of [-7, 0, 7]) o(x + n - 6, v - 11 + (n ? 2 : 0), 13, 9, c);
          b(x - 2, v - 1, 5, 2, gold);
        } else {
          const top = hat === 5 ? 12 : hat === 9 ? 6 : 8;
          o(x - 10, v - top, 21, top - 1, ink);
          o(x - 9, v - top + 1, 19, top - 2, c);
          b(x - 7, v - top + 1, 8, 1, white);
          if ([3, 5, 9].includes(hat)) b(x - 9, v - 4, 19, 2, hat === 9 ? '#4166ac' : rose);
          if (hat === 0 || hat === 10) b(x - 2, v - top - 2, 4, 3, hat === 10 ? wood : c);
          if (hat === 2) b(x + (side ? 6 : 0), v, 11, 2, ink);
          if (hat === 10) for (let n = -8; n < 10; n += 5) b(x + n, v - 5, 2, 3, wood);
          if (hat === 11) {
            o(x + 7, v - 7, 7, 6, c);
            o(x + 10, v - 4, 7, 6, white);
          }
        }
      } else if (hat === 4) {
        f(x - 10, v - 6, 21, 8, c);
        for (let j of [-8, 0, 8]) {
          b(x + j - 2, v - 10, 5, 6, c);
          dot(x + j, v - 9, white);
        }
        b(x - 2, v - 4, 5, 4, rose);
      } else if (hat === 8)
        for (let n = -2; n <= 2; n++) dot(x + n * 6, v - 2 + Math.abs(n), n % 2 ? white : c, 3);
      else if (hat === 7) {
        b(x, v - 6, 2, 8, leaf);
        o(x - 6, v - 9, 7, 5, c);
        o(x + 1, v - 10, 8, 5, leaf);
      } else if (hat === 1) {
        for (let j of [-1, 1]) o(x + 4 + j * 5, v - 5, 9, 9, c);
        f(x + 5, v - 3, 6, 5, gold);
      } else
        for (const j of [-1, 1])
          for (let n = 0; n < 9; n++) {
            b(x + j * 9 - n / 2, v - 9 + n, n + 1, 1, c);
            if (n > 3) b(x + j * 9 - 1, v - 9 + n, 3, 1, cream);
          }
    }
    if (spec >= 0 && !back) {
      const c = color(3),
        v = side ? -24 : -23;
      if (spec !== 6) b(side ? -11 : -3, v, side ? 14 : 6, 2, c);
      for (let j of side || spec === 6 ? [1] : [-1, 1]) {
        const u = j * (side ? 9 : 8),
          w = [6, 6, 6, 5, 7, 6, 6, 7, 6, 7, 6, 6, 6, 5][spec],
          h = [5, 4, 4, 3, 6, 4, 5, 6, 5, 5, 4, 4, 5, 4][spec];
        for (const z of [-1, 1]) {
          if (spec !== 3 || z === 1) b(u - w + 1, v + z * h, w * 2 - 1, 2, c);
          b(u + z * w - 1, v - h + 1, 2, h * 2, c);
        }
        if ([2, 4, 9].includes(spec)) {
          b(u - w + 1, v - h + 2, w * 2 - 2, h * 2 - 2, spec === 2 ? ink : '#85dbe6');
          b(u - 3, v - h + 2, 3, 2, white);
        }
        if ([1, 5, 7, 10].includes(spec)) b(u + j * (spec === 5 ? 7 : 5) - 1, v - h - 1, 3, 4, c);
        if ([8, 10, 11, 12].includes(spec))
          dot(u + j * 5, v - h, spec === 12 ? gold : spec === 11 ? white : rose, spec === 12 ? 4 : 2);
        if (spec === 6) b(u + 5, v, 1, 12, gold);
      }
      if (spec === 13) o(-3, v + 4, 7, 5, c);
    }
    if (bag >= 0) {
      const u = back ? 0 : side ? -10 : 11,
        v = -8 + Math.round(step * 1.5),
        c = color(4),
        w = [6, 5, 7, 7, 6, 6, 8, 4, 5, 6, 7, 6, 5, 6][bag];
      if (!back && !side) for (let j = 0; j < 6; j++) b(-7 + j * 3, -14 + j, 4, 2, wood);
      f(u - 3, v - 8, 7, 6, cream);
      f(u - w, v - 5, w * 2 + 1, 11, c);
      if (bag < 5 || bag === 6) b(u - w + 1, v - 3, w * 2 - 1, 2, bag === 4 ? rose : white);
      if ([0, 1, 2, 4, 7].includes(bag)) f(u - 2, v - 1, 5, 4, gold);
      if (bag === 3 || bag === 6 || bag === 9 || bag === 10)
        for (let j = -1; j <= 1; j++) b(u + 4 * j, v - 3 + Math.abs(j), 1, 7, bag === 10 ? toast : cream);
      if (bag === 5) {
        o(u - 4, v - 4, 9, 9, ink);
        dot(u, v, '#91ddff');
      }
      if (bag === 8) for (let j = -1; j <= 1; j++) dot(u + 5 * j, v - 6 + Math.abs(j), j ? rose : white, 3);
      if (bag === 11) {
        b(u - w, v - 2, 2 * w, 2, rose);
        b(u - 1, v - 5, 3, 10, rose);
      }
      if (bag === 12) dot(u, v, gold, 4);
      if (bag === 13)
        for (let j of [-1, 1]) {
          b(u + j * 4, v - 7, 3, 4, c);
          b(u + j * 2, v, 1, 2, ink);
        }
    }
    if (pin >= 0) {
      const c = color(5);
      if (pin === 1) {
        b(-12, -15, 25, 4, c);
        b(-10, -12, 5, 9, c);
        b(-10, -6, 5, 1, white);
      }
      if ([0, 4, 7, 9, 11].includes(pin))
        for (const j of [-1, 1]) {
          const u = [0, 7].includes(pin) ? (pin === 7 ? 17 : 4) : 17;
          o(u * j - 3, pin === 0 ? -14 : pin === 7 ? -17 : pin === 9 ? -19 : -28, 7, pin === 0 ? 6 : 10, c);
          if (pin === 4 || pin === 9) dot(u * j, pin === 4 ? -23 : -16, gold);
        }
      if (pin === 3) for (let j = -3; j <= 3; j++) o(3 * j, -11 - Math.abs(j), 3, 3, c);
      if (pin === 6) {
        f(-2, -13, 6, 9, c);
        b(-3, -13, 8, 3, white);
      }
      if ([2, 5, 8, 10, 12, 13].includes(pin)) {
        const u = [8, 12].includes(pin) ? 16 : pin === 5 ? 7 : 0,
          v = [8, 12].includes(pin) ? -33 : -10;
        dot(u, v, c, 3);
        if (pin === 12 || pin === 10) dot(u + 4, v - 3, gold);
        if (pin === 13) {
          b(-2, v - 1, 1, 2, ink);
          b(2, v - 1, 1, 2, ink);
        }
      }
    }
    return a;
  }
  const api = {
    shops,
    slots,
    rooms,
    tr,
    name,
    brush,
    ink,
    wood,
    toast,
    white,
    gold,
    rose,
    leaf,
    cream,
    dye,
    roofs,
    walls,
    svg,
    paint,
    outfit,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.VillageGoods = api;
})(globalThis);
