'use strict';
const $ = (id) => document.getElementById(id);
const labels = {
  ko: {
    back: '← 월드',
    title: '보리의 꼬마 기차',
    intro: '커밋 하나에 10km씩, 친구들과 아홉 곳을 여행하며 스탬프와 기념품을 모아요.',
    reset: '처음으로',
    grow: '10km 출발',
    empty: '출발역으로',
    refresh: '다시 불러오기',
    pause: '멈춤',
    resume: '재생',
    book: '여행 스탬프',
    color: '기차 색상',
    colors: ['딸기', '민트', '라일락', '하늘'],
    view: '창밖 풍경',
    views: ['낮', '노을', '밤'],
    user: 'GitHub 아이디',
    load: '불러오기',
    loading: '공개 커밋과 저장소를 불러오고 있어요…',
    demo: '체험 여행',
    commits: (n) => '공개 커밋 ' + n + '개',
    staff: '보리가 운전하고 나비, 모찌, 두부가 탄 꼬마 기차',
    places: ['초원', '꽃 정원', '벚꽃 마을', '바닷가', '수족관', '단풍 숲', '카페', '설산', '별빛 도시'],
    gifts: [
      '네잎클로버',
      '딸기',
      '벚꽃 부적',
      '진주조개',
      '물고기 배지',
      '단풍잎',
      '하트 머그',
      '눈꽃 결정',
      '소원별',
    ],
    station: (s) => s + '역',
    prev: '이전 역',
    forward: '다음 역',
    latest: '최신 역으로',
    depot: '출발 준비 완료',
    goal: (n, p) => n + 'km 더 달리면 ' + p + ' 스탬프를 받아요.',
    complete: '스탬프를 다 모았어요! 이제 커밋마다 다음 여행지로 떠나요.',
    stop: (name) => 'SNFX-' + name + ' 놀러 가기 ↗',
    tip: '체험 중이에요. 아이디를 불러오면 공개 커밋으로 기차가 달리고 공개 저장소 이름이 역명이 돼요.',
    loaded: '화살표로 지난 역을 둘러보세요. 새 커밋이 GitHub 검색에 반영되면 다시 불러오세요.',
    fallback: '역 이름에 쓸 공개 저장소가 없어 여행지 이름으로 운행해요.',
    errors: [
      'GitHub 아이디를 확인해 주세요.',
      'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      '조회에 실패해 기존 여행을 유지했어요. 연결을 확인해 주세요.',
    ],
    export: 'README에 담기',
    close: '닫기',
    saveSvg: 'SVG 저장',
    saveZip: 'ZIP 받기',
    snapshot: '지금 보이는 역과 풍경을 저장해요. 새 커밋을 반영하려면 다시 불러온 뒤 SVG를 교체하세요.',
    update:
      'ZIP에는 GitHub 아이디가 포함돼요. 압축을 풀고 Node.js 20 이상에서 node update.cjs를 실행하면 최신 역으로 갱신돼요.',
    paste: 'snfx-train.svg를 README.md 옆에 두고 아래 한 줄을 추가하세요.',
  },
  en: {
    back: '← World',
    title: 'Bori’s little train',
    intro: 'Travel 10 km per commit. Collect a stamp and a souvenir at each of nine destinations.',
    reset: 'Reset',
    grow: 'Ride 10 km',
    empty: 'Start at 0',
    refresh: 'Refresh',
    pause: 'Pause',
    resume: 'Play',
    book: 'Travel stamps',
    color: 'Train color',
    colors: ['Berry', 'Mint', 'Lilac', 'Sky'],
    view: 'Window view',
    views: ['Day', 'Sunset', 'Night'],
    user: 'GitHub username',
    load: 'Load',
    loading: 'Reading public commits and repositories…',
    demo: 'Demo trip',
    commits: (n) => n + ' public commit' + (n === '1' ? '' : 's'),
    staff: 'Bori drives the train with Nabi, Mochi and Dubu aboard',
    places: [
      'Meadow',
      'Garden',
      'Sakura',
      'Seaside',
      'Aquarium',
      'Maple wood',
      'Café',
      'Snow peak',
      'Star city',
    ],
    gifts: [
      'Clover',
      'Strawberry',
      'Flower charm',
      'Pearl shell',
      'Fish pin',
      'Maple leaf',
      'Heart mug',
      'Snowflake',
      'Wish star',
    ],
    station: (s) => s + ' Station',
    prev: 'Previous station',
    forward: 'Next station',
    latest: 'Latest station',
    depot: 'Ready to depart',
    goal: (n, p) => n + ' km until the next stamp · ' + p,
    complete: 'All stamps collected! Each new commit moves the train to the next destination.',
    stop: (name) => 'Visit SNFX-' + name + ' ↗',
    tip: 'Demo trip. Load a username to use public commits for distance and public repository names for stations.',
    loaded: 'Use the arrows to revisit stations. Refresh once new commits appear in GitHub search.',
    fallback: 'No eligible public repositories. Stations use destination names.',
    errors: [
      'Check the GitHub username.',
      'GitHub rate limit reached. Try again later.',
      'Could not load. Your journey is unchanged.',
    ],
    export: 'Add to README',
    close: 'Close',
    saveSvg: 'Save SVG',
    saveZip: 'Get ZIP',
    snapshot:
      'Save the station and scenery you see now. To include new commits, refresh and replace the SVG.',
    update:
      'The ZIP includes your GitHub username. Extract it and run node update.cjs with Node.js 20+ to refresh the latest station.',
    paste: 'Put snfx-train.svg next to README.md and paste this line.',
  },
  ja: {
    back: '← 広場',
    title: 'ボリの小さな汽車',
    intro: '1コミットで10km。仲間と9か所を旅してスタンプとお土産を集めよう！',
    reset: 'リセット',
    grow: '10km進む',
    empty: '始発駅へ',
    refresh: '再読み込み',
    pause: '停止',
    resume: '再生',
    book: '旅のスタンプ',
    color: '汽車の色',
    colors: ['いちご', 'ミント', 'ライラック', '空色'],
    view: '窓の外',
    views: ['昼', '夕焼け', '夜'],
    user: 'GitHub ユーザー名',
    load: '読込',
    loading: '公開コミットとリポジトリを読み込み中…',
    demo: 'お試しの旅',
    commits: (n) => '公開コミット ' + n + '件',
    staff: 'ボリが運転し、ナビ、モチ、ドゥブが乗る汽車',
    places: ['草原', '花の庭', '桜の村', '海辺', '水族館', '紅葉の森', 'カフェ', '雪山', '星の街'],
    gifts: [
      '四つ葉',
      'いちご',
      '桜のお守り',
      '真珠貝',
      '魚バッジ',
      'もみじ',
      'ハートマグ',
      '雪の結晶',
      '願い星',
    ],
    station: (s) => s + '駅',
    prev: '前の駅',
    forward: '次の駅',
    latest: '最新の駅へ',
    depot: '出発準備完了',
    goal: (n, p) => 'あと' + n + 'kmで' + p + 'のスタンプがもらえるよ。',
    complete: '全スタンプ達成！ コミットごとに次の目的地へ進むよ。',
    stop: (name) => 'SNFX-' + name + 'へ遊びに行く ↗',
    tip: 'お試し中です。ユーザー名を読み込むと、公開コミットで汽車が進み、公開リポジトリ名が駅名になります。',
    loaded: '矢印で前の駅に戻れます。新しいコミットが検索に反映されたら再読み込みしてください。',
    fallback: '対象の公開リポジトリがないため、目的地の名前を使います。',
    errors: [
      'GitHub ユーザー名を確認してください。',
      '時間を置いてお試しください。',
      '読み込めませんでした。旅の記録はそのままです。',
    ],
    export: 'README に追加',
    close: '閉じる',
    saveSvg: 'SVG を保存',
    saveZip: 'ZIP を保存',
    snapshot:
      '今の駅と風景を保存します。新しいコミットを反映するには再読み込みして SVG を入れ替えてください。',
    update:
      'ZIP には GitHub ユーザー名が含まれます。展開後に Node.js 20 以上で node update.cjs を実行すると最新の駅に更新されます。',
    paste: 'snfx-train.svg を README.md と同じ場所に置き、この一行を追加してください。',
  },
};
const langParam = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const defaults = () => ({
  total: 5,
  leg: 0,
  repos: ['Bori-Express', 'Nabi-Notes', 'Mochi-Lab', 'Dubu-Box', 'SNFX-World'],
  color: 'red',
  view: 'day',
  animated: !reduced.matches,
});
let state = defaults(),
  user = '',
  pending = null,
  problem = -1,
  saved;
let lang = Object.hasOwn(labels, langParam) ? langParam : 'en',
  t = labels[lang];

function status() {
  $('notice').textContent = pending
    ? t.loading
    : problem >= 0
      ? t.errors[problem]
      : user
        ? t.loaded + (state.repos.length ? '' : ' ' + t.fallback)
        : t.tip;
  $('notice').classList.toggle('error', problem >= 0);
  for (const id of ['login', 'load', 'export', 'grow', 'empty']) $(id).disabled = !!pending;
}

let outing;
function draw() {
  outing?.draw();
  const { total, km, unlocked, serial, region, station, repo, next } = Train.journey(state);
  const stop = Train.stops[region];
  const name = t.places[region];
  const atLatest = serial === total;
  const distance = (serial * 10).toLocaleString(lang) + ' km';
  $('stage').innerHTML = Train.scene(state);
  $('stage').firstChild.setAttribute('aria-label', [t.staff, name, t.station(station), distance].join(', '));
  $('motion').textContent = state.animated ? t.pause : t.resume;
  $('motion').hidden = reduced.matches || !total;
  $('growText').textContent = user ? t.refresh : t.grow;
  $('empty').hidden = !!user;
  $('total').textContent =
    (user ? t.commits(total.toLocaleString(lang)) + ' · ' : '') + km.toLocaleString(lang) + ' km';
  $('owner').textContent = user ? '@' + user : t.demo;
  $('prev').disabled = serial <= 1;
  $('forward').disabled = atLatest;
  $('latest').hidden = atLatest;
  $('story').textContent = total ? name + ' · ' + distance : t.depot;
  $('station').replaceChildren();
  if (user && repo) {
    const link = document.createElement('a');
    link.href = 'https://github.com/' + user + '/' + repo;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = t.station(repo) + ' ↗';
    $('station').append(link);
  } else $('station').textContent = t.station(station);
  $('stop').hidden = !stop.link;
  if (stop.link) {
    $('stop').textContent = t.stop(stop.link);
    $('stop').href = '../' + stop.link.toLowerCase() + '/index.html?lang=' + lang + VillageGrowth.context(location.search).tail;
  }
  $('next').textContent = next ? t.goal(next.km - km, t.places[unlocked]) : t.complete;
  $('visited').textContent = unlocked + ' / ' + Train.stops.length;
  [...$('book').children].forEach((el, i) => {
    const earned = i < unlocked;
    el.disabled = !earned;
    el.setAttribute('aria-pressed', String(earned && region === i));
    el.lastChild.textContent = earned ? t.gifts[i] : Train.stops[i].km + ' km';
  });
  status();
}
function go(leg) {
  state.leg = leg;
  draw();
  showTrain();
}
$('prev').onclick = () => go(Train.journey(state).serial - 1);
$('forward').onclick = () => go(Train.journey(state).serial + 1);
$('latest').onclick = () => go(0);
function showTrain() {
  if ($('stage').getBoundingClientRect().top < 0) {
    $('stage').scrollIntoView({ block: 'start', behavior: state.animated ? 'smooth' : 'instant' });
  } else if ($('total').getBoundingClientRect().top < $('stage').getBoundingClientRect().bottom) {
    $('total').scrollIntoView({ block: 'start', behavior: state.animated ? 'smooth' : 'instant' });
  }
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
        if ($('stage').getBoundingClientRect().bottom < 0) showTrain();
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
  document.title = 'SNFX-Train · ' + t.title;
  $('lang').value = lang;
  $('close').setAttribute('aria-label', t.close);
  document.querySelectorAll('[data-i]').forEach((el) => (el.textContent = t[el.dataset.i]));
  for (const link of document.querySelectorAll('a[href^="../index.html"]'))
    link.href = '../index.html' + VillageGrowth.link(location.search, lang);

  $('prev').setAttribute('aria-label', t.prev);
  $('forward').setAttribute('aria-label', t.forward);
  $('book').replaceChildren(
    ...Train.stops.map(({ km }, i) => {
      const el = document.createElement('button');
      el.innerHTML = Train.stamp(i) + '<span>' + t.places[i] + '</span><small></small>';
      el.onclick = () => go(km / 10);
      return el;
    }),
  );
  choices(
    'color',
    Object.keys(Train.colors),
    t.colors,
    (k) => '<i aria-hidden="true" style="background:#' + Train.colors[k][0] + '"></i>',
  );
  choices('view', Object.keys(Train.views), t.views, (k) => {
    const [sky, haze, tree] = Train.views[k];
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
  state.leg = 0;
  state.total++;
  draw();
};
$('empty').onclick = () => {
  state.leg = 0;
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
    const data = await Train.lookup(login, job.signal);
    if (pending !== job) return;
    state.leg = 0;
    state.total = data.total;
    state.repos = data.repos;
    user = data.user;
    $('login').value = user;
    showTrain();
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
  saved = { svg: Train.scene(state), updater: user ? Train.updater(user, state) : null };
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
$('svg').onclick = () => download($('preview').src, 'snfx-train.svg');
$('zip').onclick = () => {
  const blob = petZip({
    'snfx-train.svg': saved.svg,
    ...(saved.updater ? { 'update.cjs': saved.updater } : {}),
    'snippet.md': $('snippet').value + '\n',
    'INSTALL.txt': t.paste + '\n' + $('explain').textContent + '\n',
    LICENSE: license,
  });
  const url = URL.createObjectURL(blob);
  download(url, 'SNFX-Train.zip');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
const village = VillageGrowth.entry('train');
if (village) {
  user = village.user;
  $('login').value = user;
  state.total = village.total;
  state.repos = village.repos;
}
outing = VillageOuting.mount('train', village, () => ({ lang, user, total: state.total }));
ui();
