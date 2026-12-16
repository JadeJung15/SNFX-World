'use strict';
const $ = (id) => document.getElementById(id);
const labels = {
  ko: {
    back: '← 월드',
    title: '숲속의 작은 카페',
    intro: '커밋마다 손님 한 명이 찾아와요. 네 친구와 함께 레시피를 모아 보세요!',
    reset: '처음으로',
    grow: '손님 초대',
    empty: '0명부터',
    refresh: '다시 불러오기',
    pause: '멈춤',
    resume: '재생',
    book: '레시피 도감',
    serve: '대접하기',
    view: '창밖 풍경',
    views: ['낮', '노을', '밤'],
    user: 'GitHub 아이디',
    load: '불러오기',
    loading: '공개 커밋을 세고 있어요…',
    demo: '체험 카페',
    count: (n) => '손님 ' + n + '명',
    commits: (n) => '공개 커밋 ' + n + '개',
    staff: '보리, 나비, 모찌, 두부가 함께 일하는 카페',
    animals: ['아기 곰', '오리', '판다', '개구리', '햄스터', '펭귄', '코알라', '양'],
    decor: ['꽃 화분', '재료 선반', '케이크 진열장', '꼬마 전구', '딸기 덩굴', '딸기 우유 러그'],
    latest: (n, name, dish) => (n === '1' ? '첫' : n + '번째') + ' 손님 ' + name + '의 주문은 ' + dish + '!',
    served: (name, dish) => name + ' 손님에게 ' + dish + ' 대접 완료! 하트 하나를 받았어요.',
    emptyStory: '영업 준비 끝! 첫 손님을 초대해 보세요.',
    goal: (n, item) => n + '명 더 오면 ' + item + ' 선물!',
    complete: '카페 꾸미기 완료! 오늘도 세 테이블이 가득 찼어요.',
    locked: (n) => '손님 ' + n + '명',
    emptyRecipe: '첫 번째 손님이 오면 커피 레시피가 열려요.',
    recipes: [
      ['커피', '원두 · 뜨거운 물', '갓 간 원두에 물을 조금씩 부어 향긋하게 내려요.'],
      ['쿠키', '버터 · 밀가루 · 초코칩', '반죽에 초코칩을 섞어 동글납작하게 빚고 노릇하게 구워요.'],
      ['라떼', '에스프레소 · 우유', '따뜻한 우유 거품을 살살 부어 하트를 그려요.'],
      ['딸기 케이크', '시트 · 생크림 · 딸기', '시트 사이에 크림과 딸기를 쌓고 꼭대기에 딸기를 얹어요.'],
      ['딸기 우유', '딸기 · 우유 · 꿀', '꿀에 버무린 딸기를 으깨고 찬 우유를 부어요.'],
      ['도넛', '도넛 · 딸기 초콜릿 · 스프링클', '도넛을 분홍 초콜릿에 톡 찍고 무지갯빛으로 꾸며요.'],
      ['코코아', '코코아 가루 · 우유 · 초콜릿', '따뜻한 우유에 코코아를 풀고 초콜릿을 녹여요.'],
      ['말차 케이크', '말차 시트 · 크림 · 밤', '말차 시트에 크림을 바르고 달콤한 밤을 올려요.'],
      ['레몬에이드', '레몬 · 꿀 · 탄산수', '레몬즙에 꿀을 섞고 탄산수를 부어 톡톡 터지는 거품을 만들어요.'],
      ['초코 쿠키', '코코아 반죽 · 딸기 초코칩', '반죽에 분홍 초코칩을 콕콕 박아 바삭하게 구워요.'],
      ['말차 라떼', '말차 · 물 · 우유', '말차를 따뜻한 물에 곱게 풀어 우유와 섞어요.'],
      ['파르페', '딸기 · 아이스크림 · 그래놀라', '그래놀라 위에 아이스크림과 딸기를 층층이 쌓아요.'],
    ],
    tip: '체험 중이에요. 아이디를 불러오면 GitHub에서 검색되는 공개 커밋 수로 카페가 자라요.',
    loaded: '최근 손님 세 명까지 보여요. 새 커밋이 GitHub 검색에 반영되면 다시 불러오세요.',
    errors: [
      'GitHub 아이디를 확인해 주세요.',
      'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      '불러오지 못해 현재 카페를 유지했어요. 연결을 확인해 주세요.',
    ],
    export: 'README에 담기',
    close: '닫기',
    saveSvg: 'SVG 저장',
    saveZip: 'ZIP 받기',
    snapshot: '지금 보이는 카페를 저장해요. 새 커밋을 반영하려면 다시 불러온 뒤 SVG를 교체하세요.',
    update:
      'ZIP에는 GitHub 아이디가 담겨요. 압축을 풀고 Node.js 20 이상에서 node update.cjs를 실행하면 최신 손님과 기본 주문으로 갱신돼요.',
    paste: 'snfx-cafe.svg를 README.md 옆에 두고 아래 한 줄을 추가하세요.',
  },
  en: {
    back: '← World',
    title: 'Woodland café',
    intro: 'One guest per commit. Collect recipes with four little friends!',
    reset: 'Reset',
    grow: 'Invite a guest',
    empty: 'Start at 0',
    refresh: 'Refresh',
    pause: 'Pause',
    resume: 'Play',
    book: 'Recipe book',
    serve: 'Serve',
    view: 'Window view',
    views: ['Day', 'Sunset', 'Night'],
    user: 'GitHub username',
    load: 'Load',
    loading: 'Counting public commits…',
    demo: 'Demo café',
    count: (n) => n + ' guest' + (n === '1' ? '' : 's'),
    commits: (n) => n + ' public commit' + (n === '1' ? '' : 's'),
    staff: 'A café run by Bori, Nabi, Mochi and Dubu',
    animals: ['Bear', 'Duck', 'Panda', 'Frog', 'Hamster', 'Penguin', 'Koala', 'Sheep'],
    decor: [
      'flower pots',
      'ingredient shelves',
      'a cake display',
      'fairy lights',
      'strawberry vines',
      'a strawberry milk rug',
    ],
    latest: (n, name, dish) => 'Guest #' + n + ' · ' + name + ' ordered ' + dish + '.',
    served: (name, dish) => name + ' loved the ' + dish + '! You earned a heart.',
    emptyStory: 'Ready to open! Invite your first guest.',
    goal: (n, item) => n + ' more guest' + (n === 1 ? '' : 's') + ' to unlock ' + item + '.',
    complete: 'All decorations collected. A full house!',
    locked: (n) => n + ' guest' + (n === 1 ? '' : 's'),
    emptyRecipe: 'Welcome your first guest to unlock the coffee recipe.',
    recipes: [
      ['Coffee', 'Beans · Hot water', 'Slowly pour hot water over freshly ground coffee.'],
      [
        'Cookie',
        'Butter · Flour · Chocolate chips',
        'Fold the chips into the dough. Flatten into rounds and bake until golden.',
      ],
      ['Latte', 'Espresso · Milk', 'Pour steamed milk into the espresso and finish with a heart.'],
      [
        'Berry cake',
        'Sponge · Cream · Strawberries',
        'Layer cake with cream and berries. Put a strawberry on top.',
      ],
      ['Berry milk', 'Strawberries · Milk · Honey', 'Crush the berries with honey and pour in cold milk.'],
      [
        'Donut',
        'Donut · Strawberry chocolate · Sprinkles',
        'Dip the donut in pink chocolate and add rainbow sprinkles.',
      ],
      ['Cocoa', 'Cocoa · Milk · Chocolate', 'Whisk cocoa into warm milk and melt in the chocolate.'],
      [
        'Tea cake',
        'Matcha sponge · Cream · Chestnut',
        'Spread cream on the green sponge and top with a sweet chestnut.',
      ],
      [
        'Lemonade',
        'Lemon · Honey · Soda water',
        'Mix lemon juice with honey and top up with sparkling water.',
      ],
      [
        'Choco chip',
        'Cocoa dough · Strawberry chips',
        'Press pink chips into chocolate dough and bake until crisp.',
      ],
      ['Matcha', 'Matcha · Water · Milk', 'Whisk the tea in warm water until frothy, then add milk.'],
      ['Parfait', 'Berries · Ice cream · Granola', 'Cover granola with layers of ice cream and berries.'],
    ],
    tip: 'This is a demo. Load a username to grow a café from indexed public commits.',
    loaded: 'Up to three recent guests are seated. Refresh once new commits appear in GitHub search.',
    errors: [
      'Check the GitHub username.',
      'GitHub rate limit reached. Try again later.',
      'Could not load. Your café is unchanged.',
    ],
    export: 'Add to README',
    close: 'Close',
    saveSvg: 'Save SVG',
    saveZip: 'Get ZIP',
    snapshot: 'Save the café you see now. To include new commits, refresh and replace the SVG.',
    update:
      'The ZIP contains your GitHub username. Extract it and run node update.cjs with Node.js 20+ to refresh the SVG with the latest guests and their original orders.',
    paste: 'Put snfx-cafe.svg next to README.md and paste this line.',
  },
  ja: {
    back: '← 広場',
    title: '森の小さなカフェ',
    intro: 'コミットごとにお客さんが一人。4人の仲間とレシピを集めよう！',
    reset: 'リセット',
    grow: '一人呼ぶ',
    empty: '0人から',
    refresh: '再読み込み',
    pause: '停止',
    resume: '再生',
    book: 'レシピ図鑑',
    serve: 'ごちそうする',
    view: '窓の外',
    views: ['昼', '夕焼け', '夜'],
    user: 'GitHub ユーザー名',
    load: '読込',
    loading: '公開コミットを集計中…',
    demo: 'お試しカフェ',
    count: (n) => 'お客さん ' + n + '人',
    commits: (n) => '公開コミット ' + n + '件',
    staff: 'ボリ、ナビ、モチ、ドゥブが働くカフェ',
    animals: ['子グマ', 'アヒル', 'パンダ', 'カエル', 'ハムスター', 'ペンギン', 'コアラ', 'ヒツジ'],
    decor: ['花の鉢', '食材の棚', 'ケーキケース', '電飾', 'いちごのつる', 'いちごミルクのラグ'],
    latest: (n, name, dish) => n + '人目のお客さんは' + name + '。注文は' + dish + '！',
    served: (name, dish) => name + 'に' + dish + 'をごちそうして、ハートをもらったよ！',
    emptyStory: '開店準備完了！ 最初のお客さんを呼んでみよう。',
    goal: (n, item) => 'あと' + n + '人で' + item + 'がもらえるよ。',
    complete: '飾りが全部そろったよ。今日も満席！',
    locked: (n) => 'お客さん' + n + '人',
    emptyRecipe: '最初のお客さんが来るとコーヒーのレシピが開きます。',
    recipes: [
      ['コーヒー', '豆・お湯', 'ひきたての豆に少しずつお湯を注いで、香りよくいれよう。'],
      [
        'クッキー',
        'バター・小麦粉・チョコチップ',
        '生地にチョコチップを混ぜ、丸く平らにしてこんがり焼こう。',
      ],
      ['ラテ', 'エスプレッソ・牛乳', '温かいミルクの泡を注いでハートを描こう。'],
      ['ケーキ', 'スポンジ・生クリーム・いちご', 'クリームといちごを挟んで、てっぺんにもいちごを一粒。'],
      ['苺ミルク', 'いちご・牛乳・はちみつ', 'いちごをはちみつと一緒につぶし、冷たい牛乳を注ごう。'],
      [
        'ドーナツ',
        'ドーナツ・いちごチョコ・カラースプレー',
        'ピンクのチョコにつけ、虹色の粒をふりかけよう。',
      ],
      ['ココア', 'ココア・牛乳・チョコ', '温めた牛乳にココアを混ぜてチョコを溶かそう。'],
      ['抹茶ケーキ', '抹茶スポンジ・クリーム・栗', '緑のスポンジにクリームを塗って甘い栗を飾ろう。'],
      ['レモネード', 'レモン・はちみつ・炭酸水', 'レモン果汁とはちみつを混ぜて炭酸水を注ごう。'],
      ['チョコ菓子', 'ココア生地・いちごチョコチップ', 'ピンクのチップを埋め込んでサクッと焼こう。'],
      ['抹茶ラテ', '抹茶・お湯・牛乳', '抹茶をお湯で丁寧にたてて牛乳と混ぜよう。'],
      ['パフェ', 'いちご・アイス・グラノーラ', 'グラノーラの上にアイスといちごを重ねよう。'],
    ],
    tip: 'お試し中です。ユーザー名を読み込むと、GitHub で検索できる公開コミットごとにカフェが育ちます。',
    loaded: '最近のお客さんを最大3人表示します。新しいコミットが検索に反映されたら再読み込みしてください。',
    errors: [
      'GitHub ユーザー名を確認してください。',
      '時間を置いてお試しください。',
      '読み込めませんでした。カフェはそのままです。',
    ],
    export: 'README に追加',
    close: '閉じる',
    saveSvg: 'SVG を保存',
    saveZip: 'ZIP を保存',
    snapshot: '今のカフェを保存します。新しいコミットを反映するには再読み込みして SVG を入れ替えてください。',
    update:
      'ZIP には GitHub ユーザー名が含まれます。展開後に Node.js 20 以上で node update.cjs を実行すると、最近のお客さんと元の注文に更新されます。',
    paste: 'snfx-cafe.svg を README.md と同じ場所に置き、この一行を追加してください。',
  },
};
const langParam = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const defaults = () => ({ total: 35, special: -1, view: 'day', animated: !reduced.matches });
let state = defaults(),
  user = '',
  pending = null,
  problem = -1,
  saved;
let lang = Object.hasOwn(labels, langParam) ? langParam : 'en',
  t = labels[lang];

function status() {
  $('notice').textContent = pending ? t.loading : problem >= 0 ? t.errors[problem] : user ? t.loaded : t.tip;
  $('notice').classList.toggle('error', problem >= 0);
  for (const id of ['login', 'load', 'export', 'grow', 'empty']) $(id).disabled = !!pending;
}

let selected = -1;
function recipe() {
  const { unlocked, guests } = Cafe.service(state.total, state.special);
  if (selected < 0 || selected >= unlocked) selected = guests[0]?.dish ?? -1;
  const entry = t.recipes[selected];
  $('visited').textContent = unlocked + ' / ' + Cafe.recipes.length;
  [...$('book').children].forEach((el, i) => {
    const locked = i >= unlocked;
    el.disabled = locked;
    el.setAttribute('aria-pressed', String(i === selected));
    el.lastChild.textContent = locked ? t.locked(Cafe.recipes[i]) : t.recipes[i][0];
  });
  $('dish').textContent = entry?.[0] || '';
  $('ingredients').textContent = entry?.[1] || '';
  $('method').textContent = entry?.[2] || t.emptyRecipe;
  $('serve').hidden = !entry;
}
let outing;
function draw() {
  outing?.draw();
  const { total, level, guests } = Cafe.service(state.total, state.special);
  const count = total.toLocaleString(lang);
  $('stage').innerHTML = Cafe.scene(state);
  $('stage').firstChild.setAttribute(
    'aria-label',
    [t.staff, ...guests.map((g) => t.animals[g.kind] + ' · ' + t.recipes[g.dish][0])].join(', '),
  );
  $('motion').textContent = state.animated ? t.pause : t.resume;
  $('motion').hidden = reduced.matches;
  $('empty').hidden = !!user;
  $('growText').textContent = user ? t.refresh : t.grow;
  $('bell').hidden = !!user;
  $('total').textContent = user ? t.commits(count) + ' · ' + t.count(count) : t.count(count);
  $('owner').textContent = user ? '@' + user : t.demo;
  const newest = guests[0];
  $('story').textContent = !newest
    ? t.emptyStory
    : state.special < 0
      ? t.latest(count, t.animals[newest.kind], t.recipes[newest.dish][0])
      : t.served(t.animals[newest.kind], t.recipes[newest.dish][0]);
  const goal = Cafe.upgrades[level];
  $('next').textContent = goal ? t.goal(goal - total, t.decor[level]) : t.complete;
  $('growth').firstElementChild.innerHTML = Cafe.upgrades
    .map(
      (n, i) =>
        '<span title="' +
        t.decor[i] +
        ' · ' +
        t.count(n.toString()) +
        '" class="' +
        (n <= total ? 'earned' : '') +
        '"></span>',
    )
    .join('');
  recipe();
  status();
}
function showCafe() {
  if ($('stage').getBoundingClientRect().top < 0) {
    $('stage').scrollIntoView({ block: 'start', behavior: state.animated ? 'smooth' : 'instant' });
  }
}
$('serve').onclick = () => {
  if (selected < 0) return;
  state.special = selected;
  draw();
  showCafe();
  if (state.animated) {
    const guest = $('stage').querySelector('[data-guest]');
    guest.insertAdjacentHTML('beforeend', Pet.studio.at(Pet.heart, -9, -6, 2, 'thanks'));
  }
};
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
  document.title = 'SNFX-Cafe · ' + t.title;
  $('lang').value = lang;
  $('close').setAttribute('aria-label', t.close);
  document.querySelectorAll('[data-i]').forEach((el) => (el.textContent = t[el.dataset.i]));
  for (const link of document.querySelectorAll('a[href^="../index.html"]'))
    link.href = '../index.html' + VillageGrowth.link(location.search, lang);

  $('book').replaceChildren(
    ...t.recipes.map((_, i) => {
      const el = document.createElement('button');
      el.innerHTML = Cafe.icon(i) + '<span></span>';
      el.onclick = () => {
        selected = i;
        recipe();
      };
      return el;
    }),
  );
  choices('view', Object.keys(Cafe.views), t.views, (k) => {
    const [sky, haze, tree] = Cafe.views[k];
    return (
      '<i aria-hidden="true" style="background:linear-gradient(#' +
      sky +
      ',#' +
      haze +
      ' 72%,#' +
      tree +
      ' 72%)"></i>'
    );
  });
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
  state.special = selected = -1;
  state.total++;
  draw();
};
$('empty').onclick = () => {
  state.special = selected = -1;
  state.total = 0;
  draw();
};
$('reset').onclick = () => {
  pending?.abort();
  pending = null;
  problem = -1;
  selected = -1;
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
    const data = await Pet.lookup(login, job.signal);
    if (pending !== job) return;
    state.special = selected = -1;
    state.total = data.total;
    user = data.user;
    $('login').value = user;
    showCafe();
  } catch (err) {
    if (pending === job)
      problem = ['name', 'unknown'].includes(err.message) ? 0 : err.message === 'limit' ? 1 : 2;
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
  saved = { svg: Cafe.scene(state), updater: user ? Cafe.updater(user, state) : null };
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
$('svg').onclick = () => download($('preview').src, 'snfx-cafe.svg');
$('zip').onclick = () => {
  const blob = petZip({
    'snfx-cafe.svg': saved.svg,
    ...(saved.updater ? { 'update.cjs': saved.updater } : {}),
    'snippet.md': $('snippet').value + '\n',
    'INSTALL.txt': t.paste + '\n' + $('explain').textContent + '\n',
    LICENSE: license,
  });
  const url = URL.createObjectURL(blob);
  download(url, 'SNFX-Cafe.zip');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
$('bell').innerHTML = Cafe.icon(2);
const village = VillageGrowth.entry('cafe');
if (village) {
  user = village.user;
  $('login').value = user;
  state.total = village.total;
}
outing = VillageOuting.mount('cafe', village, () => ({ lang, user, total: state.total }));
ui();
