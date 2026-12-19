'use strict';
(function () {
  const T = Town,
    $ = (id) => document.getElementById(id);
  const places = [
    [
      'Profile',
      '저장소마다 작은 집을 지어 내 마을을 만들어요.',
      'Turn public repositories into a little village.',
      '公開リポジトリを小さな村に。',
    ],
    [
      'Pet',
      '커밋으로 자라는 친구에게 딸기를 주세요.',
      'Feed a strawberry to a pal who grows with commits.',
      'コミットで育つ仲間にいちごをあげよう。',
    ],
    [
      'Room',
      '창밖에 눈을 내리고 보리와 음악을 들어요.',
      'Let it snow outside and spin a record with Bori.',
      '窓の外に雪を降らせて、ボリと音楽を聴こう。',
    ],
    [
      'Garden',
      '커밋으로 꽃을 피우고 놀러 온 친구들을 만나요.',
      'Grow a flower per commit and meet visiting pals.',
      'コミットで花を咲かせ、遊びに来た仲間に会おう。',
    ],
    [
      'Aquarium',
      '커밋마다 찾아온 물고기에게 먹이를 주세요.',
      'A new fish swims in with every commit.',
      'コミットごとにやって来る魚にえさをあげよう。',
    ],
    [
      'Cafe',
      '커밋마다 손님을 맞고 새 레시피를 모아요.',
      'Welcome a guest per commit and collect recipes.',
      'コミットでお客さんを迎え、レシピを集めよう。',
    ],
    [
      'Train',
      '보리와 저장소 역을 여행하며 스탬프를 모아요.',
      'Ride with Bori and collect a stamp at each stop.',
      'ボリとリポジトリの駅を巡り、スタンプを集めよう。',
    ],
    [
      'Sky',
      '천문대에서 내 저장소의 별자리를 찾아요.',
      'Find your repositories in the night sky.',
      '天文台でリポジトリの星座を探そう。',
    ],
    [
      'Farm',
      '친구들과 밭을 돌보고 작물을 수확해요.',
      'Tend the fields and bring in the harvest.',
      '仲間と畑を育てて、作物を収穫しよう。',
    ],
  ];
  const labels = {
    ko: {
      open: '입장하기 ↗',
      peek: '미리보기 ↗',
    },
    en: {
      open: 'Enter ↗',
      peek: 'Preview ↗',
    },
    ja: {
      open: '入る ↗',
      peek: 'プレビュー ↗',
    },
  };
  const text = {
    ko: {
      friends: '함께 걸을 친구',
      names: ['보리', '나비', '모찌', '두부'],
      traits: ['꼬리를 살랑살랑', '발소리도 사뿐사뿐', '귀를 쫑긋, 깡충깡충', '반가우면 꼬리부터!'],
      talk: [
        '카페에서 딸기 케이크 냄새가 나! 같이 갈까?',
        '분수 옆은 내 낮잠 자리야. 물소리가 참 좋지?',
        '정원에 가 봤어? 꽃 사이에 나비가 숨어 있어!',
        '칙칙폭폭! 남쪽 역에 기차가 곧 지나갈 거야!',
      ],
      environment: '계절과 날씨',
      climate: '풍경',
      travel: '빠른 이동',
      quick: '바로 가기',
      settings: '설정',
      atlas: '마을 지도',
      season: '계절',
      time: '시간',
      weather: '날씨',
      seasons: ['봄', '여름', '가을', '겨울'],
      times: ['낮', '노을', '밤'],
      skies: ['맑음', '비', '눈'],
      center: '광장',
      districts: ['분수 광장', '강변 산책로', '별빛 언덕', '꽃길', '동쪽 들판', '기찻길'],
      walk: '걷기',
      run: '달리기',
      hello: '인사하기',
      enter: '입장하기',
      close: '닫기',
      hint: '방향키나 WASD로 이동해요. 건물을 누르면 입구까지 걸어가요.',
      touch: '조이스틱을 밀거나 가고 싶은 곳을 톡 눌러요.',
      walkTip: '장소를 누르면 입구까지 걸어가요.',
      music: '배경음악',
      effects: '효과음',
      on: '켜짐',
      off: '꺼짐',
      control: '이동 조이스틱',
      help: '방향키 또는 WASD로 이동 · Shift로 달리기\nE 또는 스페이스로 입장·인사 · M으로 지도 열기\n길을 누르면 그곳까지 걸어가요. 바로 가기에서 체험 화면을 바로 열 수 있어요.',
      local: '저장 공간을 사용할 수 없어요. 현재 탭에서만 즐겨 주세요.',
    },
    en: {
      friends: 'Choose a companion',
      names: ['Bori', 'Nabi', 'Mochi', 'Dubu'],
      traits: ['Swishes a fluffy tail', 'Quiet little paws', 'Long ears, big hops', 'Always wagging'],
      talk: [
        'I smell strawberry cake at the café. Shall we go?',
        'I nap by the fountain. Listen to the water!',
        'Have you seen the butterflies in the garden?',
        'Choo choo! The train runs past the station down south.',
      ],
      environment: 'Season and weather',
      climate: 'Scenery',
      travel: 'Quick travel',
      quick: 'Travel',
      settings: 'Settings',
      atlas: 'Village map',
      season: 'Season',
      time: 'Time',
      weather: 'Weather',
      seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
      times: ['Day', 'Sunset', 'Night'],
      skies: ['Clear', 'Rain', 'Snow'],
      center: 'Plaza',
      districts: ['Fountain plaza', 'Riverside', 'Star hill', 'Flower path', 'East fields', 'Railway'],
      walk: 'Walk',
      run: 'Run',
      hello: 'Say hello',
      enter: 'Enter',
      close: 'Close',
      hint: 'Use arrows or WASD to move. Click a building to walk there.',
      touch: 'Move the stick or tap where you want to go.',
      walkTip: 'Pick a place to walk to its door.',
      music: 'Music',
      effects: 'Sound effects',
      on: 'On',
      off: 'Off',
      control: 'Movement joystick',
      help: 'Arrows or WASD to walk · Shift to run\nE or Space to enter or greet · M for the map\nClick a path to walk there. Travel opens any destination directly.',
      local: 'Storage unavailable. Progress lasts for this tab only.',
    },
    ja: {
      friends: '一緒に歩く仲間',
      names: ['ボリ', 'ナビ', 'モチ', 'ドゥブ'],
      traits: ['しっぽをゆらゆら', '足音もそっと', '耳を立ててぴょんぴょん', 'うれしいとしっぽが踊る'],
      talk: [
        'カフェからいちごケーキの香り！一緒に行こう。',
        '噴水のそばはお昼寝の特等席。いい音でしょう？',
        '庭の花にちょうちょが隠れているよ！',
        'ぽっぽー！南の駅に汽車が来るよ！',
      ],
      environment: '季節と天気',
      climate: '風景',
      travel: 'すぐに移動',
      quick: '移動',
      settings: '設定',
      atlas: '村の地図',
      season: '季節',
      time: '時間帯',
      weather: '天気',
      seasons: ['春', '夏', '秋', '冬'],
      times: ['昼', '夕焼け', '夜'],
      skies: ['晴れ', '雨', '雪'],
      center: '広場',
      districts: ['噴水広場', '川沿い', '星の丘', '花の小道', '東の畑', '線路'],
      walk: '歩く',
      run: '走る',
      hello: 'あいさつ',
      enter: '入る',
      close: '閉じる',
      hint: '矢印キーやWASDで移動。建物を押すと入口まで歩きます。',
      touch: 'スティックを動かすか行きたい場所をタップしてね。',
      walkTip: '行き先を押すと入口まで歩きます。',
      music: 'BGM',
      effects: '効果音',
      on: 'オン',
      off: 'オフ',
      control: '移動スティック',
      help: '矢印キーまたはWASDで移動 · Shiftで走る\nEかスペースで入る・あいさつ · Mで地図\n道を押すとそこまで歩きます。移動メニューから直接入ることもできます。',
      local: '保存できません。このタブの間だけ遊べます。',
    },
  };
  const paint = {
    '#': '4b3044',
    w: 'fff9e6',
    y: 'ffca3e',
    o: 'ed853d',
    p: 'ff82a5',
    r: 'd83b5f',
    g: '6bc75c',
    d: '378265',
    b: '51bde8',
    v: '7853b9',
    l: 'c8b7ec',
    t: '92eaf7',
    s: '9490bb',
  };
  const shapes = {
    run: '..###....... .#yoy#...... #wwow#...... .#yww##..... ..#owww####. ..#ywwwwyyy# .#oyryyyyyy# #yrrrrr####. #wwwwwwwww#. .##########.',
    map: '.###...###... #ggy###ggg##. #ggyy##ggggg# #ygyy##bbbgg# #ygyb##bbbyg# #ybbg##gyyyg# #bbgg##yyygg# #byyy##bgggg# #ggyg##bgggg# ###gg##bgg### ...######....',
    gear: '....####.... ..###ll###.. .#llssssll#. #lls####sll# .#s#wwww#s#. #ls#wyyw#sl# #ls#wyyw#sl# .#s#wwww#s#. #lls####sll# .#llssssll#. ..###ll###.. ....####....',
    day: '.....y..... .y...y...y. ...#####... ..#wyyyo#.. ..#yyyyo#.. yy#yyyyo#yy ..#yyyoo#.. ..#yoooo#.. ...#####... .y...y...y. .....y.....',
    night:
      '....###.... ..##y#..... .#yy#...y.. .#yo#..yyy. #wyo#...y.. #yyo#...... #yyyo##...# .#yyooo###o# .#yyyyoooo# ..##yyyy##. ....####...',
    sunset: '....p...... ..#####.... .#wyyyyo#.. #yyyyoooo#. ########### .ppppppppp. ..ooooooo.. ....rrr....',
    rain: '...####.... ..#tttt#... .#tttttt##. #wwttttttt# #ttttbbbbb# .#########. ...b...b... ..b..b..b.. ....b..b...',
    snow: '....bb.... .b..bb..b. ..bbbbbb.. ...bwwb... bbbwwwwbbb bbbwwwwbbb ...bwwb... ..bbbbbb.. .b..bb..b. ....bb....',
    spring:
      '....###.... ...#ppp#... .###ppp###. #ppppppppp# #pppyyyppp# #pppywyppp# .#ppyyypp#. ..#ppppp#.. ..#pp#pp#.. ...##.##...',
    summer:
      '......####. ....##ggg#. ..##gyggg#. .#gggggdg#. #gyggddgg#. #ggddggdd#. .#ddgdd##.. ..#dd##.... .#d##...... ##.........',
    autumn:
      '.....#..... ....#o#.... .#..#y#..#. #o##oyo##o# #oyoyyyoyo# .#oooyooo#. ..#rooor#.. ..###o###.. .....#..... .....#.....',
  };
  function icon(id) {
    const rows = shapes[id === 'clear' ? 'day' : id === 'winter' ? 'snow' : id].split(' ');
    return (
      '<svg viewBox="0 0 14 14" aria-hidden="true" shape-rendering="crispEdges">' +
      Pet.studio.at(
        Pet.studio.sprite(rows, paint),
        Math.floor((14 - rows[0].length) / 2),
        Math.floor((14 - rows.length) / 2),
      ) +
      '</svg>'
    );
  }

  const canvas = $('play'),
    panel = $('panel'),
    art = VillageArt.makeRenderer(canvas),
    mini = $('radar').getContext('2d');
  const visit = VillageGrowth.context(location.search);
  const storeKey = visit.guest ? 'snfx-world:2.1:visit:walk:' + visit.user.toLowerCase() : 'snfx-world:v2',
    returnKey = storeKey + ':return';
  let durable = true,
    stored = {},
    lastVisit;
  try {
    stored = JSON.parse((visit.guest ? sessionStorage : localStorage).getItem(storeKey)) || {};
  } catch {
    durable = false;
  }
  try {
    lastVisit = JSON.parse(sessionStorage.getItem(returnKey));
    sessionStorage.removeItem(returnKey);
  } catch {}
  const saved = { ...stored, ...lastVisit };
  const state = T.restore(saved);
  // Keep the owner's old season preference distinct from a temporary festival visit.
  const preference = saved.manualSeason ?? saved.season;
  state.manualSeason = visit.guest || !T.seasons.includes(preference) ? '' : preference;
  const requested = new URLSearchParams(location.search).get('lang');
  state.lang = [requested, stored.lang, navigator.language.slice(0, 2), 'en'].find((x) =>
    Object.hasOwn(text, x),
  );
  let t = text[state.lang];
  const player = T.actor(state.id, state),
    cam = { x: 0, y: 0 },
    sound = VillageSound.create(state);
  const mobile = matchMedia('(pointer:coarse),(max-width:860px)'),
    reduce = matchMedia('(prefers-reduced-motion:reduce)');
  let touchId = null,
    stickX = 0,
    stickY = 0,
    npcs = [],
    near = null,
    talking = null,
    follow = null,
    ready = false;
  let timer = 0,
    previous = 0,
    miniTime = -1,
    foot = 0,
    savedAt = 0,
    idle = 0,
    frames = 0,
    frameStart = 0,
    fps = 0,
    dirty = false;
  const keys = new Set();
  const snapshot = () => ({
    ...T.restore({ ...state, x: player.x, y: player.y }),
    manualSeason: state.manualSeason,
  });
  function save() {
    try {
      (visit.guest ? sessionStorage : localStorage).setItem(storeKey, JSON.stringify(snapshot()));
    } catch {
      durable = false;
    }
    dirty = false;
    savedAt = timer;
  }
  function departure() {
    stop();
    save();
    try {
      sessionStorage.setItem(returnKey, JSON.stringify(snapshot()));
    } catch {}
  }
  function href(a, id = studio.companion()) {
    const withFriend = id && VillageLife.stops.includes(a.key) ? '&with=' + id : '';
    return a.key + '/index.html?lang=' + state.lang + withFriend + book.tail();
  }
  function cards() {
    const lang = state.lang,
      t = labels[lang],
      index = ['ko', 'en', 'ja'].indexOf(lang) + 1;
    $('active').replaceChildren();
    places.forEach((spec) => {
      const key = spec[0].toLowerCase(),
        status = key === 'room' ? 'peek' : 'open';
      const el = document.createElement('a');
      el.href = href({ key });
      el.onclick = (ev) => {
        if (!book.canEnter()) {
          ev.preventDefault();
          show('book');
          return;
        }
        if (!ev.ctrlKey && !ev.metaKey && !ev.shiftKey) departure();
      };
      el.className = 'destination';
      el.innerHTML =
        '<img src="art/' +
        key +
        '.svg' +
        (key === 'garden'
          ? '?v=77184b3'
          : ['aquarium', 'cafe', 'train', 'sky', 'farm'].includes(key)
            ? '?v=' + key
            : '') +
        '" loading="lazy" alt=""><div class="place"><div class="line"><h3>SNFX-' +
        spec[0] +
        '</h3><span class="tag ' +
        status +
        '">' +
        t[status] +
        '</span></div><p>' +
        spec[index] +
        '</p></div>';
      $('active').append(el);
    });
  }

  function tool(id, svg, title) {
    const b = $(id);
    b.querySelector('i').innerHTML = icon(svg);
    b.querySelector('span').textContent = title;
    b.setAttribute('aria-label', title);
  }
  function nameOf(id) {
    return id === 'courier' ? book.guestName() : t.names[T.friends.indexOf(id)];
  }
  function headsUp() {
    $('face').innerHTML = Pet.icon(player.id);
    $('name').textContent = nameOf(player.id);
    $('choose').setAttribute('aria-label', t.friends + ' · ' + nameOf(player.id));
    $('mini').setAttribute('aria-label', t.atlas);
    $('joystick').setAttribute('aria-label', t.control);
    tool('run', 'run', state.run ? t.walk : t.run);
    $('run').setAttribute('aria-pressed', String(state.run));
    tool('gear', 'gear', t.settings);
    tool('quick', 'map', t.quick);
    tool('climate', state.weather === 'clear' ? state.time : state.weather, t.climate);
    $('hint').textContent = mobile.matches ? t.touch : t.hint;
    $('close').setAttribute('aria-label', t.close);
    $('lang').value = state.lang;
    $('musicLabel').textContent = t.music;
    $('fxLabel').textContent = t.effects;
    $('help').textContent = t.help + (durable ? '' : '\n' + t.local);
    for (const id of ['music', 'effects']) {
      $(id).textContent = state[id] ? t.on : t.off;
      $(id).setAttribute('aria-pressed', String(state[id]));
    }
    document.documentElement.lang = state.lang;
    if (panel.open) $('panelTitle').textContent = t[panel.dataset.view];
    if (panel.open && panel.dataset.view === 'settings') refreshFPS();
    book.heads();
    studio.notice();
    living.notice();
    trips.notice();
    explore.notice();
    parish.notice();
    city.notice();
    square.notice();
    near = null;
    refreshNear();
    updateRadar();
  }
  function button(title, fn, selected) {
    const b = document.createElement('button');
    b.textContent = title;
    b.onclick = fn;
    if (selected !== undefined) b.setAttribute('aria-pressed', String(selected));
    return b;
  }
  function climate() {
    $('filters').replaceChildren();
    for (const [id, values, words] of [
      ['season', T.seasons, t.seasons],
      ['time', T.times, t.times],
      ['weather', T.skies, t.skies],
    ]) {
      const f = document.createElement('fieldset'),
        label = document.createElement('legend');
      label.textContent = t[id];
      f.append(label);
      values.forEach((key, i) => {
        const b = button(
          words[i],
          () => {
            state[id] = key;
            fair.climate(id);
            for (const choice of f.querySelectorAll('button'))
              choice.setAttribute('aria-pressed', String(choice === b));
            save();
            sound.sound('tap');
            redraw();
            headsUp();
          },
          state[id] === key,
        );
        b.innerHTML = icon(key) + words[i];
        f.append(b);
      });
      $('filters').append(f);
    }
  }
  function stop() {
    stopManual();
    player.path = [];
    player.moving = false;
    follow = null;
  }
  function dismiss() {
    panel.close();
    canvas.focus({ preventScroll: true });
    previous = 0;
  }
  function refreshFPS() {
    $('fps').textContent = (fps ? fps + ' FPS' : '…') + trips.performanceLabel() + explore.performanceLabel();
  }
  function show(view) {
    stop();
    $('hint').hidden = true;
    panel.dataset.view = view;
    $('panelTitle').textContent = view === 'book' ? book.title() : t[view];
    if (view === 'book') book.open();
    if (view === 'studio') studio.render();
    if (view === 'parish') parish.render();
    if (view === 'social') {
      $('panelTitle').textContent = square.label();
      square.render();
    } else square.close();
    if (view === 'city') city.render();
    else city.close();
    if (view !== 'living') living.close();
    if (view !== 'explore') explore.close();
    else explore.render();
    if (view !== 'trips') trips.close();
    if (view === 'trips') trips.render();
    if (view === 'living') living.render();
    if (view === 'gazette') fair.render();
    for (const s of panel.querySelectorAll('section')) s.hidden = s.id !== view;
    if (view === 'friends') {
      $('choices').replaceChildren(
        ...T.friends.map((id, i) => {
          const b = button(
            '',
            () => {
              if (player.id !== id) {
                const other = npcs.find((n) => n.id === id);
                other.id = player.id;
                player.id = state.id = id;
                player.dir = 'down';
                talking = null;
                $('speech').hidden = true;
                save();
                headsUp();
                sound.sound('greet');
              }
              dismiss();
            },
            id === state.id,
          );
          b.innerHTML = Pet.icon(id) + t.names[i] + '<small>' + t.traits[i] + '</small>';
          return b;
        }),
      );
    }
    if (view === 'travel') cards();
    if (view === 'environment') climate();
    if (view === 'settings') refreshFPS();
    if (view === 'atlas') {
      art.map($('plan').getContext('2d'), null, studio.decorations(), false, parish.all());
      art.map($('plan27').getContext('2d'), null, [], true, parish.all());
      parish.atlas();
      $('position').hidden = player.x >= T.west;
      $('position27').hidden = player.x < T.west;
      $('position27').style.left = (100 * (player.x - T.west)) / T.west + '%';
      $('position27').style.top = (100 * player.y) / T.H + '%';
      $('position').style.left = (100 * player.x) / T.west + '%';
      $('position').style.top = (100 * player.y) / T.H + '%';
      $('coords').textContent = round(player.x) + ' · ' + round(player.y);
      $('walkTip').textContent = t.walkTip;
      $('trailPins').replaceChildren(
        button(city.label(), () => city.open()),
        ...T.piers.map((a) =>
          button(explore.label(a.exp), () => {
            dismiss();
            go(a.door);
          }),
        ),
        ...T.trails.map((a, j) =>
          button(living.label(6 + j), () => {
            dismiss();
            go(a.door);
          }),
        ),
      );
      $('pins').replaceChildren(
        ...[...T.places, ...T.street, { name: t.center, door: T.home, x: 576, y: 398 }].map((a) => {
          const b = button(a.shop !== undefined ? living.label(a.shop) : a.name, () => {
            dismiss();
            go(a.door);
          });
          b.style.left = (100 * a.x) / T.west + '%';
          b.style.top = (100 * (a.y - 54)) / T.H + '%';
          if (T.entrance(player) === a) b.setAttribute('aria-current', 'location');
          return b;
        }),
      );
    }
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    sound.sound('tap');
  }
  for (const b of document.querySelectorAll('[data-panel]'))
    b.onclick = () =>
      b.id === 'almanac' ? fair.open() : b.id === 'atelier' ? studio.open() : show(b.dataset.panel);
  $('close').onclick = dismiss;
  panel.onclose = () => {
    square.close();
    city.close();
    explore.close();
    trips.close();
    living.close();
    previous = 0;
    stopManual();
    canvas.focus({ preventScroll: true });
  };
  panel.onclick = (e) => {
    if (e.target === panel) {
      const r = panel.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
    }
  };
  $('lang').onchange = () => {
    state.lang = $('lang').value;
    t = text[state.lang];
    save();
    headsUp();
    talking = null;
    $('speech').hidden = true;
    try {
      const u = new URL(location.href);
      u.searchParams.set('lang', state.lang);
      history.replaceState(null, '', u);
    } catch {}
  };
  $('run').onclick = () => {
    state.run = !state.run;
    save();
    headsUp();
    sound.sound('tap');
    canvas.focus({ preventScroll: true });
  };
  for (const id of ['effects', 'music'])
    $(id).onclick = () => {
      state[id] = !state[id];
      sound.wake();
      sound.levels();
      sound.sound('tap');
      save();
      headsUp();
    };
  function district() {
    const a = T.entrance(player);
    if (a?.exp) return explore.label(a.exp);
    if (a?.shop !== undefined) return living.label(a.shop);
    if (a) return a.name;
    if (player.x >= T.west) return parish.areaName(Commons.area(player));
    if (player.x > 1152) return living.label(-1);
    const { x, y } = player;
    return t.districts[
      y > 694
        ? 5
        : x >= 739 && x < 846
          ? 1
          : y < 221 && x < 348
            ? 2
            : x < 497 && y >= 490
              ? 3
              : x > 839
                ? 4
                : 0
    ];
  }
  function updateRadar() {
    miniTime = timer;
    if (ready) {
      art.map(mini, player, studio.decorations(), player.x >= T.west, parish.all());
      // The camera stops at the edge of the village. Keep the player visible under corner controls.
      const scale = canvas.clientWidth / canvas.width;
      const x = (player.x - cam.x) * scale,
        y = (player.y - cam.y - 21) * scale;
      for (const id of [
        'choose',
        'mini',
        'steer',
        'tools',
        'arrival',
        'myWorld',
        'atelier',
        'almanac',
        'hearth',
        'ramble',
        'expedition',
        'neighbors',
        'buildCity',
        'meet',
      ]) {
        const control = $(id);
        if (control.hidden) continue;
        const r = control.getBoundingClientRect();
        control.classList.toggle(
          'over-player',
          x > r.left - 12 * scale &&
            x < r.right + 12 * scale &&
            y > r.top - 15 * scale &&
            y < r.bottom + 15 * scale,
        );
      }
    }
    const zone = district();
    if ($('zone').textContent !== zone) $('zone').textContent = zone;
  }
  function refreshNear() {
    const entrance = T.entrance(player);
    const next =
      (entrance?.shop >= 6 ? null : entrance) ||
      fair.nearby() ||
      entrance ||
      city.near() ||
      parish.near() ||
      npcs.find((n) => T.distance(player, n) < 55 && T.clear(player, n));
    if (next === near) return;
    near = next;
    $('arrival').hidden = !near;
    $('bond').hidden = !near || !!near.door || near.neighbor !== undefined || near.event || visit.guest;
    $('bond').textContent =
      near?.id === 'courier'
        ? VillageOuting.word('편지|Mail|手紙', state.lang)
        : VillageOuting.word('친구|Friends|仲間', state.lang);
    if (near) {
      $('hint').hidden = true;
      $('near').textContent = near.city
        ? city.label()
        : near.lot !== undefined || near.neighbor !== undefined
          ? parish.label(near)
          : near.event
            ? fair.label(near.id)
            : near.door
              ? near.exp
                ? explore.label(near.exp)
                : near.shop !== undefined
                  ? living.label(near.shop)
                  : 'SNFX-' + near.name
              : nameOf(near.id);
      $('action').textContent = near.event
        ? VillageOuting.word('살펴보기|Explore|調べる', state.lang)
        : near.door
          ? t.enter
          : t.hello;
    }
  }
  // Leave space for both faces, even if the player walks directly onto a friend.
  function makeRoom(n) {
    if (T.distance(n, player) >= 32) return;
    for (const [dx, dy] of [
      [37, 0],
      [-37, 0],
      [29, -20],
      [-29, -20],
      [29, 20],
      [-29, 20],
      [0, 40],
      [0, -40],
    ]) {
      const spot = { x: player.x + dx, y: player.y + dy };
      if (
        T.clear(n, spot) &&
        T.clear(player, spot) &&
        !npcs.some((a) => a !== n && T.distance(a, spot) < 30)
      ) {
        n.path = [spot];
        n.steppingAside = true;
        break;
      }
    }
  }
  function act() {
    if (!near || panel.open) return;
    if (near.event) {
      fair.find(near.id);
      return;
    }
    if (near.city) return city.open(City.gate);
    if (near.lot !== undefined || near.neighbor !== undefined) return parish.interact(near);
    if (near.exp) return explore.open(near.exp === 2 ? 'museum' : 'port');
    if (near.shop !== undefined) {
      living.enter(near.shop);
      return;
    }
    if (near.door) {
      if (!book.canEnter()) {
        show('book');
        return;
      }
      sound.sound('enter');
      departure();
      location.assign(href(near));
      return;
    }
    stop();
    talking = near;
    makeRoom(talking);
    talking.greeting = 4;
    talking.dir = 'down';
    player.greeting = 2;
    player.dir = 'down';
    $('speech').textContent =
      nameOf(near.id) +
      ' · ' +
      ((near.id === 'courier' && studio.courier()) ||
        (Math.floor(timer / 10) % 2 && fair.greeting(T.friends.indexOf(near.id))) ||
        book.talk(near.id, t.talk[T.friends.indexOf(near.id)])) +
      studio.talk(near.id);
    $('speech').hidden = false;
    sound.sound('greet');
    canvas.focus({ preventScroll: true });
  }
  $('action').onclick = act;
  $('bond').onclick = () => {
    if (near?.id) studio.open(near.id === 'courier' ? 2 : 1, T.friends.indexOf(near.id));
  };
  let speechEnd = 0;
  function speak(message) {
    if (talking) return;
    $('speech').textContent = message;
    $('speech').hidden = false;
    speechEnd = timer + 3.3;
  }
  function go(to) {
    fair.cancel();
    stop();
    $('hint').hidden = true;
    player.path = T.route(player, to);
    sound.sound('go');
  }
  function canvasPoint(ev, el, w, h) {
    const r = el.getBoundingClientRect();
    return { x: ((ev.clientX - r.left) * w) / r.width, y: ((ev.clientY - r.top) * h) / r.height };
  }
  canvas.onpointerdown = (ev) => {
    if (ev.button !== 0 || panel.open || !ready) return;
    canvas.focus({ preventScroll: true });
    if (studio.editing()) {
      studio.down(ev);
      return;
    }
    const q = canvasPoint(ev, canvas, canvas.width, canvas.height);
    q.x += round(cam.x);
    q.y += round(cam.y);
    if (city.tap(q) || fair.tap(q) || parish.tap(q)) return;
    const npc = npcs.find((n) => Math.abs(n.x - q.x) < 22 && n.y - q.y >= -6 && n.y - q.y < 44);
    if (npc) {
      if (near === npc) act();
      else {
        go(npc);
        follow = npc;
        npc.wait = Math.max(2, T.distance(player, npc) / 80 + 1);
      }
      return;
    }
    const a = [...T.places, ...T.street, ...T.trails, ...T.piers].find(
      (b) => Math.abs(b.x - q.x) < b.w / 2 && q.y >= b.y - b.h && q.y <= b.y + 10,
    );
    go(a ? a.door : q);
  };
  const movement = [
    'ArrowLeft',
    'ArrowRight',
    'ArrowDown',
    'ArrowUp',
    'KeyW',
    'KeyS',
    'KeyA',
    'KeyD',
    'ShiftLeft',
    'ShiftRight',
  ];
  function stopManual() {
    keys.clear();
    stickX = stickY = 0;
    touchId = null;
    $('knob').style.transform = '';
  }
  window.addEventListener('keydown', (ev) => {
    if (panel.open || ev.altKey || ev.ctrlKey || ev.metaKey || !ready) return;
    if (studio.editing()) {
      studio.hotkey(ev);
      return;
    }
    if (movement.includes(ev.code)) {
      ev.preventDefault();
      keys.add(ev.code);
      if (!ev.code.startsWith('Shift')) {
        player.path = [];
        follow = null;
        $('hint').hidden = true;
        // A tap can begin and end between two animation frames.
        if (!ev.repeat) {
          const [dx, dy] = direction();
          T.advance(player, 0.023, dx, dy, running());
          dirty = true;
        }
      }
    } else if (!ev.repeat) {
      if (ev.code === 'KeyM') {
        ev.preventDefault();
        show('atlas');
      }
      if (ev.code === 'Escape') stop();
      if (ev.code === 'KeyE' || (ev.code === 'Space' && ev.target.tagName !== 'BUTTON')) {
        ev.preventDefault();
        act();
      }
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  const stick = $('joystick');
  function tilt(e) {
    if (e.pointerId !== touchId) return;
    const r = stick.getBoundingClientRect(),
      dx = e.clientX - (r.left + r.width / 2),
      dy = e.clientY - (r.top + r.height / 2);
    const len = Math.hypot(dx, dy),
      radius = r.width * 0.32;
    stickX = len > 5 ? dx / len : 0;
    stickY = len > 5 ? dy / len : 0;
    $('knob').style.transform =
      'translate(' +
      round(stickX * Math.min(len, radius)) +
      'px,' +
      round(stickY * Math.min(len, radius)) +
      'px)';
  }
  stick.onpointerdown = (e) => {
    if (touchId !== null) return;
    stop();
    $('hint').hidden = true;
    touchId = e.pointerId;
    stick.setPointerCapture(e.pointerId);
    tilt(e);
  };
  stick.onpointermove = tilt;
  stick.onpointerup =
    stick.onpointercancel =
    stick.onlostpointercapture =
      (e) => {
        if (touchId === e.pointerId) stopManual();
      };
  for (const e of ['pointerdown', 'keydown'])
    document.addEventListener(e, () => sound.wake(), { capture: true });
  window.addEventListener('blur', () => {
    stopManual();
    save();
  });
  document.addEventListener('visibilitychange', () => {
    previous = 0;
    sound.pause(document.hidden);
    if (document.hidden) {
      stopManual();
      save();
    }
  });
  window.addEventListener('pagehide', () => {
    stop();
    save();
    sound.pause(true);
  });
  window.addEventListener('pageshow', (ev) => {
    if (ev.persisted) {
      if (panel.open) dismiss();
      previous = 0;
      sound.pause(false);
      studio.sync();
      try {
        sessionStorage.removeItem(returnKey);
      } catch {}
    }
  });

  const { round } = Math;
  const walks = [
    [
      [483, 439],
      [405, 434],
      [375, 352],
      [468, 431],
      [506, 438],
      [506, 456],
    ],
    [
      [644, 438],
      [682, 337],
      [704, 436],
      [641, 450],
      [662, 432],
    ],
    [
      [606, 482],
      [602, 540],
      [546, 534],
      [548, 493],
      [620, 482],
    ],
  ];
  function spawn() {
    npcs = T.friends
      .filter((key) => key !== state.id)
      .map((key, i) => {
        const [x, y] = walks[i][0];
        return { ...T.actor(key, { x, y }), waypoints: walks[i], index: 0, wait: 5 + i * 2 };
      });
  }
  function running() {
    return state.run || keys.has('ShiftLeft') || keys.has('ShiftRight');
  }
  function direction() {
    const key = (a, b) => Number(keys.has(a) || keys.has(b));
    const dx = key('ArrowRight', 'KeyD') - key('ArrowLeft', 'KeyA') + stickX,
      dy = key('ArrowDown', 'KeyS') - key('ArrowUp', 'KeyW') + stickY;
    return [dx, dy];
  }
  function update(dt) {
    const [dx, dy] = direction();
    if (follow && T.distance(player, follow) < 37 && T.clear(player, follow)) stop();
    T.advance(player, dt, dx, dy, running());
    if (player.moving) {
      dirty = true;
      idle = 0;
      foot -= dt;
      if (foot <= 0) {
        sound.sound('walk');
        foot = player.running ? 0.18 : 0.31;
      }
      if (timer - savedAt > 1) save();
    } else {
      idle += dt;
      if (dirty && idle > 0.15) save();
      if (idle > 0.45 && !dx && !dy && T.entrance(player)) player.dir = 'down';
    }
    if (!talking && timer > speechEnd) $('speech').hidden = true;
    studio.tick(dt);
    fair.routine(dt);
    parish.tick(dt);
    for (const n of npcs) {
      n.affinity = studio.affinity(n.id);
      if (studio.tags(n.id)) {
        n.seated = false;
        continue;
      }
      if (!player.moving && !n.steppingAside) makeRoom(n);
      if (n.steppingAside) {
        T.advance(n, dt, 0, 0, false, 102);
        if (!n.path.length) {
          n.steppingAside = false;
          n.wait = 3;
          n.dir = 'down';
        }
        continue;
      }
      if (n.greeting > 0) {
        n.greeting -= dt;
        n.moving = false;
        continue;
      }
      if (n === follow) {
        n.moving = false;
        continue;
      }
      if (studio.atRest(n, dt)) continue;
      n.wait -= dt;
      if (n.wait > 0 || T.distance(n, player) < 46) {
        n.moving = false;
        continue;
      }
      if (!n.path.length) {
        n.index = (n.index + 1) % n.waypoints.length;
        const [x, y] = n.waypoints[n.index];
        n.path = T.route(n, { x, y });
      }
      T.advance(n, dt, 0, 0, false, 22 + 4 * T.friends.indexOf(n.id));
      if (!n.path.length) {
        n.wait = 3 + (n.index % 3);
        n.dir = 'down';
      }
    }
    if (talking && (talking.greeting <= 0 || T.distance(talking, player) > 73)) {
      talking = null;
      $('speech').hidden = true;
    }
    refreshNear();
    if (timer > 8) $('hint').hidden = true;
  }
  function pan(dt) {
    const k = dt && !reduce.matches ? 1 - Math.exp(-dt * 10) : 1;
    const left = Math.max(0, Math.min(T.W - canvas.width, player.x - canvas.width / 2));
    const top = Math.max(0, Math.min(T.H - canvas.height, player.y - canvas.height * 0.57));
    cam.x += (left - cam.x) * k;
    cam.y += (top - cam.y) * k;
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const zoom = Math.max(w / 872, h / 505, w > 820 ? 1.5 : 1.35);
    canvas.width = Math.min(T.W, round(w / zoom));
    canvas.height = Math.min(T.H, round(h / zoom));
    if (!studio.editing()) pan(0);
    else studio.tick(0);
    redraw();
  }
  function redraw() {
    if (!ready) return;
    art.draw(
      cam,
      [player, ...npcs],
      reduce.matches ? 1 : timer,
      state,
      player.path.at(-1),
      book.progress(),
      studio,
      fair.scene(),
      parish.all(),
    );
    if (timer - miniTime > 0.1) updateRadar();
  }
  function loop(now) {
    requestAnimationFrame(loop);
    sound.tick();
    fair.clock();
    if (!document.hidden && panel.open && panel.dataset.view === 'social') square.tick(now);
    if (!document.hidden && panel.open && panel.dataset.view === 'city') city.tick(now);
    if (!document.hidden && panel.open && panel.dataset.view === 'parish') parish.animate(now);
    if (!document.hidden && panel.open && panel.dataset.view === 'trips') trips.tick(now);
    if (!document.hidden && panel.open && panel.dataset.view === 'explore') explore.tick(now);
    if (!document.hidden && panel.open && panel.dataset.view === 'living') living.tick(now);
    if (document.hidden || panel.open) {
      previous = frameStart = frames = 0;
      return;
    }
    if (frameStart === 0) frameStart = now;
    frames++;
    if (now - frameStart >= 1000) {
      fps = round((frames * 1000) / (now - frameStart));
      frames = 0;
      frameStart = now;
    }
    const dt = previous ? Math.min((now - previous) / 1000, 0.08) : 0;
    timer += dt;
    previous = now;
    if (!studio.editing()) {
      update(dt);
      pan(dt);
    } else studio.tick(dt);
    redraw();
  }
  function visitors() {
    const present = npcs.find((n) => n.id === 'courier');
    if (visit.guest && !book.progress().visitor) {
      npcs = npcs.filter((n) => n.id !== 'courier');
      if (present && follow === present) stop();
      if (present && talking === present) {
        talking = null;
        $('speech').hidden = true;
      }
    } else if (!present) {
      const route = [
        [611, 442],
        [640, 435],
        [634, 347],
        [626, 430],
        [586, 453],
        [521, 436],
        [543, 460],
      ];
      npcs.push({ ...T.actor('courier', { x: 611, y: 442 }), waypoints: route, index: 0, wait: 4 });
    }
  }
  const book = WorldBook.start(
    state,
    (celebrate) => {
      visitors();
      studio.sync();
      art.invalidate();
      redraw();
      updateRadar();
      if (panel.open && panel.dataset.view === 'travel') cards();
      if (celebrate) {
        sound.sound('greet');
        player.greeting = 1.8;
      }
    },
    (key) => {
      dismiss();
      go(T.places.find((a) => a.key === key).door);
    },
  );
  const studio = VillageStudio.create({
    state,
    book,
    player,
    npcs: () => npcs,
    canvas,
    cam,
    sound,
    show,
    dismiss,
    stop,
    visit,
    speak,
    goOut: (key, id) => {
      departure();
      location.assign(href({ key }, id));
    },
  });
  const fair = VillageFestival.create({
    state,
    studio,
    book,
    visit,
    player,
    npcs: () => npcs,
    show,
    go,
    dismiss,
    save,
    speak,
    sound,
    redraw,
    travel: (key, id) => {
      departure();
      location.assign(href({ key }, id));
    },
  });
  const trips = VillageTrips.create({
    expedition: () => explore.open('bag'),
    state,
    studio,
    canPlay: book.canEnter,
    visit,
    player,
    show,
    redraw,
    sound,
    home: () => living.enter(0),
    travel: (key, id) => {
      departure();
      location.assign(href({ key }, id));
    },
  });
  const living = VillageDistrict.create({
    trips,
    state,
    studio,
    canPlay: book.canEnter,
    visit,
    player,
    show,
    dismiss,
    go,
    redraw,
    sound,
    travel: (key, id) => {
      departure();
      location.assign(href({ key }, id));
    },
  });
  const explore = VillageExplore.create({
    state,
    studio,
    visit,
    player,
    show,
    canPlay: book.canEnter,
    sound,
    trips,
    redraw,
  });
  const parish = VillageParish.create({
    cityHome: (i) => city.home(i),
    state,
    studio,
    visit,
    player,
    show,
    dismiss,
    go,
    speak,
    canvas,
    cam,
    art,
    sound,
    redraw,
    canPlay: book.canEnter,
    goOut: (key) => {
      departure();
      location.assign(href({ key }));
    },
    trips,
    explore,
    living,
    fair,
    resetNear: () => {
      near = null;
      $('arrival').hidden = true;
    },
    jump: (p) => {
      dismiss();
      stop();
      Object.assign(player, { x: p.x, y: p.y });
      pan(10);
      save();
      updateRadar();
    },
  });
  const city = CityBuilder.create({
    state,
    studio,
    visit,
    player,
    show,
    dismiss,
    go,
    parish,
    explore,
    book,
    fair,
    sound,
    redraw,
    travel: (key) => {
      departure();
      location.assign(href({ key }));
    },
  });
  const square = VillageFriends.create({ state, studio, player, visit, show, names: () => t.names });
  studio.bind(fair, trips, explore, parish, city);
  book.connect(studio);
  spawn();
  visitors();
  studio.sync();
  headsUp();
  ready = true;
  resize();
  book.init();
  if (square.invite) show('social');
  window.addEventListener('resize', resize);
  VillageArt.loadFaces()
    .then(redraw)
    .catch(() => {});
  document.fonts
    .load('bold 10px Galmuri')
    .then(() => {
      art.invalidate();
      redraw();
      updateRadar();
    })
    .catch(() => {});
  requestAnimationFrame(loop);
})();
