// Permanent offline item IDs: catches 0–63, forage 64–143, meals 144–243, projects 244–343.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined';
  const tr = (s, l) => s.split('|')[{ ko: 0, en: 1, ja: 2 }[l] ?? 1];
  const zones = [
    '단풍숲 강가|Maple River|もみじ川',
    '꽃밭 연못|Bloom Pond|花の池',
    '조개 해변|Shell Beach|貝殻の浜',
    '수정굴 폭포|Crystal Falls|水晶の滝',
  ];
  const groups = ['낚시|Fishing|釣り', '채집|Gathering|採集', '요리|Cooking|料理', '제작|Crafting|工作'];
  const lists = [
    '피라미,은어,버들치,모래무지,붕어,메기,꺽지,쏘가리,잉어,연어,송어,강준치,황금 장어,단풍 비늘어,달빛 철갑상어,강의 용왕|Minnow,Ayu,Dace,Gudgeon,Crucian,Catfish,Perch,Mandarin fish,Carp,Salmon,Trout,Skygazer,Golden eel,Maplefin,Moon sturgeon,River dragon|オイカワ,アユ,アブラハヤ,カマツカ,フナ,ナマズ,ヤマノカミ,ケツギョ,コイ,サケ,マス,ハス,黄金ウナギ,紅葉魚,月のチョウザメ,川の竜王',
    '송사리,금붕어,미꾸라지,올챙이,우렁이,줄새우,비단잉어,각시붕어,블루길,개구리,자라,가재,복숭아 구피,꽃잎 베타,연꽃 거북,연못의 요정|Medaka,Goldfish,Loach,Tadpole,Pond snail,Prawn,Koi,Bitterling,Bluegill,Frog,Softshell,Crayfish,Peach guppy,Petal betta,Lotus turtle,Pond fairy|メダカ,金魚,ドジョウ,オタマジャクシ,タニシ,スジエビ,錦鯉,バラタナゴ,ブルーギル,カエル,スッポン,ザリガニ,桃グッピー,花びらベタ,蓮の亀,池の妖精',
    '멸치,정어리,고등어,흰동가리,나비고기,복어,오징어,문어,광어,도미,꽃게,해마,산호 가오리,진주 해파리,오로라 돌고래,별고래|Anchovy,Sardine,Mackerel,Clownfish,Butterflyfish,Puffer,Squid,Octopus,Flounder,Sea bream,Blue crab,Seahorse,Coral ray,Pearl jelly,Aurora dolphin,Star whale|カタクチイワシ,イワシ,サバ,クマノミ,チョウチョウウオ,フグ,イカ,タコ,ヒラメ,タイ,ワタリガニ,タツノオトシゴ,珊瑚エイ,真珠クラゲ,オーロライルカ,星鯨',
    '산천어,열목어,산메기,동사리,갈겨니,가시고기,돌고기,빙어,점박이 송어,폭포 새우,동굴 도롱뇽,투명 장어,수정 잉어,은빛 가오리,눈꽃 빙룡,폭포의 수호신|Cherry salmon,Lenok,Hill catfish,Sleeper,Chub,Stickleback,Striped minnow,Smelt,Spotted trout,Falls shrimp,Cave newt,Glass eel,Crystal carp,Silver ray,Frost wyrm,Falls guardian|ヤマメ,イトウ,アカザ,ドンコ,カワムツ,トゲウオ,ムギツク,ワカサギ,斑点マス,滝エビ,洞窟イモリ,透明ウナギ,水晶鯉,銀エイ,雪の竜,滝の守り神',
    '딸기,버섯,사과,호두,꿀,나뭇가지,통나무,솔방울,나무껍질,덩굴,도토리,밤,산딸기,단풍잎,숲이끼,산양털,새깃털,비송이,호박석,천년 열매|Strawberry,Mushroom,Apple,Walnut,Honey,Twig,Log,Pine cone,Bark,Vine,Acorn,Chestnut,Raspberry,Maple leaf,Moss,Fleece,Feather,Rain cap,Amber,Ancient berry|いちご,きのこ,りんご,くるみ,はちみつ,小枝,丸太,松ぼっくり,樹皮,つる,どんぐり,栗,木いちご,紅葉,苔,羊毛,羽根,雨きのこ,琥珀,千年の実',
    '허브,호박,감자,당근,토마토,옥수수,밀,쌀,민트,달걀,목화,아마,해바라기,데이지,튤립,라벤더,클로버,달빛꽃,무지개 장미,요정 솜|Herb,Pumpkin,Potato,Carrot,Tomato,Corn,Wheat,Rice,Mint,Egg,Cotton,Flax,Sunflower,Daisy,Tulip,Lavender,Clover,Moonflower,Rainbow rose,Fairy floss|ハーブ,かぼちゃ,じゃがいも,にんじん,トマト,とうもろこし,小麦,米,ミント,卵,綿,亜麻,ひまわり,デイジー,チューリップ,ラベンダー,クローバー,月光花,虹バラ,妖精の綿',
    '천일염,사탕수수,코코넛,해초,조개껍데기,유목,모래,바다유리,산호 조각,야자잎,미역,소라,고둥,불가사리,파도석,바닷바람 씨앗,진주,유리병 편지,푸른 호박,별 조개|Sea salt,Cane,Coconut,Seaweed,Shell,Driftwood,Sand,Sea glass,Coral,Palm leaf,Kelp,Conch,Whelk,Starfish,Tide stone,Wind seed,Pearl,Bottle letter,Blue amber,Star shell|海塩,サトウキビ,ココナツ,海藻,貝殻,流木,砂,海ガラス,珊瑚,ヤシの葉,わかめ,ほら貝,巻き貝,ヒトデ,潮石,風の種,真珠,瓶の手紙,青琥珀,星貝',
    '조약돌,점토,철광석,구리,수정,석탄,은광석,석회석,석영,석판,자수정,에메랄드,황수정,사파이어,루비,형석,금광석,빛이끼,별가루,오로라 보석|Pebble,Clay,Iron ore,Copper,Crystal,Coal,Silver,Limestone,Quartz,Slate,Amethyst,Emerald,Citrine,Sapphire,Ruby,Fluorite,Gold ore,Glow moss,Stardust,Aurora jewel|小石,粘土,鉄鉱石,銅,水晶,石炭,銀鉱石,石灰岩,石英,石板,アメジスト,エメラルド,シトリン,サファイア,ルビー,蛍石,金鉱石,光苔,星の粉,オーロラ宝石',
  ];
  const rows = lists.flatMap((s) => {
    const a = s.split('|').map((r) => r.split(','));
    return a[0].map((_, i) => a.map((r) => r[i]).join('|'));
  });
  const mains = [64, 65, 66, 84, 85, 86, 87, 88, 89, -1],
    sides = [90, 104, 91, 93, 67, 68, 92, 105, 106, 107];
  const methods = [
    '토스트|Toast|トースト',
    '수프|Soup|スープ',
    '리소토|Risotto|リゾット',
    '오믈렛|Omelet|オムレツ',
    '호두빵|Nut loaf|くるみパン',
    '허니파이|Honey pie|蜂蜜パイ',
    '민트롤|Mint roll|ミントロール',
    '쿠키|Cookie|クッキー',
    '코코넛 타르트|Coconut tart|ココナツタルト',
    '축제 주먹밥|Festival rice ball|祭りおむすび',
  ];
  const seafood = [
    '생선 샌드위치|Fish sandwich|魚サンド',
    '생선 맑은탕|Fish soup|魚のスープ',
    '해물 리소토|Seafood risotto|海鮮リゾット',
    '생선 달걀말이|Fish omelet|魚の卵焼き',
    '호두 생선구이|Walnut crust fish|魚のくるみ焼き',
    '꿀 연어구이|Honey glazed fish|魚の蜂蜜焼き',
    '허브 생선찜|Mint steamed fish|魚の香草蒸し',
    '생선 강정|Candied fish|魚の甘煮',
    '코코넛 생선카레|Coconut fish curry|魚のココナツカレー',
    '축제 생선초밥|Festival sushi|祭り寿司',
  ];
  const materials = [69, 70, 71, 72, 73, 94, 95, 108, 109, 124],
    parts = [74, 75, 96, 97, 110, 111, 125, 126, 127, 128];
  const festival = ['벚꽃|Blossom|桜', '불꽃|Firework|花火', '수확|Harvest|収穫', '눈꽃|Snowflake|雪花'];
  const seasonOf = (i) => [0, 2, 2, 0, 2, 3, 3, 1, 1, 3][i - 234];
  const tools = [
    '낚싯대|Rod|釣り竿',
    '미끼|Lure|ルアー',
    '물뿌리개|Watering can|じょうろ',
    '채집 가방|Satchel|採集袋',
    '프라이팬|Pan|フライパン',
    '망치|Hammer|金槌',
  ];
  const ranks = ['새싹|Sprout|若葉', '들꽃|Bloom|花', '단풍|Maple|紅葉', '달빛|Moon|月', '별빛|Starlight|星'];
  const craftTarget = (i) => {
    const j = i - 244;
    return j < 25
      ? 120 + j
      : j < 50
        ? [2, 58, 72][Math.floor((j - 25) / 9)] + ((j - 25) % 9)
        : j < 70
          ? 24 + j - 50
          : Math.floor((j - 70) / 5);
  };
  const group = (i) => (i < 64 ? 0 : i < 144 ? 1 : i < 244 ? 2 : 3);
  const tier = (i) =>
    i < 64
      ? i % 16 >= 15
        ? 3
        : i % 16 >= 12
          ? 2
          : 1
      : i < 144
        ? (i - 64) % 20 >= 18
          ? 3
          : (i - 64) % 20 >= 16
            ? 2
            : 1
        : i >= 314
          ? ((i - 314) % 5) + 1
          : Math.floor(((i - 144) % 100) / 20) + 1;
  const zone = (i) => (i < 64 ? Math.floor(i / 16) : Math.floor((i - 64) / 20));
  const fish = (i) =>
    Number.isInteger(i) && i >= 0 && i < 64 && ![19, 20, 25, 26, 31, 43, 45, 46, 47, 58, 62, 63].includes(i);
  function name(i, l) {
    if (i === -1) return tr('식용 생선|Edible catch|食用の魚', l);
    if (i < 144) return tr(rows[i], l);
    if (i < 244) {
      const j = i - 144;
      const prefix = i >= 234 ? tr(festival[seasonOf(i)], l) + ' ' : '';
      return (
        prefix +
        (j % 10 === 9
          ? tr(seafood[Math.floor(j / 10)], l)
          : name(mains[j % 10], l) + ' ' + tr(methods[Math.floor(j / 10)], l))
      );
    }
    const target = craftTarget(i);
    if (i < 294) return (node ? require('./goods.js') : root.VillageGoods).name(target, l);
    if (i < 314) return (node ? require('./tiles.js') : root.VillageTiles).names(target, l);
    return tr(ranks[(i - 314) % 5], l) + ' ' + tr(tools[target], l);
  }
  function recipe(i) {
    const j = (i - 144) % 100;
    if (i < 244) return [mains[j % 10], sides[Math.floor(j / 10)]];
    return [materials[j % 10], parts[Math.floor(j / 10)]];
  }
  const cost = (i) =>
    i < 144
      ? (i < 64 ? [0, 3, 6, 12] : [0, 1, 3, 6])[tier(i)]
      : i < 244
        ? 4 + tier(i) + (i % 10 === 3 ? 2 : 0)
        : 4 + tier(i);
  const bake = (i) => i < 154 || (i >= 184 && i < 234);
  const api = {
    festival,
    seasonOf,
    bake,
    tr,
    zones,
    groups,
    tools,
    ranks,
    name,
    group,
    tier,
    zone,
    fish,
    recipe,
    cost,
    craftTarget,
    mains,
    sides,
    materials,
    parts,
  };
  if (node) module.exports = api;
  else root.TrailCatalog = api;
})(globalThis);
