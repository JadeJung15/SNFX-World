// Local-only resident journal. All dates, purchases and actions are supplied by the game.
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined',
    F = node ? require('./field') : root.TrailField;
  const seq = (n, fn = (i) => i) => Array.from({ length: n }, (_, i) => fn(i));
  const ids = seq(40),
    int = (i, max) => Number.isSafeInteger(i) && i >= 0 && i <= max;
  const endings =
    `첫 편지는 네 거야. 우표 대신 강가의 꽃을 붙였어.|The first letter is yours. I used a river flower for the stamp.|最初の手紙は君に。切手の代わりに川辺の花を貼ったよ。
찻잔 속 별 옆에 네 웃음도 그렸어.|I painted your smile beside the star in my cup.|カップの星の隣に君の笑顔も描いたよ。
오늘 막 나온 빵 두 개, 창가에서 나눠 먹자.|Two warm rolls. Let’s eat by the window.|焼きたてのパンを二つ、窓辺で分けよう。
드디어 피었어. 기다리는 동안 네가 있어서 좋았어.|It bloomed. I’m glad we waited together.|咲いたよ。一緒に待ってくれてうれしい。
첫 그늘이 생겼어. 우리 둘이 앉을 만큼이야.|Our first shade is just wide enough for two.|初めての日陰、二人で座れる広さだよ。
네가 오면 바람보다 먼저 풍경이 울려.|The chimes hear you before the breeze does.|君が来ると風より先に風鈴が鳴るよ。
지도 끝에는 우리 둘 몫의 도토리가 있어.|Two acorns await us at the end of the map.|地図の先に二人分のどんぐりがあるよ。
두 조약돌을 맞대면 파도 소리가 나.|Tap our stones together and hear the tide.|小石を合わせると波の音がするよ。
대숲의 노래에 우리 발소리가 섞였어.|Our steps joined the bamboo song.|竹林の歌に二人の足音が重なったね。
볼에서 꺼낸 씨앗이 내 키보다 커졌어!|The seed from my cheek grew taller than me!|ほっぺの種が僕の背より高くなった！
유리잔에 얼음을 띄우니 고향 소리가 들려.|Ice in a glass sounds like home.|グラスの氷から故郷の音が聞こえる。
다음 장은 같이 읽자. 여기 단풍잎을 끼워 뒀어.|I marked our next chapter with a maple leaf.|次の章は一緒に読もう。もみじを挟んだよ。
가게 첫날의 나뭇잎 영수증, 아직 간직해.|I still have our first little leaf receipt.|最初の葉っぱのレシート、大切にしてる。
한쪽 끝은 네 거야. 두 바퀴 감아도 남아.|One end is yours. It wraps around twice.|片方は君のだよ。二回巻いても余るよ。
구름 이불 속에 햇살 냄새도 넣었어.|I tucked the scent of sunshine into our quilt.|雲の布団にお日さまの香りも入れたよ。
오늘은 발소리가 두 줄로 이어져 있네.|Two trails of footprints along the shore today.|今日は浜辺に足跡が二列続いてるね。
다리 아래 작은 하트, 우리만 아는 표시야.|There’s a secret heart beneath the bridge.|橋の下の小さなハートは二人の秘密。
오늘 바람은 네 모자를 날릴 만큼 신났대.|The wind is just playful enough to steal your hat.|今日の風は帽子を飛ばすくらい元気だって。
등에 붙은 마지막 꽃잎은 너에게 보내.|The last petal on my back is for you.|背中の最後の花びらを君に送るよ。
첫 대출증을 만들었어. 밤에도 책 보러 와.|Your library card is ready. Come read after dark.|貸出券の一号だよ。夜も読みに来てね。
연못 박자에 맞춰 네 이름을 노래했어.|I sang your name in time with the ripples.|波紋のリズムで君の名前を歌ったよ。
빗소리 사이로 네 박수 소리가 제일 잘 들렸어.|I heard your applause above the rain.|雨の中でも君の拍手が一番よく聞こえたよ。
언덕에 꽃 한 송이가 제일 먼저 고개를 내밀었어.|One brave bloom peeped over the hill.|丘の上で一輪の花が顔を出したよ。
마지막 건반도 돌아왔어. 첫 곡은 너에게.|The last key works. My first tune is yours.|最後の鍵盤も直った。最初の曲は君に。
이젠 나도 누군가를 마중 나가는 게 좋아.|I love meeting friends at the platform now.|今は駅に誰かを迎えに行くのが好き。
파도가 지우기 전에 우리 그림을 기억했어.|I memorized our picture before the tide came in.|波が消す前に二人の絵を覚えたよ。
꿀 향이 나는 꽃을 창가에도 심었어.|Now my window smells like honey too.|窓辺にも蜜の香りの花を植えたよ。
네가 돌아오는 길엔 불빛을 하나 더 켜 둘게.|I’ll leave an extra light on for your way home.|帰り道に灯りをもう一つともしておくね。
마지막 매듭에 우리 다음 소풍을 빌었어.|The final knot holds a wish for our next picnic.|最後の結び目に次の遠足を願ったよ。
모래 위에 흔적이 동그랗게 두 개나 남았어.|We left two little circles in the sand.|砂に小さな丸が二つ残ったよ。
오늘 벤치에선 네가 내 이웃이 되는 꿈을 꿨어.|On this bench I dreamed you moved next door.|今日のベンチでは君がお隣に来る夢を見たよ。
벽지에 마지막 분홍 줄을 그었어. 해가 안 져도 노을이야.|One last pink stripe. Now sunset lasts all day.|最後の桃色の線で一日中夕焼けだよ。
우리 연이 구름에 닿았어. 실을 조금 더 풀어 줘.|Our kite kissed a cloud. Let out more string!|凧が雲に届いたよ。糸をもう少し伸ばして！
네 잔엔 별 모양 거품을 두 개 올렸어.|Two foam stars are floating in your cup.|君のカップに泡の星を二つ浮かべたよ。
버섯을 얇게 썰어 네 접시에 먼저 올렸어.|You get the first thin slice of truffle.|最初のトリュフの一切れは君のお皿に。
문양의 뜻은 함께 돌아오는 길이래.|The symbol means the road home together.|模様の意味は一緒に帰る道だって。
쿠키에 우리 앞발 자국을 나란히 남겼어.|Our paw prints are side by side on the cookies.|クッキーに二人の足跡を並べたよ。
밤꽃이 길을 비춰 줘서 이제 어둠도 좋아.|Night blooms lit the path. I like the dark now.|夜の花が道を照らすから暗闇も好きになった。
유리 조각을 걸었더니 방에 무지개가 생겼어.|My sea glass hung in the sun made a rainbow.|ガラスをつるしたら部屋に虹ができたよ。
창가에서 같이 본 첫눈을 오래 기억할게.|I’ll remember our first snow by the window.|窓辺で一緒に見た初雪をずっと覚えてる。`.split(
      '\n',
    );
  const rows = `
여울|Yeo-ul|ヨウル|여우|Fox|キツネ|강가에 작은 우체통을 놓고 싶어.|I dream of a little riverside mailbox.|川辺に小さなポストを置きたいな。
별이|Byul|ビョル|고양이|Cat|ネコ|별이 비친 찻잔을 그릴 거야.|I'll paint the stars in a teacup.|カップに映る星を描くよ。
망고|Mango|マンゴー|강아지|Pup|イヌ|아침마다 따뜻한 빵을 구워 줄게.|I’ll bake warm rolls every morning.|毎朝パンを焼くね。
설기|Seolgi|ソルギ|토끼|Rabbit|ウサギ|달맞이꽃이 피면 같이 기다려 줘.|Wait for the primroses to open with me.|一緒に月見草が咲くのを待とう。
밤송|Chestnut|クリン|불곰|Brown bear|ヒグマ|도토리를 심어 그늘을 만들래.|I'll plant acorns for shade.|どんぐりで木陰をつくろう。
솔비|Solbi|ソルビ|사슴|Deer|シカ|잃어버린 뿔로 풍경을 만들었어.|My shed antlers became wind chimes.|抜けた角で風鈴を作ったの。
콩알|Bean|マメ|다람쥐|Squirrel|リス|숨긴 열매 지도를 보여 줄까?|Want my map of hidden nuts?|木の実の地図を見せようか？
물결|Ripple|リプル|수달|Otter|カワウソ|조약돌 하나는 너한테 줄게.|I saved a smooth pebble for you.|丸い小石をあげるね。
단단|Dandan|ダンダン|판다|Panda|パンダ|대숲이 노래하는 길을 찾았어.|I found a path where bamboo sings.|竹が歌う道を見つけたよ。
보송|Puff|パフ|햄스터|Hamster|ハムスター|볼에 해바라기 씨앗을 모아 왔어.|My cheeks are full of sunflower seeds.|頬にひまわりの種がいっぱい。
빙수|Sherbet|シロップ|펭귄|Penguin|ペンギン|눈꽃 섬의 얼음 소리가 그리워.|I miss the ice singing on Snowbell Isle.|雪の島の氷の音が懐かしいな。
로로|Roro|ロロ|레서판다|Red panda|レッサーパンダ|단풍잎으로 책갈피를 만들자.|Let's press maple bookmarks.|紅葉のしおりを作ろう。
라떼|Latte|ラテ|너구리|Tanuki|タヌキ|잎사귀 가게 첫 손님이 되어 줄래?|Will you visit my little leaf shop?|葉っぱの店のお客さんになってね。
포포|Popo|ポポ|북극여우|Arctic fox|ホッキョクギツネ|오로라 빛 실로 목도리를 짰어.|I knit a scarf from aurora colors.|オーロラ色のマフラーを編んだよ。
솜솜|Cotton|コットン|양|Sheep|ヒツジ|구름처럼 포근한 이불을 지을래.|I'll sew a quilt as soft as clouds.|雲みたいな布団を縫うね。
모래|Sandy|サンディ|사막여우|Fennec|フェネック|먼 바다에서도 네 발소리가 들려.|I can hear your steps across the sea.|海の向こうでも足音が聞こえるよ。
두리|Duri|ドゥリ|비버|Beaver|ビーバー|첫 다리에 우리 이름을 새길까?|Let's sign our first bridge.|初めての橋に名前を刻もう。
구름|Cloud|クモ|알파카|Alpaca|アルパカ|꼭대기 언덕에서 바람을 재 봤어.|I measured the hilltop winds.|丘で風を測ったよ。
해솔|Haesol|ヘソル|고슴도치|Hedgehog|ハリネズミ|등에 붙은 꽃잎도 편지가 되더라.|Even petals can carry a message.|背中の花びらも手紙になるね。
초롱|Chorong|チョロン|올빼미|Owl|フクロウ|심야 도서관을 열고 싶어.|I want a midnight library.|真夜中の図書館を開きたいな。
누리|Nuri|ヌリ|오리|Duck|アヒル|연못에서 물결 박자를 배웠어.|The pond taught me rhythm.|池で波のリズムを覚えたよ。
봄비|Bomby|ボンビ|개구리|Frog|カエル|비가 오면 내 첫 공연을 보러 와.|My first concert starts in the rain.|雨の日の初公演に来てね。
산이|Sani|サニ|산양|Ibex|ヤギ|가장 높은 곳에 꽃씨를 뿌렸어.|I scattered seeds on the summit.|頂上に種をまいたよ。
호두|Walnut|クルミ|줄무늬고양이|Tabby|トラネコ|낡은 피아노를 고치는 중이야.|I'm restoring an old piano.|古いピアノを直しているよ。
마루|Maru|マル|시바견|Shiba|シバイヌ|매일 기차가 돌아오는 길을 지켜봐.|I watch the train come home.|帰りの列車を見守るよ。
소금|Salt|ソルト|물범|Seal|アザラシ|파도 거품으로 그림을 그려 봐.|Try painting with sea foam.|波の泡で絵を描こう。
밤톨이|Conker|トチ|흑곰|Black bear|クロクマ|벌꿀 향이 나는 숲을 떠올려.|Remember the scent of wild honey.|森の蜂蜜の香りを思い出すよ。
하늬|Hani|ハニ|늑대|Wolf|オオカミ|산길 등불은 내가 켤게.|I light the mountain trail.|山道に灯りをともすよ。
몽실|Mongsil|モンシル|앙고라토끼|Angora|アンゴラウサギ|매듭 하나마다 소원을 담았어.|Every knot holds a wish.|結び目に願いを込めたよ。
차차|Chacha|チャチャ|친칠라|Chinchilla|チンチラ|달빛 아래 모래 목욕이 제일 좋아.|Moonlit sand baths are the best.|月夜の砂浴びが好き。
도담|Dodam|ドダム|코알라|Koala|コアラ|벤치마다 다른 꿈을 꾼단다.|Each bench gives a different dream.|ベンチごとに違う夢を見るんだ。
노을|Amber|アンバー|호랑이|Tiger|トラ|노을빛 줄무늬 벽지를 만들 거야.|I'm making sunset wallpaper.|夕焼けの壁紙を作るよ。
피코|Pico|ピコ|병아리|Chick|ヒヨコ|언젠가 하늘을 나는 연을 띄울래.|I'll fly a kite up to the clouds.|雲まで凧を飛ばしたいな。
초코|Cocoa|ココア|얼룩소|Calf|ウシ|따뜻한 우유에 별을 띄워 볼까?|How about stars in warm milk?|ホットミルクに星を浮かべよう。
뚜뚜|Tutu|トト|돼지|Pig|ブタ|숨겨 둔 송로버섯을 나눠 줄게.|I'll share my secret truffles.|秘密のトリュフを分けるね。
유자|Yuzu|ユズ|수리부엉이|Eagle owl|ミミズク|옛 유적의 문양을 읽고 있어.|I'm reading the old inscriptions.|遺跡の模様を読んでいるよ。
쿠키|Cookie|クッキー|코기|Corgi|コーギー|작은 앞발로 반죽을 꾹꾹 눌러.|I knead dough with tiny paws.|小さな前足でこねるよ。
달래|Dallae|ダルレ|삵|Wildcat|ヤマネコ|밤에만 피는 꽃을 찾아갈까?|Shall we find a night bloom?|夜に咲く花を見に行こう。
루루|Lulu|ルル|라쿤|Raccoon|アライグマ|내 보물은 반짝이는 유리 조각이야.|A piece of sea glass is my treasure.|光る海のガラスが宝物だよ。
푸딩|Pudding|プリン|기니피그|Guinea pig|モルモット|네 자리를 창가에 비워 뒀어.|I saved you a window seat.|窓辺の席を空けてあるよ。
`
    .trim()
    .split('\n')
    .map((s, i) => {
      const a = s.split('|'),
        tr = (n) => a.slice(n, n + 3).join('|');
      return {
        id: i,
        name: tr(0),
        species: tr(3),
        story: tr(6),
        ending: endings[i],
        job: ([8, 7, 1, 4, 0, 3, 5, 2, 6, 9][i % 10] + Math.floor(i / 10)) % 10,
        character: i % 8,
        hobby: (i * 7 + Math.floor(i / 8)) % 9,
        food: 144 + i,
        birth: ((i % 12) + 1) * 100 + (((i * 11 + 7) % 28) + 1),
      };
    });

  const letters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  const costs = [6, 8, 10, 12],
    levels = [0, 2, 5, 9, 14];
  const fresh = () => ({
    version: 27,
    rev: 0,
    homes: seq(40, () => -1),
    garden: seq(40, () => 0),
    civic: seq(8),
    work: [0, 0, 0, 0],
    streets: seq(6, () => 0),
    high: 0,
    friend: -1,
    call: -1,
    people: {},
    links: {},
    photos: [],
    letters: [],
    presents: {},
    news: [],
  });
  const blank = () => ({
    xp: 0,
    day: 0,
    mask: 0,
    memory: 0,
    joined: false,
    mail: 0,
    quests: 0,
    purchases: 0,
    stock: 0,
    wear: -1,
    chair: -1,
  });
  const person = (s, i) => s.people[i] || blank();
  const count = (s) => s.homes.filter((i) => i >= 0).length;
  const unlocked = (s) => levels.filter((n) => n <= s.high).length;
  const built = (s, i) => s.work[i] === costs[i];
  const capacity = (s) => 8 * unlocked(s);
  const present = (s, i) => s.homes.includes(i);
  const address = (s, i) => s.homes.indexOf(i);
  const key = (i, j) => Math.min(i, j) * 40 + Math.max(i, j);
  const bond = (s, i, j) => s.links[key(i, j)]?.[0] || 0;
  const stage = (s, i) => [0, 3, 8, 16, 30].filter((n) => person(s, i).xp >= n).length - 1;
  const pop = (n) => n.toString(2).split('1').length - 1;
  const done = (s, i, d, bit) => {
    const p = person(s, i);
    return p.day > d || (p.day === d && !!(p.mask & (1 << bit)));
  };
  const net = (s) =>
    Object.values(s.people).reduce((a, p) => a + 3 * p.quests + (p.joined ? 5 : 0) - p.purchases, 0) -
    s.work.reduce((a, n) => a + n, 0) -
    s.streets.reduce((a, n) => a + pop(n), 0);
  const metrics = (s) => {
    const n = count(s),
      build = s.work.filter((_, i) => built(s, i)).length;
    const park = 20 + build * 9 + s.streets.reduce((a, n) => a + pop(n), 0) + Math.min(n, 14);
    const love = s.homes.reduce((a, i) => a + (i >= 0 ? Math.min(25, person(s, i).xp) : 0), 0);
    return [
      Math.min(100, n * 2 + build * 5),
      Math.min(
        100,
        Math.round(42 + love / Math.max(1, n) + park * 0.27 + Math.min(6, Object.keys(s.links).length)),
      ),
      park,
    ];
  };
  function guests(s, d) {
    const a = [];
    const add = (i) => {
      if (i >= 0 && !present(s, i) && !a.includes(i)) a.push(i);
    };
    add(s.call);
    if (!s.high) add(0);
    // One familiar face at the camp, with travelers rotating even before the first move.
    for (let j = 0; j < 40 && a.length < 5; j++) add((j + d * 7) % 40);
    return a;
  }
  // One transaction edits a copy, checks resources and advances the same revision used on all screens.
  function act(p, rev, action, d, cash, owns = () => false) {
    const cur = p.neighbors;
    if (!cur || cur.rev !== rev || !date(d) || !action) return false;
    const { op, i, j, n } = action;
    const s = JSON.parse(JSON.stringify(cur));
    let field = p.field,
      delta = 0,
      log = -1;
    const resident = int(i, 39),
      a = resident ? (s.people[i] ??= blank()) : null;
    const daily = (bit) => {
      if (!resident || done(s, i, d, bit)) return false;
      if (a.day !== d) {
        a.day = d;
        a.mask = 0;
      }
      a.mask |= 1 << bit;
      a.memory |= 1 << bit;
      return true;
    };
    function note(type) {
      s.letters = [[i, type, d], ...s.letters].slice(0, 50);
    }
    function photo(type, other = -1) {
      s.photos = [[i, type, d, other, s.garden[i]], ...s.photos].slice(0, 64);
    }
    switch (op) {
      case 'call':
        if (!resident || present(s, i) || s.call === i) return false;
        s.call = i;
        break;
      case 'chat':
        if (!daily(0)) return false;
        delta = 2;
        break;
      case 'letter':
        if (!daily(1)) return false;
        a.mail++;
        note(n === 1 ? 1 : n === 2 ? 2 : 0);
        delta = 2;
        break;
      case 'request':
        if (!resident || !int(n, 15) || n !== task(i, d) || !done(s, i, d, n + 8) || !daily(2)) return false;
        a.quests++;
        delta = 3;
        log = 1;
        break;
      case 'dream':
        if (!resident || !present(s, i) || a.xp < 8 || a.memory & 64 || !daily(6)) return false;
        note(7);
        photo(23);
        delta = 4;
        break;
      case 'party':
        if (!resident || rows[i].birth !== d % 10000 || !daily(3)) return false;
        delta = 6;
        photo(16);
        note(3);
        log = 2;
        break;
      case 'gift': {
        if (!daily(4)) return false;
        if (action.item) {
          if (!int(n, 199) || (n >= 84 && n < 100) || !owns(p, n)) return false;
          if (n >= 100) a.chair = n;
          else a.wear = n;
        } else {
          if (!int(n, 343)) return false;
          const r = F.trade(field, field.rev, 'neighbor', { i: n });
          if (!r) return false;
          field = r.next;
          s.presents[n] = (s.presents[n] || 0) + 1;
        }
        delta = !action.item && rows[i].food === n ? 6 : 3;
        note(4);
        break;
      }
      case 'buy':
        if (!resident || !present(s, i) || !daily(5)) return false;
        a.purchases++;
        a.stock++;
        break;
      case 'share':
        if (!resident || !a.stock) return false;
        a.stock--;
        delta = 2;
        photo(17);
        break;
      case 'outing':
        if (!int(n, 15) || !daily(8 + n)) return false;
        delta = rows[i].hobby === n ? 4 : 2;
        photo(n);
        break;
      case 'follow':
        if ((i !== -1 && (!resident || !a.xp)) || s.friend === i) return false;
        s.friend = i;
        break;
      case 'settle': {
        if (
          !resident ||
          !int(n, capacity(s) - 1) ||
          s.homes[n] !== -1 ||
          !int(j, 3) ||
          a.xp < 3 ||
          !(a.memory & 1)
        )
          return false;
        const from = address(s, i);
        if (from >= 0) s.homes[from] = -1;
        else {
          if (!a.joined) {
            a.joined = true;
            delta = 2;
          }
          note(5);
          photo(18);
          log = 0;
        }
        if (s.call === i) s.call = -1;
        s.homes[n] = i;
        s.garden[i] = j;
        s.high = Math.max(s.high, count(s));
        break;
      }
      case 'garden':
        if (!resident || !present(s, i) || !int(j, 3) || s.garden[i] === j) return false;
        s.garden[i] = j;
        break;
      case 'leave':
        if (!resident || !present(s, i)) return false;
        s.homes[address(s, i)] = -1;
        if (s.friend === i) s.friend = -1;
        s.call = i;
        note(6);
        log = 3;
        break;
      case 'civic':
        if (!int(j, 7) || !int(n, 7) || j === n) return false;
        [s.civic[j], s.civic[n]] = [s.civic[n], s.civic[j]];
        break;
      case 'donate':
        if (!int(j, 3) || !int(n, costs[j]) || !n || n + s.work[j] > costs[j]) return false;
        s.work[j] += n;
        if (built(s, j)) log = 4 + j;
        break;
      case 'street':
        if (!int(j, unlocked(s)) || !int(n, 4) || s.streets[j] & (1 << n) || (n === 2 && !built(s, 2)))
          return false;
        s.streets[j] |= 1 << n;
        break;
      case 'meet': {
        if (!resident || !int(j, 39) || i === j || !present(s, i) || !present(s, j) || !int(n, 3))
          return false;
        const k = key(i, j),
          [xp, last, mask] = s.links[k] || [0, 0, 0];
        if (last > d || (last === d && mask & (1 << n))) return false;
        s.links[k] = [xp + (rows[i].hobby === rows[j].hobby ? 3 : 2), d, (last === d ? mask : 0) | (1 << n)];
        photo(19 + n, j);
        log = 8 + n;
        break;
      }
      default:
        return false;
    }
    if (a && delta) {
      const old = stage(s, i);
      a.xp = Math.min(999999, a.xp + delta);
      if (stage(s, i) > old && old >= 1 && op !== 'dream') {
        photo(23);
      }
    }
    const coins = net(s) - net(cur);
    if (cash + coins < 0) return false;
    if (log >= 0) s.news = [[log, i ?? -1, j ?? -1, d], ...s.news].slice(0, 24);
    s.rev++;
    p.neighbors = s;
    p.field = field;
    return { delta, coins };
  }
  const task = (i, d) => (i + Math.floor(d / 100) * 3 + (d % 100)) % 9;
  const array = (a, n, ok) => Array.isArray(a) && a.length === n && a.every(ok);
  const map = (m) => !!m && typeof m === 'object' && !Array.isArray(m);
  const numeric = (m, max, fn) =>
    map(m) && Object.entries(m).every(([k, v]) => int(+k, max) && String(+k) === k && fn(v, +k));
  const date = (d) => {
    if (!int(d, 99991231) || d < 10000101) return false;
    const x = new Date(Math.floor(d / 10000), (Math.floor(d / 100) % 100) - 1, d % 100, 12);
    return x.getFullYear() * 10000 + (x.getMonth() + 1) * 100 + x.getDate() === d;
  };
  function layout(s) {
    if (
      !s ||
      !int(s.high, 40) ||
      !array(s.homes, 40, (x, j) => x === -1 || (int(x, 39) && j < capacity(s))) ||
      !array(s.garden, 40, (n) => int(n, 3))
    )
      return false;
    const n = count(s);
    return (
      n <= s.high &&
      new Set(s.homes.filter((i) => i >= 0)).size === n &&
      array(s.civic, 8, (i) => int(i, 7)) &&
      new Set(s.civic).size === 8 &&
      array(s.work, 4, (n, i) => int(n, costs[i])) &&
      array(s.streets, 6, (n, j) => int(n, 31) && (!n || j <= unlocked(s)) && (!(n & 4) || built(s, 2)))
    );
  }
  function valid(s, f) {
    if (
      !layout(s) ||
      s.version !== 27 ||
      !int(s.rev, 1e9) ||
      ![s.call, s.friend].every((n) => n === -1 || int(n, 39))
    )
      return false;
    if (
      !numeric(
        s.people,
        39,
        (p) =>
          map(p) &&
          int(p.xp, 999999) &&
          (!p.day ? p.day === 0 : date(p.day)) &&
          int(p.memory, 0xffffff) &&
          int(p.mask, 0xffffff) &&
          !(p.mask & ~p.memory) &&
          typeof p.joined === 'boolean' &&
          int(p.quests, 1e6) &&
          int(p.mail, 1e6) &&
          int(p.purchases, 1e6) &&
          int(p.stock, p.purchases) &&
          (p.wear === -1 || int(p.wear, 83)) &&
          (p.chair === -1 || (int(p.chair, 199) && p.chair >= 100)),
      )
    )
      return false;
    if (
      s.homes.some((i) => i >= 0 && !s.people[i]?.joined) ||
      s.high > Object.values(s.people).filter((p) => p.joined).length
    )
      return false;
    if (
      !numeric(
        s.links,
        1599,
        (a, k) =>
          Math.floor(k / 40) < k % 40 &&
          Array.isArray(a) &&
          a.length === 3 &&
          int(a[0], 1e8) &&
          date(a[1]) &&
          int(a[2], 15),
      )
    )
      return false;
    if (!numeric(s.presents, 343, (n, i) => int(n, 1e8) && n > 0 && n <= (f.spent[i] || 0))) return false;
    const entries = (a, max, fn) =>
      Array.isArray(a) && a.length <= max && a.every((x) => Array.isArray(x) && fn(x));
    return (
      entries(
        s.photos,
        64,
        (a) =>
          a.length === 5 &&
          int(a[0], 39) &&
          int(a[1], 23) &&
          date(a[2]) &&
          (a[3] === -1 || int(a[3], 39)) &&
          int(a[4], 3),
      ) &&
      entries(s.letters, 50, (a) => a.length === 3 && int(a[0], 39) && int(a[1], 7) && date(a[2])) &&
      entries(
        s.news,
        24,
        (a) =>
          a.length === 4 && int(a[0], 11) && [a[1], a[2]].every((n) => n === -1 || int(n, 39)) && date(a[3]),
      )
    );
  }
  function covers(a, b) {
    return (
      a.rev >= b.rev &&
      a.high >= b.high &&
      b.work.every((n, j) => a.work[j] >= n) &&
      b.streets.every((m, j) => (a.streets[j] & m) === m) &&
      Object.entries(b.people).every(([k, p]) => {
        const q = person(a, +k);
        return (
          (!p.joined || q.joined) &&
          ['xp', 'day', 'mail', 'quests', 'purchases'].every((n) => q[n] >= p[n]) &&
          q.purchases - q.stock >= p.purchases - p.stock &&
          (q.memory & p.memory) === p.memory &&
          (p.day !== q.day || (p.mask & q.mask) === p.mask)
        );
      }) &&
      Object.entries(b.links).every(([k, [n, d, m]]) => {
        const q = a.links[k];
        return q && q[0] >= n && q[1] >= d && (q[1] !== d || (q[2] & m) === m);
      }) &&
      Object.entries(b.presents).every(([k, n]) => (a.presents[k] || 0) >= n)
    );
  }
  const merge = (a, b) => (covers(a, b) ? a : covers(b, a) ? b : null);
  function pack(s) {
    return (
      'N' +
      [
        s.high,
        ...s.civic,
        ...s.work,
        ...s.streets,
        ...s.homes.map((n) => n + 1),
        ...ids.map((i) => (present(s, i) ? s.garden[i] : 0)),
      ]
        .map((n) => letters[n])
        .join('')
    );
  }
  function unpack(code) {
    if (typeof code !== 'string' || !/^N[\w-]{99}$/.test(code)) return fresh();
    const a = Array.from(code.slice(1), (c) => letters.indexOf(c)),
      s = fresh();
    s.high = a.shift();
    s.civic = a.splice(0, 8);
    s.work = a.splice(0, 4);
    s.streets = a.splice(0, 6);
    s.homes = a.splice(0, 40).map((n) => n - 1);
    s.garden = a;
    return layout(s) ? s : fresh();
  }
  function track(p, n, d) {
    const i = p.neighbors.friend;
    return i >= 0 && act(p, p.neighbors.rev, { op: 'outing', i, n }, d, 0);
  }
  const api = {
    track,
    ids,
    rows,
    costs,
    levels,
    fresh,
    count,
    stage,
    metrics,
    person,
    unlocked,
    capacity,
    present,
    address,
    built,
    key,
    bond,
    net,
    done,
    task,
    guests,
    act,
    valid,
    merge,
    pack,
    unpack,
  };
  if (node) module.exports = api;
  else root.Neighbors = api;
})(globalThis);
