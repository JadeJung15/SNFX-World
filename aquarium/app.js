'use strict';
const $ = (id) => document.getElementById(id);
const labels = {
  ko: {
    back: '← 월드',
    title: '우리들의 수족관',
    intro: '커밋할 때마다 새 물고기 한 마리가 찾아와요. 반짝이는 친구를 찾아보세요!',
    reset: '처음으로',
    grow: '한 마리 초대',
    empty: '0마리부터',
    feed: '먹이 주기',
    refresh: '다시 불러오기',
    pause: '멈춤',
    resume: '재생',
    guests: '물고기 도감',
    pal: '잠수 친구',
    view: '바닷빛',
    user: 'GitHub 아이디',
    load: '불러오기',
    loading: '공개 커밋을 세고 있어요…',
    demo: '체험 수족관',
    count: (n) => '물고기 ' + n + '마리',
    commits: (n) => '공개 커밋 ' + n + '개',
    names: ['보리', '나비', '모찌', '두부'],
    views: ['산호초', '노을', '밤바다'],
    fish: ['흰동가리', '복어', '엔젤피시', '블루탱', '베타', '비단잉어', '아기상어', '가오리'],
    tales: [
      '줄무늬 옷을 뽐내며 산호 사이를 누벼요.',
      '볼을 빵빵하게 부풀리고 인사해요.',
      '긴 지느러미로 물결을 그려요.',
      '꼬리로 파란 물살을 만들어요.',
      '살랑살랑 꼬리로 춤을 춰요.',
      '진주조개 곁에서 숨바꼭질을 해요.',
      '보물상자를 지키는 꼬마 대장이에요.',
      '넓은 지느러미로 바닷속을 날아요.',
    ],
    latest: (n, name) => (n === '1' ? '첫' : n + '번째') + ' 친구는 ' + name + '! 반가워요.',
    emptyStory: '첫 친구를 초대해 보세요.',
    fed: '냠냠! 물고기들이 하트를 보내요.',
    next: (name) => '다음에 찾아올 친구 · ' + name,
    all: '물고기나 도감을 눌러 친구를 찾아보세요.',
    newer: '더 최근에 온 물고기',
    older: '먼저 온 물고기',
    tank: (a, b) => '수조 ' + a + ' / ' + b,
    tip: '체험 중이에요. 아이디를 불러오면 GitHub에서 검색되는 공개 커밋마다 한 마리씩 만나요.',
    loaded: '새 커밋이 쌓이면 다시 불러오세요. 검색에 반영되기까지 시간이 걸릴 수 있어요.',
    errors: [
      'GitHub 아이디를 확인해 주세요.',
      'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      '불러오지 못해 현재 수족관을 유지했어요. 연결을 확인해 주세요.',
    ],
    export: 'README에 담기',
    close: '닫기',
    saveSvg: 'SVG 저장',
    saveZip: 'ZIP 받기',
    snapshot: '지금 보고 있는 수조를 저장해요. 새 커밋을 반영하려면 다시 불러온 뒤 SVG를 교체하세요.',
    update:
      'ZIP에는 GitHub 아이디가 담겨요. 압축을 풀고 Node.js 20 이상에서 node update.cjs를 실행하면 최신 물고기 12마리까지 담은 SVG로 갱신돼요.',
    paste: 'snfx-aquarium.svg를 README.md 옆에 두고 아래 한 줄을 추가하세요.',
  },
  en: {
    back: '← World',
    title: 'Our aquarium',
    intro: 'One new fish for every commit. Look for the sparkle beside your newest visitor!',
    reset: 'Reset',
    grow: 'Invite a fish',
    empty: 'Start at 0',
    feed: 'Feed',
    refresh: 'Refresh',
    pause: 'Pause',
    resume: 'Play',
    guests: 'Fish guide',
    pal: 'Diving buddy',
    view: 'Water color',
    user: 'GitHub username',
    load: 'Load',
    loading: 'Counting public commits…',
    demo: 'Demo tank',
    count: (n) => n + ' fish',
    commits: (n) => n + ' public commit' + (n === 1 ? '' : 's'),
    names: ['Bori', 'Nabi', 'Mochi', 'Dubu'],
    views: ['Reef', 'Sunset', 'Night'],
    fish: ['Clownfish', 'Puffer', 'Angelfish', 'Blue tang', 'Betta', 'Koi', 'Shark', 'Ray'],
    tales: [
      'Showing off those stripes among the corals.',
      'Puffs up two little cheeks to say hello.',
      'Draws ripples with long, silky fins.',
      'Leaves a blue swirl with each flick of the tail.',
      'Dances with a ribbon of a tail.',
      'Plays hide and seek by the pearl.',
      'A tiny captain guarding the treasure.',
      'Flies underwater with wide wings.',
    ],
    latest: (n, name) => 'Welcome, ' + name + '! You’re visitor #' + n + '.',
    emptyStory: 'Invite your first fish.',
    fed: 'Yum! The fish send their love.',
    next: (name) => 'Next to visit · ' + name,
    all: 'Tap a fish or choose one in the guide.',
    newer: 'Newer arrivals',
    older: 'Earlier arrivals',
    tank: (a, b) => 'Tank ' + a + ' / ' + b,
    tip: 'This is a demo. Load a username to welcome one fish per indexed public commit.',
    loaded: 'Refresh after committing. New commits may take a while to appear in GitHub search.',
    errors: [
      'Check the GitHub username.',
      'GitHub rate limit reached. Try again later.',
      'Could not load. Your tank is unchanged.',
    ],
    export: 'Add to README',
    close: 'Close',
    saveSvg: 'Save SVG',
    saveZip: 'Get ZIP',
    snapshot: 'Save the tank you see now. To include new commits, refresh and replace the SVG.',
    update:
      'The ZIP contains your GitHub username. Extract it and run node update.cjs with Node.js 20+ to refresh the SVG with up to 12 of your latest fish.',
    paste: 'Put snfx-aquarium.svg next to README.md and paste this line.',
  },
  ja: {
    back: '← 広場',
    title: 'みんなの水族館',
    intro: 'コミットするたびに新しい魚が一匹。きらきら光る仲間を見つけよう！',
    reset: 'リセット',
    grow: '一匹呼ぶ',
    empty: '0匹から',
    feed: 'えさやり',
    refresh: '再読み込み',
    pause: '停止',
    resume: '再生',
    guests: 'お魚図鑑',
    pal: '潜る仲間',
    view: '海の色',
    user: 'GitHub ユーザー名',
    load: '読込',
    loading: '公開コミットを集計中…',
    demo: 'お試し水槽',
    count: (n) => '魚 ' + n + ' 匹',
    commits: (n) => '公開コミット ' + n + ' 件',
    names: ['ボリ', 'ナビ', 'モチ', 'ドゥブ'],
    views: ['サンゴ礁', '夕焼け', '夜の海'],
    fish: ['クマノミ', 'フグ', 'エンゼル', 'ナンヨウハギ', 'ベタ', 'ニシキゴイ', '子ザメ', 'エイ'],
    tales: [
      'しましま模様を見せながらサンゴの間を泳ぐよ。',
      'ほっぺを膨らませてごあいさつ。',
      '長いひれで水面に波を描くよ。',
      'しっぽで青い渦を作るよ。',
      'ひらひらの尾びれでダンス。',
      '真珠のそばでかくれんぼ。',
      '宝箱を守る小さな船長さん。',
      '大きなひれで海の中を飛ぶよ。',
    ],
    latest: (n, name) => n + '匹目の仲間は' + name + '！ ようこそ。',
    emptyStory: '最初の一匹を呼んでみよう。',
    fed: 'もぐもぐ！ お魚たちからハートのお返し。',
    next: (name) => 'あと一匹で' + name + 'に会えるよ。',
    all: '魚や図鑑をタップして仲間を探そう。',
    newer: '新しい仲間',
    older: '先に来た仲間',
    tank: (a, b) => '水槽 ' + a + ' / ' + b,
    tip: 'お試し水槽です。ユーザー名を読み込むと、GitHub で検索できる公開コミットごとに一匹増えます。',
    loaded: 'コミット後に再読み込みしてください。検索に反映されるまで時間がかかる場合があります。',
    errors: [
      'GitHub ユーザー名を確認してください。',
      '時間を置いてお試しください。',
      '読み込めませんでした。水槽はそのままです。',
    ],
    export: 'README に追加',
    close: '閉じる',
    saveSvg: 'SVG を保存',
    saveZip: 'ZIP を保存',
    snapshot: '今の水槽を保存します。新しいコミットを反映するには再読み込みして SVG を入れ替えてください。',
    update:
      'ZIP には GitHub ユーザー名が含まれます。展開後に Node.js 20 以上で node update.cjs を実行すると、最新の12匹までを表示する SVG に更新されます。',
    paste: 'snfx-aquarium.svg を README.md と同じ場所に置き、この一行を追加してください。',
  },
};
const langParam = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const defaults = () => ({ total: 8, page: 0, view: 'lagoon', pal: 'fox', animated: !reduced.matches });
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

let display;
function clearSelection() {
  $('stage')
    .querySelectorAll('.reaction')
    .forEach((el) => el.remove());
  for (const button of $('book').children) button.setAttribute('aria-pressed', 'false');
}
function reaction(serial, feed) {
  const fish = $('stage').querySelector('[data-fish="' + serial + '"]');
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.setAttribute('class', 'reaction');
  group.innerHTML = Pet.studio.at(Pet.heart, -5, -18, 1.06, feed && state.animated ? 'thanks' : '');
  if (feed && state.animated)
    group.innerHTML += Pet.studio.at(
      '<rect width="3" height="3" fill="#ffd561" stroke="#9a4546"/><rect x="4" y="-4" width="2" height="2" fill="#fff2ab"/>',
      -6,
      -7,
      1,
      'snackDrop',
    );
  fish.append(group);
}
function meet(serial) {
  clearSelection();
  const i = Aquarium.kind(serial);
  $('book').children[i].setAttribute('aria-pressed', 'true');
  $('story').textContent = '#' + serial.toLocaleString(lang) + ' ' + t.fish[i] + ' · ' + t.tales[i];
  reaction(serial, false);
}
function findSpecies(i) {
  // Prefer a fish in the current tank. On a partial last page the newest tank always has it.
  if (!display.fish.some((n) => Aquarium.kind(n) === i)) {
    state.page = 0;
    draw();
  }
  meet(display.fish.find((n) => Aquarium.kind(n) === i));
}
let outing;
function draw() {
  outing?.draw();
  display = Aquarium.school(state.total, state.page);
  const { total, page, pages, counts, fish } = display;
  state.page = page;
  $('stage').innerHTML = Aquarium.scene(state);
  const count = total.toLocaleString(lang);
  $('stage').firstChild.setAttribute(
    'aria-label',
    [t.tank(page + 1, pages), ...fish.map((n) => t.fish[Aquarium.kind(n)])].join(', '),
  );
  $('motion').textContent = state.animated ? t.pause : t.resume;
  $('motion').hidden = reduced.matches;
  $('feed').disabled = !total;
  $('empty').hidden = !!user;
  $('growText').textContent = user ? t.refresh : t.grow;
  $('newFish').innerHTML = user ? '' : Aquarium.icon(total + 1);
  $('newFish').hidden = !!user;
  $('total').textContent = user ? t.commits(count) + ' · ' + t.count(count) : t.count(count);
  $('owner').textContent = user ? '@' + user : t.demo;
  const found = counts.filter(Boolean).length;
  $('visited').textContent = found + ' / ' + counts.length;
  counts.forEach((n, i) => {
    const b = $('book').children[i];
    b.disabled = !n;
    b.setAttribute('aria-pressed', 'false');
    b.querySelector('small').textContent = n ? '× ' + n.toLocaleString(lang) : '?';
  });
  $('next').textContent = found === counts.length ? t.all : t.next(t.fish[found]);
  $('tanks').hidden = pages === 1;
  $('newer').disabled = page === 0;
  $('older').disabled = page === pages - 1;
  $('current').textContent = t.tank(page + 1, pages);
  $('story').textContent = total ? t.latest(count, t.fish[Aquarium.kind(total)]) : t.emptyStory;
  if (page)
    $('story').textContent = '#' + fish.at(-1).toLocaleString(lang) + ' – #' + fish[0].toLocaleString(lang);
  status();
}
$('stage').onclick = (e) => {
  const target = e.target.closest('[data-fish]');
  if (target) meet(Number(target.dataset.fish));
};
$('feed').onclick = () => {
  clearSelection();
  for (const n of display.fish) reaction(n, true);
  $('story').textContent = t.fed;
};
$('older').onclick = () => {
  state.page++;
  draw();
};
$('newer').onclick = () => {
  state.page--;
  draw();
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
  document.title = 'SNFX-Aquarium · ' + t.title;
  $('lang').value = lang;
  $('close').setAttribute('aria-label', t.close);
  document.querySelectorAll('[data-i]').forEach((el) => (el.textContent = t[el.dataset.i]));
  for (const link of document.querySelectorAll('a[href^="../index.html"]'))
    link.href = '../index.html' + VillageGrowth.link(location.search, lang);

  for (const id of ['newer', 'older']) $(id).setAttribute('aria-label', t[id]);
  $('book').replaceChildren(
    ...t.fish.map((name, i) => {
      const el = document.createElement('button');
      el.innerHTML = Aquarium.icon(i + 1) + '<span>' + name + '</span><small></small>';
      el.onclick = () => findSpecies(i);
      return el;
    }),
  );
  choices('pal', Pet.buddies, t.names, (k) => '<img src="../pet/assets/' + k + '.svg" alt="">');
  choices('view', Object.keys(Aquarium.waters), t.views, (k) => {
    const [surface, mid, deep] = Aquarium.waters[k];
    return (
      '<i aria-hidden="true" style="background:linear-gradient(#' +
      surface +
      ',#' +
      mid +
      ',#' +
      deep +
      ')"></i>'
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
  state.page = 0;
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
    state.page = 0;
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
  saved = { svg: Aquarium.scene(state), updater: user ? Aquarium.updater(user, state) : null };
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
$('svg').onclick = () => download($('preview').src, 'snfx-aquarium.svg');
$('zip').onclick = () => {
  const blob = petZip({
    'snfx-aquarium.svg': saved.svg,
    ...(saved.updater ? { 'update.cjs': saved.updater } : {}),
    'snippet.md': $('snippet').value + '\n',
    'INSTALL.txt': t.paste + '\n' + $('explain').textContent + '\n',
    LICENSE: license,
  });
  const url = URL.createObjectURL(blob);
  download(url, 'SNFX-Aquarium.zip');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
const village = VillageGrowth.entry('aquarium');
if (village) {
  user = village.user;
  $('login').value = user;
  state.total = village.total;
}
outing = VillageOuting.mount('aquarium', village, () => ({ lang, user, total: state.total }));
ui();
