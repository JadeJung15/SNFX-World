'use strict';
const $ = (id) => document.getElementById(id);
const labels = {
  ko: {
    solo: '펫만',
    set: '프로필 세트',
    seasons: ['봄', '여름', '가을', '겨울'],
    season: '계절',
    landscapes: ['벚꽃 초원', '여름 호수', '단풍 언덕', '눈꽃 숲'],
    needUser: '먼저 GitHub 아이디를 불러오세요.',
    getRepos: '공개 저장소를 불러오는 중이에요…',
    setNote: '펫 레벨과 공개 커밋을 한 배너에 담았어요. 아래 집을 누르면 해당 공개 저장소로 이동해요.',
    setInstall:
      'ZIP 안의 snfx 폴더를 저장소 최상위에 올리고 아래 코드를 README.md에 붙여 넣으세요. 최신 기록은 아이디를 다시 불러온 뒤 세트를 새로 받으면 반영돼요.',

    title: '우리 집 픽셀 친구들',
    intro: '커밋 하나에 딸기 한 알! 함께할 친구를 골라 GitHub 프로필에 데려가세요.',
    guide: '키우는 법',
    night: '달빛 초원',
    pat: '쓰다듬기',
    feed: '간식 주기',
    rest: '재우기',
    wake: '깨우기',
    load: '불러오기',
    github: 'GitHub 아이디',
    scarf: '목도리 색',
    export: 'README에 데려가기',
    reset: '처음으로',
    sample: '체험 중',
    name: '친구 이름',
    choose: '함께할 친구 고르기',
    pets: {
      fox: ['여우', '보리'],
      cat: ['고양이', '나비'],
      rabbit: ['토끼', '모찌'],
      puppy: ['강아지', '두부'],
    },
    pause: '움직임 멈추기',
    resume: '움직임 켜기',
    close: '닫기',
    colors: ['라일락', '딸기', '귤', '민트', '하늘', '남색'],
    moods: ['냠냠', '산책 중', '꿈나라', '기분 최고'],
    count: (n) => '공개 커밋 ' + n + '개',
    tip: '공개 커밋만 가져와요. 로그인은 필요 없어요.',
    loading: '커밋을 세고 있어요…',
    linked: '다시 불러오면 최신 커밋을 반영해요.',
    empty: '첫 공개 커밋을 올리고 다시 불러오면 잠에서 깨요.',
    says: ['딸기다! 냠냠 ♡', '같이 놀자!', '잘 자요… Zzz', '한 번 더! ♡'],
    steps: [
      'GitHub 아이디를 불러오세요. 공개 커밋 1개가 경험치 1점이에요. 커밋이 5개, 15개, 30개가 되면 한 단계씩 자라요.',
      '마지막 커밋 후 24시간은 딸기를 먹고, 그다음 24시간은 산책해요. 이틀 동안 쉬면 이불을 덮어요. 쉬어도 경험치는 깎이지 않아요.',
      '친구를 고르고 이름과 목도리를 바꿔 보세요. 함께 노는 동작은 여기서만 보여요. 저장할 때는 커밋 기록에 맞춰요.',
      'README에 넣은 이미지는 저장한 시점의 모습이에요. 다시 불러와 새 SVG로 교체하거나 ZIP에 담긴 갱신 도구를 사용하세요.',
    ],
    privacy:
      '아이디는 GitHub에만 전송돼요. 프로필 세트에는 공개 저장소 목록도 사용해요. 기본 브랜치의 공개 검색 결과를 사용해요. 새 커밋은 반영까지 시간이 걸릴 수 있어요.',
    docs: 'GitHub 커밋 검색 기준 ↗',
    snapshot: '공개 커밋 기준으로 저장해요. ZIP에는 이미지, Markdown, 갱신 도구가 들어 있어요.',
    demo: '체험용 이미지예요. 내 커밋으로 만들려면 GitHub 아이디를 먼저 불러오세요. 체험용 ZIP에는 갱신 도구가 없어요.',
    install: '저장소 최상위에 snfx-pet.svg를 올리고 아래 코드를 README.md에 붙여 넣으세요.',
    copy: '복사',
    copied: '복사했어요!',
    manual: '선택한 코드를 직접 복사해 주세요.',
    downloaded: '다운로드를 요청했어요.',
    errors: {
      name: 'GitHub 아이디를 확인해 주세요.',
      nickname: '친구 이름을 1~12자로 지어 주세요.',
      limit: 'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      unknown: '찾을 수 없는 아이디예요. 철자를 확인해 주세요.',
      network: '불러오지 못했어요. 연결을 확인하고 다시 시도해 주세요.',
      data: 'GitHub 응답이 불완전해요. 잠시 후 다시 시도해 주세요.',
    },
  },
  en: {
    solo: 'Pet only',
    set: 'Profile set',
    seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
    season: 'Season',
    landscapes: ['Blossom meadow', 'Summer lake', 'Maple hill', 'Snowy woods'],
    needUser: 'Load a GitHub username first.',
    getRepos: 'Loading public repositories…',
    setNote: 'The banner shows pet level and public commits. Each house links to a public repository.',
    setInstall:
      'Copy the snfx folder to the repository root and paste the snippet into README.md. Download a new set to refresh.',

    title: 'My pixel pals',
    intro: 'Pick a pal to grow with your commits and bring it to your GitHub README.',
    guide: 'How to play',
    night: 'Moonlit meadow',
    pat: 'Pet',
    feed: 'Feed',
    rest: 'Tuck in',
    wake: 'Wake up',
    load: 'Load',
    github: 'GitHub username',
    scarf: 'Scarf color',
    export: 'Add to README',
    reset: 'Start over',
    sample: 'Demo',
    name: 'Pet name',
    choose: 'Pick a pet',
    pets: { fox: ['Fox', 'Bori'], cat: ['Cat', 'Nabi'], rabbit: ['Rabbit', 'Mochi'], puppy: ['Puppy', 'Dubu'] },
    pause: 'Pause motion',
    resume: 'Play motion',
    close: 'Close',
    colors: ['Lilac', 'Berry', 'Tangerine', 'Mint', 'Sky', 'Navy'],
    moods: ['Munching', 'Exploring', 'Napping', 'So happy'],
    count: (n) => n + ' public commit' + (n === 1 ? '' : 's'),
    tip: 'Public commits only. No sign-in needed.',
    loading: 'Counting commits…',
    linked: 'Load again to refresh your commits.',
    empty: 'Make your first public commit and reload to wake your pet.',
    says: ['Yum! A berry ♡', 'Let’s play!', 'Sweet dreams…', 'One more! ♡'],
    steps: [
      'Load a GitHub username. Each public commit earns 1 XP. Level up at 5, 15 and 30 commits.',
      'Your pet eats for the first 24 hours after a commit, explores for the next 24 and naps after two days. Time off costs no XP.',
      'Pick a pal, give it a name and choose a scarf. Play here as much as you like. The exported pose reflects your commits.',
      'Your README shows a snapshot. Reload and replace the SVG or use the updater in the ZIP.',
    ],
    privacy:
      'Only GitHub receives your username. Profile sets also use public repositories. Search covers indexed public commits on default branches. New commits may take time to appear.',
    docs: 'About GitHub commit search ↗',
    snapshot: 'The ZIP includes the image, Markdown and an updater. Your saved pose follows your commits.',
    demo: 'This is a demo. Load your username for a personalized card and an updater in the ZIP.',
    install: 'Put snfx-pet.svg at the repository root. Paste this into README.md.',
    copy: 'Copy',
    copied: 'Copied!',
    manual: 'Please copy the selected text.',
    downloaded: 'Download requested.',
    errors: {
      name: 'Check your GitHub username.',
      nickname: 'Give your pet a name of 1–12 characters.',
      limit: 'GitHub rate limit reached. Try again later.',
      unknown: 'Username not found. Check the spelling.',
      network: 'Could not load commits. Check your connection and retry.',
      data: 'GitHub returned partial results. Try again later.',
    },
  },
  ja: {
    solo: 'ペットのみ',
    set: 'プロフィールセット',
    seasons: ['春', '夏', '秋', '冬'],
    season: '季節',
    landscapes: ['桜の草原', '夏の湖', '紅葉の丘', '雪の森'],
    needUser: '先に GitHub ユーザー名を読み込んでください。',
    getRepos: '公開リポジトリを読込中…',
    setNote: 'ペットのレベルと公開コミットを表示します。家を押すと各リポジトリに移動します。',
    setInstall:
      'snfx フォルダーをリポジトリ直下に置き、下のコードを README.md に貼り付けます。更新時は再ダウンロードしてください。',

    title: 'うちのドット絵ペット',
    intro: '好きな子を選んで GitHub のプロフィールに迎えよう。',
    guide: '育て方',
    night: '月夜の草原',
    pat: 'なでる',
    feed: 'おやつ',
    rest: '寝かせる',
    wake: '起こす',
    load: '読込',
    github: 'GitHub ユーザー名',
    scarf: 'マフラーの色',
    export: 'README に追加',
    reset: '最初から',
    sample: 'お試し',
    name: 'ペットの名前',
    choose: 'ペットを選ぶ',
    pets: {
      fox: ['キツネ', 'ボリ'],
      cat: ['ネコ', 'ナビ'],
      rabbit: ['ウサギ', 'モチ'],
      puppy: ['イヌ', 'ドゥブ'],
    },
    pause: '動きを止める',
    resume: '動かす',
    close: '閉じる',
    colors: ['ライラック', 'ベリー', 'みかん', 'ミント', '空色', '紺色'],
    moods: ['もぐもぐ', 'お散歩', 'お昼寝', 'ごきげん'],
    count: (n) => '公開コミット ' + n + ' 件',
    tip: '公開コミットのみ。ログインは不要です。',
    loading: 'コミットを数えています…',
    linked: '再読込で最新のコミットを反映します。',
    empty: '初めての公開コミット後に再読込すると目を覚まします。',
    says: ['いちごだ！♡', '遊ぼう！', 'おやすみ…', 'もう一回！♡'],
    steps: [
      'GitHub のユーザー名を読み込むと、公開コミット 1 件で 1 XP。5、15、30 件でレベルアップします。',
      'コミット後 24 時間はいちごを食べ、次の 24 時間はお散歩。2 日経つと眠ります。休んでも XP は減りません。',
      '好きな子を選んで、名前とマフラーを決めましょう。遊びはこの画面だけ。保存するポーズはコミットで決まります。',
      'README の画像は保存時の姿です。再読込して SVG を差し替えるか、ZIP の更新ツールを使ってください。',
    ],
    privacy:
      'ユーザー名は GitHub にのみ送信します。プロフィールセットでは公開リポジトリも読み込みます。検索対象は既定ブランチの公開コミットです。反映には時間がかかる場合があります。',
    docs: 'GitHub のコミット検索について ↗',
    snapshot: 'ZIP には画像、Markdown、更新ツールが入っています。ポーズはコミットで決まります。',
    demo: '体験版です。ユーザー名を読み込むと自分の画像と更新ツールを保存できます。',
    install: 'snfx-pet.svg をリポジトリ直下に置き、以下を README.md に貼り付けます。',
    copy: 'コピー',
    copied: 'コピーしました！',
    manual: '選択されたコードをコピーしてください。',
    downloaded: 'ダウンロードを開始しました。',
    errors: {
      name: 'ユーザー名を確認してください。',
      nickname: '名前は 1～12 文字で入力してください。',
      limit: 'GitHub の制限に達しました。時間をおいてください。',
      unknown: 'ユーザー名が見つかりません。',
      network: '接続を確認して再試行してください。',
      data: '検索が完了していません。再試行してください。',
    },
  },
};
const paths = {
  book: 'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
  down: 'M5 9l7 7 7-7',
  check: 'M5 12l5 5L20 6',
  edit: 'M4 16L17 3l4 4-13 13-5 1zM14 6l4 4',
  download: 'M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6',
  reset: 'M3 5v6h6M3 11a9 9 0 1 1 2 7',
  x: 'M6 6l12 12M6 18 18 6',
  pause: 'M8 5v14M16 5v14',
  play: 'M6 4v16l13-8z',
  box: 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l9 5',
};
const specials = {
  stars:
    '<path d="M9 2Q9 12 18 13Q10 13 9 23Q8 13 0 13Q9 12 9 2Z" fill="#ffbd48" stroke="#ef8c31" stroke-width=".65"/><path d="M18 0Q18 5 23 5Q18 5 18 10Q18 5 13 5Q18 5 18 0Z" fill="#fa7094"/><circle cx="20" cy="18" r="1.65" fill="#ff9daf"/>',
  moon: '<path d="M15 2a10 10 0 1 0 7 14A10 10 0 0 1 15 2Z" fill="#ffcf69" stroke="#49283f" stroke-width="2"/><path d="M19 3v6m-3-3h6" stroke="#9e62ce" stroke-width="2"/>',
  sun: '<circle cx="12" cy="12" r="5" fill="#ffcf4a" stroke="#c06522" stroke-width="2"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" stroke="#df7628" stroke-width="2"/>',
  github:
    '<path fill="currentColor" d="M12 .7A11.6 11.6 0 0 0 8.3 23.3c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7 0-.7 0-.7 1.2.1 1.9 1.2 1.9 1.2 1 1.9 2.9 1.4 3.5 1.1.1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.3-3.2-.2-.4-.6-1.6.1-3.2 0 0 1-.4 3.3 1.2a11 11 0 0 1 6 0c2.3-1.6 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.5-2.7 5.5-5.4 5.8.5.4.9 1.2.9 2.3v2.9c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7"/>',
};
function icon(key) {
  const tiny = key === 'berry' || key === 'heart';
  const view = key === 'berry' ? '0 0 10 10' : key === 'heart' ? '0 0 8 7' : '0 0 24 24';
  const inner = tiny
    ? Pet[key]
    : specials[key] ||
      '<path d="' +
        paths[key] +
        '" fill="none" stroke="currentColor" stroke-width="' +
        (key === 'pause' ? 4 : 2) +
        '" stroke-linecap="round" stroke-linejoin="round"/>';
  return '<svg aria-hidden="true" viewBox="' + view + '">' + inner + '</svg>';
}

const langKey = new URLSearchParams(window.location.search).get('lang') || navigator.language.slice(0, 2);
let lang = Object.hasOwn(labels, langKey) ? langKey : 'en';
const nicknames = new Map();
const requestedPet = new URLSearchParams(window.location.search).get('pet');
let pet = Pet.buddies.includes(requestedPet) ? requestedPet : 'fox';
const defaultName = () => t.pets[pet][1];
let t = labels[lang],
  color = 0,
  paused = false,
  busy = false;
const demo = () => ({ user: '', total: 19, last: Date.now() });
let data = window.savedPet || window.VillageGrowth?.entry('pet') || demo(),
  pose = '',
  playback,
  pending,
  error = '',
  download = null;
const poses = ['eat', 'play', 'sleep', 'love'];
const seasons = ['spring', 'summer', 'autumn', 'winter'];
const options = () => ({ pet, name: $('name').value, color, lang, season: $('season').value });
const current = () => pose || Pet.mood(data);
const motionMedia = matchMedia('(prefers-reduced-motion: reduce)');
function button(id, text) {
  $(id).title = text;
  $(id).setAttribute('aria-label', text);
}
function motion() {
  $('motion').hidden = motionMedia.matches;
  $('motion').innerHTML = icon(paused ? 'play' : 'pause');
  $('art').classList.toggle('paused', paused);
  button('motion', paused ? t.resume : t.pause);
}
function tell() {
  const saved = data.savedAt
    ? new Date(data.savedAt).toLocaleString(lang, { dateStyle: 'short', timeStyle: 'short' }) +
      ' · ' +
      { ko: '저장한 기록', en: 'Saved data', ja: '保存した記録' }[lang]
    : '';
  const problem = error ? t.errors[error] || t.errors.network : '';
  $('notice').textContent = error
    ? saved
      ? problem + ' · ' + saved
      : problem
    : busy
      ? t.loading
      : saved || (!data.user ? t.tip : !data.total ? t.empty : t.linked);
  $('notice').classList.toggle('error', !!error);
  $('load').disabled = busy;
  $('export').disabled = busy;
  $('username').disabled = busy;
}
function draw() {
  const state = current(),
    night = state === 'sleep';
  const prefs = options();
  try {
    Pet.nickname(prefs.name);
  } catch {
    prefs.name = defaultName();
  }
  $('art').dataset.pet = pet;
  $('art').innerHTML = Pet.scene(data, prefs, state);
  $('place').textContent = night ? t.night : t.landscapes[seasons.indexOf(prefs.season)];
  $('sun').innerHTML = icon(night ? 'moon' : 'sun');
  $('sleepIcon').innerHTML = icon(night ? 'sun' : 'moon');
  $('restLabel').textContent = night ? t.wake : t.rest;
  $('mood').textContent = t.moods[poses.indexOf(state)];
  $('art').dataset.state = state;
  $('say').textContent = pose ? t.says[poses.indexOf(state)] : '';
  motion();
}
function resizeName() {
  const el = $('name');
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = '700 26px Galmuri, sans-serif';
  el.style.width = Math.max(39, ctx.measureText(el.value || defaultName()).width + 5) + 'px';
}
function display() {
  const { level, need, earned } = Pet.progress(data.total);
  $('level').textContent = 'Lv. ' + level;
  $('xp').textContent = earned + ' / ' + need + ' XP';
  $('meter').max = need;
  $('meter').value = earned;
  $('meter').setAttribute('aria-label', $('xp').textContent);
  $('count').textContent = t.count(data.total.toLocaleString(lang));
  $('mode').textContent = data.user ? '@' + data.user : t.sample;
  $('mode').classList.toggle('linked', !!data.user);
  $('mode').title = $('mode').textContent;
  resizeName();
  draw();
  tell();
}
function translate() {
  t = labels[lang];
  const season = $('season').value || 'spring';
  $('season').replaceChildren(...seasons.map((key, i) => new Option(t.seasons[i], key)));
  $('season').value = season;
  $('season').setAttribute('aria-label', t.season);
  document.documentElement.lang = lang;
  if ($('worldLink') && $('worldFoot')) {
    for (const id of ['worldLink','worldFoot']) $(id).href = '../index.html' + VillageGrowth.link(location.search, lang);
  }
  document.title = 'SNFX-Pet · ' + t.title;
  $('lang').value = lang;
  document.querySelectorAll('[data-t]').forEach((el) => (el.textContent = t[el.dataset.t]));
  $('steps').replaceChildren(
    ...t.steps.map((s) => {
      const li = document.createElement('li');
      li.textContent = s;
      return li;
    }),
  );
  $('friends').setAttribute('aria-label', t.choose);
  $('friends').replaceChildren(
    ...Pet.buddies.map((key) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'pet';
      input.value = key;
      input.checked = key === pet;
      input.onchange = () => {
        pet = key;
        $('name').value = nicknames.get(key) ?? defaultName();
        if (error === 'nickname') error = '';
        cancelPlay();
        display();
      };
      const portrait = new Image();
      portrait.alt = '';
      portrait.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(Pet.icon(key));
      const caption = document.createElement('span');
      caption.textContent = t.pets[key][0];
      const badge = document.createElement('i');
      badge.innerHTML = icon('check');
      label.append(input, portrait, caption, badge);
      return label;
    }),
  );
  $('colors').replaceChildren(
    ...Pet.tones.map((tone, i) => {
      const label = document.createElement('label');
      label.style.setProperty('--tone', '#' + tone);
      label.title = t.colors[i];
      label.innerHTML = '<input type="radio" name="tone" value="' + i + '"><i>' + icon('check') + '</i>';
      const input = label.querySelector('input');
      input.setAttribute('aria-label', t.colors[i]);
      input.checked = i === color;
      input.onchange = () => {
        color = i;
        draw();
      };
      return label;
    }),
  );
  for (const [id, txt] of [
    ['help', t.guide],
    ['fox', t.pat],
    ['close', t.close],
    ['name', t.name],
    ['edit', t.name],
  ])
    button(id, txt);
  display();
}
function cancelPlay() {
  clearTimeout(playback);
  pose = '';
}
function play(next) {
  cancelPlay();
  pose = next;
  draw();
  playback = setTimeout(
    () => {
      cancelPlay();
      draw();
    },
    next === 'sleep' ? 6500 : 3100,
  );
}
$('fox').onclick = $('pat').onclick = () => play('love');
$('feed').onclick = () => play('eat');
$('rest').onclick = () => play(current() === 'sleep' ? 'play' : 'sleep');
$('motion').onclick = () => {
  paused = !paused;
  motion();
};
motionMedia.addEventListener('change', motion);
$('lang').onchange = (e) => {
  lang = e.target.value;
  $('name').value = nicknames.get(pet) ?? labels[lang].pets[pet][1];
  translate();
};
$('name').oninput = () => {
  if ($('name').value === defaultName()) nicknames.delete(pet);
  else nicknames.set(pet, $('name').value);
  resizeName();
  if (error === 'nickname') {
    error = '';
    tell();
  }
};
$('name').onchange = draw;
$('account').onsubmit = async (ev) => {
  ev.preventDefault();
  if (busy) return;
  const controller = new AbortController();
  pending = controller;
  busy = true;
  error = '';
  tell();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const fresh = await Pet.lookup($('username').value, controller.signal);
    if (pending !== controller) return;
    data = fresh;
    $('username').value = fresh.user;
    cancelPlay();
    display();
  } catch (err) {
    if (pending === controller) error = err.message;
  } finally {
    clearTimeout(timer);
    if (pending === controller) {
      pending = null;
      busy = false;
      tell();
    }
  }
};
$('season').onchange = draw;
$('reset').onclick = () => {
  $('season').value = 'spring';
  pending?.abort();
  pending = null;
  cancelPlay();
  busy = false;
  data = window.savedPet || demo();
  color = 0;
  error = '';
  paused = false;
  $('username').value = data.user;
  nicknames.clear();
  pet = 'fox';
  $('name').value = defaultName();
  translate();
};
function openDialog(take) {
  $('dialog').classList.toggle('bundle', false);
  $('heading').textContent = take ? t.export : t.guide;
  $('take').hidden = !take;
  $('instructions').hidden = take;
  $('dialog').showModal();
}
$('help').onclick = () => openDialog(false);
$('close').onclick = () => $('dialog').close();
let editionRequest;
function releasePreview() {
  editionRequest?.abort();
  editionRequest = null;
  if (download) download.urls.forEach((url) => URL.revokeObjectURL(url));
  download = null;
  $('village').replaceChildren();
}
$('dialog').onclose = releasePreview;
function previewImage(svg) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  download.urls.push(url);
  return url;
}
function showEdition(kit = null) {
  const set = !!kit;
  $('solo').setAttribute('aria-pressed', String(!set));
  $('set').setAttribute('aria-pressed', String(set));
  $('village').replaceChildren();
  $('village').hidden = !set;
  $('dialog').classList.toggle('bundle', set);
  $('svg').hidden = set;
  $('snapshot').textContent = set ? t.setNote : data.user ? t.snapshot : t.demo;
  $('install').textContent = set ? t.setInstall : t.install;
  $('code').value = set ? kit.text : download.code;
  $('code').rows = set ? 3 : 1;
  $('preview').src = download.url;
  if (set) {
    if (!download.images)
      download.images = Object.fromEntries(Object.entries(kit.files).map(([k, s]) => [k, previewImage(s)]));
    $('preview').src = download.images['snfx/profile.svg'];
    for (const [i, n] of kit.profile.names.entries()) {
      const a = document.createElement('a'),
        img = new Image();
      a.href = 'https://github.com/' + kit.profile.user + '/' + n;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      img.alt = n;
      img.src = download.images['snfx/home-' + (i + 1) + '.svg'];
      a.append(img);
      $('village').append(a);
    }
    $('village').style.gridTemplateColumns =
      'repeat(' + Math.min(3, Math.max(1, kit.profile.names.length)) + ',1fr)';
  }
  $('result').textContent = '';
  download.kit = kit;
}
$('solo').onclick = () => {
  editionRequest?.abort();
  editionRequest = null;
  $('set').disabled = false;
  $('zip').disabled = false;
  showEdition();
};
$('set').onclick = async () => {
  if (!data.user) {
    $('result').textContent = t.needUser;
    return;
  }
  if (download.cached) {
    showEdition(download.cached);
    return;
  }
  const ctrl = new AbortController();
  editionRequest = ctrl;
  $('set').disabled = true;
  $('result').textContent = t.getRepos;
  $('zip').disabled = true;
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const profile = data.profile || (await Pet.lookupProfile(data.user, ctrl.signal));
    if (editionRequest !== ctrl) return;
    download.cached = Pet.profileSet(data, download.prefs, profile, download.now);
    showEdition(download.cached);
  } catch (err) {
    if (editionRequest === ctrl) $('result').textContent = t.errors[err.message] || t.errors.network;
  } finally {
    clearTimeout(timer);
    if (editionRequest === ctrl) {
      editionRequest = null;
      $('set').disabled = false;
      $('zip').disabled = false;
    }
  }
};
$('export').onclick = () => {
  const prefs = options(),
    now = Date.now();
  let svg;
  try {
    svg = Pet.card(data, prefs, now);
  } catch {
    error = 'nickname';
    tell();
    $('name').focus();
    return;
  }
  const code = '![SNFX-Pet](./snfx-pet.svg)';
  download = { urls: [], svg, code, prefs, now };
  download.url = previewImage(svg);
  $('preview').alt = prefs.name;
  $('set').disabled = false;
  $('zip').disabled = false;
  showEdition();
  openDialog(true);
};
function save(url, name) {
  const a = document.createElement('a');
  a.download = name;
  a.href = url;
  document.body.append(a);
  a.click();
  a.remove();
  $('result').textContent = t.downloaded;
}
$('svg').onclick = () => save(download.url, 'snfx-pet.svg');
$('zip').onclick = () => {
  if (download.kit) {
    const kit = download.kit;
    const url = URL.createObjectURL(
      petZip({ ...kit.files, 'snippet.md': kit.text, 'INSTALL.txt': t.setInstall + '\n', LICENSE: license }),
    );
    save(url, 'SNFX-Profile-Pet.zip');
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return;
  }
  const files = {
    'snfx-pet.svg': download.svg,
    'snippet.md': download.code + '\n',
    'INSTALL.txt': t.install + '\n' + t.snapshot + '\n',
  };
  if (data.user) {
    files['update.cjs'] = Pet.updater(data.user, download.prefs);
    files.LICENSE = license;
    files['INSTALL.txt'] +=
      '\nOptional refresh: review update.cjs and run node update.cjs with Node 20+.\nIt reads public GitHub commits and replaces only snfx-pet.svg next to it.\nReview the new image and commit the SVG to your repository.\n';
  } else files['INSTALL.txt'] = t.install + '\n' + t.demo + '\n';
  const url = URL.createObjectURL(petZip(files));
  save(url, 'SNFX-Pet.zip');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('code').value);
    $('result').textContent = t.copied;
  } catch {
    $('code').select();
    $('result').textContent = t.manual;
  }
};
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
$('name').value = defaultName();
$('username').value = data.user;
translate();
document.fonts.ready.then(resizeName);
setInterval(() => {
  if (!pose && current() !== $('art').dataset.state) draw();
}, 60000);

const license =
  'MIT License\n\nCopyright (c) 2026 JadeJung15\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n';
