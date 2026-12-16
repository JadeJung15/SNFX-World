// Artwork and local names use the same habitat and species keys.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    V = node ? require('./voyage') : root.Voyage,
    C = node ? require('./catalog') : root.TrailCatalog;
  function table(s) {
    return s
      .trim()
      .split('\n')
      .flatMap((row) => {
        const [ko, en, ja] = row.split('|').map((x) => x.trim().split(','));
        if (ko.length !== en.length || ko.length !== ja.length) throw Error(row);
        return ko.map((n, k) => [n, en[k], ja[k]].join('|'));
      });
  }
  const places = table(`
산호초 섬,벚꽃 섬,반딧불이 섬,눈꽃 섬,별빛 섬,고대 유적 섬|Coral Cay,Cherry Isle,Firefly Key,Snowbell Isle,Starlight Isle,Lost Temple|サンゴ島,桜島,蛍の島,雪花島,星明かり島,古代遺跡島
깊은 숲,대나무 숲,버섯 숲,수정 동굴,지하 호수,고대 유적|Deep Woods,Bamboo Grove,Mushroom Vale,Crystal Cave,Underground Lake,Ancient Ruins|深い森,竹林,きのこの森,水晶洞窟,地底湖,古代遺跡
자연사관,곤충관,해양관,광물관,화석관,고대 유물관,천문관|Natural History,Insectarium,Ocean Hall,Minerals,Fossils,Antiquities,Observatory|自然史館,昆虫館,海洋館,鉱物館,化石館,古代遺物館,天文館`);
  const names = table(`
물빛나비,산호풍뎅이,등대반딧불이,모래여우,푸른갈매기,소라다람쥐,리본해마,심해등불돔,거품요정,산호의 용|Surf butterfly,Reef beetle,Beacon firefly,Dune fox,Azure gull,Conch squirrel,Ribbon ponyfish,Abyss lanternfish,Foam sprite,Reef dragon|波色蝶,サンゴカブト,灯台蛍,砂狐,青カモメ,貝リス,リボンの海馬,深海灯魚,泡の妖精,珊瑚の竜
겹벚나비,복숭아꽃무지,꽃잎무당벌레,벚꽃토끼,연분홍동박새,떡다람쥐,꽃잎갯민숭이,심해꽃우산,봄바람정령,벚꽃기린|Blossom swallowtail,Peach chafer,Petal ladybug,Sakura hare,Blush white-eye,Mochi chipmunk,Petal sea slug,Parasol jelly,Spring wisp,Sakura qilin|八重桜蝶,桃花コガネ,花びらテントウ,桜うさぎ,桃メジロ,もちリス,花ウミウシ,花傘クラゲ,春風の精,桜麒麟
유리날개나비,발광사슴벌레,황금반딧불이,등불고양이,초록물총새,달다람쥐,형광산호,밤바다유령어,이슬요정,천등의 사슴|Glasswing,Glow stag,Gold firefly,Lantern cat,Jade kingfisher,Luna squirrel,Neon coral,Midnight ghostfish,Dew sprite,Beacon stag|ガラス蝶,光クワガタ,黄金蛍,灯猫,緑カワセミ,月リス,蛍光サンゴ,夜の幽霊魚,露の精,千灯鹿
서리나비,빙하장수풍뎅이,눈송이무당벌레,설원여우,눈올빼미,솜털청설모,유빙바다천사,빙하투구해파리,고드름요정,오로라늑대|Frostwing,Glacier rhino beetle,Snowdrop ladybug,Snowfield fox,Snowy owl,Fleece squirrel,Drift clione,Ice helmet jelly,Icicle fairy,Aurora wolf|霜蝶,氷河カブト,雪のテントウ,雪原狐,シロフクロウ,綿リス,流氷クリオネ,氷兜クラゲ,つららの精,極光狼
은하나방,별뿔풍뎅이,혜성반딧불이,별무늬담비,남빛올빼미,혜성날다람쥐,은하불가사리,심해별가오리,별가루정령,은하봉황|Galaxy moth,Starhorn beetle,Comet firefly,Spotted marten,Indigo owl,Comet glider,Galaxy sea star,Abyss star ray,Dust wisp,Milky phoenix|銀河蛾,星角カブト,彗星蛍,星テン,藍フクロウ,彗星モモンガ,銀河ヒトデ,深海星エイ,星屑の精,銀河鳳凰
호박날개나비,황동왕사슴벌레,태양무당벌레,사원고양이,비취앵무,석상청설모,나선앵무조개,유적실러캔스,시간의 정령,황혼의 수호수|Amberwing,Brass stag,Sun ladybird,Temple cat,Jade parrot,Stone squirrel,Spiral nautilus,Temple coelacanth,Time spirit,Twilight guardian|琥珀蝶,真鍮クワガタ,太陽テントウ,神殿猫,翡翠オウム,石像リス,渦オウムガイ,遺跡シーラカンス,時の精,黄昏の守獣
참나무제비나비,숲장수풍뎅이,이끼반딧불이,붉은꼬리여우,붉은가슴새,도토리다람쥐,숲물장군,그늘산호,새싹정령,천년숲의 사슴|Oak swallowtail,Forest rhinoceros,Moss firefly,Russet fox,Robin,Acorn chipmunk,Forest water bug,Shade coral,Sprout sprite,Elder stag|樫アゲハ,森カブト,苔蛍,赤尾狐,コマドリ,どんぐりリス,森タガメ,木陰サンゴ,芽の精,千年鹿
죽순나비,옥빛길앞잡이,대잎무당벌레,대숲판다,숲휘파람새,대나무쥐,초록민물게,비단수초룡,잎새요정,청옥기린|Bamboo sylph,Jade tiger beetle,Leaf ladybird,Bamboo panda,Bush warbler,Cane mouse,Jade creek crab,Silk water dragon,Leaf sprite,Jade qilin|筍蝶,玉ハンミョウ,笹テントウ,竹パンダ,ウグイス,竹ネズミ,緑沢ガニ,絹水竜,笹の精,青玉麒麟
포자나방,버섯딱정벌레,꼬마반딧불이,점박이토끼,버섯굴뚝새,밤송이청설모,송이해면,심연의 민달팽이,포자요정,버섯왕 두꺼비|Spore moth,Cap beetle,Tiny firefly,Speckled hare,Button wren,Chestnut squirrel,Cap sponge,Gloom slug,Spore sprite,Toadstool king|胞子蛾,茸コガネ,小蛍,斑うさぎ,茸ミソサザイ,栗リス,茸海綿,深淵ナメクジ,胞子の精,茸王ガエル
보랏빛나방,수정왕장수풍뎅이,자수정무당벌레,수정귀박쥐,동굴부엉이,수정꼬리쥐,보석소라,수정해파리,수정의 정령,무지개수정용|Violet moth,Crystal rhinoceros,Amethyst ladybird,Geode bat,Cave owl,Gemtail mouse,Jewel whelk,Crystal jelly,Crystal wisp,Prism drake|紫蛾,水晶カブト,紫晶テントウ,晶耳コウモリ,洞窟ミミズク,晶尾ネズミ,宝石貝,水晶クラゲ,水晶の精,虹晶竜
물안개나비,흑진주물방개,물결반딧불이,흰수달,호수물까마귀,진주쥐,우윳빛새우,심해리본장어,잔물결요정,물안개고래|Mist butterfly,Pearl diver,Ripple firefly,Ivory otter,Lake dipper,Pearl mouse,Milk shrimp,Abyss ribbon eel,Ripple sprite,Mist whale|霧蝶,黒真珠ゲンゴロウ,波紋蛍,白カワウソ,湖カワガラス,真珠ネズミ,乳白エビ,深海リボンウナギ,波の精,霧鯨
문자날개나비,유물쇠똥구리,모자이크무당벌레,청동여우,황금매,유적날다람쥐,화석투구게,고대잎새어,기억의 요정,시간의 불사조|Glyphwing,Relic scarab,Tile ladybug,Bronze fox,Golden falcon,Ruin glider,Fossil horseshoe crab,Ancient leaffish,Memory spirit,Time phoenix|文字蝶,遺跡スカラベ,タイルテントウ,青銅狐,黄金ハヤブサ,遺跡モモンガ,化石カブトガニ,古代葉魚,記憶の妖精,時の不死鳥
산호딸기,홍옥,산호 화석,겹벚꿀,분홍 석영,꽃무늬 찻잔,등불풀,형광석,고대 반딧불 호박|Coral berry,Ruby shard,Coral fossil,Cherry honey,Rose quartz,Petal cup,Lantern grass,Glowstone,Amber firefly|サンゴ苺,紅玉,珊瑚化石,桜蜜,紅水晶,花茶碗,灯草,蛍光石,蛍の琥珀
서리열매,빙정석,은빛 종,밤하늘 포도,유성석,별고래 화석,신전 대추,호안석,해시계|Frostberry,Cryolite,Silver bell,Sky grape,Meteorite,Star whale fossil,Temple date,Tiger eye,Sundial|霜の実,氷晶石,銀の鈴,星葡萄,隕石,星鯨化石,神殿ナツメ,虎目石,日時計
참나무 열매,녹주석,고사리 화석,죽순,청옥,대나무 피리,꾀꼬리버섯,월장석,포자 화석|Oak berry,Beryl,Fern fossil,Bamboo shoot,Jade,Bamboo flute,Chanterelle,Moonstone,Spore fossil|樫の実,緑柱石,シダ化石,筍,青玉,竹笛,アンズ茸,月長石,胞子化石
수정배,자수정 원석,빛의 왕관,호수연꽃,검은 오팔,고대어 화석,황금무화과,청금석,여우 가면|Crystal pear,Amethyst ore,Light crown,Lake lotus,Black opal,Ancient fish fossil,Golden fig,Lapis,Fox mask|水晶梨,紫晶鉱,光冠,湖蓮,黒オパール,古代魚化石,黄金イチジク,瑠璃,狐面
산호잼 빵,벚꽃허니롤,등불 허브빵,서리파이,별포도 타르트,대추 케이크,참나무 머핀,죽순만두,버섯 키슈,수정배 빵,연꽃 쿠키,황금무화과 파이|Reef bun,Blossom roll,Lantern loaf,Frost pie,Star tart,Date cake,Oak muffin,Bamboo bun,Mushroom quiche,Pear loaf,Lotus cookie,Fig pie|珊瑚パン,桜ロール,灯草パン,霜パイ,星タルト,ナツメケーキ,樫マフィン,筍まん,茸キッシュ,水晶梨パン,蓮クッキー,イチジクパイ
산호 풍경,벚꽃 부채,등불 초롱,눈꽃 브로치,별빛 나침반,유적 목걸이,숲의 오르골,비취 빗,버섯 램프,수정 거울,호수 펜던트,가면 장식|Reef chime,Cherry fan,Firefly lantern,Snow brooch,Star compass,Temple pendant,Woodland music box,Jade comb,Mushroom lamp,Crystal mirror,Lake pendant,Mask charm|珊瑚風鈴,桜扇,蛍提灯,雪ブローチ,星羅針盤,神殿飾り,森のオルゴール,翡翠櫛,茸ランプ,水晶鏡,湖ペンダント,仮面飾り`);
  const when = table(
    '언제나,밤,낮,봄,여름,가을,겨울,노을 또는 밤,비 또는 눈,비밀 통로를 연 뒤|Any time,Night,Day,Spring,Summer,Autumn,Winter,Dusk or night,Rain or snow,After opening the secret path|いつでも,夜,昼,春,夏,秋,冬,夕方か夜,雨か雪,秘密の道を開いた後',
  );
  const lore = [
    '햇살을 따라 날개를 접었다 펴요.|It opens and closes its wings in the light.|光に合わせて羽を開きます。',
    '나무껍질 틈에 먹이를 숨겨요.|It stores food beneath the bark.|樹皮の間に餌を隠します。',
    '해가 지면 짝을 찾아 풀잎에 모여요.|It gathers on leaves after sunset.|日暮れに草の葉に集まります。',
    '낯선 발소리가 들리면 귀를 쫑긋해요.|It listens for unfamiliar footsteps.|足音に耳をすませます。',
    '아침마다 높은 곳에서 노래해요.|It sings from high perches at dawn.|朝は高い所で歌います。',
    '계절이 바뀌기 전 둥지를 새로 꾸며요.|It redecorates its nest each season.|季節ごとに巣を飾ります。',
    '얕은 물가의 작은 바위가 집이에요.|It shelters among shallow rocks.|浅瀬の岩がすみかです。',
    '깊은 물 속에서 빛을 따라 올라와요.|It follows glimmers up from the depths.|深みから光を追って浮かびます。',
    '빗방울과 눈송이를 타고 날아요.|It rides raindrops and snowflakes.|雨粒や雪に乗って飛びます。',
    '봉인이 풀릴 때만 별길을 건너와요.|It crosses the stars when the seal opens.|封印が解けると星の道を渡ります。',
  ];
  const rank = table('흔함,특별,희귀,전설|Common,Unusual,Rare,Legend|普通,特別,レア,伝説');
  const colors = table('기본,달빛,황금|Natural,Moonlit,Gold|通常,月光,黄金');
  const titles = table(
    '새싹 선원,조개 탐정,숲의 길잡이,동굴 연구가,섬의 수호자,별바다 탐험가|Deckhand,Shell scout,Forest guide,Cave scholar,Island keeper,Star voyager|見習い船員,貝の探偵,森の案内人,洞窟研究家,島守,星海の冒険家',
  );
  const name = (i, l) => (i < 180 ? C.tr(names[i], l) : C.name(V.old(i), l));
  const api = { places, when, lore, rank, colors, titles, name };
  if (node) module.exports = api;
  else root.VoyageAtlas = api;
})(globalThis);
