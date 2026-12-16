'use strict';
const $ = (id) => document.getElementById(id);
const words = {
  ko: {
    title: '나만의 GitHub 프로필 만들기',
    intro: '픽셀 친구를 고르고, 공개 저장소를 작은 마을로 꾸며 보세요.',
    guide: '사용법',
    shuffle: '랜덤 꾸미기',
    reset: '초기화',
    account: 'GitHub 아이디',
    load: '불러오기',
    sample: '예시 데이터입니다. 아이디를 불러오세요.',
    pending: '공개 저장소를 불러오는 중…',
    loaded: '공개 저장소를 불러왔어요.',
    changed: '아이디를 불러와야 내 정보가 반영됩니다.',
    pet: '픽셀 친구',
    pets: ['여우', '고양이', '토끼', '강아지'],
    season: '배경',
    seasons: ['봄', '여름', '가을', '겨울'],
    auto: '계절 자동',
    accent: '포인트 색상',
    accents: ['보라', '분홍', '주황', '민트', '파랑', '남색'],
    motion: '움직임',
    badges: '성장 배지',
    village: '저장소 마을',
    preview: '실시간 미리보기',
    light: '밝은 배경',
    dark: '어두운 배경',
    projects: '저장소 마을',
    samples: '예시',
    repos: '개 프로젝트',
    none: '표시할 공개 원본 저장소가 없어요.',
    about: '레벨 기준',
    download: 'ZIP 다운로드',
    copy: 'README 복사',
    see: '코드 보기',
    hide: '코드 접기',
    tip: '먼저 ZIP의 fox 폴더를 저장소에 올린 뒤 코드를 붙여 넣으세요.',
    privacy: '로그인 없이 공개 정보만 사용합니다.',
    name: 'GitHub 아이디를 확인하세요. 영문, 숫자, 하이픈만 사용할 수 있어요.',
    network: 'GitHub 연결을 확인하고 다시 시도하세요.',
    limit: 'GitHub 요청 한도에 도달했습니다. 잠시 후 다시 시도하세요.',
    missing: '계정을 찾을 수 없어요. 아이디를 다시 확인하세요.',
    copied: '코드를 복사했습니다.',
    manual: '선택된 코드를 직접 복사하세요.',
    saved: '다운로드를 요청했습니다. 압축을 풀어 INSTALL.txt를 확인하세요.',
    sampleNote: '예시입니다. 내 프로필에는 아이디를 먼저 불러오세요.',
    guideList: [
      'GitHub 아이디를 입력하고 불러오기를 누르세요. 공개 저장소만 읽습니다.',
      '캐릭터와 배경을 고른 뒤 ZIP을 내려받고 압축을 푸세요.',
      '본인 아이디와 같은 이름의 공개 저장소 최상위에 fox 폴더를 올리세요. 기존 동명의 파일은 먼저 확인하세요.',
      'README 복사를 누르고 README.md에 코드를 붙여 넣어 저장하세요. 파일로는 fox-snippet.md에 같은 코드가 있습니다.',
      '업데이트할 때 다시 생성하거나 저장소 루트에서 Node.js 20 이상으로 node fox-update.cjs를 실행하고 변경분을 검토하세요. 자동 계절은 생성 또는 갱신 시점의 북반구 계절입니다.',
    ],
    docs: 'GitHub 프로필 README 안내',
    stats: [
      '최근 푸시한 공개 저장소 최대 100개 중 포크·보관 저장소를 제외합니다. 마을에는 이 중 최신 6개까지 표시합니다.',
      '원본 저장소 1개당 2 XP, 받은 별 1개당 1 XP입니다. 8 XP에서 새싹이, 32 XP에서 왕관이 나타납니다.',
      '배지 조건은 왼쪽부터 저장소 1개, 저장소 3개, 별 1개, 별 10개입니다. 이 도구에서만 쓰는 개인 기록입니다.',
    ],
    score: '획득',
    sampleDownload: '예시 ZIP 다운로드',
    sampleCopy: '예시 코드 복사',
  },
  en: {
    title: 'Build your GitHub profile',
    intro: 'Pick a pixel companion and turn your public repos into a tiny village.',
    guide: 'How to use',
    shuffle: 'Shuffle',
    reset: 'Reset',
    account: 'GitHub username',
    load: 'Load',
    sample: 'Sample data. Load a username to start.',
    pending: 'Loading public repos…',
    loaded: 'Public repositories loaded.',
    changed: 'Load this username to see your data.',
    pet: 'Companion',
    pets: ['Fox', 'Cat', 'Rabbit', 'Puppy'],
    season: 'Backdrop',
    seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
    auto: 'Auto',
    accent: 'Accent color',
    accents: ['Violet', 'Pink', 'Orange', 'Mint', 'Blue', 'Indigo'],
    motion: 'Animation',
    badges: 'Milestone badges',
    village: 'Repo village',
    preview: 'Live preview',
    light: 'Light preview',
    dark: 'Dark preview',
    projects: 'Repo village',
    samples: 'Sample',
    repos: ' projects',
    none: 'No eligible public repositories yet.',
    about: 'Level rules',
    download: 'Download ZIP',
    copy: 'Copy README',
    see: 'Show code',
    hide: 'Hide code',
    tip: 'Upload the fox folder from the ZIP before pasting the code.',
    privacy: 'Public data only. No sign-in.',
    name: 'Check the username. Use letters, digits and single hyphens.',
    network: 'Check your connection to GitHub and try again.',
    limit: 'GitHub rate limit reached. Please try again later.',
    missing: 'No account found. Check the spelling.',
    copied: 'Code copied.',
    manual: 'Copy the selected code manually.',
    saved: 'Download requested. Unzip and read INSTALL.txt.',
    sampleNote: 'Sample only. Load your username for a personal card.',
    guideList: [
      'Load your GitHub username. Only public repositories are read.',
      'Choose a companion and backdrop, then download and unzip the ZIP.',
      'Upload the fox folder to the root of the public repository named after your username. Review any files that already share these names.',
      'Click Copy README and paste into README.md. The same code is in fox-snippet.md.',
      'To refresh, export again or run node fox-update.cjs with Node.js 20+ in your repo root and review changes. Auto picks the northern season when generated or refreshed.',
    ],
    docs: 'GitHub profile README guide',
    stats: [
      'The most recently pushed 100 public repositories are checked. Forks and archived projects are excluded. The village displays up to six of the remaining projects.',
      'Each eligible repo adds 2 XP and each star adds 1 XP. Your companion gets a sprout at 8 XP and a crown at 32 XP.',
      'From left to right the milestones are one repo, three repos, one star and ten stars. These badges are personal to this generator.',
    ],
    score: 'earned',
    sampleDownload: 'Sample ZIP',
    sampleCopy: 'Copy sample',
  },
  ja: {
    title: 'GitHubプロフィールを作ろう',
    intro: 'ピクセルの仲間を選んで、公開リポジトリを小さな村にしましょう。',
    guide: '使い方',
    shuffle: 'おまかせ',
    reset: 'リセット',
    account: 'GitHubユーザー名',
    load: '読み込む',
    sample: 'サンプルです。ユーザー名を読み込んでください。',
    pending: '読み込み中…',
    loaded: '公開リポジトリを読み込みました。',
    changed: '入力したユーザー名を読み込んでください。',
    pet: 'ピクセルの仲間',
    pets: ['キツネ', 'ネコ', 'ウサギ', 'イヌ'],
    season: '背景',
    seasons: ['春', '夏', '秋', '冬'],
    auto: '季節を自動選択',
    accent: 'アクセントカラー',
    accents: ['紫', 'ピンク', 'オレンジ', 'ミント', '青', '藍色'],
    motion: 'アニメーション',
    badges: '成長バッジ',
    village: 'リポジトリの村',
    preview: 'プレビュー',
    light: 'ライト',
    dark: 'ダーク',
    projects: 'リポジトリの村',
    samples: 'サンプル',
    repos: ' 件',
    none: '表示できる公開リポジトリがありません。',
    about: 'レベルの仕組み',
    download: 'ZIPをダウンロード',
    copy: 'READMEをコピー',
    see: 'コードを表示',
    hide: '閉じる',
    tip: '先にZIP内のfoxフォルダーをアップロードしてください。',
    privacy: 'ログイン不要。公開情報のみ使用します。',
    name: '英数字とハイフンでユーザー名を入力してください。',
    network: '接続を確認し、もう一度お試しください。',
    limit: 'GitHubの上限に達しました。後でもう一度お試しください。',
    missing: 'ユーザー名を確認してください。',
    copied: 'コピーしました。',
    manual: '選択したコードを手動でコピーしてください。',
    saved: 'ダウンロードを開始しました。展開後にINSTALL.txtをご確認ください。',
    sampleNote: 'サンプルです。自分のユーザー名で作成してください。',
    guideList: [
      'GitHubのユーザー名を読み込みます。公開リポジトリのみ参照します。',
      '仲間と背景を選び、ZIPをダウンロードして展開します。',
      'ユーザー名と同じ名前の公開リポジトリのルートにfoxフォルダーをアップロードします。既存の同名ファイルに注意してください。',
      'READMEをコピーし、README.mdに貼り付けて保存します。fox-snippet.mdも同じ内容です。',
      '更新するには再生成するか、リポジトリのルートでNode.js 20以上を使ってnode fox-update.cjsを実行し、差分を確認してください。自動選択は生成・更新時の北半球の季節に対応します。',
    ],
    docs: 'GitHubプロフィールREADMEガイド',
    stats: [
      '最近プッシュされた公開リポジトリ最大100件からフォークとアーカイブを除外し、村に最大6件表示します。',
      'リポジトリ1件につき2 XP、スター1個につき1 XPです。8 XPで芽が、32 XPで王冠がつきます。',
      '左からリポジトリ1件、3件、スター1個、10個の順です。このツール独自の記録です。',
    ],
    score: '獲得',
    sampleDownload: 'サンプルZIP',
    sampleCopy: 'サンプルをコピー',
  },
};
const lines = {
  book: 'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
  globe: 'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20',
  down: 'M6 9l6 6 6-6',
  reset: 'M4 11a8 8 0 1 1 2 7M4 4v7h7',
  shuffle: 'M3 6h3c5 0 6 12 11 12h4m-3-3 3 3-3 3M3 18h3c2 0 3-2 4-4m4-5c1-2 2-3 4-3h3m-3-3 3 3-3 3',
  paw: 'M8 8a1.6 2.4 0 1 1 .1 0M16 8a1.6 2.4 0 1 1 .1 0M3 13a1.5 2 0 1 1 .1 0m18 0a1.5 2 0 1 1 .1 0M6 17l3-5q3-3 6 0l3 5q1 5-4 3h-4q-5 2-4-3Z',
  scene: 'M3 4h18v16H3zM3 17l5-6 4 4 4-5 5 6M14 8h.1',
  palette: 'M12 2a10 10 0 1 0 0 20c3 0 0-4 2-6s8 2 8-4A10 10 0 0 0 12 2M7 10h.5m4-4h.5m4 3h.5M7 15h.5',
  home: 'M2 11 12 3l10 8m-17-1v11h5v-7h4v7h5V10',
  code: 'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  info: 'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M12 11v5m0-9h.1',
  sun: 'M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon: 'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
  download: 'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',
  copy: 'M8 8h13v13H8zM16 5V3H3v13h2',
  check: 'm5 12 4 4L19 6',
  x: 'M6 6l12 12M18 6 6 18',
  bulb: 'M9 17c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8H9Zm1 4h4',
  github:
    'M8 21v-3c-5 1-4-2-6-3m14 6v-4q0-1-1-2c4 0 6-2 6-6 0-2-1-3-2-4V2l-4 2a12 12 0 0 0-6 0L5 2v3a6 6 0 0 0-2 4q0 6 6 6-1 1-1 3',
};
function icon(k) {
  return (
    '<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    lines[k] +
    '"/></svg>'
  );
}
const sample = {
  user: 'pixel-fox',
  count: 3,
  stars: 9,
  names: ['fox-studio', 'music-box', 'star-garden'],
};
const defaults = () => ({
  pet: 'fox',
  season: 'spring',
  accent: Fox.accents[0],
  animate: true,
  village: true,
  badges: true,
});
const requestedLanguage = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
let o = defaults(),
  d = sample,
  locale = ['ko', 'en', 'ja'].includes(requestedLanguage) ? requestedLanguage : 'en',
  phase = 'sample',
  pending = null,
  mode = 'light';
const t = (k) => words[locale][k];
const key = () => $('login').value.trim().replace(/^@/, '');
const dirty = () => (d === sample ? Boolean(key()) : key().toLowerCase() !== d.user.toLowerCase());
const sections = ['animate', 'village', 'badges'];
function message(s = '', error = false) {
  $('result').textContent = s;
  $('result').classList.toggle('error', error);
}
function status() {
  $('state').textContent = t(phase);
  const busy = phase === 'pending';
  if (dirty() || busy) showSource(false);
  $('inspect').disabled = busy || dirty();
  $('state').classList.toggle('error', !['loaded', 'pending', 'sample', 'changed'].includes(phase));
  $('load').disabled = busy;
  for (const k of ['zip', 'copy']) $(k).disabled = busy || dirty();
}
function translate() {
  document.documentElement.lang = locale;
  for (const id of ['worldLink', 'worldFoot']) $(id).href = '../index.html' + VillageGrowth.link(location.search, locale);
  $('lang').value = locale;
  for (const el of document.querySelectorAll('[data-t],[data-icon]')) {
    const { icon: k, t: id } = el.dataset;
    el.innerHTML = (k ? icon(k) : '') + (id ? t(id) : k === 'code' ? 'README.md' : '');
    if (el.dataset.mode) el.title = t(el.dataset.mode);
  }
  $('modal').setAttribute('aria-labelledby', 'modalTitle');
  for (const b of document.querySelectorAll('[data-mode]'))
    b.setAttribute('aria-label', t(b.dataset.mode));
  for (const [id, list] of [
    ['pet', Fox.buddies],
    ['season', Fox.seasons],
    ['accent', Fox.accents],
  ]) {
    const parent = $(id);
    parent.replaceChildren();
    list.forEach((v, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset[id] = v;
      const name = t(id + 's')[i];
      b.setAttribute('aria-label', name);
      b.title = name;
      if (id === 'pet') b.innerHTML = Fox.avatar(v) + name;
      if (id === 'season')
        b.innerHTML =
          Fox.scene({ ...o, season: v }, sample, true).replace(
            'viewBox="0 0 400 158"',
            'viewBox="166 0 220 158" preserveAspectRatio="xMidYMid slice"',
          ) + name;
      if (id === 'accent') {
        b.style.setProperty('--swatch', v);
        b.style.backgroundColor = v;
        b.innerHTML = icon('check');
      }
      b.addEventListener('click', () => {
        o[id] = v;
        render();
      });
      if (id !== 'accent') b.querySelector('svg').setAttribute('aria-hidden', 'true');
      parent.append(b);
    });
  }
  render();
}
function render() {
  message();
  status();
  for (const section of sections) $(section).checked = o[section];
  $('auto').checked = o.season === 'auto';
  for (const id of ['pet', 'season', 'accent']) {
    const current = id === 'season' && o.season === 'auto' ? Fox.seasonAt() : o[id];
    for (const b of $(id).children) b.setAttribute('aria-pressed', String(b.dataset[id] === current));
  }
  $('stage').classList.toggle('dark', mode === 'dark');
  for (const b of document.querySelectorAll('[data-mode]'))
    b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
  const { files, text } = Fox.generate(d, o);
  $('source').value =
    d === sample
      ? text.replaceAll('https://github.com/pixel-fox', 'https://github.com/YOUR-USERNAME')
      : text;
  $('view').innerHTML = files['fox/profile.svg'];
  $('town').hidden = !o.village;
  $('houses').replaceChildren();
  $('houses').dataset.count = d.names.length;
  if (o.village) {
    d.names.forEach((name, i) => {
      const a = document.createElement(d === sample ? 'div' : 'a');
      if (d !== sample) {
        a.href = 'https://github.com/' + d.user + '/' + name;
        a.rel = 'noopener noreferrer';
        a.target = '_blank';
      } else a.className = 'sample';
      a.title = name;
      a.setAttribute('aria-label', name);
      a.innerHTML = files['fox/home-' + (i + 1) + '.svg'];
      $('houses').append(a);
    });
    if (!d.names.length) {
      const p = document.createElement('p');
      p.textContent = t('none');
      $('houses').append(p);
    }
  }
  $('meta').textContent = d === sample ? t('samples') : d.names.length + t('repos');
  const p = Fox.progress(d);
  $('report').textContent =
    (d === sample ? t('samples') : '@' + d.user) +
    '   ·   ' +
    p.score +
    ' XP' +
    (o.badges ? '   ·   ' + p.badges.filter(Boolean).length + '/4 ' + t('score') : '');
  $('zip').innerHTML = icon('download') + t(d === sample ? 'sampleDownload' : 'download');
  $('copy').innerHTML = icon('copy') + t(d === sample ? 'sampleCopy' : 'copy');
  showSource(!$('source').hidden);
}
function showSource(open) {
  $('source').hidden = !open;
  $('inspect').textContent = t(open ? 'hide' : 'see');
  $('inspect').setAttribute('aria-expanded', String(open));
}
function cancel() {
  if (pending) pending.abort();
  pending = null;
}
$('account').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  cancel();
  message();
  const name = key();
  if (!Fox.validName(name)) {
    phase = 'name';
    status();
    $('login').focus();
    return;
  }
  const controller = new AbortController();
  pending = controller;
  const timer = setTimeout(() => controller.abort(), 15000);
  phase = 'pending';
  status();
  try {
    const got = await Fox.lookup(name, controller.signal);
    if (pending !== controller) return;
    d = got;
    phase = 'loaded';
    $('login').value = d.user;
    render();
  } catch (e) {
    if (pending !== controller) return;
    phase = ['missing', 'limit', 'name'].includes(e.message) ? e.message : 'network';
  } finally {
    clearTimeout(timer);
    if (pending === controller) {
      pending = null;
      status();
    }
  }
});
$('login').addEventListener('input', () => {
  cancel();
  message();
  phase = dirty() ? 'changed' : d === sample ? 'sample' : 'loaded';
  status();
});
$('lang').addEventListener('change', (e) => {
  locale = e.target.value;
  translate();
});
for (const section of sections)
  $(section).onchange = (e) => {
    o[section] = e.target.checked;
    render();
  };
$('auto').onchange = (e) => {
  o.season = e.target.checked ? 'auto' : Fox.seasonAt();
  render();
};
function choose(arr, old) {
  const choices = arr.filter((x) => x !== old);
  return choices[Math.floor(Math.random() * choices.length)];
}
function modal(type) {
  $('modalTitle').textContent = t(type === 'stats' ? 'about' : 'guide');
  const list = document.createElement(type === 'stats' ? 'ul' : 'ol');
  for (const text of t(type === 'stats' ? 'stats' : 'guideList')) {
    const li = document.createElement('li');
    li.textContent = text;
    list.append(li);
  }
  $('content').replaceChildren(list);
  if (type !== 'stats') {
    const a = document.createElement('a');
    a.href =
      'https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = t('docs');
    $('content').append(a);
  }
  $('modal').showModal();
}
async function copy() {
  const text = $('source').value;
  try {
    await navigator.clipboard.writeText(text);
    message(t('copied') + (d === sample ? ' ' + t('sampleNote') : ''));
  } catch {
    showSource(true);
    $('source').focus();
    $('source').select();
    message(t('manual'));
  }
}
function download() {
  const kit = FoxPack.bundle(d, o, d === sample ? null : window.FOX_SOURCE);
  if (d === sample) {
    kit['fox-snippet.md'] = $('source').value;
    kit['INSTALL.txt'] =
      'SAMPLE · 예시 · サンプル\n' + kit['INSTALL.txt'].replaceAll('pixel-fox', 'YOUR-USERNAME');
  }
  const blob = FoxPack.zip(kit);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fox-' + d.user + '.zip';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  message(t('saved') + (d === sample ? ' ' + t('sampleNote') : ''));
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  if (b.dataset.mode) {
    mode = b.dataset.mode;
    render();
    return;
  }
  switch (b.dataset.action) {
    case 'shuffle':
      o.pet = choose(Fox.buddies, o.pet);
      o.season = choose(Fox.seasons, o.season);
      o.accent = choose(Fox.accents, o.accent);
      render();
      break;
    case 'reset':
      o = defaults();
      mode = 'light';
      showSource(false);
      render();
      break;
    case 'inspect':
      showSource($('source').hidden);
      break;
    case 'help':
    case 'stats':
      modal(b.dataset.action);
      break;
    case 'close':
      $('modal').close();
      break;
    case 'copy':
      copy();
      break;
    case 'zip':
      download();
      break;
  }
});
const village = VillageGrowth.entry('profile');
if (village && !village.user) Object.assign(sample, village);
if (village?.user) {
  d = village;
  phase = 'loaded';
  $('login').value = d.user;
}
translate();
