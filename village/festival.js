(function (root) {
  'use strict';
  const F = VillageFair,
    V = VillageTiles,
    T = Town,
    L = VillageLife,
    O = VillageOuting;
  const titles = [
    '벚꽃 산책길|Cherry blossom walk|桜のおさんぽ',
    '바닷가 불꽃놀이|Seaside fireworks|浜辺の花火',
    '단풍 수확제|Maple harvest|もみじ収穫祭',
    '성탄과 눈꽃 축제|Christmas snow festival|聖夜と雪の祭り',
    '새해맞이|New Year festival|お正月',
    '생일 잔치|Birthday picnic|お誕生日会',
  ];
  const souvenirs = [
    '벚꽃 책갈피|Petal bookmark|桜のしおり',
    '유리 조개|Glass shell|ガラスの貝',
    '단풍 엽서|Maple postcard|紅葉の絵はがき',
    '눈꽃 오르골|Snow music box|雪のオルゴール',
    '소원 부적|Wish charm|願いのお守り',
    '별초 케이크|Wishing cake|星のケーキ',
  ];
  const outfits = [
    '벚꽃 화관|Petal crown|桜の花冠',
    '바다 세일러|Sailor suit|水兵服',
    '단풍 베레모|Maple beret|紅葉ベレー',
    '눈꽃 망토|Snow cape|雪のケープ',
  ];
  const foods = [
    '삼색 경단|Dumplings|三色団子',
    '파도 빙수|Shaved ice|かき氷',
    '밤 몽블랑|Chestnut cake|モンブラン',
    '눈케이크|Snow cake|雪ケーキ',
  ];
  const letters = [
    '바람 따라 꽃잎 편지를 보냈어. 같이 읽자!|I sent a letter on the breeze. Catch a petal!|花びらに手紙を書いたよ。読んでね！',
    '조개에 귀를 대 봐. 밤엔 불꽃도 들릴까?|Listen to this shell. Will it sing with the fireworks?|貝殻を耳に当てて。花火も聞こえるかな？',
    '가장 빨간 단풍잎은 네 몫이야.|I saved the reddest leaf for you.|一番赤い葉は君のだよ。',
    '네가 오면 켜려고 별빛을 모아 뒀어.|I kept the starlight safe for your return.|君が来たら灯そうと、星を集めてたよ。',
    '첫 소원은 우리 같이 빌자!|Let’s make the first wish together!|最初のお願い、一緒にしよう！',
    '네가 태어난 날, 마을에 별이 하나 더 떴어.|A star joined our sky the day you were born.|君が生まれた日、星がひとつ増えたよ。',
  ];
  const encounters = [
    '희귀 여행자 밤솔|Pip the wandering squirrel|旅リスのクリ',
    '광장 벼룩시장|Plaza flea market|広場の蚤の市',
    '이동식 빵집|Bakery on wheels|旅のパン屋',
    '이동식 꽃가게|Traveling florist|旅の花屋',
    '친구의 깜짝 선물|Surprise parcel|仲間の贈り物',
    '기차역 손님|Station visitor|駅のお客さま',
    '숨은 보물상자|Hidden treasure|宝箱',
    '무지개 산책|Rainbow walk|虹の散歩',
    '별똥별 소나기|Meteor shower|流星群',
    '비 갠 뒤 피는 꽃|After-rain bloom|雨上がりの花',
  ];
  const memories = [
    '긴 여행 끝에 밤솔이가 들려준 숲 이야기|Pip’s tales of faraway woods|クリが話した遠い森のこと',
    '낡은 지도에서 찾은 우리 집|We found our home on an old map|古地図で見つけた我が家',
    '갓 구운 빵을 반으로 나눈 오후|We split a warm loaf|焼きたてを半分こ',
    '가방에 꽂은 작은 데이지|A daisy tucked in your bag|かばんに咲いたデイジー',
    '네 이름이 적힌 작은 상자|A little box with your name on it|君の名前が書かれた箱',
    '먼 바다에서 온 물개의 차표|A seal’s ticket from the sea|海から来たアザラシの切符',
    '비밀 지도의 마지막 조각|The last piece of a secret map|秘密の地図の最後のかけら',
    '일곱 빛깔 아래 나란히 선 우리|Side by side under seven colors|七色の空に並ぶ影',
    '소원을 세다가 놓친 별 하나|One star slipped past our wishes|願いを数えて見逃した星',
    '빗방울을 품은 꽃의 첫인사|A flower nodded with raindrops|雨粒を抱いた花の挨拶',
  ];
  const icons = [85, 80, 84, 64, 94, 75, 99, 71, 76, 65];
  const tasks = {
    hello: '친구에게 인사|Greet a friend|仲間に挨拶',
    talk: '친구와 대화|Chat with a friend|仲間と話す',
    walk: '함께 산책하기|Walk together|一緒に散歩',
    garden: '친구에게 선물|Give a gift|贈り物をする',
    aquarium: O.actions[3],
    cafe: O.actions[1],
    train: O.actions[4],
    pick: '농장 수확|Pick a crop|畑で収穫',
    sky: O.actions[5],
    water: '꽃에 물 주기|Water flowers|花に水をやる',
    party: '친구와 축제 즐기기|Celebrate together|仲間とお祭り',
    hunt: encounters[6],
    work: '오늘 공개 커밋 남기기|Make a public commit today|今日の公開コミット',
  };
  const taskIcon = {
    hello: 56,
    talk: 57,
    walk: 59,
    garden: 60,
    aquarium: 44,
    cafe: 45,
    train: 46,
    pick: 84,
    sky: 47,
    water: 3,
    party: 91,
    hunt: 99,
    work: 40,
  };
  const $ = (id) => document.getElementById(id);
  function el(tag, label = '', cl = '') {
    const a = document.createElement(tag);
    a.className = cl;
    a.textContent = label;
    return a;
  }
  function button(label, run, cl = '') {
    const a = el('button', label, cl);
    a.type = 'button';
    a.onclick = run;
    return a;
  }
  function icon(i) {
    const a = el('span', '', 'stamp23');
    a.innerHTML = typeof i === 'number' ? V.svg(i) : Pet.icon(i);
    return a;
  }
  function create({
    state,
    studio,
    book,
    visit,
    player,
    npcs,
    show,
    go,
    dismiss,
    save,
    speak,
    sound,
    travel,
    redraw,
  }) {
    const view = $('gazette'),
      hud = $('almanac'),
      panel = $('panel'),
      guest = visit.guest;
    const tr = (v) => O.word(v, state.lang),
      name = (i) => tr(O.names[i]),
      journal = studio.journal,
      read = () => journal().fair;
    const today = F.dateKey,
      connected = () => book.activity().connected;
    const candy = () => tr('별사탕|Star candy|こんぺいとう'),
      title = () => tr('마을 소식|Town news|村だより');
    const showDate = (d) => F.dateOf(d).toLocaleDateString(state.lang, { month: 'short', day: 'numeric' });
    const now = () => panel.open && panel.dataset.view === 'gazette';
    let day = today(),
      theme = 0,
      wear = 0,
      tab = 0,
      shelf = 0,
      month = F.dateOf(day),
      focus = day,
      who = 1,
      spots = [],
      pending = -1,
      walkTo = null,
      flash = '',
      lastPoll = 0,
      meetTime = 0,
      stampTime = 0,
      lastOwner,
      period = '',
      schedule = '';
    const forecast = () => F.events(read(), day, state.time, state.weather);
    const quests = () => F.plan(day, connected());
    const completed = () => quests().filter((_, i) => F.has(read(), day, i)).length;
    const base = () => 60 + F.palette(theme) * 10;
    const speaker = () => T.friends[who];
    const chooseFriend = () =>
      T.friends
        .map((_, i) => i)
        .filter((i) => T.friends[i] !== player.id)
        .sort((a, b) => journal().hearts[b] - journal().hearts[a] || ((a + day) % 4) - ((b + day) % 4))[0];
    function greeting(i) {
      if (i < 0 || i > 3) return '';
      return (
        tr(letters[theme]) +
        ' ' +
        tr(
          [
            '내가 길을 안내할게.|I’ll lead the way.|案内するね。',
            '이건 우리만의 비밀이야.|Our little secret.|内緒だよ。',
            '깡충, 먼저 가 볼까?|Hop, shall we race?|ぴょん、競争する？',
            '꼬리가 먼저 춤을 춰!|My tail is dancing!|しっぽが踊るよ！',
          ][i],
        )
      );
    }
    const dailyLetter = () =>
      tr(
        [
          '주머니에 도토리 하나 챙겨 줘. 멀리서 온 친구가 기다려!|Bring an acorn for a traveler from far away!|旅人にどんぐりをひとつお願い！',
          '광장에서 네가 그린 것 같은 지도를 찾았어.|I found a map in the square. Did you draw it?|広場で地図を見つけたよ。君が描いたの？',
          '빵 냄새를 따라가면 작은 수레가 보여.|Follow the smell of warm bread to a tiny cart.|パンの香りの先に小さな屋台があるよ。',
          '오늘은 수레 가득 데이지가 피었어.|A whole cart of daisies rolled into town.|今日は荷車いっぱいのデイジーが来たよ。',
          '친구들이 리본을 묶었대. 네가 풀어 줄래?|Your friends tied a bow. Will you open it?|みんなが結んだリボン、ほどいてみて！',
          '바닷바람이 묻은 편지가 역에 도착했어.|A letter on the sea breeze arrived at the station.|海風の手紙が駅に届いたよ。',
        ][F.guestOf(day)],
      );
    const mail = () =>
      tr('밤이의 편지|Bam’s post|バムの手紙') +
      ' · ' +
      tr(encounters[F.guestOf(day)]) +
      ' · ' +
      dailyLetter();
    function notice() {
      if (!journal()) return;
      const txt = el('span', title());
      txt.append(
        el(
          'small',
          guest ? tr(titles[theme]) : completed() + '/' + quests().length + '   ✦ ' + F.balance(read()),
        ),
      );
      hud.replaceChildren(icon(base() + 2), txt);
    }
    function summary(page) {
      const b = button('', () => open(), 'summary22');
      b.append(
        icon(base() + 2),
        el(
          'span',
          title() +
            ' · ' +
            tr(titles[theme]) +
            (guest ? '' : '  ' + completed() + '/' + quests().length + '  ✦ ' + F.balance(read())),
        ),
        el('b', '›'),
      );
      page.append(b);
    }
    function arrange() {
      const locations = [
        [441, 431],
        [441, 431],
        [441, 431],
        [441, 431],
        [441, 431],
        [685, 735],
        [
          [336, 433],
          [188, 254],
          [848, 548],
          [296, 575],
          [648, 541],
          [916, 735],
          [536, 246],
          [780, 430],
        ][F.draw(day) % 8],
        [705, 436],
        [188, 200],
        [312, 651],
      ];
      spots = forecast().map((id) => {
        const [x, y] = locations[id];
        return { id, x, y, event: true, i: icons[id], found: F.has(read(), day, 5 + id) };
      });
      if (!spots.some((p) => p.id === pending)) pending = -1;
    }
    function sync() {
      if (lastOwner !== journal().owner || day !== today()) {
        day = today();
        lastOwner = journal().owner;
        focus = day;
        month = F.dateOf(day);
        pending = -1;
        walkTo = null;
        flash = '';
        tab = 0;
        who = chooseFriend();
      }
      if (visit.fair && guest) {
        theme = Number(visit.fair[0]);
        wear = Number(visit.fair[3]);
        if (wear) wear += 99;
        if (!schedule) {
          state.time = T.times[Number(visit.fair[1])];
          state.weather = T.skies[Number(visit.fair[2])];
        }
      } else {
        const activity = book.activity();
        if (!guest && book.canEnter()) {
          const work = activity.workAt && F.dateKey(new Date(activity.workAt)) === day;
          if ((work && !F.has(read(), day, 4)) || (state.weather === 'rain' && !F.has(read(), day, 20)))
            studio.change((s) => {
              const rain = state.weather === 'rain' && F.rain(s.fair, day);
              return (work && F.act(s.fair, day, 'work', true)) || rain;
            });
        }
        theme = F.current(read(), day, T.seasons.indexOf(state.manualSeason));
        wear = read().wear;
      }
      state.season = T.seasons[F.palette(theme)];
      arrange();
      notice();
      if (now()) render();
    }
    function postcard() {
      return {
        season: state.season,
        theme,
        wear,
        fair:
          '' + theme + T.times.indexOf(state.time) + T.skies.indexOf(state.weather) + (wear ? wear - 99 : 0),
      };
    }
    function change(fn) {
      if (today() !== day) {
        sync();
        return false;
      }
      if (guest) return false;
      return studio.change((s) => fn(s.fair, s));
    }
    function climate(key) {
      if (key === 'season') {
        const id = T.seasons.indexOf(state.season);
        state.manualSeason = state.season;
        if (!guest)
          change((s) => {
            s.when = day;
            s.replay = id;
            return true;
          });
        else {
          theme = id;
          notice();
          return;
        }
      }
      if (!guest) sync();
      else arrange();
    }
    function choose(i) {
      if (
        !change((s) => {
          s.when = i < 0 ? 0 : day;
          s.replay = Math.max(0, i);
          return true;
        })
      )
        return;
      if (i < 0) state.manualSeason = '';
      if (i >= 0) {
        state.time = ['day', 'night', 'sunset', 'night', 'night', 'day'][i];
        state.weather = i === 3 ? 'snow' : 'clear';
      }
      dismiss();
      sync();
      save();
      redraw();
      sound.sound('fair');
      speak(tr(titles[theme]) + ' · ' + tr(letters[theme]));
    }
    function sparkle(text) {
      stampTime = 2.6;
      sound.sound('fair');
      player.greeting = 2;
      speak(text);
    }
    function invite(i) {
      who = i === T.friends.indexOf(player.id) ? chooseFriend() : i;
      open(0);
    }
    function party() {
      const i = who;
      const amount = change((s, life) => {
        const invited = L.level(life.hearts[i]) >= 2;
        const gain = F.join(s, day, theme, invited, T.seasons.indexOf(state.manualSeason));
        L.meet(life, T.friends[i], 'hello', day);
        return gain || true;
      });
      if (!amount) return;
      dismiss();
      studio.escort(speaker());
      const spot = theme === 1 ? { x: 898, y: 405 } : { x: 602, y: 457 };
      go(spot);
      walkTo = { ...spot, id: speaker() };
      sparkle(name(i) + ' · ' + tr(letters[theme]) + (amount === true ? '' : ' ✦ +' + amount));
    }
    function find(id) {
      const p = spots.find((p) => p.id === id);
      if (!p) return;
      if (panel.open) dismiss();
      go(p);
      pending = id;
      checkArrival();
    }
    function checkArrival() {
      const p = spots.find((p) => p.id === pending);
      if (!p) return;
      if (T.distance(player, p) > 38 || !T.clear(player, p)) {
        if (!player.path.length) pending = -1;
        return;
      }
      pending = -1;
      const gain = change((s) => F.discover(s, day, p.id, state.time, state.weather));
      if (!guest) p.found = true;
      sparkle(tr(memories[p.id]) + (gain ? ' ✦ +' + gain : ''));
    }
    function tap(q) {
      const hit = spots.find(
        (p) => !(p.id === 6 && p.found) && Math.abs(q.x - p.x) < 21 && q.y >= p.y - 44 && q.y <= p.y + 6,
      );
      if (!hit) return false;
      find(hit.id);
      return true;
    }
    function summaryLine(label) {
      view.append(el('h3', label));
    }
    function open(index = 0, group) {
      tab = index;
      flash = '';
      month = F.dateOf(today());
      focus = today();
      if (speaker() === player.id) who = chooseFriend();
      shelf = group ?? F.palette(theme);
      show('gazette');
    }
    function render() {
      $('panelTitle').textContent = title();
      view.replaceChildren();
      if (!book.canEnter()) {
        view.append(el('p', tr('마을을 불러오는 중이에요.|Loading village…|村を読み込み中…')));
        return;
      }
      const tabs = el('div', '', 'tabs23');
      const labels = [
        '오늘|Today|今日',
        '달력|Calendar|暦',
        '상점|Shop|お店',
        '앨범|Album|アルバム',
        '내역|Ledger|履歴',
      ];
      labels.forEach((s, i) => {
        if (guest && i > 1) return;
        const b = button(tr(s), () => {
          tab = i;
          shelf = F.palette(theme);
          flash = '';
          render();
          panel.scrollTop = 0;
        });
        b.setAttribute('aria-pressed', String(tab === i));
        tabs.append(b);
      });
      view.append(tabs);
      if (guest)
        view.append(
          el(
            'p',
            tr(
              '방문 중 · 기록과 보상은 저장되지 않아요.|Visiting · Progress and rewards are paused.|訪問中は記録と報酬がお休みです。',
            ),
            'note23',
          ),
        );
      if (flash) {
        const p = el('p', flash, 'note23');
        p.setAttribute('role', 'status');
        view.append(p);
      }
      [daily, calendar, shop, album, ledger][tab]();
    }
    function daily() {
      const hero = el('div', '', 'hero23 season' + F.palette(theme)),
        copy = el('div');
      copy.append(
        el('small', showDate(day) + ' · ' + tr('밤이의 편지|Bam’s post|バムの手紙')),
        el('strong', tr(titles[theme])),
        el('p', theme >= 4 ? tr(letters[theme]) : dailyLetter()),
      );
      hero.append(copy, icon(theme === 5 ? 93 : theme === 4 ? 99 : base() + [5, 6, 2, 6][theme]));
      view.append(hero);
      if (!guest) {
        const row = el('div', '', 'row23');
        const sel = el('select');
        sel.setAttribute('aria-label', tr('축제 친구|Festival friend|お祭りの仲間'));
        T.friends.forEach((id, i) => {
          if (id !== player.id) sel.add(new Option(name(i) + ' ♥' + journal().hearts[i], String(i)));
        });
        sel.value = String(who);
        sel.onchange = () => {
          who = Number(sel.value);
          render();
        };
        const high = L.level(journal().hearts[who]) >= 2 && !F.has(read(), day, 15);
        row.append(
          icon(speaker()),
          sel,
          button(
            tr('함께 축제 가기|Join the festival|一緒にお祭りへ') + (high ? '  +3' : ''),
            party,
            'primary23',
          ),
        );
        view.append(row);
        if (high)
          view.append(
            el(
              'p',
              name(who) +
                ' · ' +
                tr(
                  '손잡고 같이 가 줄래? 보여 줄 게 있어!|Walk with me? I have a surprise!|手をつないで行こう！見せたいものがあるよ。',
                ),
              'note23',
            ),
          );
        summaryLine(
          tr('오늘의 퀘스트|Daily quests|今日のクエスト') +
            '   ' +
            completed() +
            '/' +
            quests().length +
            '   ·   ✦ ' +
            F.balance(read()),
        );
        const list = el('div', '', 'list23');
        quests().forEach((q, i) => {
          const done = F.has(read(), day, i);
          const b = button(
            '',
            () => {
              if (q === 'party') party();
              else if (q === 'hunt') find(6);
              else if (q === 'work') show('book');
              else if (['talk', 'walk', 'hello', 'garden'].includes(q)) studio.open(1, who);
              else travel(q === 'water' ? 'garden' : q === 'pick' ? 'farm' : q, speaker());
            },
            done ? 'done23' : '',
          );
          b.append(
            icon(q === 'party' ? base() + 1 : taskIcon[q]),
            el('span', tr(tasks[F.has(read(), day, F.flags.water) && i === 1 ? 'water' : q])),
            el('b', done ? '✓' : '✦ ' + [3, 4, 5, 4, 5][i]),
          );
          b.disabled = done;
          list.append(b);
        });
        view.append(list);
        if (quests()[1] !== 'water' && !F.has(read(), day, 1))
          view.append(
            button(
              tr('두 번째 퀘스트 대신 꽃에 물 주기|Water flowers instead of quest 2|2番目の代わりに水やり'),
              () => travel('garden', speaker()),
              'alt23',
            ),
          );
      }
      summaryLine(tr('오늘의 마을 행사|Happening today|今日の催し'));
      const list = el('div', '', 'list23');
      for (const p of spots) {
        const b = button('', () => find(p.id));
        b.append(
          icon(p.i),
          el('span', tr(encounters[p.id])),
          el('b', p.found ? '✓' : guest ? '↗' : '✦ 3 ↗'),
        );
        list.append(b);
      }
      view.append(
        list,
        el(
          'p',
          tr(
            '맑은 밤에는 유성우, 비가 갠 날에는 꽃이 피어요. 날짜는 기기 기준이며 쉬어도 잃는 건 없어요.|Clear nights bring meteors. Flowers bloom after rain. Days use local time. Take a break anytime.|晴れた夜は流星群、雨上がりには花。端末の現地日付で更新。お休みも自由です。',
          ),
          'tip23',
        ),
      );
    }
    function calendar() {
      const nav = el('div', '', 'row23'),
        y = month.getFullYear(),
        m = month.getMonth();
      function turn(n) {
        month = new Date(y, m + n, 1, 12);
        focus = todayOf(month);
        render();
      }
      const todayOf = F.dateKey;
      nav.append(
        button('‹', () => turn(-1)),
        button(month.toLocaleDateString(state.lang, { year: 'numeric', month: 'long' }), () => {
          focus = day;
          month = F.dateOf(day);
          render();
        }),
        button('›', () => turn(1)),
      );
      view.append(nav);
      const grid = el('div', '', 'dates23');
      for (const name of tr('일 월 화 수 목 금 토|Su Mo Tu We Th Fr Sa|日 月 火 水 木 金 土').split(' '))
        grid.append(el('small', name));
      for (let i = 0; i < new Date(y, m, 1).getDay(); i++) grid.append(el('span'));
      for (let i = 1; i <= new Date(y, m + 1, 0).getDate(); i++) {
        const d = y * 10000 + (m + 1) * 100 + i;
        const b = button(
          String(i),
          () => {
            focus = d;
            render();
          },
          'season' + F.season(d),
        );
        b.title = tr(encounters[F.guestOf(d)]);
        if (d === day) b.setAttribute('aria-current', 'date');
        if (F.festival(d, read().birthday) >= 4) b.append(' ✦');
        b.setAttribute('aria-pressed', String(focus === d));
        grid.append(b);
      }
      view.append(
        grid,
        el(
          'p',
          showDate(focus) +
            ' · ' +
            tr(titles[F.festival(focus, read().birthday)]) +
            ' · ' +
            tr(encounters[F.guestOf(focus)]),
          'note23',
        ),
      );
      if (guest) return;
      summaryLine(tr('다시 즐기기|Replay a festival|いつでもお祭り'));
      view.append(
        el(
          'p',
          tr(
            '오늘만 풍경을 바꿔요. 축제 보상은 하루 한 번, 스탬프는 종류마다 남아요.|Replays last today. Earn candy once a day and collect each stamp.|今日だけの風景です。報酬は1日1回、スタンプは各種集められます。',
          ),
          'tip23',
        ),
      );
      const list = el('div', '', 'list23');
      titles.forEach((s, i) => {
        const b = button('', () => choose(i));
        b.append(icon([60, 76, 82, 96, 99, 93][i]), el('span', tr(s)), el('b', theme === i ? '✓' : '›'));
        list.append(b);
      });
      view.append(
        list,
        button(tr('달력에 맞추기|Use calendar season|暦に合わせる'), () => choose(-1)),
      );
      summaryLine(tr('내 생일 · 선택 사항|Birthday · optional|誕生日 · 任意'));
      const row = el('div', '', 'row23');
      function select(n, label, cur) {
        const sel = el('select');
        sel.setAttribute('aria-label', tr(label));
        sel.add(new Option(tr(label), '0'));
        for (let i = 1; i <= n; i++) sel.add(new Option(String(i), String(i)));
        sel.value = String(cur);
        row.append(sel);
        return sel;
      }
      const a = select(12, '월|Month|月', Math.floor(read().birthday / 100)),
        b = select(31, '일|Day|日', read().birthday % 100);
      const note = el(
        'p',
        tr(
          '월·일은 기기와 백업에만 저장돼요.|Only month and day are stored locally and in backups.|月日は端末とバックアップだけに保存。',
        ),
        'tip23',
      );
      row.append(
        button(tr('저장|Save|保存'), () => {
          const birthday = Number(a.value) * 100 + Number(b.value);
          if (!F.validBirthday(birthday)) {
            note.textContent = tr('날짜를 확인해 주세요.|Check the date.|日付を確認してください。');
            return;
          }
          if (
            change((s) => {
              s.birthday = birthday;
              if (birthday === day % 10000) s.when = 0;
              return true;
            })
          ) {
            flash = tr('생일을 저장했어요.|Birthday saved.|保存しました。');
            sync();
            redraw();
            panel.scrollTop = 0;
          }
        }),
        button(tr('지우기|Clear|解除'), () => {
          if (
            change((s) => {
              s.birthday = 0;
              return true;
            })
          ) {
            flash = '';
            sync();
            redraw();
          }
        }),
      );
      view.append(row, note);
    }
    function shop() {
      const s = read(),
        coins = F.balance(s);
      summaryLine(candy() + '  ✦ ' + coins);
      const nav = el('div', '', 'tabs23');
      T.seasons.forEach((a, k) => {
        const b = button(tr(['봄|Spring|春', '여름|Summer|夏', '가을|Fall|秋', '겨울|Winter|冬'][k]), () => {
          shelf = k;
          flash = '';
          render();
        });
        b.setAttribute('aria-pressed', String(shelf === k));
        nav.append(b);
      });
      view.append(nav);
      if (shelf !== F.palette(theme)) {
        view.append(
          button(
            tr(titles[shelf]) + ' · ' + tr('축제 열기|Open festival|開催する'),
            () => choose(shelf),
            'primary23',
          ),
        );
      }
      const grid = el('div', '', 'shop23'),
        on = shelf === F.palette(theme);
      for (const i of [100 + shelf, ...Array.from({ length: 10 }, (_, j) => 60 + shelf * 10 + j)]) {
        const owned = s.bought.includes(i),
          outfit = i >= 100,
          cost = F.price(i),
          equipped = s.wear === i;
        const label = outfit ? tr('의상|Outfit|衣装') + ' · ' + tr(outfits[shelf]) : V.names(i, state.lang);
        const b = button('', () => {
          if (owned && !outfit) {
            studio.place(i);
            return;
          }
          const ok = change((s) => {
            if (owned && outfit && s.bought.includes(i)) {
              s.wear = equipped ? 0 : i;
              return true;
            }
            return on && F.buy(s, i);
          });
          flash = ok
            ? label +
              ' · ' +
              tr(owned ? '변경 완료|Changed|変更しました' : '구매 완료|Purchased|購入しました') +
              (ok && !owned ? '  −' + cost : '')
            : tr(
                '잔액과 보관함을 확인해 주세요.|Check your balance and inventory.|残高と持ち物をご確認ください。',
              );
          sound.sound('fair');
          sync();
          redraw();
          panel.scrollTop = 0;
        });
        b.disabled = !owned && (!on || coins < cost);
        const status = owned
          ? tr(outfit ? (equipped ? '벗기|Take off|脱ぐ' : '입기|Wear|着る') : '배치|Place|配置')
          : '✦ ' + cost;
        b.append(icon(i), el('span', label), el('b', status));
        grid.append(b);
      }
      view.append(grid);
      summaryLine(tr(foods[shelf]) + ' · ' + tr('특별 선물|Special treat|特別な贈り物') + '  ✦ 2');
      const list = el('div', '', 'list23');
      T.friends.forEach((id, i) => {
        const done = F.has(s, day, 16 + i);
        const b = button('', () => {
          if (
            !change((s, life) => {
              if (!F.treat(s, day, i)) return false;
              life.hearts[i] = Math.min(99999, life.hearts[i] + 2);
              return true;
            })
          )
            return;
          const buddy = npcs().find((n) => n.id === id);
          if (buddy) buddy.greeting = 3;
          flash =
            name(i) +
            ' ♥ +2 · ' +
            tr(foods[shelf]) +
            '! ' +
            tr('다음엔 내가 챙겨 올게!|My treat next time!|今度は私が持ってくるね！');
          sound.sound('greet');
          render();
          panel.scrollTop = 0;
        });
        b.append(icon(id), el('span', name(i)), el('b', done ? '✓' : tr('선물|Give|贈る')));
        b.disabled = done || !on || coins < 2;
        list.append(b);
      });
      view.append(list);
    }
    function album() {
      const dates = Object.keys(read().ledger);
      for (const [labels, offset, pics, line, head] of [
        [titles, 21, [65, 76, 86, 96, 99, 93], souvenirs, '축제 스탬프|Festival stamps|お祭りスタンプ'],
        [encounters, 5, icons, memories, '이벤트 도감|Events|イベント図鑑'],
      ]) {
        const found = labels.map((_, i) => dates.find((d) => F.has(read(), d, offset + i)));
        summaryLine(tr(head) + ' · ' + found.filter(Boolean).length + '/' + labels.length);
        const list = el('div', '', 'album23');
        labels.forEach((v, i) => {
          const date = found[i],
            card = el('div', '', date ? '' : 'unknown23');
          card.append(
            icon(pics[i]),
            el('b', tr(v)),
            el(
              'small',
              date ? tr(line[i]) + ' · ' + F.dateOf(Number(date)).toLocaleDateString(state.lang) : '···',
            ),
          );
          list.append(card);
        });
        view.append(list);
      }
    }
    function ledger() {
      summaryLine(candy() + '  ✦ ' + F.balance(read()));
      const records = F.journal(read());
      if (VillagePlay.records(read().play).length)
        summaryLine(
          tr(
            '생활 거래 내역은 생활 → 기록에서 볼 수 있어요.|For household transactions, see Living → History.|暮らしの取引は「暮らし → 履歴」へ。',
          ),
        );
      if (!records.length)
        view.append(
          el('p', tr('첫 추억을 기다리고 있어요.|Your first memory awaits.|最初の思い出を待っています。')),
        );
      const list = el('div', '', 'ledger23');
      for (const { day: d, i, amount } of records) {
        const label =
          i < 5
            ? tr('퀘스트|Quest|クエスト') +
              ' · ' +
              tr(tasks[i === 1 && F.has(read(), d, F.flags.water) ? 'water' : F.plan(d, true)[i]])
            : i < 15
              ? tr('행사|Event|催し') + ' · ' + tr(encounters[i - 5])
              : i === 15
                ? tr('친구 초대|Invitation|招待')
                : name(i - 16) + ' ♥';
        list.append(
          el('small', F.dateOf(d).toLocaleDateString(state.lang)),
          el('span', label),
          el('b', (amount > 0 ? '+' : '') + amount),
        );
      }
      view.append(list);
      const items = el('div', '', 'ledger23');
      if (read().bought.length) summaryLine(tr('구매한 물건|Purchases|購入したもの'));
      for (const i of read().bought)
        items.append(
          icon(i),
          el('span', i < 100 ? V.names(i, state.lang) : tr(outfits[i - 100])),
          el('b', '−' + F.price(i)),
        );
      view.append(items);
    }
    function clock() {
      if (Date.now() - lastPoll < 1000 && Date.now() >= lastPoll) return;
      lastPoll = Date.now();
      if (today() !== day) {
        sync();
        if (!studio.editing()) redraw();
      }
      if (now() && book.canEnter() && !view.querySelector('.tabs23')) render();
      const hour = new Date().getHours();
      period = state.time !== 'day' || hour >= 18 || hour < 5 ? 'rest' : hour < 11 ? 'walk' : 'work';
    }
    function routine(dt) {
      stampTime = Math.max(0, stampTime - dt);
      if (pending >= 0) checkArrival();
      if (walkTo && !player.moving && !player.path.length) {
        const friend = npcs().find((n) => n.id === walkTo.id);
        if (!friend || studio.companion() !== walkTo.id || T.distance(player, walkTo) > 12) walkTo = null;
        else if (T.distance(player, friend) < 43 && T.clear(player, friend)) {
          player.dir = friend.dir = 'down';
          player.greeting = friend.greeting = 2;
          friend.play = 3;
          stampTime = 2.6;
          walkTo = null;
        }
      }
      for (const n of npcs()) if (n.play > 0) n.play -= dt;
      const friends = npcs().filter((n) => n.id !== 'courier' && !studio.tags(n.id));
      const key = period + state.id + theme + friends.map((a) => a.id).join();
      if (schedule !== key) {
        for (const a of npcs()) {
          a.idleNap = false;
          a.dance = 0;
          a.play = 0;
        }
        schedule = key;
        for (const n of friends) {
          const i = T.friends.indexOf(n.id);
          const dest = T.places[[6, 5, 3, 8][i]],
            home = T.places[i % 2 ? 1 : 2];
          const plaza = [
            [500, 434],
            [645, 441],
            [547, 478],
            [605, 469],
          ][i];
          const stop = [dest.x, dest.y + 34];
          n.waypoints =
            period === 'walk'
              ? [plaza, [686, 432], [564, 540], [399, 432]]
              : period === 'rest'
                ? [plaza, [518 + i * 28, 438], [home.x, home.y + 30], plaza]
                : [stop, [stop[0] + 20, stop[1]], plaza, [514 + i * 30, 438]];
          n.index = -1;
          n.path = [];
          n.idleNap = false;
        }
      }
      for (const a of friends) {
        a.idleNap = period === 'rest' && !a.moving && a.greeting <= 0 && a.wait > 0;
        if (a.greeting <= 0 && !a.idleNap && a.wait > 0 && a.wait < 1.5 && T.distance(a, player) < 180)
          a.dance = theme + 1;
        else a.dance = 0;
      }
      meetTime -= dt;
      if (meetTime < 0) {
        meetTime = 4;
        for (const a of friends) {
          const b = friends.find(
            (b) => b !== a && T.distance(a, b) < 84 && T.distance(a, b) > 23 && T.clear(a, b),
          );
          if (!b || a.greeting > 0 || b.greeting > 0) continue;
          for (const n of [a, b]) {
            n.play = 3.6;
            n.greeting = 2.6;
            n.dir = (n === a ? b : a).x > n.x ? 'right' : 'left';
          }
          meetTime = 18;
          break;
        }
      }
    }
    return {
      sync,
      open,
      render,
      notice,
      summary,
      mail,
      invite,
      greeting,
      climate,
      postcard,
      tap,
      clock,
      routine,
      nearby: () => spots.find((p) => !p.found && T.distance(player, p) < 36 && T.clear(player, p)),
      label: (id) => tr(encounters[id]),
      find,
      scene: () => ({ theme, spots, wear, stampTime }),
      cancel: () => {
        pending = -1;
        walkTo = null;
      },
    };
  }
  root.VillageFestival = { create };
})(globalThis);
