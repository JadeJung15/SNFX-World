'use strict';
const $ = (id) => document.getElementById(id);
const labels = {
  ko: {
    back: '← 월드',
    title: '우리들의 꽃밭',
    intro: '커밋 한 번에 꽃 한 송이. 꽃이 피면 친구들이 놀러 와요.',
    reset: '처음으로',
    grow: '한 송이 피우기',
    empty: '씨앗부터',
    refresh: '다시 불러오기',
    pause: '움직임 멈춤',
    resume: '움직임 켜기',
    guests: '놀러 온 친구들',
    mix: '꽃 색깔',
    view: '정원 풍경',
    user: 'GitHub 아이디',
    load: '불러오기',
    loading: '공개 커밋을 세고 있어요…',
    demo: '체험 정원',
    count: (n) => '꽃 ' + n + '송이',
    commits: (n) => '공개 커밋 ' + n + '개',
    names: ['보리', '나비', '모찌', '두부'],
    views: ['봄날', '여름', '가을', '달밤'],
    mixes: ['무지개', '장밋빛', '꿀빛', '라일락'],
    welcome: [
      '보리가 꽃향기를 따라왔어요!',
      '나비가 딸기를 들고 왔어요!',
      '모찌가 꽃밭 옆에서 폴짝 뛰어요!',
      '두부가 꼬리를 흔들어요. 네 친구가 다 모였어요!',
    ],
    story: [
      '보리가 가장 예쁜 꽃을 골라 주고 있어요.',
      '나비가 딸기를 반으로 나눠 줬어요.',
      '모찌 귀에 꽃잎이 살포시 내려앉았어요.',
      '두부가 벌을 따라 꽃밭을 한 바퀴 돌았어요.',
    ],
    next: (n, name) => n + '송이 더 피면 ' + name + (name === '보리' ? '가' : '도') + ' 놀러 와요.',
    all: '친구 얼굴을 눌러 인사해 보세요.',
    begin: '새싹이 고개를 내밀었어요. 첫 꽃은 어떤 색일까요?',
    full: '최근 24송이가 피어 있어요. 다음 꽃은 가장 오래된 꽃 자리에 피어요.',
    tip: '지금은 체험 중이에요. 아이디를 불러오면 GitHub에서 검색되는 공개 커밋으로 정원을 가꿔요.',
    loaded: '새 커밋이 쌓이면 다시 불러오세요. GitHub 검색에 반영되기까지 시간이 걸릴 수 있어요.',
    errors: [
      'GitHub 아이디를 확인해 주세요.',
      'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      '불러오지 못해 원래 정원을 유지했어요. 연결을 확인해 주세요.',
    ],
    export: 'README에 담기',
    close: '닫기',
    saveSvg: 'SVG 저장',
    saveZip: 'ZIP 받기',
    update:
      'ZIP에는 GitHub 아이디가 담겨요. 압축을 푼 뒤 Node.js 20 이상에서 node update.cjs를 실행하면 같은 폴더의 정원 SVG가 갱신돼요.',
    snapshot: '지금 보이는 정원을 저장해요. 새 커밋을 반영하려면 아이디를 다시 불러온 뒤 SVG를 교체하세요.',
    paste: 'snfx-garden.svg를 README.md 옆에 두고 아래 한 줄을 추가하세요.',
  },
  en: {
    back: '← World',
    title: 'Our flower garden',
    intro: 'One commit, one bloom. Watch your pals drop by as the garden grows.',
    reset: 'Reset',
    grow: 'Grow a bloom',
    empty: 'Start at 0',
    refresh: 'Refresh garden',
    pause: 'Pause',
    resume: 'Animate',
    guests: 'Visiting pals',
    mix: 'Flower colors',
    view: 'Scenery',
    user: 'GitHub username',
    load: 'Load',
    loading: 'Counting public commits…',
    demo: 'Demo garden',
    count: (n) => n + ' bloom' + (n === 1 ? '' : 's'),
    commits: (n) => n + ' public commit' + (n === 1 ? '' : 's'),
    names: ['Bori', 'Nabi', 'Mochi', 'Dubu'],
    views: ['Spring', 'Summer', 'Autumn', 'Night'],
    mixes: ['Rainbow', 'Rose', 'Honey', 'Lilac'],
    welcome: [
      'Bori followed the scent of the first flower!',
      'Nabi brought a strawberry!',
      'Mochi hopped over to the flower beds!',
      'Dubu is wagging away. All four friends are here!',
    ],
    story: [
      'Bori is picking out the prettiest bloom for you.',
      'Nabi shared a strawberry with you.',
      'A petal landed on Mochi’s ear.',
      'Dubu chased a bee around the garden.',
    ],
    next: (n, name) => n + ' more bloom' + (n === 1 ? '' : 's') + ' until ' + name + ' visits.',
    all: 'Tap a pal to say hello.',
    begin: 'The first sprouts are up. What color will the first flower be?',
    full: 'The latest 24 blooms are on show. The next flower takes the oldest one’s spot.',
    tip: 'This is a demo. Load your GitHub username to grow flowers from indexed public commits.',
    loaded: 'Refresh after committing. New commits may take a while to appear in GitHub search.',
    errors: [
      'Check the GitHub username.',
      'GitHub rate limit reached. Try again later.',
      'Could not load. Your garden is unchanged.',
    ],
    export: 'Add to README',
    close: 'Close',
    saveSvg: 'Save SVG',
    saveZip: 'Get ZIP',
    update:
      'The ZIP contains your GitHub username. Extract it and run node update.cjs with Node.js 20+ to refresh the garden SVG in that folder.',
    snapshot: 'Save your current garden. To show new commits, reload your username and replace the SVG.',
    paste: 'Put snfx-garden.svg next to README.md and paste this line.',
  },
  ja: {
    back: '← 広場',
    title: 'みんなの花畑',
    intro: 'コミットするたびに花が一輪。花が咲くと仲間が遊びに来るよ。',
    reset: 'リセット',
    grow: '一輪咲かせる',
    empty: '種から',
    refresh: '再読み込み',
    pause: '動きを止める',
    resume: '動かす',
    guests: '遊びに来た仲間',
    mix: '花の色',
    view: '庭の景色',
    user: 'GitHub ユーザー名',
    load: '読込',
    loading: '公開コミットを集計中…',
    demo: 'お試しの庭',
    count: (n) => '花 ' + n + ' 輪',
    commits: (n) => '公開コミット ' + n + ' 件',
    names: ['ボリ', 'ナビ', 'モチ', 'ドゥブ'],
    views: ['春', '夏', '秋', '月夜'],
    mixes: ['虹色', 'バラ色', 'はちみつ', 'ライラック'],
    welcome: [
      '最初の花の香りに誘われてボリが来たよ！',
      'ナビがいちごを持って来たよ！',
      'モチが花壇のそばでぴょんぴょん！',
      'ドゥブがしっぽを振ってるよ。みんなそろったね！',
    ],
    story: [
      'ボリが一番きれいな花を選んでくれているよ。',
      'ナビがいちごを半分くれたよ。',
      'モチの耳に花びらがふわり。',
      'ドゥブがミツバチを追いかけて庭を一周したよ。',
    ],
    next: (n, name) => 'あと' + n + '輪で' + name + 'が遊びに来るよ。',
    all: '顔をタップしてあいさつしよう。',
    begin: '芽が出たよ。最初の花は何色かな？',
    full: '最近の24輪が咲いているよ。次の花は一番古い花の場所に咲くよ。',
    tip: '今はお試しの庭です。ユーザー名を読み込むと、GitHub で検索できる公開コミット数で花が咲きます。',
    loaded: 'コミット後に再読み込みしてください。GitHub の検索に反映されるまで時間がかかる場合があります。',
    errors: [
      'GitHub ユーザー名を確認してください。',
      'GitHub の利用制限です。しばらくしてからお試しください。',
      '読み込めませんでした。庭はそのままです。',
    ],
    export: 'README に追加',
    close: '閉じる',
    saveSvg: 'SVG を保存',
    saveZip: 'ZIP を保存',
    update:
      'ZIP には GitHub ユーザー名が含まれます。展開後、Node.js 20 以上で node update.cjs を実行すると、同じフォルダーの庭の SVG が更新されます。',
    snapshot:
      '今の庭を保存します。新しいコミットを反映するには、ユーザー名を再度読み込んで SVG を入れ替えてください。',
    paste: 'snfx-garden.svg を README.md と同じ場所に置き、この一行を追加してください。',
  },
};

const langParam = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const defaults = () => ({ total: 20, view: 'spring', mix: 'rainbow', animated: !reduced.matches });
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

function greet(i) {
  $('story').textContent = t.story[i];
  const pal = $('stage').querySelector('.' + Pet.buddies[i]);
  if (state.animated && pal) {
    pal.classList.remove('greet');
    // Restart the hop when a visitor is greeted twice.
    pal.getBoundingClientRect();
    pal.classList.add('greet');
  }
}

let outing;
function draw() {
  outing?.draw();
  const { total, visitors } = Garden.growth(state.total);
  $('stage').innerHTML = Garden.scene(state);
  const count = total.toLocaleString(lang);
  $('stage').firstChild.setAttribute(
    'aria-label',
    [t.count(count), ...t.names.slice(0, visitors.length)].join(', '),
  );
  visitors.forEach((key, i) => {
    $('stage').querySelector('.' + key).onclick = () => greet(i);
  });
  $('motion').textContent = state.animated ? t.pause : t.resume;
  $('motion').hidden = reduced.matches;
  $('empty').hidden = !!user;
  $('growText').textContent = user ? t.refresh : t.grow;
  $('total').textContent = user ? t.commits(count) + ' · ' + t.count(count) : t.count(count);
  $('owner').textContent = user ? '@' + user : t.demo;
  $('visited').textContent = visitors.length + ' / 4';
  $('friends').replaceChildren(
    ...Pet.buddies.map((key, i) => {
      const button = document.createElement('button');
      const threshold = Garden.arrivals[i];
      button.disabled = total < threshold;
      button.innerHTML =
        '<img alt="" src="../pet/assets/' +
        key +
        '.svg">' +
        t.names[i] +
        '<small>' +
        (button.disabled ? '' : '✓ ') +
        t.count(threshold) +
        '</small>';
      button.onclick = () => greet(i);
      return button;
    }),
  );
  const waiting = visitors.length;
  $('next').textContent = waiting === 4 ? t.all : t.next(Garden.arrivals[waiting] - total, t.names[waiting]);
  $('story').textContent = total === 0 ? t.begin : total >= Garden.capacity ? t.full : t.welcome[waiting - 1];
  status();
}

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
  document.title = 'SNFX-Garden · ' + t.title;
  $('lang').value = lang;
  $('close').setAttribute('aria-label', t.close);
  document.querySelectorAll('[data-i]').forEach((el) => (el.textContent = t[el.dataset.i]));
  for (const link of document.querySelectorAll('a[href^="../index.html"]'))
    link.href = '../index.html' + VillageGrowth.link(location.search, lang);
  choices('mix', Garden.mixes, t.mixes, Garden.flowerIcon);
  choices('view', Garden.views, t.views, (k) => '<i aria-hidden="true" class="' + k + '"></i>');
  draw();
}

$('can').innerHTML = Garden.can;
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
  draw();
};
$('empty').onclick = () => {
  state.total = 0;
  draw();
};
$('reset').onclick = () => {
  pending?.abort();
  pending = null;
  problem = -1;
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
    state.total = data.total;
    user = data.user;
    $('login').value = user;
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
  saved = { svg: Garden.scene(state), updater: user ? Garden.updater(user, state) : null };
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
$('svg').onclick = () => download($('preview').src, 'snfx-garden.svg');
$('zip').onclick = () => {
  const blob = petZip({
    'snfx-garden.svg': saved.svg,
    ...(saved.updater ? { 'update.cjs': saved.updater } : {}),
    'snippet.md': $('snippet').value + '\n',
    'INSTALL.txt': t.paste + '\n' + $('explain').textContent + '\n',
    LICENSE: license,
  });
  const url = URL.createObjectURL(blob);
  download(url, 'SNFX-Garden.zip');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
const village = VillageGrowth.entry('garden');
if (village) {
  user = village.user;
  $('login').value = user;
  state.total = village.total;
}
outing = VillageOuting.mount('garden', village, () => ({ lang, user, total: state.total }));
ui();
