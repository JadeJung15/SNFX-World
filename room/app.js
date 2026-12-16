'use strict';
const $ = (id) => document.getElementById(id);
const labels = {
  ko: {
    back: '← 월드',
    title: '우리 집 픽셀 방',
    intro: '창밖 날씨를 바꾸고, 좋아하는 친구와 하루를 보내세요.',
    reset: '처음으로',
    pals: '함께할 친구',
    task: '지금은 뭐 할까?',
    theme: '방 색깔',
    clock: '창밖 시간',
    weather: '날씨',
    user: 'GitHub 아이디',
    load: '불러오기',
    loading: '불러오는 중…',
    export: 'README에 담기',
    snapshot:
      '선택한 장면과 소품을 저장해요. 시간과 커밋 수는 저장 시점에 고정되고 음악은 체험 화면에서만 들려요.',
    saveSvg: 'SVG 저장',
    saveZip: 'ZIP 받기',
    paste: 'snfx-room.svg를 README.md 옆에 두고 아래 한 줄을 추가하세요.',
    play: '음악 듣기',
    stop: '음악 끄기',
    pause: '움직임 멈춤',
    resume: '움직임 켜기',
    close: '닫기',
    names: ['보리', '나비', '모찌', '두부'],
    actions: ['코딩', '낮잠', '음악'],
    themes: ['라벤더', '핑크', '민트', '다크'],
    times: ['현재', '새벽', '낮', '노을', '밤'],
    weathers: ['맑음', '비', '눈'],
    gifts: ['화분', '책', '딸기 액자', '쿠션', '책장', '하트 액자'],
    demo: '체험 중',
    count: (n) => '공개 커밋 ' + n + '개',
    tip: '예시 커밋 24개로 꾸민 방이에요. 아이디를 불러오면 내 공개 커밋 수로 바뀌어요.',
    loaded: '공개 커밋 수에 맞춰 방을 꾸몄어요.',
    errors: [
      'GitHub 아이디를 확인해 주세요.',
      'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      '불러오지 못해 지금 방을 유지했어요. 연결을 확인해 주세요.',
      '이 브라우저에서 음악을 재생할 수 없어요.',
    ],
  },
  en: {
    back: '← World',
    title: 'My pixel room',
    intro: 'Pick a pal and a view from your window.',
    reset: 'Reset',
    pals: 'Roommate',
    task: 'Activity',
    theme: 'Room color',
    clock: 'Time of day',
    weather: 'Weather',
    user: 'GitHub username',
    load: 'Load',
    loading: 'Loading…',
    export: 'Add to README',
    snapshot: 'The SVG keeps the scene, items and time you chose. Music plays only in this editor.',
    saveSvg: 'Save SVG',
    saveZip: 'Get ZIP',
    paste: 'Put snfx-room.svg next to README.md and paste this line.',
    play: 'Play music',
    stop: 'Stop music',
    pause: 'Pause motion',
    resume: 'Resume motion',
    close: 'Close',
    names: ['Bori', 'Nabi', 'Mochi', 'Dubu'],
    actions: ['Code', 'Nap', 'Music'],
    themes: ['Lilac', 'Pink', 'Mint', 'Dark'],
    times: ['Live', 'Dawn', 'Day', 'Dusk', 'Night'],
    weathers: ['Clear', 'Rain', 'Snow'],
    gifts: ['Plant', 'Books', 'Berry art', 'Pillow', 'Shelf', 'Heart art'],
    demo: 'Demo',
    count: (n) => n + ' public commit' + (n === 1 ? '' : 's'),
    tip: 'Sample room with 24 commits. Load your username to furnish it with your public commits.',
    loaded: 'Furnished with your public commits.',
    errors: [
      'Check your GitHub username.',
      'GitHub rate limit reached. Try again later.',
      'Could not load. Your room is unchanged.',
      'Audio unavailable in this browser.',
    ],
  },
  ja: {
    back: '← 広場',
    title: 'ドット絵のお部屋',
    intro: '好きな仲間と窓の外の景色を選ぼう。',
    reset: 'リセット',
    pals: '仲間',
    task: '何をする？',
    theme: 'お部屋の色',
    clock: '時間帯',
    weather: '天気',
    user: 'GitHub ユーザー名',
    load: '読込',
    loading: '読込中…',
    export: 'README に追加',
    snapshot: '選んだ時間帯と家具は保存時の状態です。音楽はこの画面だけで流れます。',
    saveSvg: 'SVG を保存',
    saveZip: 'ZIP を保存',
    paste: 'snfx-room.svg を README.md と同じ場所に置き、この一行を追加してください。',
    play: '音楽を聴く',
    stop: '音楽を止める',
    pause: '動きを止める',
    resume: '動かす',
    close: '閉じる',
    names: ['ボリ', 'ナビ', 'モチ', 'ドゥブ'],
    actions: ['コード', 'お昼寝', '音楽'],
    themes: ['ライラック', 'ピンク', 'ミント', 'ダーク'],
    times: ['現在', '早朝', '昼', '夕方', '夜'],
    weathers: ['晴れ', '雨', '雪'],
    gifts: ['植木鉢', '本', 'いちご', 'クッション', '本棚', 'ハート'],
    demo: 'デモ',
    count: (n) => '公開コミット ' + n + ' 件',
    tip: 'デモは24件。ユーザー名を読み込んで自分の部屋を飾ろう。',
    loaded: '公開コミットで部屋を飾りました。',
    errors: [
      'ユーザー名を確認してください。',
      '時間を置いてお試しください。',
      '読込に失敗しました。部屋はそのままです。',
      '音楽を再生できません。',
    ],
  },
};
const q = new URLSearchParams(location.search);
const initial = q.get('lang') || navigator.language.slice(0, 2);
let lang = Object.hasOwn(labels, initial) ? initial : 'en',
  t = labels[lang];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const defaults = () => ({
  pet: 'fox',
  time: 'auto',
  theme: 'lavender',
  weather: 'clear',
  action: 'code',
  total: 24,
  animated: !reduced.matches,
});
let state = defaults(),
  user = '',
  period = '',
  pending,
  problem = -1,
  saved;
if (Pet.buddies.includes(q.get('pet'))) state.pet = q.get('pet');
const symbols = {
  plant: ['....gg..', '..g.gg..', '..ggg...', '....g.g.', '...gggg.', '..ppppp.', '...pos..', '...sss..'],
  books: [
    '...ddd..',
    '..vyyy..',
    '..vvvv..',
    '.pppppp.',
    '.pwwwww.',
    '.ssssss.',
    'gggggg..',
    'gwwwww..',
    'gggggg..',
  ],
  pillow: ['.ssssss.', 'spppppps', 'spwppwps', 'spwwwwps', 'sppwwpps', 'spppppps', '.ssssss.'],
  shelf: ['g.pvv..y', 'gwpvv.oy', 'gwpvv.oy', 'oooooooo', '........', '.vvggyy.', '.vvggyy.', 'oooooooo'],
  code: ['...w...w...', '..w...w.w..', '.w...w...w.', '..w.w...w..', '...w...w...'],
  bed: ['g.......', 'gww.....', 'gwwppppp', 'gggggggg', 'g......g'],
  note: ['...dddd.', '...d..d.', '...d..d.', '...d.dd.', '.ddd.dd.', '.ddd....'],
  sun: ['...y...', '.y...y.', '..ooo..', 'y.oyo.y', '..ooo..', '.y...y.', '...y...'],
  rain: ['..ccc..', '.ccccc.', 'ccccccc', '.......', '.b.b.b.', 'b.b.b..'],
  snow: ['...b...', '.b.b.b.', '..bcb..', 'bbcccbb', '..bcb..', '.b.b.b.', '...b...'],
};
function glyph(key) {
  if (key === 'berry' || key === 'heart')
    return '<svg aria-hidden="true" viewBox="0 0 10 10">' + Pet[key] + '</svg>';
  const rows = symbols[key];
  return (
    '<svg aria-hidden="true" viewBox="0 0 ' +
    rows[0].length +
    ' ' +
    rows.length +
    '" shape-rendering="crispEdges">' +
    Pet.studio.sprite(rows, {
      g: '4aaa84',
      p: 'ff87a3',
      s: 'ca4d79',
      o: 'ed8a48',
      w: '775bc6',
      v: 'c79df8',
      d: '5f49af',
      c: '8acbff',
      b: '4e85ca',
      y: 'ffd255',
    }) +
    '</svg>'
  );
}
function status() {
  $('notice').textContent = pending ? t.loading : problem >= 0 ? t.errors[problem] : user ? t.loaded : t.tip;
  $('notice').classList.toggle('error', problem >= 0);
  for (const id of ['login', 'load', 'export']) $(id).disabled = !!pending;
}
let outing;
function draw() {
  outing?.draw();
  period = Math.floor(Date.now() / 60000);
  $('stage').innerHTML = Room.scene(state);
  $('motion').textContent = state.animated ? t.pause : t.resume;
  $('motion').hidden = reduced.matches;
  $('total').textContent = t.count(state.total);
  $('owner').textContent = user ? '@' + user : t.demo;
  $('gifts').innerHTML = Room.gifts
    .map(
      (n, i) =>
        '<div class="gift' +
        (state.total < n ? ' locked' : '') +
        '">' +
        glyph(['plant', 'books', 'berry', 'pillow', 'shelf', 'heart'][i]) +
        '<span>' +
        t.gifts[i] +
        '</span><small>' +
        (state.total < n ? n + ' XP' : '✓ ' + n + ' XP') +
        '</small></div>',
    )
    .join('');
  status();
}
function pick(id, field, keys, labels, icon) {
  $(id).replaceChildren(
    ...keys.map((k, i) => {
      const el = document.createElement('label'),
        input = document.createElement('input');
      input.type = 'radio';
      input.name = field;
      input.value = k;
      input.checked = state[field] === k;
      input.onchange = () => {
        state[field] = k;
        if (field === 'action' && k !== 'listen') stop();
        if (field === 'action' && k === 'listen' && !audio) $('sound').click();
        draw();
      };
      if (icon) el.innerHTML = icon(k, i);
      el.prepend(input);
      el.append(labels[i]);
      return el;
    }),
  );
}
function ui() {
  t = labels[lang];
  document.documentElement.lang = lang;
  $('lang').value = lang;
  document.title = 'SNFX-Room · ' + t.title;
  document.querySelectorAll('[data-i]').forEach((e) => (e.textContent = t[e.dataset.i]));
  for (const a of document.querySelectorAll('a[href^="../index.html"]')) a.href = '../index.html' + VillageGrowth.link(location.search, lang);
  $('close').setAttribute('aria-label', t.close);
  pick('pets', 'pet', Pet.buddies, t.names, (k) => '<img alt="" src="../pet/assets/' + k + '.svg">');
  pick('actions', 'action', ['code', 'rest', 'listen'], t.actions, (_, i) => glyph(['code', 'bed', 'note'][i]));
  pick(
    'themes',
    'theme',
    Object.keys(Room.themes),
    t.themes,
    (k) => '<i style="background:#' + Room.themes[k][2] + '"></i>',
  );
  pick('times', 'time', ['auto', ...Object.keys(Room.skies)], t.times);
  pick('weather', 'weather', ['clear', 'rain', 'snow'], t.weathers, (_, i) =>
    glyph(['sun', 'rain', 'snow'][i]),
  );
  $('track').textContent = audio ? t.stop : t.play;
  draw();
}
const license =
  'MIT License\n\nCopyright (c) 2026 JadeJung15\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.';
// A short original music-box loop, synthesized only after a user gesture.
let audio, timer;
function stop() {
  clearInterval(timer);
  if (audio) audio.close().catch(() => {});
  audio = null;
  $('track').textContent = t.play;
  $('sound').setAttribute('aria-pressed', 'false');
}
function melody() {
  const ctx = audio;
  const notes = [
    76, 79, 83, 86, 83, 79, 74, 0, 72, 76, 79, 83, 81, 79, 76, 0, 74, 78, 81, 86, 85, 81, 78, 0, 71, 74, 78, 81,
    79, 76, 74, 0,
  ];
  function bell(midi, start, length, gain) {
    const osc = ctx.createOscillator(),
      amp = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + 0.014);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.01);
  }
  let step = 0,
    next = ctx.currentTime + 0.04;
  function schedule() {
    if (ctx !== audio) return;
    if (next < ctx.currentTime) next = ctx.currentTime;
    while (next < ctx.currentTime + 0.65) {
      if (notes[step]) bell(notes[step], next, 0.84, 0.055);
      if (step % 4 === 0) {
        const base = [52, 48, 50, 47][Math.floor(step / 8)];
        bell(base, next, 1.3, 0.065);
        bell(base + 7, next, 1.3, 0.027);
      }
      next += 0.275;
      step = (step + 1) % notes.length;
    }
  }
  schedule();
  timer = setInterval(schedule, 220);
}
$('sound').onclick = async () => {
  if (audio) {
    stop();
    return;
  }
  try {
    const ctx = (audio = new AudioContext());
    await ctx.resume();
    if (ctx !== audio) return;
    if (problem === 3) problem = -1;
    melody();
    state.action = 'listen';
    $('sound').setAttribute('aria-pressed', 'true');
    ui();
  } catch {
    stop();
    problem = 3;
    status();
  }
};
window.addEventListener('pagehide', stop);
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
setInterval(() => {
  if (state.time === 'auto' && period !== Math.floor(Date.now() / 60000)) draw();
}, 10000);
$('reset').onclick = () => {
  pending?.abort();
  pending = null;
  problem = -1;
  stop();
  state = defaults();
  user = '';
  $('login').value = '';
  ui();
};
$('account').onsubmit = async (e) => {
  e.preventDefault();
  if (pending) return;
  const job = (pending = new AbortController()),
    timeout = setTimeout(() => job.abort(), 15000);
  problem = -1;
  status();
  try {
    const data = await Pet.lookup($('login').value, job.signal);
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
};
$('export').onclick = () => {
  saved = Room.scene(state);
  $('preview').src = URL.createObjectURL(new Blob([saved], { type: 'image/svg+xml' }));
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
$('svg').onclick = () => download($('preview').src, 'snfx-room.svg');
$('zip').onclick = () => {
  const blob = petZip({
    'snfx-room.svg': saved,
    'snippet.md': $('snippet').value + '\n',
    'INSTALL.txt': t.paste + '\n' + t.snapshot + '\n',
    LICENSE: license,
  });
  const url = URL.createObjectURL(blob);
  download(url, 'SNFX-Room.zip');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
const village = VillageGrowth.entry('room');
if (village) {
  user = village.user;
  $('login').value = user;
  state.total = village.total;
}
outing = VillageOuting.mount('room', village, () => ({ lang, user, total: state.total }));
ui();
