(function (root) {
  'use strict';
  const N = Neighbors,
    A = Porch,
    T = Town,
    C = Commons,
    L = VillageLife,
    F = TrailField,
    P = VillagePlay,
    I = VillageInterior,
    G = VillageGoods;
  const $ = (id) => document.getElementById(id);
  const tabs = [
    '주민 수첩|Neighbors|住民手帳',
    '보금자리|Homes|住まい',
    '마을 회관|Council|村役場',
    '관계도|Bonds|相関図',
    '장터|Market|市場',
    '추억|Memories|思い出',
  ];
  const regions = [
    '햇살 광장|Sun Court|ひだまり広場',
    '강가 마을|Riverbank|川辺の村',
    '숲속 마을|Woodland|森の村',
    '해변 마을|Seaside|浜辺の村',
    '언덕 마을|Hilltop|丘の村',
    '호숫가 마을|Lakeside|湖畔の村',
  ];
  const facilities = [
    '마을 회관|Town hall|村役場',
    '우체국|Post office|郵便局',
    '도서관|Library|図書館',
    '공원|Park|公園',
    '캠핑장|Camp|キャンプ場',
    '광장|Plaza|広場',
    '야외 공연장|Bandstand|野外ステージ',
    '장터|Market|市場',
  ];
  const jobs = [
    '농부|Farmer|農家',
    '제빵사|Baker|パン屋',
    '어부|Fisher|漁師',
    '목수|Carpenter|大工',
    '꽃집 주인|Florist|花屋',
    '연구원|Researcher|研究員',
    '음악가|Musician|音楽家',
    '화가|Painter|画家',
    '우편배달부|Courier|郵便屋',
    '찻집 주인|Tea maker|茶屋',
  ];
  const products = [
    '당근 꾸러미|Carrot basket|にんじん袋',
    '우유빵|Milk roll|ミルクパン',
    '해초 주먹밥|Sea rice ball|海苔おにぎり',
    '나무 팽이|Top|こま',
    '별꽃다발|Star bouquet|星の花束',
    '별자리 카드|Star card|星図',
    '작은 오르골|Music box|オルゴール',
    '수채 엽서|Painted postcard|絵葉書',
    '꽃 우표|Flower stamp|花切手',
    '꽃차|Petal tea|花茶',
  ];
  const traits = [
    '다정함|Warm|優しい',
    '수줍음|Shy|内気',
    '씩씩함|Bold|元気',
    '몽상가|Dreamer|夢見がち',
    '느긋함|Easygoing|のんびり',
    '호기심|Curious|好奇心旺盛',
    '장난꾸러기|Playful|お茶目',
    '꼼꼼함|Careful|几帳面',
  ];
  const hellos = [
    '왔구나! 네 자리는 비워 뒀어.|I saved you a seat!|席を空けておいたよ！',
    '저기… 같이 걸을래?|Um… care to walk?|あの…散歩しない？',
    '오늘도 힘차게 출발!|Off we go!|今日も出発！',
    '꿈에서 본 풍경이야.|Just like my dream.|夢で見た景色だね。',
    '잠깐 쉬었다 가자.|Let’s take it slow.|少し休もう。',
    '저 모퉁이엔 뭐가 있을까?|What’s around the bend?|角の先には何があるかな？',
    '짠! 오늘도 내가 먼저 찾았지?|Found you first!|先に見つけたよ！',
    '바람 방향까지 적어 뒀어.|I even noted the wind.|風向きもメモしたよ。',
  ];
  const outings = [
    '꽃 가꾸기|Gardening|花の手入れ',
    '물고기 구경|Fish watching|魚を見る',
    '차 마시기|Tea|お茶',
    '소풍|Picnic|遠足',
    '별 관찰|Stargazing|星を見る',
    '농사|Farming|畑仕事',
    '방 초대|Room visit|部屋に招待',
    '낚시|Fishing|釣り',
    '요리|Cooking|料理',
    '쇼핑|Shopping|買い物',
    '여행|Travel|旅行',
    '탐험|Explore|探検',
    '박물관|Museum|博物館',
    '축제|Festival|祭り',
    '집들이|House party|引っ越し祝い',
    '제작|Craft|工作',
    '생일 파티|Birthday|誕生会',
    '특산품 나누기|Market treat|おすそ分け',
    '이사 온 날|New home|引っ越し',
    '집 방문|Home visit|お宅訪問',
    '함께 운동|Exercise|運動',
    '선물 교환|Gift swap|贈り物交換',
    '함께 놀기|Play date|遊び仲間',
    '마음을 연 날|New bond|絆の記念',
  ];
  const states = [
    '물 주기|Watering|水やり',
    '산책|Walking|散歩',
    '일하는 중|Working|仕事',
    '쇼핑|Shopping|買い物',
    '식사|Eating|食事',
    '독서|Reading|読書',
    '낚시|Fishing|釣り',
    '채집|Gathering|採集',
    '운동|Exercise|運動',
    '친구 집 방문|Visiting|訪問',
    '전시 관람|Exhibits|見学',
    '축제|Festival|祭り',
    '취침|Asleep|就寝',
    '동행|Following|同行',
  ];
  const projects = [facilities[3], facilities[2], '시냇물 다리|Creek bridge|小川の橋', facilities[6]];
  const installs = [
    '돌길|Paving|石畳',
    '계단|Steps|階段',
    '다리|Bridge|橋',
    '울타리|Fences|柵',
    '가로등|Lights|街灯',
  ];
  const gardens = [
    '장미|Rose|バラ',
    '라벤더|Lavender|ラベンダー',
    '호박|Pumpkin|かぼちゃ',
    '과일나무|Fruit trees|果樹',
  ];
  const replies = [
    '응원 덕분에 용기가 났어.|Your support gave me courage.|応援で勇気が出たよ。',
    '네가 추천한 길로 걸어 봤어.|I tried your walking route.|教わった道を歩いたよ。',
    '저녁에 벤치에서 기다릴게.|Meet me by the bench tonight.|夕方ベンチで待ってるね。',
    '생일을 기억해 줬구나!|You remembered my birthday!|誕生日を覚えてくれたんだね！',
    '선물은 소중히 간직할게.|I’ll treasure your gift.|プレゼント、大事にするよ。',
    '우리 이제 이웃이야!|We’re neighbors now!|今日からご近所さん！',
    '다시 불러 주면 놀러 올게.|Invite me back anytime.|また呼んでね。',
    '너에게만 내 꿈을 들려줄게.|I want to share my dream with you.|夢を聞いてほしいな。',
  ];
  const routes = ['garden', 'aquarium', 'cafe', '', 'sky', 'farm', 'room', '', '', '', 'train'];
  const story = [
    '우편함에 답장이 와 있어요.|A reply is in the post.|返事が届きました。',
    '새 이웃이 생겼어요!|A new neighbor!|新しい隣人！',
    '함께한 순간을 앨범에 담았어요.|A memory for the album.|アルバムに残しました。',
  ];
  const el = (tag, cl = '', str = '') => {
    const e = document.createElement(tag);
    e.className = cl;
    e.textContent = str;
    return e;
  };
  const group = (parent, cl = 'row27') => {
    const e = el('div', cl);
    parent.append(e);
    return e;
  };
  function icon(i) {
    const e = el('span', 'icon27');
    e.innerHTML = A.face(i);
    return e;
  }
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  function create({
    cityHome,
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
    canPlay,
    goOut,
    trips,
    explore,
    living,
    fair,
    resetNear,
    jump,
  }) {
    const guest = visit.guest,
      journal = studio.journal,
      play = () => journal().fair.play,
      s = () => play().neighbors,
      cash = () => VillageFair.balance(journal().fair),
      day = L.day;
    const tr = (x) => G.tr(x, state.lang),
      areaName = (i) => tr(regions[i]),
      name = (i) => tr(N.rows[i].name),
      p = (i) => N.person(s(), i);
    const groupLabel = (a) =>
      a.lot < 8 ? tr(facilities[s().civic[a.lot]]) : areaName(a.region) + ' ' + ((a.lot % 8) + 1);
    function label(a) {
      if (a.neighbor !== undefined) return name(a.neighbor);
      const n = s().homes[a.lot - 8];
      return n >= 0 ? name(n) + ' · ' + tr('집|Home|家') : groupLabel(a);
    }
    let tab = 0,
      id = 0,
      owner = '',
      msg = '',
      plot = 8,
      region = 1,
      style = 0,
      sub = '',
      selected = -1,
      preview = null,
      screen,
      last = 0,
      stamp = 0,
      scope = 0,
      pending = false,
      viewRev = 0;
    const engine = C.create(
      (i, j, n) => apply({ op: 'meet', i, j, n }, true),
      (a) => speak(name(a.neighbor) + ' · ' + tr(hellos[N.rows[a.neighbor].character])),
    );
    const synced = () => engine.sync(s(), day(), journal().owner);
    function apply(action, auto = false) {
      if (guest || (!auto && journal().owner !== owner)) return false;
      const expected = auto ? s().rev : viewRev,
        key = journal().owner;
      let result;
      const ok = studio.change((cur) => {
        if (cur.owner !== key) return false;
        result = N.act(cur.fair.play, expected, action, day(), VillageFair.balance(cur.fair), P.owns);
        return !!result;
      });
      if (ok) {
        if (['settle', 'garden', 'leave', 'donate', 'street', 'civic'].includes(action.op)) {
          art.invalidate();
          resetNear();
        }
        if (!auto) {
          synced();
          sound.sound(result.coins > 0 ? 'greet' : 'tap');
          redraw();
        }
      }
      return ok ? result : false;
    }
    function run(a, line = '', after) {
      const out = apply(a);
      msg = out
        ? [
            line,
            out.delta ? '♥ +' + out.delta : '',
            out.coins ? '✦ ' + (out.coins > 0 ? '+' : '') + out.coins : '',
          ]
            .filter(Boolean)
            .join(' · ')
        : tr(
            '이미 처리했거나 재료 또는 별사탕이 부족해요. 최신 기록을 확인해 주세요.|Already processed or missing supplies. Check your latest record.|処理済みか材料不足です。最新の記録を確認してね。',
          );
      if (out) after?.();
      render();
    }
    function notice() {
      const b = $('neighbors');
      b.replaceChildren(icon(0), el('span', '', tr('주민|Locals|住民')));
      b.onclick = () => open();
    }
    function tick(dt) {
      if (!journal() || studio.editing()) return;
      stamp += dt;
      if (stamp > 0.5 || !engine.all().length) {
        synced();
        stamp = 0;
      }
      engine.tick(dt, s(), state, player, cam, canvas, fair.scene().theme >= 0);
    }
    function near() {
      const npc = engine.all().find((a) => !a.inside && T.distance(a, player) < 42 && T.clear(player, a));
      return npc || T.plots.find((a) => T.distance(a.door, player) < 27);
    }
    function interact(a) {
      if (a.neighbor !== undefined) return open(a.neighbor);
      if (a.lot < 8) {
        const j = s().civic[a.lot];
        if (!C.ready(s(), j)) return open(null, 2);
        if (guest) return open(null, 2);
        if (j === 1) return open(null, 5);
        if (j === 2 || j === 3) return open(null, 3);
        if (j === 4) return open();
        if (j === 7) return open(null, 4);
        return open(null, 2);
      }
      const i = s().homes[a.lot - 8];
      if (i >= 0 && cityHome(i)) return;
      if (i >= 0) return open(i, 0, 'inside');
      open(null, 1);
      region = a.region;
      plot = a.lot;
      render();
    }
    function tap(q) {
      const a = engine
        .all()
        .find((n) => !n.inside && Math.abs(q.x - n.x) < 17 && n.y - q.y >= -4 && n.y - q.y < 43);
      if (a) {
        if (T.distance(player, a) < 48) interact(a);
        else {
          a.hold = Math.max(3, T.distance(player, a) / 50);
          go(a);
        }
        return true;
      }
      const h = T.plots.find((n) => Math.abs(n.x - q.x) < 54 && q.y <= n.y + 5 && q.y > n.y - 88);
      if (!h) return false;
      if (T.distance(player, h.door) < 29) interact(h);
      else go(h.door);
      return true;
    }
    function atlas() {
      const a = $('pins27');
      a.replaceChildren();
      for (const r of T.districts) {
        const b = btn(areaName(r.j), () => {
          dismiss();
          go({ x: r.x + 145, y: r.y + 332 });
        });
        b.style.left = (100 * (r.x - T.west + 288)) / T.west + '%';
        b.style.top = (100 * (r.y + 176)) / T.H + '%';
        a.append(b);
      }
      $('plan27').onclick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const dest = {
          x: T.west + ((e.clientX - rect.left) * T.west) / rect.width,
          y: ((e.clientY - rect.top) * T.H) / rect.height,
        };
        dismiss();
        go(dest);
      };
    }
    function btn(str, fn, active = false, disabled = false) {
      const e = el('button', active ? 'chosen27' : '', str);
      e.disabled = disabled;
      e.type = 'button';
      e.onclick = fn;
      return e;
    }
    const B = (x, ...args) => btn(tr(x), ...args),
      words = (parent, str) => parent.append(el('p', '', tr(str)));
    function opt(parent, list, n, fn, title) {
      const e = el('select');
      e.setAttribute('aria-label', tr(title));
      for (const [i, x] of list) e.add(new Option(x, '' + i));
      e.value = '' + n;
      e.onchange = () => fn(+e.value);
      parent.append(e);
      return e;
    }
    function target() {
      const home = C.house(s(), id);
      plot = home?.lot ?? 8 + s().homes.indexOf(-1);
      if (plot < 8) plot = 8;
      region = Math.floor(plot / 8);
      style = home ? s().garden[id] : N.rows[id].hobby % 4;
    }
    function change(n) {
      tab = n;
      sub = '';
      msg = '';
      pending = false;
      selected = -1;
      preview = null;
      target();
      render();
    }
    function open(i = null, n = 0, mode = '') {
      if (!guest && !canPlay()) return show('book');
      synced();
      owner = journal().owner;
      id =
        i ??
        (guest ? s().homes.find((k) => k >= 0) : N.guests(s(), day())[0]) ??
        s().homes.find((k) => k >= 0) ??
        0;
      tab = n;
      scope = N.present(s(), id) ? 1 : 0;
      sub = mode;
      msg = '';
      pending = false;
      selected = -1;
      preview = null;
      target();
      show('parish');
    }
    function scene(t, override) {
      const mode =
        override ||
        (sub === 'inside'
          ? 'indoor'
          : tab === 1 || (tab === 2 && sub === 'civic')
            ? 'lot'
            : preview
              ? 'memory'
              : tab === 3
                ? 'group'
                : 'portrait');
      let data = s();
      if (preview?.length === 5 && mode === 'memory')
        data = { ...data, garden: data.garden.map((value, i) => (i === preview[0] ? preview[4] : value)) };
      if (tab === 2 && sub === 'civic' && selected >= 0) {
        const civic = data.civic.slice();
        [civic[plot], civic[selected]] = [civic[selected], civic[plot]];
        data = { ...data, civic };
      }
      return A.card(
        data,
        state,
        preview?.[0] ?? id,
        mode,
        t,
        preview?.[3] ?? -1,
        mode === 'street' ? Math.max(0, region - 1) : plot,
        style,
        preview?.[1] ?? 0,
      );
    }
    function animate(now) {
      if (!screen || !screen.isConnected || now - last < 95) return;
      last = now;
      I.draw(screen.getContext('2d'), scene(reduced.matches ? 0 : now / 1000));
    }
    function svg(mode) {
      const src = I.exportArt(scene(1, mode), 360, 200),
        a = el('a');
      a.download =
        'SNFX-' +
        (mode === 'group' ? 'Neighbors' : mode === 'street' ? 'Town' : 'Memory-' + (id + 1)) +
        '.svg';
      a.href = URL.createObjectURL(new Blob([src], { type: 'image/svg+xml;charset=utf-8' }));
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 18000);
    }
    function select(i) {
      id = i;
      sub = '';
      pending = false;
      selected = -1;
      preview = null;
      msg = '';
      target();
      render();
    }
    function roster(parent, ids) {
      const wrap = group(parent, 'list27');
      for (const i of ids) {
        const b = btn(name(i) + (N.present(s(), i) ? ' ⌂' : ''), () => select(i), i === id);
        b.prepend(icon(i));
        wrap.append(b);
        if (i === id)
          requestAnimationFrame(() => {
            if (b.isConnected) wrap.scrollTop = Math.max(0, b.offsetTop - 5);
          });
      }
    }
    function escort(n) {
      const out = s().friend === id || apply({ op: 'follow', i: id });
      if (s().friend !== id && !out) {
        msg = tr('먼저 말을 걸어 보세요.|Say hello first.|先に挨拶してね。');
        render();
        return;
      }
      if (routes[n] && n !== 10) return goOut(routes[n]);
      if (n === 7 || n === 8 || n === 15) return trips.open(n === 7 ? 0 : n === 8 ? 2 : 3);
      if (n === 9 || n === 14) return living.enter(n === 9 ? 1 : 0);
      if (n === 10 || n === 11 || n === 12) return explore.open(n === 12 ? 'museum' : 'port');
      if (n === 13) {
        viewRev = s().rev;
        apply({ op: 'outing', i: id, n });
        return fair.open();
      }
    }
    function render() {
      viewRev = s().rev;
      const root = $('parish');
      root.replaceChildren();
      $('panelTitle').textContent =
        'SNFX · ' + tr(tabs[tab]) + '   ' + (guest ? tr('방문 중|Visiting|訪問中') : '✦ ' + cash());
      const nav = group(root, 'row27 tabs27');
      tabs.forEach((x, n) => {
        if (!guest || n < 3) nav.append(B(x, () => change(n), tab === n));
      });
      const body = group(root, 'body27'),
        left = group(body, 'left27'),
        right = group(body, 'right27');
      screen = el('canvas', 'portrait27');
      screen.width = 360;
      screen.height = 200;
      screen.setAttribute('aria-label', name(id));
      left.append(screen);
      const status = el('div', 'status27', msg || name(id) + ' · ' + tr(hellos[N.rows[id].character]));
      status.setAttribute('role', 'status');
      left.append(status);
      const quick = group(left);
      const current = N.count(s());
      quick.append(
        el(
          'b',
          '',
          tr('주민|Residents|住民') +
            ' ' +
            current +
            '/40 · ' +
            tr('주거지|Districts|住宅地') +
            ' ' +
            N.unlocked(s()) +
            '/5',
        ),
      );
      if (!guest && s().friend >= 0)
        quick.append(
          btn(name(s().friend) + ' ×', () =>
            run({ op: 'follow', i: -1 }, tr('다음에 또 걸어요.|See you soon!|またね。')),
          ),
        );
      const meter = group(left, 'meter27');
      N.metrics(s()).forEach((n, j) => {
        if (guest && j === 1) return;
        const x = group(meter, 'metric27');
        x.append(el('span', '', tr(['인기|Appeal|人気', '행복|Joy|幸福', '환경|Nature|環境'][j]) + ' ' + n));
        const bar = el('progress');
        bar.value = n;
        bar.max = 100;
        x.append(bar);
      });
      const r = group(left);
      r.append(
        B('마을 SVG|Town SVG|村 SVG', () => svg('street')),
        B('단체사진 SVG|Group SVG|集合 SVG', () => svg('group')),
      );
      if (preview || sub === 'inside') r.append(B('추억 SVG|Memory SVG|思い出 SVG', () => svg()));
      const row = group(left);
      row.append(
        B('동쪽 광장으로|East plaza|東の広場へ', () => jump(C.civic(s(), 5).door)),
        B('분수 광장으로|Fountain|噴水広場へ', () => jump(T.home)),
      );
      [profile, housing, council, relations, market, album][tab](right);
      last = -1000;
      animate(performance.now());
      $('panel').scrollTop = 0;
    }

    function profile(parent) {
      const data = s(),
        r = N.rows[id],
        m = p(id),
        d = day(),
        home = C.house(data, id),
        actor = engine.find(id);
      const head = group(parent);
      head.append(
        el('strong', '', name(id) + ' · ' + tr(r.species)),
        el('span', '', tr(jobs[r.job]) + ' · ' + tr(traits[r.character])),
      );
      if (!guest) head.append(el('b', '', '♥ ' + m.xp));
      const dayLabel = Math.floor(r.birth / 100) + '/' + (r.birth % 100);
      parent.append(
        el(
          'small',
          '',
          tr('생일|Birthday|誕生日') +
            ' ' +
            dayLabel +
            ' · ' +
            tr(outings[r.hobby]) +
            ' · ' +
            TrailCatalog.name(r.food, state.lang),
        ),
      );
      const loc = home
        ? groupLabel(home)
        : actor
          ? tr(
              [facilities[4], '기차역|Station|駅', '항구|Harbor|港', facilities[5], facilities[5]][
                actor.visitor
              ] || states[13],
            )
          : tr('여행 중|Away|旅行中');
      const here = group(parent);
      here.append(el('span', '', loc + (actor ? ' · ' + tr(states[actor.activity]) : '')));
      if (actor)
        here.append(
          B('찾아가기|Find|会いに行く', () => {
            actor.hold = 12;
            const at = actor.inside ? home.door : actor;
            const q = [
              [-32, 0],
              [32, 0],
              [0, 30],
              [0, -30],
              [0, 0],
            ]
              .map(([x, y]) => ({ x: at.x + x, y: at.y + y }))
              .find((q) => T.clear(at, q));
            jump(q || at);
          }),
        );
      if (home)
        here.append(
          B(sub === 'inside' ? '집 앞|Outside|家の前' : '집 구경|Visit home|家を見る', () => {
            sub = sub === 'inside' ? '' : 'inside';
            preview = null;
            render();
          }),
        );
      if (!guest) {
        if (home && m.xp >= 8) {
          if (m.memory & 64) parent.append(el('p', 'note27', tr(r.ending)));
          else
            parent.append(
              B(
                '꿈 이야기 듣기|A dream of mine|夢の続き',
                () =>
                  run({ op: 'dream', i: id }, tr(r.ending), () => {
                    preview = [id, 23];
                    sub = '';
                  }),
                true,
              ),
            );
        }
        const line = group(parent);
        line.append(
          B(
            '대화하기|Chat|話す',
            () => {
              const text = tr(hellos[r.character]) + ' ' + tr(m.memory & 64 ? r.ending : r.story);
              if (N.done(data, id, d, 0)) {
                msg = text;
                render();
              } else run({ op: 'chat', i: id }, text);
            },
            !m.xp,
          ),
          B('편지 쓰기|Write|手紙', () => {
            sub = 'mail';
            render();
          }),
          B('선물하기|Gift|贈る', () => {
            sub = 'gift';
            render();
          }),
          B('함께하기|Together|一緒に', () => {
            sub = 'together';
            render();
          }),
        );
        const line2 = group(parent);
        if (!home)
          line2.append(
            B(
              '방문 초대|Invite over|招待',
              () =>
                run({ op: 'call', i: id }, tr('캠핑장에서 만나요!|See you at camp!|キャンプ場で会おう！')),
              false,
              data.call === id,
            ),
          );
        line2.append(
          B(
            home ? '집과 정원|House & garden|家と庭' : '이주 권유|Invite to move|移住を誘う',
            () => change(1),
            !home && m.xp >= 3,
            !(m.memory & 1) || m.xp < 3,
          ),
          B(
            s().friend === id ? '산책 마치기|End walk|散歩終了' : '같이 걷기|Walk together|一緒に歩く',
            () =>
              run(
                { op: 'follow', i: s().friend === id ? -1 : id },
                tr('다음 길에서 만나요.|See you on the path.|道で会おう。'),
              ),
            false,
            !m.xp,
          ),
        );
        if (!home && (!(m.memory & 1) || m.xp < 3))
          words(
            parent,
            '대화 후 ♥3이면 이웃이 돼요. 편지로 마음을 전해 보세요.|Chat and reach ♥3 to invite. Try a letter.|話して♥3で移住。手紙も書いてね。',
          );
        if (r.birth === d % 10000)
          line2.append(
            B(
              outings[16],
              () => run({ op: 'party', i: id }, tr(replies[3]), () => (preview = [id, 16])),
              true,
              N.done(data, id, d, 3),
            ),
          );
        if (['mail', 'gift', 'together'].includes(sub)) {
          if (sub === 'mail') {
            words(
              parent,
              '어떤 이야기를 보낼까요? 답장은 추억에 남아요.|Pick a note. Find replies in Memories.|返事は思い出に届きます。',
            );
            const bar = group(parent);
            [
              '응원 보낼게|Cheer up|応援してるよ',
              '산책길 추천|Trail tip|散歩の道',
              '저녁에 만나|Meet at dusk|夕方会おう',
            ].forEach((x, n) =>
              bar.append(
                B(
                  x,
                  () => run({ op: 'letter', i: id, n }, name(id) + ' · ' + tr(replies[n]), () => (sub = '')),
                  false,
                  N.done(data, id, d, 1),
                ),
              ),
            );
            if (N.done(data, id, d, 1)) words(parent, story[0]);
          }
          if (sub === 'gift') {
            const f = play().field,
              items = F.ids.filter((i) => F.bag(f, i) > 0),
              pieces = F.ids.filter((i) => i < 200 && (i < 84 || i >= 100) && P.owns(play(), i));
            const options = [
              ...items.map((i) => [i, TrailCatalog.name(i, state.lang) + ' ×' + F.bag(f, i)]),
              ...pieces.map((i) => [400 + i, '✧ ' + G.name(i, state.lang)]),
            ];
            const bar = group(parent),
              chosen = opt(bar, options, options[0]?.[0], () => {}, '선물|Gift|贈り物');
            bar.append(
              B(
                '선물 건네기|Give|渡す',
                () => {
                  const value = +chosen.value;
                  run(
                    { op: 'gift', i: id, item: value >= 400, n: value % 400 },
                    value === r.food
                      ? tr('내가 제일 좋아하는 음식이야!|My favorite dish!|大好物だ！')
                      : tr(replies[4]),
                    () => (sub = ''),
                  );
                },
                true,
                N.done(data, id, d, 4),
              ),
            );
            words(
              parent,
              '하루 한 번. 가방 물건은 1개 사용하고 ✧ 의상·가구는 같은 디자인을 나눠요.|Once a day. Use one item or share a ✧ design.|一日一回。持ち物は1個消費、✧はデザインを共有。',
            );
          }
          if (sub === 'together') together(parent);
          parent.append(
            B('수첩으로|Back|手帳へ', () => {
              sub = '';
              render();
            }),
          );
          return;
        }
      }
      const picker = group(parent);
      const guests = N.guests(data, day()),
        locals = data.homes.filter((i) => i >= 0);
      [
        guest ? '여행자|Travelers|旅人' : '오늘의 여행자|Visitors|旅人',
        '이웃|Locals|住民',
        '전체 40|All 40|全40',
      ].forEach((x, j) =>
        picker.append(
          B(
            x,
            () => {
              scope = j;
              render();
            },
            scope === j,
          ),
        ),
      );
      const list = [guests, locals, N.ids][scope];
      if (list.length) roster(parent, list);
      else
        words(
          parent,
          scope
            ? '아직 이웃이 없어요.|No neighbors yet.|住民はまだいません。'
            : '모두 이웃이 되었어요.|Everyone has settled in.|全員が住民です。',
        );
    }
    function together(parent) {
      const q = N.task(id, day()),
        d = day(),
        m = p(id);
      words(
        parent,
        [
          '꽃잎에 힘이 없네. 같이 물을 줄래?|The petals are drooping. Shall we water them?|花が元気ないね。一緒に水をあげよう。',
          '작은 물고기가 숨어 버렸어. 같이 찾아볼까?|My little fish hid. Can we spot it?|小さな魚が隠れたよ。一緒に探そう。',
          '찻잔을 하나 더 꺼냈어. 잠깐 쉴래?|I set out another cup. Take a break?|もう一つカップを用意したよ。休もう。',
          '도시락을 너무 많이 싸 왔어. 같이 먹자!|I packed too much lunch. Share it with me!|お弁当を作りすぎたよ。一緒に食べよう！',
          '낯선 별을 봤어. 같이 이름을 지어 줄래?|I found a new star. Help me name it?|知らない星だよ。名前をつけよう。',
          '새싹이 난 밭을 함께 돌보고 싶어.|Help me look after the seedlings?|芽が出た畑を一緒に見よう。',
          '네 방에서 노래 한 곡 듣고 싶어.|Could we play a song in your room?|君の部屋で音楽を聴きたいな。',
          '입질이 없어서 심심해. 옆에 앉을래?|No bites yet. Will you sit with me?|釣れなくて退屈。隣に座って。',
          '혼자 요리하긴 떨려. 맛을 봐 줄래?|I’m nervous about cooking. Be my taster?|料理が不安なんだ。味見してくれる？',
        ][q],
      );
      const bar = group(parent);
      bar.append(el('b', '', tr('오늘의 부탁|Request|お願い') + ' · ' + tr(outings[q])));
      bar.append(
        B(
          '보고 ✦3|Report ✦3|報告 ✦3',
          () =>
            run({ op: 'request', i: id, n: q }, tr('도와줘서 고마워!|Thanks for your help!|助かったよ！')),
          true,
          !N.done(s(), id, d, 8 + q) || N.done(s(), id, d, 2),
        ),
      );
      const options = group(parent);
      const sel = opt(
        options,
        outings.slice(0, 16).map((x, n) => [n, tr(x) + (N.done(s(), id, d, 8 + n) ? ' ✓' : '')]),
        selected < 0 ? q : selected,
        (n) => {
          selected = n;
          render();
        },
        '함께할 활동|Activity|活動',
      );
      const n = +sel.value;
      options.append(
        B(
          '함께 추억 남기기|Make a memory|思い出を作る',
          () =>
            run({ op: 'outing', i: id, n }, tr(story[2]) + ' · ' + tr(outings[n]), () => (preview = [id, n])),
          true,
          N.done(s(), id, d, n + 8),
        ),
      );
      if (n !== 3) parent.append(btn(tr(outings[n]) + ' ↗', () => escort(n), false, !m.xp));
      if (n === 10)
        parent.append(
          btn(
            'SNFX-Train ↗',
            () => {
              if (s().friend === id || apply({ op: 'follow', i: id })) goOut('train');
            },
            false,
            !m.xp,
          ),
        );
      words(
        parent,
        '↗ 함께 현장으로 떠나요. 활동마다 하루 한 번 친밀도가 올라요.|↗ Visit together. Each activity earns hearts once a day.|↗ 一緒に出かけよう。活動ごとに一日一回親密度が上がります。',
      );
    }
    function housing(parent) {
      const data = s(),
        home = C.house(data, id),
        lot = T.plots[plot];
      const row = group(parent);
      const open = N.unlocked(data);
      row.append(el('b', '', name(id) + ' · ' + (home ? groupLabel(home) : tr('새 집|New home|新居'))));
      opt(
        row,
        regions.slice(1).map((x, j) => [j + 1, tr(x) + (j >= open ? ' · ' + N.levels[j] + '⌂' : '')]),
        region,
        (n) => {
          region = n;
          plot = n * 8;
          msg = '';
          pending = false;
          render();
        },
        '주거지|Neighborhood|住宅地',
      );
      const lock = region > open;
      const grid = group(parent, 'lots27');
      for (let j = 0; j < 8; j++) {
        const index = region * 8 + j,
          k = data.homes[index - 8];
        const b = btn(
          j + 1 + ' · ' + (k < 0 ? tr(lock ? '숲|Grove|林' : '빈터|Plot|空き地') : name(k)),
          () => {
            pending = false;
            plot = index;
            msg = '';
            render();
          },
          plot === index,
        );
        if (k >= 0) b.prepend(icon(k));
        grid.append(b);
      }
      if (lock) {
        parent.append(
          el(
            'p',
            '',
            tr('역대 최대 주민 수|Peak population|最多住民数') +
              ' ' +
              data.high +
              ' / ' +
              N.levels[region - 1],
          ),
        );
        return;
      }
      const resident = data.homes[plot - 8],
        blocked = resident >= 0 && resident !== id;
      const ok = !blocked && T.reachable(lot);
      const r = group(parent);
      r.append(
        el(
          'b',
          '',
          groupLabel(lot) +
            ' · ' +
            tr(
              blocked
                ? '다른 이웃의 집|Occupied|入居済み'
                : ok
                  ? '통행 가능|Path clear|通行可'
                  : '길 막힘|Blocked|通行不可',
            ),
        ),
      );
      r.append(
        B('걸어가기|Walk there|歩いて行く', () => {
          dismiss();
          go(lot.door);
        }),
        B('바로 이동|Jump|移動', () => jump(lot.door)),
      );
      if (resident >= 0) r.append(btn(name(resident) + ' ↗', () => open(resident, 0, 'inside')));
      if (guest) return;
      const colors = group(parent);
      gardens.forEach((x, j) =>
        colors.append(
          B(
            x,
            () => {
              style = j;
              msg = '';
              render();
            },
            style === j,
          ),
        ),
      );
      const same = id === resident,
        can = p(id).memory & 1 && p(id).xp >= 3;
      if (!can)
        parent.append(B('대화 후 ♥3에 이주 가능|Chat and reach ♥3|話して♥3で移住', () => change(0)));
      const bar = group(parent);
      bar.append(
        B(
          same
            ? '정원 적용|Update garden|庭を更新'
            : home
              ? '집 이동 확정|Move house|家を移動'
              : '입주 확정|Move in|入居決定',
          () => {
            if (!T.reachable(lot)) return;
            run(
              { op: same ? 'garden' : 'settle', i: id, n: plot - 8, j: style },
              name(id) + ' · ' + tr(home ? '새 단장을 마쳤어요!|All settled!|模様替えしたよ！' : story[1]),
            );
          },
          true,
          !ok || !can || (same && style === s().garden[id]),
        ),
      );
      if (home)
        bar.append(
          B(pending ? '전출 확정|Confirm move out|転出確定' : '다른 마을로 이사|Move out|引っ越す', () => {
            if (pending) return run({ op: 'leave', i: id }, tr(replies[6]), () => (pending = false));
            pending = true;
            msg = tr(
              '친밀도와 추억은 남아요. 다시 초대할 수 있어요.|Keep bonds and memories. Invite back anytime.|絆と思い出は残り、再び招待できます。',
            );
            render();
          }),
        );
      words(
        parent,
        '집은 빈 부지에만 옮길 수 있어요. 이웃이 늘면 새 주거지가 열립니다.|Move onto an empty plot. More residents open new districts.|空き地に移動できます。住民が増えると新しい地区が開きます。',
      );
    }

    function council(parent) {
      const data = s(),
        wrap = group(parent),
        map = data.civic.map((v, j) => [j, j + 1 + ' · ' + tr(facilities[v])]);
      opt(
        wrap,
        regions.map((x, n) => [n, tr(x)]),
        region,
        (n) => {
          region = n;
          msg = '';
          render();
        },
        '지역|Area|地域',
      );
      wrap.append(B('바로 이동|Jump|移動', () => jump(T.plots[region * 8].door)));
      if (sub === 'civic') {
        words(parent, '두 시설의 자리를 바꿔요.|Swap two public lots.|施設を入れ替えます。');
        const line = group(parent);
        opt(
          line,
          map,
          selected,
          (n) => {
            selected = n;
            msg = '';
            render();
          },
          '출발지|From|移動元',
        );
        opt(
          line,
          map,
          plot,
          (n) => {
            plot = n;
            msg = '';
            render();
          },
          '도착지|To|移動先',
        );
        const pass = plot !== selected && T.reachable(T.plots[selected]) && T.reachable(T.plots[plot]);
        line.append(
          B(
            '교환 확정|Confirm swap|交換確定',
            () =>
              run(
                { op: 'civic', j: selected, n: plot },
                tr('새 자리에 문을 열었어요.|Reopened!|移転しました。'),
                () => change(2),
              ),
            true,
            !pass,
          ),
          B('취소|Cancel|取消', () => change(2)),
        );
        return;
      }
      const grid = group(parent, 'lots27');
      map.forEach(([n, x]) =>
        grid.append(btn(x + (C.ready(data, data.civic[n]) ? '' : ' ⌛'), () => jump(T.plots[n].door))),
      );
      if (!guest)
        parent.append(
          B('시설 위치 교환|Swap facilities|施設の移動', () => {
            selected = 0;
            plot = 1;
            sub = 'civic';
            msg = '';
            render();
          }),
        );
      words(parent, '공동 건설 · 별사탕 기부|Community projects · Contribute candy|共同建設・星飴寄付');
      projects.forEach((x, j) => {
        const r = group(parent, 'row27 line27'),
          n = N.costs[j] - data.work[j];
        r.append(el('b', '', tr(x) + ' ' + data.work[j] + '/' + N.costs[j] + (!n ? ' ✓' : '')));
        const give = (k) =>
          run(
            { op: 'donate', j, n: k },
            tr(x) + ' · ' + tr(k === n ? '완공!|Complete!|完成！' : '고마워요!|Thanks!|ありがとう！'),
          );
        if (!guest && n) {
          r.append(btn('✦ 1', () => give(1), false, !cash()));
          if (n > 1) r.append(btn('✦ ' + n, () => give(n), false, cash() < n));
        }
      });
      if (region > N.unlocked(data)) {
        words(
          parent,
          '이웃이 더 모이면 단장할 수 있어요.|Welcome more neighbors to decorate.|住民が増えると設置できます。',
        );
        return;
      }
      words(parent, '지역 단장 · 각 ✦1|Area improvements · ✦1 each|地区整備・各✦1');
      const row = group(parent);
      installs.forEach((x, n) => {
        const ok = !!(data.streets[region] & (1 << n)) || (n === 2 && !region && N.built(data, 2));
        row.append(
          btn(
            tr(x) + (ok ? ' ✓' : ''),
            () => run({ op: 'street', j: region, n }, areaName(region) + ' · ' + tr(x)),
            ok,
            guest || ok || cash() < 1 || (n === 2 && (!region || !N.built(data, 2))),
          ),
        );
      });
    }
    const locals = () => s().homes.filter((n) => n >= 0);
    function relations(parent) {
      const a = locals(),
        data = s();
      if (a.length < 2) {
        words(
          parent,
          '이웃 두 명부터 서로의 이야기가 시작돼요.|Two neighbors can begin a friendship.|二人から絆が始まります。',
        );
        parent.append(B(tabs[0], () => change(0)));
        return;
      }
      if (!a.includes(id)) id = a[0];
      if (!a.includes(selected) || selected === id) selected = a.find((k) => k !== id);
      const choose = (i, j) => {
        id = i;
        selected = j;
        preview = [i, 22, day(), j];
        msg = '';
        render();
      };
      const r = group(parent),
        j = selected;
      opt(
        r,
        a.map((i) => [i, name(i)]),
        id,
        (n) => choose(n, n === j ? id : j),
        '주민|Resident|住民',
      );
      opt(
        r,
        a.filter((i) => i !== id).map((i) => [i, name(i)]),
        j,
        (n) => choose(id, n),
        '이웃|Neighbor|隣人',
      );
      const kind = (x, y) =>
        tr(
          N.bond(data, x, y) >= 8
            ? '절친|Best friends|親友'
            : N.rows[x].hobby === N.rows[y].hobby
              ? '취미 친구|Hobby pals|趣味仲間'
              : '이웃|Neighbors|ご近所',
        );
      r.append(el('b', '', kind(id, j) + ' ♥ ' + N.bond(data, id, j)));
      const bar = group(parent),
        edge = data.links[N.key(id, j)];
      outings
        .slice(19, 23)
        .forEach((x, n) =>
          bar.append(
            B(
              x,
              () =>
                run(
                  { op: 'meet', i: id, j, n },
                  name(id) + ' ♡ ' + name(j) + ' · ' + tr(x),
                  () => (preview = [id, 19 + n, day(), j]),
                ),
              false,
              edge?.[1] === day() && edge[2] & (1 << n),
            ),
          ),
        );
      words(
        parent,
        '함께 보낸 시간 · 길에서 만난 이웃도 가까워져요.|Shared moments · Neighbors bond on walks too.|道で会った住民も仲良くなります。',
      );
      const list = group(parent, 'stack27');
      const edges = Object.entries(data.links)
        .map(([k, v]) => [Math.floor(+k / 40), +k % 40, v[0]])
        .filter(([x, y]) => a.includes(x) && a.includes(y))
        .sort((a, b) => b[2] - a[2]);
      for (const [x, y, b] of edges) {
        const e = btn(name(x) + ' ─ ' + name(y) + ' · ' + kind(x, y) + ' ♥ ' + b, () => choose(x, y));
        e.prepend(icon(x), icon(y));
        list.append(e);
      }
      const l = group(parent, 'stack27');
      for (const i of a) {
        const e = btn(name(i) + ' · ♥ ' + p(i).xp, () => open(i));
        e.prepend(icon(i));
        l.append(e);
      }
    }
    function market(parent) {
      const d = day(),
        a = locals();
      words(
        parent,
        '이웃 노점 · 오늘 만든 특산품을 나눠요.|Stalls · Share today’s goods.|屋台・今日の名物を分けよう。',
      );
      if (!a.length)
        words(
          parent,
          '첫 주민이 오면 노점이 열려요.|Stalls open after the first move.|最初の住民が来ると屋台が開きます。',
        );
      const wrap = group(parent, 'stack27');
      for (const i of a) {
        const b = group(wrap, 'row27 line27'),
          k = N.rows[i].job;
        b.append(
          icon(i),
          btn(
            name(i) + ' · ' + tr(products[k]) + ' ×' + p(i).stock,
            () => {
              id = i;
              msg = tr(jobs[k]);
              render();
            },
            i === id,
          ),
          btn(
            N.done(s(), i, d, 5) ? '✓' : '✦ 1',
            () => {
              id = i;
              run({ op: 'buy', i }, name(i) + ' · ' + tr(products[k]));
            },
            false,
            !cash() || N.done(s(), i, d, 5),
          ),
          B(
            '나누기|Share|分ける',
            () => {
              id = i;
              run({ op: 'share', i }, tr(story[2]), () => (preview = [i, 17]));
            },
            false,
            !p(i).stock,
          ),
        );
      }
      words(parent, '오늘의 의뢰 게시판 · 각 ✦3|Requests · ✦3 each|お願い・各✦3');
      const box = group(parent, 'stack27');
      for (const i of [...a, ...N.guests(s(), d)]) {
        const b = btn(
          name(i) + ' · ' + tr(outings[N.task(i, d)]) + (N.done(s(), i, d, 2) ? ' ✓' : ' ↗'),
          () => open(i, 0, 'together'),
        );
        b.prepend(icon(i));
        box.append(b);
      }
    }
    function album(parent) {
      const data = s();
      parent.append(B('백업 · 복구|Backup · Restore|保存・復元', () => studio.open(3)));
      const notes = [
        '이사 왔어요|Moved in|入居',
        '의뢰 완료|Helped out|お願い達成',
        outings[16],
        '다시 만나요|See you soon|またね',
        ...projects,
        ...outings.slice(19, 23),
      ];
      const block = (x) => {
        words(parent, x);
        return group(parent, 'stack27');
      };
      const news = block('마을 소식|Town paper|村だより');
      for (const [kind, i, j, d] of data.news)
        news.append(
          el(
            'div',
            '',
            d + ' · ' + (i >= 0 ? name(i) + ' ' : '') + (kind >= 8 ? name(j) + ' ' : '') + tr(notes[kind]),
          ),
        );
      const letters = block('우편함|Letters|郵便箱');
      for (const [i, k, d] of data.letters)
        letters.append(
          btn(d + ' · ' + name(i) + ' · ' + tr(k === 7 ? N.rows[i].ending : replies[k]), () => open(i)),
        );
      const photos = block('사진첩|Album|アルバム');
      for (const record of data.photos) {
        const [i, k, d, j] = record,
          e = btn(
            d + ' · ' + name(i) + (j >= 0 ? ' ♡ ' + name(j) : '') + ' · ' + tr(outings[k]),
            () => {
              preview = record;
              id = i;
              msg = tr(outings[k]);
              render();
            },
            preview === record,
          );
        e.prepend(icon(i));
        photos.append(e);
      }
      for (const box of [news, letters, photos])
        if (!box.childElementCount)
          words(
            box,
            '이웃과 첫 이야기를 만들어 보세요.|Meet a neighbor to start a story.|住民との物語を始めよう。',
          );
    }
    return {
      open,
      render,
      animate,
      tick,
      notice,
      tap,
      near,
      label,
      interact,
      atlas,
      areaName,
      all: engine.all,
    };
  }
  root.VillageParish = { create };
})(globalThis);
