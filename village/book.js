(function (root) {
  'use strict';
  const G = VillageGrowth;
  const copy = {
    ko: {
      my: '마이 월드',
      demo: '체험',
      visit: '방문 중',
      loading: 'GitHub 공개 기록을 불러오고 있어요.',
      unavailable: '기록을 확인할 수 없어 잠시 체험 마을을 보여 드려요.',
      guest: '방문 중에는 이 기기의 마을과 농장 기록이 바뀌지 않아요.',
      leave: '내 마을로',
      tabs: ['내 마을', '성장 도감', '공유하기'],
      connect: '불러오기',
      id: 'GitHub 아이디',
      refresh: '새로고침',
      back: '체험 모드',
      stamp: '마지막 조회',
      saved: '저장된 기록',
      trial: '체험용 숫자예요. GitHub 기록과 별개로 자유롭게 키워 보세요.',
      start: '씨앗부터',
      plus: '+1 커밋',
      next: '다음 단계',
      town: '마을 이름',
      save: '저장',
      defaultTown: '별꽃 마을',
      named: '마을 이름을 저장했어요.',
      invalid: '올바른 GitHub 아이디를 입력해 주세요.',
      unknown: '공개 계정을 찾지 못했어요.',
      limit: 'GitHub 조회 한도에 도달했어요. 잠시 후 다시 시도해 주세요.',
      error: '공개 기록을 읽지 못했어요. 잠시 후 다시 시도해 주세요.',
      kept: '이전 기록은 그대로예요.',
      volatile: '저장 공간을 사용할 수 없어 이동하면 연동이 풀릴 수 있어요.',
      stats: ['공개 커밋', '공개 저장소', '받은 스타'],
      rule: '커밋 1 · 저장소 3 · 스타 2 XP. 스타 없이도 모든 마을 단계를 열 수 있어요.',
      scope:
        '커밋은 GitHub 공개 검색 기준이에요. Profile과 Train은 최근 100개 중 원본 활성 저장소를, Sky는 최근 100개를 사용해요.',
      cap: '스타는 최근 500개 저장소 기준이에요.',
      to: '다음 레벨까지',
      titles: ['새싹 주민', '꽃길 산책가', '마을 정원사', '별빛 수호자', '축제의 주인공'],
      map: '장소별 성장',
      units: [
        '마을의 집',
        '친구 레벨',
        '방 장식',
        '피어난 꽃',
        '찾아온 물고기',
        '레시피',
        '여행 거리 · km',
        '천체',
        '농장 시설',
      ],
      badges: '업적',
      awards: [
        '첫 발자국',
        '열 번의 산책',
        '꽃길 50걸음',
        '200번의 모험',
        '첫 지붕',
        '다섯 채의 집',
        '첫 별빛',
        '빛의 축제',
      ],
      collection: '마을 수집품',
      items: [
        '씨앗 주머니',
        '꽃길',
        '조약돌 길',
        '우편배달부 밤이',
        '열매 나무',
        '등불 리본',
        '황금 분수',
        '꽃 장식 간판',
        '별빛 광장',
        '축제 깃발',
      ],
      news: '마을 소식',
      hello: '이 마을에서 편지를 배달해! 도감에서 오늘의 선물을 확인해 봐.',
      fresh: '새로 발견했어요',
      same: '최신 기록이에요.',
      post: '마을 엽서',
      download: 'SVG 다운로드',
      share: '방문 링크',

      demoShare: '원래 마을에서 새 방문 링크를 만들어 주세요.',
      svgHint: '지금 보이는 엽서를 README와 같은 폴더에 올리고 아래 한 줄을 붙여 넣으세요.',
      guestName: '밤이',
      peek: '입구로 이동',
      seen: '방금 확인',
      retry: '다시 시도',
      message: [
        '광장에 기쁜 소식이 왔어!',
        '냐옹, 새 소식 들었어?',
        '깡총! 같이 축하하자!',
        '멍! 마을에 변화가 생겼어!',
      ],
    },
    en: {
      my: 'My World',
      demo: 'Demo',
      visit: 'Visiting',
      loading: 'Reading public GitHub activity…',
      unavailable: 'Showing the demo until public activity is available.',
      guest: 'Visits leave the local village and farm records untouched.',
      leave: 'My village',
      tabs: ['Village', 'Collection', 'Share'],
      connect: 'Load',
      id: 'GitHub username',
      refresh: 'Refresh',
      back: 'Demo mode',
      stamp: 'Last checked',
      saved: 'Cached',
      trial: 'These are sample numbers. Try growing a village without a GitHub account.',
      start: 'Start at zero',
      plus: '+1 commit',
      next: 'Next stage',
      town: 'Village name',
      save: 'Save',
      defaultTown: 'Starflower',
      named: 'Village name saved.',
      invalid: 'Enter a valid GitHub username.',
      unknown: 'Public account not found.',
      limit: 'GitHub rate limit reached. Try again later.',
      error: 'Could not load public activity. Please try again.',
      kept: 'Your previous data is safe.',
      volatile: 'Storage unavailable. Linking may not persist between places.',
      stats: ['Public commits', 'Public repos', 'Stars received'],
      rule: '1 XP per commit, 3 per repo, 2 per star. Commits alone unlock every village stage.',
      scope:
        'Commits use public GitHub search. Profile and Train use active originals among the last 100 repos. Sky uses the last 100.',
      cap: 'Stars cover the 500 most recently pushed repos.',
      to: 'Next level in',
      titles: ['New neighbor', 'Pathfinder', 'Village gardener', 'Starlight keeper', 'Festival host'],
      map: 'Place progress',
      units: [
        'Houses',
        'Pet level',
        'Decorations',
        'Flowers',
        'Fish',
        'Recipes',
        'Distance · km',
        'Discoveries',
        'Farm buildings',
      ],
      badges: 'Achievements',
      awards: [
        'First step',
        'Ten walks',
        '50 blooms',
        '200 adventures',
        'First roof',
        'Five homes',
        'First star',
        'Light festival',
      ],
      collection: 'Village keepsakes',
      items: [
        'Seed pouch',
        'Flower lane',
        'Pebble path',
        'Bam the courier',
        'Fruit trees',
        'Lantern ribbons',
        'Golden fountain',
        'Flower signs',
        'Starlight plaza',
        'Festival flags',
      ],
      news: 'Village news',
      hello: 'I deliver letters here! Check your collection for new keepsakes.',
      fresh: 'New discovery',
      same: 'You’re up to date.',
      post: 'Village postcard',
      download: 'Download SVG',
      share: 'Visit link',

      demoShare: 'Open your own village to create a new visit link.',
      svgHint: 'Upload this snapshot next to your README and paste the line below.',
      guestName: 'Bam',
      peek: 'Walk there',
      seen: 'Just checked',
      retry: 'Retry',
      message: [
        'Good news from the square!',
        'Meow! Heard the news?',
        'Hop! Let’s celebrate!',
        'Woof! Look what changed!',
      ],
    },
    ja: {
      my: 'マイワールド',
      demo: '体験',
      visit: '訪問中',
      loading: 'GitHub の公開記録を読み込み中です。',
      unavailable: '記録を確認できるまで体験の村を表示します。',
      guest: '訪問中はこの端末の村と農場の記録を変更しません。',
      leave: '自分の村へ',
      tabs: ['村', '成長図鑑', '共有'],
      connect: '読み込む',
      id: 'GitHub ユーザー名',
      refresh: '更新',
      back: '体験モード',
      stamp: '最終取得',
      saved: '保存済み',
      trial: '体験用の数字です。GitHub の記録とは別に村を育ててみよう。',
      start: '種から',
      plus: '+1 コミット',
      next: '次の段階',
      town: '村の名前',
      save: '保存',
      defaultTown: '星の花村',
      named: '村の名前を保存しました。',
      invalid: '正しいユーザー名を入力してください。',
      unknown: '公開アカウントが見つかりません。',
      limit: 'GitHub の利用上限です。しばらくしてからお試しください。',
      error: '公開記録を読み込めませんでした。もう一度お試しください。',
      kept: '前回の記録はそのままです。',
      volatile: '保存できないため、移動時に連携が解除される場合があります。',
      stats: ['公開コミット', '公開リポジトリ', '獲得スター'],
      rule: 'コミット 1、リポジトリ 3、スター 2 XP。コミットだけでも全段階に進めます。',
      scope:
        'コミットは GitHub 公開検索の結果です。Profile と Train は直近100件のうち活動中のオリジナル、Sky は直近100件を使います。',
      cap: 'スターは直近500件が対象です。',
      to: '次のレベルまで',
      titles: ['新しい住人', '花道の旅人', '村の庭師', '星の番人', 'お祭りの主役'],
      map: '各地の成長',
      units: ['家', '仲間レベル', '部屋の飾り', '花', '魚', 'レシピ', '旅の距離 · km', '天体', '農場施設'],
      badges: '実績',
      awards: [
        '第一歩',
        '10回の散歩',
        '花道の50歩',
        '200回の冒険',
        '最初の屋根',
        '五つの家',
        '最初の星',
        '光の祭り',
      ],
      collection: '村のコレクション',
      items: [
        '種の袋',
        '花の小道',
        '石畳',
        '配達員バム',
        '果樹',
        '街灯のリボン',
        '黄金の噴水',
        '花の看板',
        '星の広場',
        '祭りの旗',
      ],
      news: '村のお知らせ',
      hello: '村で手紙を届けているよ！図鑑で贈り物を見てね。',
      fresh: '新発見',
      same: '最新の記録です。',
      post: '村の絵はがき',
      download: 'SVG 保存',
      share: '訪問リンク',

      demoShare: '自分の村で新しい訪問リンクを作ってください。',
      svgHint: 'この絵を README と同じ場所に置き、次の行を貼り付けてください。',
      guestName: 'バム',
      peek: '入口へ',
      seen: '確認しました',
      retry: '再試行',
      message: [
        '広場にうれしいお知らせだよ！',
        'ニャー、新しいお話聞いた？',
        'ぴょん！一緒にお祝いしよう！',
        'ワン！村が変わったよ！',
      ],
    },
  };

  const $ = (id) => document.getElementById(id);
  function element(tag, text, cls) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function button(text, fn, cls) {
    const b = element('button', text, cls);
    b.type = 'button';
    b.onclick = fn;
    return b;
  }
  function start(state, onChange, travel, activityProvider = G.lookup) {
    const ctx = G.context(location.search),
      guest = ctx.guest,
      store = G.store(guest);
    let user = guest ? ctx.user : store.active(),
      data = store.cached(user) || G.demo((guest ? ctx.sample : store.read('trial')) ?? 42);
    let studio;
    let p = G.progress(data),
      tab = 0,
      busy = false,
      notice = '',
      failed = false,
      latest = store.mail(data),
      unread = false,
      cached = !!data.user,
      preview = '';
    function release() {
      if (preview) {
        URL.revokeObjectURL(preview);
        preview = '';
      }
    }
    $('panel').addEventListener('close', release);
    const page = $('book'),
      banner = $('myWorld');
    const words = () => copy[state.lang];
    const fmt = (n) => n.toLocaleString(state.lang);
    const nameKey = () => 'town:' + (data.user.toLowerCase() || '~');
    const town = () => (guest ? ctx.town : G.clean(store.read(nameKey()), 18)) || words().defaultTown;
    const status = () =>
      guest ? words().visit + (data.user ? '' : ' · ' + words().demo) : data.user ? 'GitHub' : words().demo;
    function news(delta) {
      const w = words();
      const items = [
        ...delta.items.map((i) => w.items[i]),
        ...delta.badges.map((i) => w.awards[i]),
        ...delta.places.map((k) => 'SNFX-' + k[0].toUpperCase() + k.slice(1)),
      ];
      for (const [i, n] of [
        [2, delta.stars],
        [1, delta.repos],
        [0, delta.commits],
      ])
        if (n) items.unshift('+' + fmt(n) + ' ' + w.stats[i]);
      return items.slice(0, 4).join(' · ') + (items.length > 4 ? '  +' + (items.length - 4) : '');
    }
    function heads() {
      const w = words();
      $('myLabel').textContent = w.my;
      $('myMode').textContent = status();
      $('myLevel').textContent = 'Lv. ' + p.level;
      $('myProgress').style.width = (100 * (p.xp - p.floor)) / (p.next - p.floor) + '%';
      banner.setAttribute('aria-label', w.my + ' · ' + status() + ' · Lv. ' + p.level);
      banner.classList.toggle('is-guest', guest);
      banner.classList.toggle('has-news', unread || failed);
      if (!$('panel').open || $('panel').dataset.view !== 'book') return;
      view();
    }
    function message(key, error = false) {
      notice = key;
      failed = error;
      const w = words(),
        label = busy
          ? w.loading
          : notice
            ? w[notice] + (failed ? ' ' + (data.user ? w.kept : guest ? w.unavailable : '') : '')
            : '';
      $('villageNote').textContent = label;
      $('villageNote').hidden = !label;
      $('villageNote').classList.toggle('warning', error);
      clearTimeout(noteTimer);
      if (label && !busy)
        noteTimer = setTimeout(
          () => {
            $('villageNote').hidden = true;
          },
          error ? 7000 : 4200,
        );
    }
    let noteTimer;
    function showChange(previous, announce) {
      p = G.progress(data);
      const delta = G.changes(previous, data);
      const newItem = delta.items.length || delta.badges.length || delta.places.length || delta.levels;
      unread = false;
      if (announce && (newItem || delta.commits || delta.stars || delta.repos)) {
        latest = delta;
        unread = !$('panel').open || $('panel').dataset.view !== 'book';
        store.post(data, previous);
        if (newItem) {
          ($('panel').open ? $('panel') : $('game')).append($('festival'));
          $('festival').replaceChildren(
            ...Array.from({ length: 36 }, (_, i) => {
              const dot = element('i');
              dot.style.left = ((i * 37) % 100) + '%';
              dot.style.animationDelay = (i % 7) * 0.08 + 's';
              return dot;
            }),
          );
          setTimeout(() => {
            $('festival').replaceChildren();
          }, 2800);
        }
      } else latest = store.mail(data);
      if (unread && !$('panel').open) {
        clearTimeout(noteTimer);
        $('villageNote').textContent = words().fresh + ' · ' + news(latest);
        $('villageNote').hidden = false;
        noteTimer = setTimeout(() => {
          $('villageNote').hidden = true;
        }, 5200);
      }
      onChange(!!(newItem && announce));
      heads();
    }
    async function load(input, refresh = false) {
      if (busy) return;
      let login;
      try {
        login = Pet.login(input);
      } catch {
        message('invalid', true);
        heads();
        return;
      }
      const prior = store.cached(login);
      busy = true;
      message('');
      heads();
      const controller = new AbortController(),
        timer = setTimeout(() => controller.abort(), 18000);
      try {
        const hit = !refresh && prior && Date.now() - prior.at < G.ttl;
        const fresh = hit ? prior : await activityProvider(login, controller.signal);
        if (!hit) store.remember(fresh);
        data = fresh;
        user = fresh.user;
        cached = !!hit;
        if (!guest) store.save('active', user);
        busy = false;
        const delta = G.changes(prior, fresh);
        message(
          !hit &&
            prior &&
            !delta.commits &&
            !delta.repos &&
            !delta.stars &&
            !delta.items.length &&
            !delta.badges.length &&
            !delta.places.length
            ? 'same'
            : '',
        );
        showChange(prior, !hit);
      } catch (err) {
        controller.abort();
        busy = false;
        if (!data.user && prior) {
          data = prior;
          user = data.user;
          cached = true;
          if (!guest) store.save('active', user);
          showChange(prior, false);
        }
        message(['limit', 'unknown'].includes(err.message) ? err.message : 'error', true);
      } finally {
        clearTimeout(timer);
        busy = false;
        heads();
        if ($('panel').open && $('panel').dataset.view === 'studio') studio.render();
      }
    }
    function trial(total) {
      const before = data;
      user = '';
      data = G.demo(total);
      cached = false;
      store.save('active', '');
      store.save('trial', data.total);
      message('');
      showChange(before, !before.user && data.total > before.total);
    }
    function row(...children) {
      const el = element('div', undefined, 'bookRow');
      el.append(...children);
      return el;
    }
    function input(label, value = '', readonly = false) {
      const el = element('input');
      el.setAttribute('aria-label', label);
      el.placeholder = label;
      el.value = value;
      el.readOnly = readonly;
      if (readonly) el.onclick = () => el.select();
      return el;
    }
    function form(label, value, action, fn) {
      const f = element('form', undefined, 'bookRow'),
        field = input(label, value),
        submit = element('button', action, 'bookAction');
      field.maxLength = label === words().id ? 40 : 36;
      field.autocomplete = 'off';
      field.spellcheck = false;
      field.autocapitalize = 'none';
      f.onsubmit = (e) => {
        e.preventDefault();
        fn(field.value);
      };
      f.append(field, submit);
      return f;
    }
    function account(w) {
      if (!guest) {
        const f = form(w.id, data.user, w.connect, (v) => load(v));
        if (data.user) f.append(button(w.refresh, () => load(data.user, true)));
        page.append(f);
      } else {
        const leave = element('a', w.leave + ' ↗', 'bookAction');
        leave.href = '?lang=' + state.lang;
        page.append(
          row(leave, ...(user ? [button(w.retry, () => load(user, true))] : [])),
          element('p', w.guest, 'bookHint'),
        );
      }
      if (data.user) {
        const stamp = element(
          'small',
          (cached ? w.saved + ' · ' : '') + w.stamp + ' ' + new Date(data.at).toLocaleString(state.lang),
        );
        const line = row(stamp);
        if (!guest) line.append(button(w.back, () => trial(store.read('trial') ?? 42), 'plain'));
        page.append(line);
      } else if (!guest) {
        page.append(
          element('p', w.trial, 'bookHint'),
          row(
            button(w.start, () => trial(0)),
            button(w.plus, () => trial(data.total + 1)),
            button(w.next, () => {
              let total = data.total;
              while (total < 10000 && G.progress(G.demo(++total)).level === p.level) {}
              trial(total);
            }),
          ),
        );
      }
      if (!guest) {
        const title = element('label', w.town);
        title.htmlFor = 'townName';
        const townForm = form(w.town, town(), w.save, (value) => {
          const ok = store.save(nameKey(), G.clean(value, 18));
          message(ok ? 'named' : 'volatile', !ok);
          heads();
        });
        townForm.firstChild.id = 'townName';
        page.append(title, townForm);
      }
      page.append(element('p', w.rule + ' ' + w.scope + (data.count > 500 ? ' ' + w.cap : ''), 'bookHint'));
    }
    function journal(w) {
      page.append(element('h2', w.map));
      const list = element('div', undefined, 'placesBook');
      Town.places.forEach(({ name, key }, i) => {
        const place = p.places[key];
        const b = button('', () => travel(key), 'placeEntry');
        const img = element('img');
        img.src = 'art/' + key + '.svg';
        img.alt = '';
        const details = element('span');
        details.append(element('b', name), element('small', w.units[i] + ' ' + fmt(place.value)));
        b.title = w.peek;
        b.append(img, details);
        list.append(b);
      });
      page.append(list);
      for (const [title, items, earned, labels] of [
        [w.badges, w.awards, p.badges, ['1', '10', '50', '200', '1', '5', '1', 'Lv.9']],
        [w.collection, w.items, p.collection],
      ]) {
        page.append(element('h2', title + '  ' + earned.filter(Boolean).length + '/' + earned.length));
        const grid = element('div', undefined, 'stamps');
        items.forEach((item, i) => {
          const stamp = element('div', undefined, earned[i] ? 'earned' : 'locked');
          const amount = labels
            ? labels[i] +
              (i < 4 ? ' ' + w.stats[0] : i < 6 ? ' ' + w.stats[1] : i === 6 ? ' ' + w.stats[2] : '')
            : 'Lv. ' + (i + 1);
          stamp.append(element('b', (earned[i] ? '★ ' : '◇ ') + item), element('small', amount));
          grid.append(stamp);
        });
        page.append(grid);
      }
    }
    function share(w) {
      const source = data.user ? 'SNFX World  /  @' + data.user : 'SNFX World  /  ' + w.demo;
      const extras = studio.postcard();
      const svg = VillagePostcard({
        ...p,
        ...extras,
        name: town(),
        source,
        time: state.time,
      });
      preview = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
      const pic = element('img', undefined, 'postcard');
      pic.alt = w.post;
      pic.src = preview;
      const download = element('a', w.download + ' ↓', 'bookAction');
      download.href = pic.src;
      download.download = 'snfx-world.svg';
      let snippet = '![SNFX World](./snfx-world.svg)';
      page.append(pic, row(download));
      if (data.user || ctx.sample !== null || !guest) {
        const url = new URL('https://jadejung15.github.io/SNFX-World/');
        url.search = new URLSearchParams({
          lang: state.lang,
          visit: data.user,
          fair: extras.fair,
          house: VillagePlay.pack(extras.home),
          display: TrailField.pack(extras.home.field),
          museum: Voyage.pack(extras.home.field.voyage),
          neighbors: Neighbors.pack(extras.home.neighbors),
          town: town(),
          ...(!data.user ? { preview: data.total } : {}),
          ...(extras.layout.length ? { plan: VillageLife.pack(extras.layout) } : {}),
        }).toString();
        if (extras.home.city.main) url.hash = 'city=' + City.publicPlan(extras.home.city.main);
        const link = element('a', w.share + ' ↗');
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        page.append(row(input(w.share, url.href, true), link), element('p', studio.shareHint(), 'bookHint'));
        snippet = '[' + snippet + '](' + url.href + ')';
      } else page.append(element('p', w.demoShare, 'bookHint'));
      page.append(element('p', w.svgHint, 'bookHint'), input('README Markdown', snippet, true));
    }
    function view() {
      const w = words();
      $('panelTitle').textContent = w.my;
      release();
      page.replaceChildren();
      const tabs = element('div', undefined, 'bookTabs');
      w.tabs.forEach((label, i) => {
        const b = button(label, () => {
          tab = i;
          view();
          $('panel').scrollTop = 0;
          page.querySelector('.bookTabs [aria-pressed=true]').focus({ preventScroll: true });
        });
        b.setAttribute('aria-pressed', String(tab === i));
        tabs.append(b);
      });
      page.append(tabs);
      if (tab === 0) {
        const hero = element('div', undefined, 'villageHero');
        const avatar = element('div', undefined, 'myAvatar');
        avatar.innerHTML = Pet.icon(state.id);
        if (data.user) {
          const img = element('img');
          img.alt = '@' + data.user;
          img.referrerPolicy = 'no-referrer';
          img.src = 'https://avatars.githubusercontent.com/u/' + data.id + '?s=112';
          img.onload = () => avatar.replaceChildren(img);
        }
        const body = element('div');
        body.append(
          element('strong', town()),
          element(
            'small',
            data.user
              ? status() + ' · ' + (data.display ? data.display + '  ' : '') + '@' + data.user
              : status(),
          ),
        );
        hero.append(avatar, body);
        page.append(hero);
        page.append(
          row(
            element('b', 'Lv. ' + p.level + '  ' + w.titles[p.stage - 1]),
            element('small', fmt(p.xp) + ' XP'),
          ),
        );
        const meter = element('progress');
        meter.max = p.next - p.floor;
        meter.value = p.xp - p.floor;
        meter.setAttribute('aria-label', 'XP');
        page.append(meter, element('small', w.to + ' ' + fmt(p.next - p.xp) + ' XP'));
        const stats = element('div', undefined, 'villageStats');
        [data.total, data.count, data.stars].forEach((v, i) => {
          const col = element('span');
          col.append(element('b', fmt(v)), element('small', w.stats[i]));
          stats.append(col);
        });
        page.append(stats);
        studio.summary(page);
      }
      if (busy || failed || (notice && tab === 0))
        page.append(element('p', $('villageNote').textContent, failed ? 'bookError' : 'bookTip'));
      if (!store.durable()) page.append(element('p', w.volatile, 'bookError'));
      if (latest && tab !== 2) page.append(element('p', w.fresh + ' · ' + news(latest), 'bookTip'));
      if (tab === 0) account(w);
      else if (tab === 1) journal(w);
      else share(w);
      if (busy)
        for (const input of page.querySelectorAll('form input, button:not(.bookTabs button)'))
          input.disabled = true;
    }
    return {
      init() {
        heads();
        if (guest && !user && ctx.sample === null) {
          message('invalid', true);
          heads();
        } else if (user && (!data.user || Date.now() - data.at > G.ttl)) load(user);
      },
      heads,
      open() {
        tab = 0;
        unread = false;
        banner.classList.toggle('has-news', failed);
        view();
      },
      connect: (value) => {
        studio = value;
      },
      snapshot: () => data,
      activity: () => G.activity(data),
      progress: () => p,
      title: () => words().my,
      guestName: () => words().guestName,
      talk: (id, normal) =>
        id === 'courier'
          ? words().hello
          : latest
            ? words().message[Town.friends.indexOf(id)] +
              ' ' +
              news(latest).split(' · ').slice(0, 2).join(' · ')
            : normal,
      tail: () =>
        guest ? ctx.tail : data.user ? '&world=' + encodeURIComponent(data.user) : '&sample=' + data.total,
      canEnter: () => !busy,
    };
  }
  root.WorldBook = { start };
})(globalThis);
