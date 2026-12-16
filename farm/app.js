'use strict';
const $ = (id) => document.getElementById(id);
const labels = {
  ko: {
    back: '← 월드',
    reset: '처음으로',
    grow: '✦ 커밋 +1',
    empty: '0개부터',
    refresh: '다시 불러오기',
    pause: '멈춤',
    resume: '재생',
    user: 'GitHub 아이디',
    load: '불러오기',
    commits: (n) => '공개 커밋 ' + n + '개',
    title: '햇살 가득한 농장',
    intro: '커밋마다 씨앗 한 알을 심어요. 세 번 더 커밋하면 수확할 수 있어요.',
    book: '농장 도감',
    season: '계절',
    seasons: ['봄', '여름', '가을', '겨울'],
    time: '시간',
    times: ['낮', '노을', '밤'],
    weather: '날씨',
    skies: ['맑음', '비', '눈'],
    groups: ['작물', '동물', '생산물', '시설'],
    actions: ['물 주기', '먹이 주기', '수확하기'],
    done: ['물 주기 완료', '배불러요', '수확 대기'],
    names: [
      '딸기',
      '당근',
      '토마토',
      '옥수수',
      '감자',
      '호박',
      '병아리',
      '닭',
      '젖소',
      '양',
      '오리',
      '달걀',
      '우유',
      '양털',
      '헛간',
      '과수원',
      '연못',
      '온실',
      '풍차',
    ],
    stories: [
      '새빨간 딸기는 카페의 생크림 케이크 위에 올라가요.',
      '모찌가 아침마다 살짝 뽑아 보고 다시 묻어 두는 당근이에요.',
      '탱글탱글한 토마토를 두부가 기차에 실어요.',
      '햇살을 듬뿍 받은 옥수수 알을 병아리와 나눠 먹어요.',
      '따끈한 감자에 버터 한 조각. 수확철에만 먹는 새참이에요.',
      '포근한 가을빛 호박으로 카페에서 수프를 끓여요.',
      '나비가 뿌린 모이를 따라 종종걸음으로 달려와요.',
      '둥지에 포슬포슬한 깃털을 깔고 달걀을 품어요.',
      '목에 건 방울이 딸랑거리면 우유를 받으러 갈 시간이에요.',
      '몽실몽실한 양털은 겨울 목도리가 돼요.',
      '연못 위에 동그란 물결을 그리는 꼬마 수영 선수예요.',
      '달걀과 우유를 섞어 카페의 푸딩을 만들어요.',
      '갓 짠 우유로 보리가 좋아하는 딸기 라떼를 만들어요.',
      '구름처럼 폭신한 양털로 친구들의 장갑을 짜요.',
      '두부가 카페에 보낼 수확물을 모아 두는 빨간 헛간이에요.',
      '정원에서 날아온 벌들이 사과꽃 사이를 오가요.',
      '오리가 헤엄치고 정원의 꽃이 물가에 피어요.',
      '유리 지붕 아래에서는 눈 오는 날에도 새싹이 자라요.',
      '바람에 날개가 돌면 마을 카페에 보낼 밀가루가 쌓여요.',
    ],
    demo: '체험 농장',
    loading: '공개 커밋을 세고 있어요…',
    staff: '보리는 물을 주고 나비는 병아리를 돌봐요. 모찌는 당근을 뽑고 두부는 카페에 보낼 바구니를 꾸려요.',
    tip: '체험 중이에요. GitHub 아이디를 불러오면 내 공개 커밋으로 농장이 자라요.',
    loaded: '새 커밋이 GitHub 검색에 반영되면 다시 불러오세요. 직접 돌본 기록은 이 브라우저에 저장돼요.',
    visit: '방문 중에는 농장 돌봄 기록이 저장되지 않아요.',
    volatile: '이 브라우저에서는 돌본 기록이 탭을 닫을 때까지만 유지돼요.',
    summary: (n, h) => '수확 가능 ' + n + '개 · 누적 수확 ' + h + '개',
    goal: (n, x) => '커밋 ' + n + '개 더 모으면 ' + x + ' 등장!',
    locked: (n) => '커밋 ' + n + '개에 만나요.',
    complete: '도감을 다 채웠어요! 다음 커밋에도 새 씨앗이 자라요.',
    hint: '물과 먹이는 커밋마다 한 번씩 줄 수 있어요.',
    start: '첫 커밋을 더해 딸기 씨앗을 심어 보세요.',
    realStart: '첫 공개 커밋을 하면 딸기 씨앗이 생겨요.',
    water: '보리가 물을 줬어요. 작물이 한 단계 더 자랐어요!',
    feed: '나비가 먹이를 줬어요. 동물들이 행복해해요!',
    gift: '생산물이 하나씩 늘었어요.',
    pick: (x) => x + ' 수확 완료! 두부가 카페로 보낼 바구니에 담았어요.',
    planted: (x) => x + ' 씨앗을 심었어요.',
    unlocked: '새로 만났어요',
    harvest: '수확',
    stock: '보유',
    wait: (n) => n + '번 더 커밋하면 수확할 수 있어요.',
    errors: [
      'GitHub 아이디를 확인해 주세요.',
      'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      '조회에 실패해 기존 농장을 유지했어요. 연결을 확인해 주세요.',
    ],
    export: 'README에 담기',
    close: '닫기',
    saveSvg: 'SVG 저장',
    saveZip: 'ZIP 받기',
    snapshot: '지금 보이는 농장을 저장해요. 새 기록을 반영하려면 다시 불러온 뒤 SVG를 교체하세요.',
    update:
      'ZIP에는 GitHub 아이디가 담겨요. 압축을 풀고 Node.js 20 이상에서 node update.cjs를 실행하면 SVG가 갱신돼요.',
    paste: 'snfx-farm.svg를 README.md 옆에 두고 아래 한 줄을 추가하세요.',
  },
  en: {
    back: '← World',
    reset: 'Reset',
    grow: '✦ Add a commit',
    empty: 'Start at 0',
    refresh: 'Refresh',
    pause: 'Pause',
    resume: 'Play',
    user: 'GitHub username',
    load: 'Load',
    commits: (n) => n + ' public commit' + (n === '1' ? '' : 's'),
    title: 'Sunny little farm',
    intro: 'Each commit plants a seed. Three more commits and it’s ready to pick.',
    book: 'Farm journal',
    season: 'Season',
    seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
    time: 'Time',
    times: ['Day', 'Sunset', 'Night'],
    weather: 'Weather',
    skies: ['Clear', 'Rain', 'Snow'],
    groups: ['Crops', 'Animals', 'Goods', 'Places'],
    actions: ['Water', 'Feed', 'Harvest'],
    done: ['Watered', 'Fed', 'Growing'],
    names: [
      'Strawberry',
      'Carrot',
      'Tomato',
      'Corn',
      'Potato',
      'Pumpkin',
      'Chick',
      'Hen',
      'Cow',
      'Sheep',
      'Duck',
      'Egg',
      'Milk',
      'Wool',
      'Barn',
      'Orchard',
      'Pond',
      'Greenhouse',
      'Windmill',
    ],
    stories: [
      'The café saves the reddest strawberries for its cream cakes.',
      'Mochi checks this carrot every morning and tucks it back into the soil.',
      'Dubu packs these juicy tomatoes for the train.',
      'There are enough golden kernels to share with the chicks.',
      'A pat of butter on a warm potato is the best harvest snack.',
      'The café makes a silky soup with this autumn squash.',
      'Little feet patter along the trail of grain Nabi scattered.',
      'A feather-lined nest keeps the eggs warm.',
      'Listen for a tiny bell at milking time.',
      'A fluffy fleece will become a winter scarf.',
      'This little swimmer draws circles on the pond.',
      'The café mixes eggs and milk for custard.',
      'Fresh milk goes into Bori’s strawberry latte.',
      'Soft as a cloud, ready for a pair of mittens.',
      'Dubu stores crates for the café in the red barn.',
      'Bees from the garden visit the apple blossoms.',
      'Garden flowers line the duck’s swimming pool.',
      'Snow slides off the glass while seedlings stay warm.',
      'The turning sails grind flour for the village café.',
    ],
    demo: 'Demo farm',
    loading: 'Counting public commits…',
    staff:
      'Bori waters the plants, Nabi feeds the chicks, Mochi picks carrots and Dubu packs the café basket.',
    tip: 'Try the demo or enter your GitHub username to grow a farm from public commits.',
    loaded: 'Refresh when new commits appear in GitHub search. Farm chores are saved in this browser.',
    visit: 'Farm care is temporary during this visit.',
    volatile: 'Chores are only saved until you close this tab.',
    summary: (n, h) => n + ' ready · ' + h + ' harvested',
    goal: (n, x) => n + ' more commit' + (n === 1 ? '' : 's') + ' to unlock ' + x,
    locked: (n) => 'Unlocks at ' + n + ' commit' + (n === 1 ? '' : 's') + '.',
    complete: 'Journal complete! Every new commit still plants a seed.',
    hint: 'Water and feed once per commit.',
    start: 'Add a commit to plant your first strawberry.',
    realStart: 'Your first public commit plants a strawberry.',
    water: 'Bori watered the plants. They grew one stage!',
    feed: 'Nabi fed the animals. Happy little faces!',
    gift: 'One extra of each available product!',
    pick: (x) => x + ' harvested! Dubu packed it for the café.',
    planted: (x) => x + ' planted.',
    unlocked: 'New arrivals',
    harvest: 'Harvested',
    stock: 'In stock',
    wait: (n) => 'Ready in ' + n + ' more commit' + (n === 1 ? '' : 's') + '.',
    errors: [
      'Check the GitHub username.',
      'GitHub rate limit reached. Try again later.',
      'Could not load. Your farm is unchanged.',
    ],
    export: 'Add to README',
    close: 'Close',
    saveSvg: 'Save SVG',
    saveZip: 'Get ZIP',
    snapshot: 'Save the current farm. To include new activity, refresh and replace the SVG.',
    update:
      'The ZIP contains your GitHub username. Extract it and run node update.cjs with Node.js 20+ to update the SVG.',
    paste: 'Put snfx-farm.svg next to README.md and paste this line.',
  },
  ja: {
    back: '← 広場',
    reset: 'リセット',
    grow: '✦ 1コミット',
    empty: '0から',
    refresh: '再読み込み',
    pause: '停止',
    resume: '再生',
    user: 'GitHub ユーザー名',
    load: '読込',
    commits: (n) => '公開コミット ' + n + '件',
    title: 'ひだまり農園',
    intro: 'コミットごとに種をひとつまきます。あと3回のコミットで収穫できます。',
    book: '農園図鑑',
    season: '季節',
    seasons: ['春', '夏', '秋', '冬'],
    time: '時間帯',
    times: ['昼', '夕焼け', '夜'],
    weather: '天気',
    skies: ['晴れ', '雨', '雪'],
    groups: ['作物', '動物', '生産物', '施設'],
    actions: ['水やり', 'えさやり', '収穫'],
    done: ['水やり済み', '満腹', '成長中'],
    names: [
      'いちご',
      'にんじん',
      'トマト',
      'とうもろこし',
      'じゃがいも',
      'かぼちゃ',
      'ひよこ',
      'にわとり',
      '乳牛',
      'ひつじ',
      'あひる',
      'たまご',
      'ミルク',
      '羊毛',
      '納屋',
      '果樹園',
      '池',
      '温室',
      '風車',
    ],
    stories: [
      '真っ赤ないちごはカフェのショートケーキに飾ります。',
      'モチが毎朝そっと抜いては土に戻すにんじんです。',
      'ドゥブがみずみずしいトマトを汽車に積み込みます。',
      '太陽の光を浴びた金色の粒をひよこにもおすそ分け。',
      'ほくほくのじゃがいもにバターをのせて、収穫のおやつに。',
      '秋色のかぼちゃはカフェでなめらかなスープに。',
      'ナビがまいたえさを追ってちょこちょこ走ります。',
      'ふわふわの巣でたまごを温めています。',
      '鈴の音が聞こえたら乳しぼりの時間です。',
      'もこもこの毛は冬のマフラーになります。',
      '池にまあるい波を描く小さな泳ぎの名人。',
      'カフェでミルクと混ぜてプリンを作ります。',
      'しぼりたてのミルクはボリの大好きないちごラテに。',
      '雲のような羊毛でみんなの手袋を編みます。',
      'ドゥブがカフェに送る収穫物をしまう赤い納屋です。',
      '庭から飛んできたミツバチがりんごの花を巡ります。',
      'あひるが泳ぐ池のほとりに庭の花が咲いています。',
      '雪の日もガラスの屋根の下ですくすく育ちます。',
      '羽根が回ると村のカフェに送る小麦粉ができます。',
    ],
    demo: 'お試し農園',
    loading: '公開コミットを集計中…',
    staff: 'ボリは水やり、ナビはえさやり、モチはにんじんの収穫、ドゥブはカフェに送るかごの準備をしています。',
    tip: 'お試し中です。GitHub ユーザー名を読み込むと、公開コミットで農園が育ちます。',
    loaded:
      '新しいコミットが検索に反映されたら再読み込みしてください。お世話の記録はこのブラウザに保存されます。',
    visit: '訪問中は農場のお世話の記録は保存されません。',
    volatile: 'このタブを閉じるとお世話の記録が消えます。',
    summary: (n, h) => '収穫できる数 ' + n + ' · 収穫済み ' + h,
    goal: (n, x) => 'あと' + n + 'コミットで' + x + 'が登場！',
    locked: (n) => n + 'コミットで登場します。',
    complete: '図鑑が完成！次のコミットでも新しい種をまきます。',
    hint: '水とえさはコミットごとに1回ずつあげられます。',
    start: '最初のコミットでいちごの種をまこう。',
    realStart: '最初の公開コミットでいちごの種をまきます。',
    water: 'ボリが水をあげました。作物が一段階成長！',
    feed: 'ナビがえさをあげました。みんな満足！',
    gift: '生産物がひとつずつ増えました。',
    pick: (x) => x + 'を収穫！ドゥブがカフェに送るかごに入れました。',
    planted: (x) => x + 'の種をまきました。',
    unlocked: '新しい仲間',
    harvest: '収穫済み',
    stock: '在庫',
    wait: (n) => 'あと' + n + 'コミットで収穫できます。',
    errors: [
      'GitHub ユーザー名を確認してください。',
      '時間を置いてお試しください。',
      '読み込めませんでした。今の農園はそのままです。',
    ],
    export: 'README に追加',
    close: '閉じる',
    saveSvg: 'SVG を保存',
    saveZip: 'ZIP を保存',
    snapshot: '今の農園を保存します。新しい記録を反映するには再読み込みして SVG を入れ替えてください。',
    update:
      'ZIP には GitHub ユーザー名が含まれます。展開後に Node.js 20 以上で node update.cjs を実行すると SVG が更新されます。',
    paste: 'snfx-farm.svg を README.md と同じ場所に置き、この一行を追加してください。',
  },
};
const langParam = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const defaults = () => ({
  total: 42,
  season: 'spring',
  time: 'day',
  weather: 'clear',
  animated: !reduced.matches,
});
let state = defaults(),
  group = 0,
  selected = 0,
  user = '',
  pending = null,
  problem = -1,
  saved,
  volatile = false;
let lang = Object.hasOwn(labels, langParam) ? langParam : 'en',
  t = labels[lang];
const actions = ['water', 'feed', 'pick'];
const format = (n) => n.toLocaleString(lang);
const key = () => 'snfx-farm:v1:' + user.toLowerCase();
const memory = new Map();
const visiting = VillageGrowth.context(location.search).guest;
function restore(total) {
  let old = memory.get(key());
  volatile = false;
  if (!old && !visiting)
    try {
      old = JSON.parse(localStorage.getItem(key()));
    } catch {
      volatile = true;
    }
  // Only numeric care progress survives a reload. The count always comes from GitHub.
  const progress = old && old.total <= total ? Farm.record(old) : {};
  state = { ...Farm.settings(state), ...progress, total };
}
function keep() {
  if (!user) return;
  const care = Farm.record(state);
  memory.set(key(), care);
  if (visiting) return;
  try {
    localStorage.setItem(key(), JSON.stringify(care));
    volatile = false;
  } catch {
    volatile = true;
  }
}
function status() {
  $('notice').textContent = pending
    ? t.loading
    : problem >= 0
      ? t.errors[problem]
      : user
        ? visiting
          ? t.visit
          : volatile
            ? t.volatile
            : t.loaded
        : t.tip;
  $('notice').classList.toggle('error', problem >= 0);
  for (const id of ['login', 'load', 'export', 'grow', 'empty']) $(id).disabled = !!pending;
  const f = Farm.farm(state);
  const unavailable = [!f.total || f.watered, f.fed, !f.ripe];
  actions.forEach((action, i) => {
    const btn = $(action);
    btn.disabled = !!pending || unavailable[i];
    btn.innerHTML = Farm.icon(['can', 'chick', 'basket'][i]);
    const done = [f.watered, f.fed, !f.ripe][i];
    btn.append(done ? t.done[i] : t.actions[i]);
  });
}
function book() {
  const f = Farm.farm(state);
  $('visited').textContent = f.found.length + ' / ' + Farm.items.length;
  const next = Farm.needs.map((n, i) => (n === f.next ? t.names[i] : null)).filter(Boolean);
  $('next').textContent = Number.isFinite(f.next) ? t.goal(f.next - f.total, next.join(' · ')) : t.complete;
  [...$('tabs').children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === group)));
  $('book').replaceChildren(
    ...Farm.groups[group].map((key) => {
      const i = Farm.items.indexOf(key);
      const known = f.found.includes(key);
      const b = document.createElement('button');
      b.innerHTML = Farm.icon(key);
      const text = document.createElement('span');
      text.textContent = t.names[i];
      b.append(text);
      b.classList.toggle('locked', !known);
      b.setAttribute('aria-pressed', String(selected === i));
      b.onclick = () => {
        selected = i;
        describe(f);
      };
      return b;
    }),
  );
  describe(f);
}
function describe(f) {
  [...$('book').children].forEach((b, j) =>
    b.setAttribute('aria-pressed', String(Farm.groups[group][j] === Farm.items[selected])),
  );
  const qty =
    group === 0
      ? ' · ' + t.harvest + ' ' + format(f.basket[selected])
      : group === 2
        ? ' · ' + t.stock + ' ' + format(f.pantry[selected - 11])
        : '';
  const unlocked = f.total >= Farm.needs[selected];
  const title = document.createElement('strong');
  title.textContent = t.names[selected] + (unlocked ? qty : '');
  $('detail').replaceChildren(title, unlocked ? t.stories[selected] : t.locked(Farm.needs[selected]));
}
function showFarm() {
  if ($('stage').getBoundingClientRect().top < 0)
    $('stage').scrollIntoView({ block: 'start', behavior: state.animated ? 'smooth' : 'instant' });
}
let outing;
function draw(message) {
  outing?.draw();
  const f = Farm.farm(state);
  $('stage').innerHTML = Farm.scene(state);
  $('stage').firstElementChild.setAttribute(
    'aria-label',
    [
      t.staff,
      t.seasons[Farm.seasons.indexOf(f.season)],
      t.times[Farm.times.indexOf(f.time)],
      t.skies[Farm.skies.indexOf(f.weather)],
    ].join(' · '),
  );
  $('grow').textContent = user ? t.refresh : t.grow;
  $('empty').hidden = !!user;
  $('motion').hidden = reduced.matches;
  $('motion').textContent = state.animated ? t.pause : t.resume;
  $('total').textContent = t.commits(format(f.total));
  $('owner').textContent = user ? '@' + user : t.demo;
  const stats = document.createElement('strong');
  stats.textContent = t.summary(format(f.ripe), format(f.picked));
  $('supply').replaceChildren(stats);
  f.pantry.forEach((n, i) => {
    const item = document.createElement('span');
    item.title = t.names[11 + i];
    item.setAttribute('aria-label', item.title + ' ' + format(n));
    item.innerHTML = Farm.icon(Farm.groups[2][i]);
    item.append(format(n));
    $('supply').append(item);
  });
  $('message').textContent =
    message ||
    (!f.total
      ? user
        ? t.realStart
        : t.start
      : !f.ripe
        ? t.wait(f.picked + 4 - f.total - Number(f.watered))
        : t.hint);
  book();
  status();
}
for (const id of actions)
  $(id).onclick = () => {
    if (pending) return;
    const newState = Farm.care(state, id);
    if (state === newState) return;
    state = newState;
    keep();
    const f = Farm.farm(state);
    let msg = t[id];
    if (id === 'pick') {
      outing?.action('pick');
      group = 0;
      selected = (f.picked - 1) % 6;
      msg = t.pick(t.names[selected]);
    } else if (id === 'feed' && f.total >= 3) {
      group = 2;
      selected = 11;
      msg += ' ' + t.gift;
    }
    draw(msg);
  };
const palette = {
  spring: ['#ffc4d5', '#8bcb68'],
  summer: ['#75d5ff', '#36ab81'],
  autumn: ['#ffc467', '#d35035'],
  winter: ['#e0f7ff', '#9aaee5'],
  day: ['#6ccaff', '#fff5bd'],
  sunset: ['#b86593', '#ffbf67'],
  night: ['#19174a', '#7461c3'],
  clear: ['#81d3ff', '#fffac5'],
  rain: ['#8ba6cc', '#4f749a'],
  snow: ['#c5deff', '#ffffff'],
};
const sample = (key) =>
  '<i aria-hidden="true" style="background:linear-gradient(155deg,' + palette[key].join(',') + ')"></i>';
function choices(id, keys, names, icon) {
  $(id).replaceChildren(
    ...keys.map((key, i) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = id;
      radio.value = key;
      radio.checked = state[id] === key;
      radio.onchange = () => {
        state[id] = key;
        draw();
        if ($('stage').getBoundingClientRect().bottom < 60) showFarm();
      };
      label.innerHTML = icon(key);
      label.prepend(radio);
      label.append(names[i]);
      return label;
    }),
  );
}

function ui() {
  t = labels[lang];
  document.documentElement.lang = lang;
  document.title = 'SNFX-Farm · ' + t.title;
  $('lang').value = lang;
  $('close').setAttribute('aria-label', t.close);
  document.querySelectorAll('[data-i]').forEach((el) => (el.textContent = t[el.dataset.i]));
  for (const link of document.querySelectorAll('a[href^="../index.html"]'))
    link.href = '../index.html' + VillageGrowth.link(location.search, lang);

  $('tabs').replaceChildren(
    ...t.groups.map((name, i) => {
      const b = document.createElement('button');
      b.textContent = name;
      b.onclick = () => {
        group = i;
        selected = Farm.items.indexOf(Farm.groups[i][0]);
        book();
      };
      return b;
    }),
  );
  choices('season', Farm.seasons, t.seasons, sample);
  choices('time', Farm.times, t.times, sample);
  choices('weather', Farm.skies, t.skies, sample);
  draw();
}
$('lang').onchange = (e) => {
  lang = e.target.value;
  ui();
};
$('motion').onclick = () => {
  state.animated = !state.animated;
  draw();
};
reduced.addEventListener('change', () => {
  state.animated = !reduced.matches;
  draw();
});

$('grow').onclick = () => {
  if (user) return loadAccount(user);
  state.total++;
  group = 0;
  selected = (state.total - 1) % 6;
  const arrivals = t.names.filter((_, i) => Farm.needs[i] === state.total && i >= 6);
  draw(
    t.planted(t.names[selected]) + (arrivals.length ? ' ' + t.unlocked + ' · ' + arrivals.join(', ') : ''),
  );
};
$('empty').onclick = () => {
  state = { ...Farm.settings(state), total: 0 };
  group = selected = 0;
  draw();
};
$('reset').onclick = () => {
  pending?.abort();
  pending = null;
  problem = -1;
  group = selected = 0;
  state = defaults();
  user = '';
  $('login').value = '';
  ui();
};

$('account').onsubmit = (e) => {
  e.preventDefault();
  loadAccount($('login').value);
};
async function loadAccount(login) {
  if (pending) return;
  const job = (pending = new AbortController()),
    timeout = setTimeout(() => job.abort(), 15000);
  problem = -1;
  status();
  try {
    const data = await Farm.lookup(login, job.signal);
    if (pending !== job) return;
    group = selected = 0;
    user = data.user;
    restore(data.total);
    $('login').value = user;
    showFarm();
  } catch (err) {
    if (pending === job)
      problem = ['name', 'unknown', 'missing'].includes(err.message) ? 0 : err.message === 'limit' ? 1 : 2;
  } finally {
    clearTimeout(timeout);
    if (pending === job) {
      pending = null;
      draw();
    }
  }
}
const license =
  'MIT License\n\nCopyright (c) 2026 JadeJung15\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.';

$('export').onclick = () => {
  saved = { svg: Farm.scene(state), updater: user ? Farm.updater(user, state) : null };
  $('explain').textContent = t.snapshot + (saved.updater ? ' ' + t.update : '');
  $('preview').src = URL.createObjectURL(new Blob([saved.svg], { type: 'image/svg+xml' }));
  $('preview').alt = t.title;
  $('dialog').showModal();
};
$('dialog').onclose = () => {
  URL.revokeObjectURL($('preview').src);
  saved = null;
};
$('close').onclick = () => $('dialog').close();
$('snippet').onclick = (e) => e.target.select();
function download(url, name) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
}
$('svg').onclick = () => download($('preview').src, 'snfx-farm.svg');
$('zip').onclick = () => {
  const blob = petZip({
    'snfx-farm.svg': saved.svg,
    ...(saved.updater ? { 'update.cjs': saved.updater } : {}),
    'snippet.md': $('snippet').value + '\n',
    'INSTALL.txt': t.paste + '\n' + $('explain').textContent + '\n',
    LICENSE: license,
  });
  const url = URL.createObjectURL(blob);
  download(url, 'SNFX-Farm.zip');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
const village = VillageGrowth.entry('farm');
if (village) {
  user = village.user;
  $('login').value = user;
  restore(village.total);
}
outing = VillageOuting.mount('farm', village, () => ({ lang, user, total: state.total, picked: Farm.farm(state).picked }));
ui();
