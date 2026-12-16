'use strict';
const $ = (id) => document.getElementById(id);
const labels = {
  ko: {
    back: '← 월드',
    title: '별을 모으는 천문대',
    intro: '커밋마다 별 하나가 더 떠요. 하늘의 별을 눌러 어떤 저장소가 빛나는지 살펴보세요.',
    reset: '처음으로',
    grow: '✦ 커밋 +1',
    empty: '0개부터',
    refresh: '다시 불러오기',
    pause: '멈춤',
    resume: '재생',
    book: '천체 도감',
    view: '하늘빛',
    views: ['노을', '별밤', '은하수', '오로라'],
    user: 'GitHub 아이디',
    load: '불러오기',
    loading: '공개 커밋과 저장소의 스타를 세고 있어요…',
    demo: '체험 하늘',
    commits: (n) => '공개 커밋 ' + n + '개',
    stars: (n) => '스타 ' + n + '개',
    staff: '망원경으로 별을 보는 보리, 나비, 모찌, 두부',
    names: [
      '여우자리',
      '고양이자리',
      '토끼자리',
      '강아지자리',
      '초승달',
      '유성우',
      '고리 행성',
      '혜성',
      '소원별',
    ],
    stories: [
      '보리가 가장 먼저 발견한 별자리예요. 귀 끝의 두 별을 따라가면 작은 코가 보여요.',
      '수염 끝에 별빛이 맺혔어요. 나비가 눈을 감으면 하늘의 고양이가 대신 밤을 지켜요.',
      '긴 귀를 쫑긋 세우고 멀리서 들려오는 기차 소리를 듣고 있어요.',
      '두부가 꼬리를 흔들 때마다 양쪽 귀에 달린 별이 반짝여요.',
      '마을의 불빛을 품은 초승달이에요. 모찌는 저 달에 앉아 딸기를 먹고 싶대요.',
      '하늘을 가로지르는 짧은 빛줄기예요. 다음 별똥별이 오기 전에 소원을 빌어 보세요.',
      '얼음 조각들이 행성을 둘러싸고 있어요. 망원경으로 보면 커다란 반지 같아요.',
      '얼음과 먼지로 된 작은 여행자예요. 긴 꼬리를 남기고 마을 위를 지나가요.',
      '네 친구가 같은 소원을 빈 밤에 나타났어요. 오늘의 소원도 이 별에 맡겨 보세요.',
    ],
    seed: '작은 별무리',
    seedStory: (n, name) => '커밋이 ' + n + '개가 되면 ' + name + '가 보여요.',
    prev: '이전 하늘',
    forward: '다음 하늘',
    sheet: (p, n) => '하늘 ' + p + ' / ' + n,
    goal: (n, name) => '커밋 ' + n + '개 더 모으면 ' + name + ' 발견!',
    complete: '도감을 완성했어요! 다음 커밋도 새 별로 빛나요.',
    locked: (n) => n + ' 커밋',
    tip: '체험 중이에요. 아이디를 불러오면 공개 저장소마다 별자리가 생기고 스타가 많을수록 더 밝게 빛나요.',
    loaded: '새 커밋이 GitHub 검색에 반영되면 다시 불러오세요. 스타가 없어도 모든 천체를 발견할 수 있어요.',
    fallback: '공개 저장소가 없어 커밋으로 밤하늘을 꾸몄어요.',
    errors: [
      'GitHub 아이디를 확인해 주세요.',
      'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      '조회에 실패해 기존 하늘을 유지했어요. 연결을 확인해 주세요.',
    ],
    export: 'README에 담기',
    close: '닫기',
    saveSvg: 'SVG 저장',
    saveZip: 'ZIP 받기',
    snapshot: '지금 보이는 하늘을 저장해요. 새 기록을 반영하려면 다시 불러온 뒤 SVG를 교체하세요.',
    update:
      'ZIP에는 GitHub 아이디가 담겨요. 압축을 풀고 Node.js 20 이상에서 node update.cjs를 실행하면 SVG가 갱신돼요.',
    paste: 'snfx-sky.svg를 README.md 옆에 두고 아래 한 줄을 추가하세요.',
  },
  en: {
    back: '← World',
    title: 'Hilltop observatory',
    intro: 'One new star per commit. Tap a star to see which repository lights it up.',
    reset: 'Reset',
    grow: '✦ Add a commit',
    empty: 'Start at 0',
    refresh: 'Refresh',
    pause: 'Pause',
    resume: 'Play',
    book: 'Sky atlas',
    view: 'Sky colors',
    views: ['Sunset', 'Night', 'Milky Way', 'Aurora'],
    user: 'GitHub username',
    load: 'Load',
    loading: 'Counting public commits and repository stars…',
    demo: 'Demo sky',
    commits: (n) => n + ' public commit' + (n === '1' ? '' : 's'),
    stars: (n) => n + ' star' + (n === '1' ? '' : 's'),
    staff: 'Bori, Nabi, Mochi and Dubu watching the stars through a telescope',
    names: ['Fox', 'Cat', 'Rabbit', 'Puppy', 'Crescent', 'Meteors', 'Ringed planet', 'Comet', 'Wish star'],
    stories: [
      'Bori found this constellation first. Trace a line from the tips of the ears to the tiny nose.',
      'Starlight glints on the whiskers. When Nabi falls asleep, this cat watches over the night.',
      'Two long ears perk up at the sound of a sky far away.',
      'The stars on those floppy ears sparkle whenever Dubu wags his tail.',
      'The crescent holds the lights of the village. Mochi wants to sit up there and eat strawberries.',
      'Tiny streaks dart across the sky. Make a wish before the next one flashes by.',
      'Pieces of ice encircle this planet. Through the telescope they look like one giant ring.',
      'A little traveler made of ice and dust leaves a long tail above the village.',
      'This star appeared when all four friends made the same wish. Whisper your own wish to it.',
    ],
    seed: 'Star cluster',
    seedStory: (n, name) => n + ' commits will reveal the ' + name + ' constellation.',
    prev: 'Previous sky',
    forward: 'Next sky',
    sheet: (p, n) => 'Sky ' + p + ' / ' + n,
    goal: (n, name) => n + ' more commit' + (n === 1 ? '' : 's') + ' to discover · ' + name,
    complete: 'Atlas complete! Each new commit still adds a star.',
    locked: (n) => n + ' commit' + (n === 1 ? '' : 's'),
    tip: 'Demo sky. Load a username to map public repositories to constellations. More GitHub stars make them brighter.',
    loaded:
      'Refresh after new commits appear in GitHub search. All discoveries are possible with zero GitHub stars.',
    fallback: 'No public repositories. Your commits still light up the sky.',
    errors: [
      'Check the GitHub username.',
      'GitHub rate limit reached. Try again later.',
      'Could not load. Your sky is unchanged.',
    ],
    export: 'Add to README',
    close: 'Close',
    saveSvg: 'Save SVG',
    saveZip: 'Get ZIP',
    snapshot: 'Save the current sky. To include new activity, refresh and replace the SVG.',
    update:
      'The ZIP contains your GitHub username. Extract it and run node update.cjs with Node.js 20+ to update the SVG.',
    paste: 'Put snfx-sky.svg next to README.md and paste this line.',
  },
  ja: {
    back: '← 広場',
    title: '星を集める天文台',
    intro: 'コミットごとに星がひとつ。星をタップして、どのリポジトリが輝いているか見てみよう。',
    reset: 'リセット',
    grow: '✦ 1コミット',
    empty: '0から',
    refresh: '再読み込み',
    pause: '停止',
    resume: '再生',
    book: '天体図鑑',
    view: '空の色',
    views: ['夕焼け', '星空', '天の川', 'オーロラ'],
    user: 'GitHub ユーザー名',
    load: '読込',
    loading: '公開コミットとスターを集計中…',
    demo: 'お試しの空',
    commits: (n) => '公開コミット ' + n + '件',
    stars: (n) => 'スター ' + n + '個',
    staff: '望遠鏡で星を見るボリ、ナビ、モチ、ドゥブ',
    names: ['きつね座', 'ねこ座', 'うさぎ座', 'こいぬ座', '三日月', '流星群', '環のある星', '彗星', '願い星'],
    stories: [
      'ボリが最初に見つけた星座。耳の先のふたつの星をたどると、小さな鼻が見えるよ。',
      'ひげの先に星の光がきらり。ナビが眠ると、空のねこが夜を見守ってくれるよ。',
      '長い耳をぴんと立てて、遠くを走る汽車の音を聞いているよ。',
      'ドゥブがしっぽを振るたびに、たれ耳の星がきらめくよ。',
      '村の灯りを抱いた三日月。モチはあそこに座っていちごを食べたいんだって。',
      '夜空を横切る短い光の筋。次の流れ星が来る前に願いごとをしよう。',
      '氷のかけらが惑星を囲んでいるよ。望遠鏡では大きな指輪みたいに見えるんだ。',
      '氷とちりでできた小さな旅人。長い尾を引いて村の上を通り過ぎるよ。',
      '4人が同じ願いごとをした夜に現れた星。今日の願いをそっと伝えてみよう。',
    ],
    seed: '星の集まり',
    seedStory: (n, name) => n + 'コミットで' + name + 'が現れるよ。',
    prev: '前の空',
    forward: '次の空',
    sheet: (p, n) => '空 ' + p + ' / ' + n,
    goal: (n, name) => 'あと' + n + 'コミットで' + name + 'を発見！',
    complete: '図鑑が完成！ 次のコミットも新しい星になるよ。',
    locked: (n) => n + 'コミット',
    tip: 'お試し中です。ユーザー名を読み込むと公開リポジトリが星座になり、スターが多いほど明るく輝きます。',
    loaded:
      '新しいコミットが検索に反映されたら再読み込みしてください。スターがなくてもすべての天体を発見できます。',
    fallback: '公開リポジトリがないため、コミットで空を飾りました。',
    errors: [
      'GitHub ユーザー名を確認してください。',
      '時間を置いてお試しください。',
      '読み込めませんでした。今の空はそのままです。',
    ],
    export: 'README に追加',
    close: '閉じる',
    saveSvg: 'SVG を保存',
    saveZip: 'ZIP を保存',
    snapshot: '今の空を保存します。新しい記録を反映するには再読み込みして SVG を入れ替えてください。',
    update:
      'ZIP には GitHub ユーザー名が含まれます。展開後に Node.js 20 以上で node update.cjs を実行すると SVG が更新されます。',
    paste: 'snfx-sky.svg を README.md と同じ場所に置き、この一行を追加してください。',
  },
};
const langParam = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const defaults = () => ({
  total: 32,
  page: 0,
  view: 'galaxy',
  animated: !reduced.matches,
  repos: [
    { name: 'Bori-Starwatch', stars: 32 },
    { name: 'Nabi-Notes', stars: 4 },
    { name: 'Mochi-Moon', stars: 12 },
    { name: 'Dubu-Express', stars: 0 },
  ],
});
let selected = 0;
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

let field;
function showEntry(i) {
  const project = field.slots[i];
  if (!field.found[i] && !project) return;
  selected = i;
  [...$('book').children].forEach((button, index) =>
    button.setAttribute('aria-pressed', String(i === index && field.found[i])),
  );
  for (const button of $('stars').children)
    button.setAttribute('aria-pressed', String(Number(button.dataset.index) === i));
  $('object').textContent = field.found[i] ? t.names[i] : t.seed;
  $('story').textContent = field.found[i] ? t.stories[i] : t.seedStory(Sky.objects[i].need, t.names[i]);
  $('repository').hidden = !project;
  if (project) {
    const el = document.createElement(user ? 'a' : 'span');
    if (user) {
      el.href = 'https://github.com/' + user + '/' + project.name;
      el.target = '_blank';
      el.rel = 'noopener';
    }
    el.textContent = project.name + (user ? ' ↗' : '');
    $('project').replaceChildren(el);
    $('brightness').textContent = '★ ' + project.stars.toLocaleString(lang);
    $('summary').textContent = [project.language, project.description].filter(Boolean).join(' · ');
  }
}
function select(i) {
  showEntry(i);
  const area = $('detail').getBoundingClientRect(),
    sky = $('stage').getBoundingClientRect();
  if (area.bottom > window.innerHeight || area.top < Math.max(0, sky.bottom)) {
    $('detail').scrollIntoView({ block: 'nearest', behavior: state.animated ? 'smooth' : 'instant' });
  }
}
let outing;
function draw() {
  outing?.draw();
  field = Sky.chart(state);
  const { total, stars, found, page, pages, slots, next } = field;
  state.page = page;
  $('picture').innerHTML = Sky.scene(state);
  $('picture').firstChild.setAttribute(
    'aria-label',
    t.staff + ' · ' + t.views[Object.keys(Sky.views).indexOf(state.view)],
  );
  $('motion').textContent = state.animated ? t.pause : t.resume;
  $('motion').hidden = reduced.matches;
  $('grow').textContent = user ? t.refresh : t.grow;
  $('empty').hidden = !!user;
  $('total').textContent =
    t.commits(total.toLocaleString(lang)) + ' · ' + t.stars(stars.toLocaleString(lang));
  $('owner').textContent = user ? '@' + user : t.demo;
  $('pages').hidden = pages <= 1;
  $('sheet').textContent = t.sheet(page + 1, pages);
  $('prev').disabled = page === 0;
  $('forward').disabled = page + 1 === pages;
  $('visited').textContent = found.filter(Boolean).length + ' / ' + found.length;
  $('next').textContent = Number.isFinite(next)
    ? t.goal(next - total, t.names[Sky.objects.findIndex((o) => o.need === next)])
    : t.complete;
  $('stars').replaceChildren();
  Sky.objects.forEach(({ x, y, need }, i) => {
    const entry = $('book').children[i];
    entry.disabled = !found[i];
    entry.lastChild.textContent = found[i] ? t.names[i] : t.locked(need);
    if (!found[i] && !slots[i]) return;
    const btn = document.createElement('button');
    btn.className = i < 4 ? 'sign' : 'body';
    btn.dataset.index = i;
    btn.setAttribute(
      'aria-label',
      [found[i] ? t.names[i] : t.seed, slots[i]?.name].filter(Boolean).join(' · '),
    );
    btn.style.left = (x / 384) * 100 + '%';
    btn.style.top = (y / 204) * 100 + '%';
    btn.onclick = () => select(i);
    $('stars').append(btn);
  });
  if (!found[selected] && !slots[selected]) selected = found[0] || slots[0] ? 0 : 4;
  showEntry(selected);
  status();
}
// Faint background stars use the closest constellation in the active sky.
$('stars').onclick = (event) => {
  if (event.target !== $('stars')) return;
  const box = $('stars').getBoundingClientRect();
  const x = ((event.clientX - box.left) * 384) / box.width,
    y = ((event.clientY - box.top) * 204) / box.height;
  if (y > 108) return;
  const closest = Sky.objects
    .slice(0, 4)
    .map((o, i) => ({ i, distance: Math.hypot(o.x - x, o.y - y) }))
    .filter(({ i }) => field.slots[i] || field.found[i])
    .sort((a, b) => a.distance - b.distance)[0];
  select(closest?.i ?? 4);
};
function switchPage(delta) {
  state.page += delta;
  selected = 0;
  draw();
  showSky();
}
$('prev').onclick = () => switchPage(-1);
$('forward').onclick = () => switchPage(1);
function showSky() {
  if ($('stage').getBoundingClientRect().top < 0)
    $('stage').scrollIntoView({ block: 'start', behavior: state.animated ? 'smooth' : 'instant' });
}
function skySample(key) {
  const [top, middle, horizon, light, far, , near, base, glow] = Sky.views[key];
  const extra =
    key === 'aurora'
      ? `<path fill="#${glow}" opacity=".72" d="M0 5L9 11L24 4L36 6V10L22 8L9 15L0 9Z"/>`
      : key === 'galaxy'
        ? `<path stroke="#${glow}" stroke-width="5" opacity=".55" d="M1 18L31 0"/>`
        : '';
  return `<svg viewBox="0 0 36 24" aria-hidden="true" shape-rendering="crispEdges">
  <defs><linearGradient id="sample-${key}" x2="0" y2="1">
  <stop stop-color="#${top}"/><stop offset=".45" stop-color="#${middle}"/>
  <stop offset=".7" stop-color="#${horizon}"/><stop offset="1" stop-color="#${light}"/>
  </linearGradient></defs>
  <path fill="url(#sample-${key})" d="M0 0H36V24H0Z"/>${extra}
  <path fill="#fffaca" d="M4 6h1v1H4zM9 2h1v1H9zM15 9h1v1h-1zM20 3h1v1h-1zM30 11h1v1h-1zM8 9h1v-1h1v1h1v1h-1v1H9v-1H8zM26 4h2v1h-1v3h3v1h-4V8h-1V5h1z"/>
  <path fill="#${far}" d="M0 17h4v-2h3v-2h4v2h3v1h7v-2h6v2h9v8H0Z"/>
  <path fill="#${near}" d="M0 15h5v2h4v2h13v-2h6v-2h3v-2h5v11H0Z"/>
  <path fill="#${base}" d="M0 18h4v1h3v1h7v2h8v-2h6v-1h4v-3h4v8H0Z"/></svg>`;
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
        if ($('stage').getBoundingClientRect().bottom < 0) showSky();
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
  document.title = 'SNFX-Sky · ' + t.title;
  $('lang').value = lang;
  $('close').setAttribute('aria-label', t.close);
  document.querySelectorAll('[data-i]').forEach((el) => (el.textContent = t[el.dataset.i]));
  for (const link of document.querySelectorAll('a[href^="../index.html"]'))
    link.href = '../index.html' + VillageGrowth.link(location.search, lang);

  $('prev').setAttribute('aria-label', t.prev);
  $('forward').setAttribute('aria-label', t.forward);

  $('book').replaceChildren(
    ...Sky.objects.map((o, i) => {
      const btn = document.createElement('button');
      btn.innerHTML = Sky.icon(i) + '<span></span>';
      btn.onclick = () => select(i);
      return btn;
    }),
  );
  choices('view', Object.keys(Sky.views), t.views, skySample);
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
  const newly = Sky.objects.findIndex((o) => o.need === state.total);
  if (newly >= 0) selected = newly;
  draw();
};
$('empty').onclick = () => {
  state.page = 0;
  state.total = 0;
  selected = 4;
  draw();
};
$('reset').onclick = () => {
  pending?.abort();
  pending = null;
  problem = -1;
  selected = 0;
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
    const data = await Sky.lookup(login, job.signal);
    if (pending !== job) return;
    state.page = 0;
    selected = 0;
    state.total = data.total;
    state.repos = data.repos;
    user = data.user;
    $('login').value = user;
    showSky();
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
  saved = { svg: Sky.scene(state), updater: user ? Sky.updater(user, state) : null };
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
$('svg').onclick = () => download($('preview').src, 'snfx-sky.svg');
$('zip').onclick = () => {
  const blob = petZip({
    'snfx-sky.svg': saved.svg,
    ...(saved.updater ? { 'update.cjs': saved.updater } : {}),
    'snippet.md': $('snippet').value + '\n',
    'INSTALL.txt': t.paste + '\n' + $('explain').textContent + '\n',
    LICENSE: license,
  });
  const url = URL.createObjectURL(blob);
  download(url, 'SNFX-Sky.zip');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
const village = VillageGrowth.entry('sky');
if (village) {
  user = village.user;
  $('login').value = user;
  state.total = village.total;
  state.repos = village.repos;
}
outing = VillageOuting.mount('sky', village, () => ({ lang, user, total: state.total }));
ui();
