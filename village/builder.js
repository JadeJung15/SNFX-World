// UI adapter. The editor owns a draft. Only Apply crosses into the local ledger.
(function (root) {
  'use strict';
  const C = City,
    U = Avenue,
    G = VillageGoods,
    { W, H, at, X, Y, range, district, zone, front, home: HOUSE } = C;
  const groups = [
    '버들 강변 · 주거|Willow · Homes|柳川・住宅',
    '살구 거리 · 상업|Apricot · Shops|杏通り・商業',
    '이슬 숲 · 보호|Dew · Reserve|露の森・保護',
    '밀밭 마을 · 농업|Wheat · Farms|麦村・農業',
    '별 언덕 · 관광|Star Hill · Sights|星の丘・観光',
    '조개 만 · 항구|Shell Bay · Port|貝の湾・港',
  ];
  const terrain = [
    '잔디|Grass|芝生',
    '흙|Soil|土',
    '모래사장|Beach|砂浜',
    '돌|Rock|石',
    '눈|Snow|雪',
    '강·바다|River / sea|川・海',
    '연못·호수|Pond / lake|池・湖',
    '폭포|Falls|滝',
    '길 지우기|Clear path|道を消す',
    '도로|Road|道路',
    '골목·전차|Tram lane|路地・市電',
    '계단|Steps|階段',
    '다리|Bridge|橋',
    '터널|Tunnel|トンネル',
    '나무 데크|Deck|デッキ',
    '자전거길|Cycle path|自転車道',
    '철도|Rail|線路',
    '해안 산책로|Promenade|遊歩道',
    '높이기|Raise|高く',
    '낮추기|Lower|低く',
  ];
  const rides = [
    '전기버스|E-bus|電気バス',
    '자전거|Bicycle|自転車',
    '노면전차|Tram|市電',
    '기차|Train|鉄道',
    '배|Ferry|船',
    '케이블카|Cable car|ロープウェイ',
  ];
  const tabs = [
    '산책|Walk|散歩',
    '지형|Land|地形',
    '건설|Build|建設',
    '교통|Transit|交通',
    '지도|Map|地図',
    '회관|Hall|役場',
    '설계도|Plans|設計図',
  ];
  const error = {
    door: '입구나 통로가 막혀요. 계단이나 다리를 놓아 주세요.|Keep entrances connected with steps or bridges.|入口や道が塞がります。階段や橋を置いてね。',
    line: '두 정거장을 길로 연결해 주세요. 배는 물가에서 출발해요.|Check the line and both stops. Boats need a shore.|線路と両端を確認してね。船は水辺から。',
    surface:
      '물 위에는 다리와 데크, 산책로를 놓을 수 있어요.|Use a bridge, deck or promenade on water.|水上には橋やデッキ、遊歩道を置けます。',
    overlap: '길·건물과 겹치거나 지면 높이가 달라요.|Keep a level, clear plot.|平らな空き地に置いてね。',
    bounds: '지도 범위를 벗어났어요.|Outside the map.|地図の外です。',
    actor: '친구가 지나갈 공간을 남겨 주세요.|Leave room for a walker.|歩ける場所を残してね。',
    locked:
      '아직 잠긴 구역이나 시설이에요. 회관에서 확인해 주세요.|District or building locked. Check the hall.|未開放です。役場を見てね。',
    limit: '설계도 한도에 도달했어요.|Plan at capacity.|設計図がいっぱいです。',
  };
  function el(tag, text = '', cls = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    e.className = cls;
    return e;
  }
  function btn(s, fn, active = false, disabled = false) {
    const b = el('button', s, active ? 'chosen28' : '');
    b.type = 'button';
    b.disabled = disabled;
    b.onclick = fn;
    return b;
  }
  function row(...items) {
    const d = el('div', '', 'row28');
    d.append(...items);
    return d;
  }
  function select(label, list, value, fn) {
    const s = el('select');
    s.setAttribute('aria-label', label);
    for (const [v, name] of list) s.add(new Option(name, v));
    s.value = value;
    s.onchange = () => fn(s.value);
    return s;
  }
  function saveFile(name, data, type) {
    const link = el('a');
    link.download = 'SNFX-' + name;
    link.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 15000);
  }
  const position = (i) => X(i) + 1 + ',' + (Y(i) + 1);
  function create({
    state,
    studio,
    visit,
    player,
    show,
    dismiss,
    go,
    parish,
    explore,
    fair,
    sound,
    redraw,
    travel,
  }) {
    const by = (id) => document.getElementById(id),
      box = by('city'),
      guest = visit.guest;
    const journal = () => studio.journal(),
      play = () => journal().fair.play,
      account = () => play().city,
      money = () => VillageFair.balance(journal().fair);
    const tr = (s) => G.tr(s, state.lang),
      label = () => tr('도시 건설|City|街づくり'),
      local = () => play().neighbors.homes.filter((i) => i >= 0);
    const animal = (id) => tr(Neighbors.rows[id % 40].name),
      title = (k) =>
        k < HOUSE
          ? tr(U.names[k])
          : animal(C.resident(k)) + tr(k >= C.garden ? '의 정원|’s garden|の庭' : '의 집|’s home|の家');
    const area = (z) => plan.names[z] || tr(groups[z]),
      point = (i) => ({ x: X(i) + 0.5, y: Y(i) + 0.5 });
    const gate = { city: true, door: { x: 3410, y: 748 } },
      near = () => (Math.hypot(player.x - gate.door.x, player.y - gate.door.y) < 32 ? gate : null);
    function notice() {
      const b = by('buildCity');
      b.innerHTML =
        '<svg viewBox="-39 -64 78 70" width="30" height="28" aria-hidden="true">' +
        G.svg(U.object(2, 0, 25, state)) +
        '</svg>';
      b.append(label());
      b.onclick = () => open();
    }
    function tap(q) {
      if (Math.abs(q.x - gate.door.x) > 38 || Math.abs(q.y - gate.door.y + 27) > 38) return false;
      if (near()) open(C.gate);
      else go(gate.door);
      return true;
    }
    function home(id) {
      if (!account().main || (free && dirty())) return false;
      const house = C.unpack(account().main)?.things.find((t) => t[0] === HOUSE + id);
      if (!house) return false;
      if (free) {
        free = false;
        reset(front(house));
      }
      open(front(house));
      return true;
    }
    let active = false,
      free = false,
      tab = 0,
      owner,
      revision,
      code,
      plan,
      g,
      sim,
      scene,
      weather,
      cam,
      follow = true,
      zoom = 1,
      pan = false,
      drag,
      hover = -1,
      dir,
      prev,
      frames = 0,
      clock = 0,
      fps = 0;
    let canvas,
      ctx,
      side,
      bar,
      hint,
      line,
      nav,
      actions,
      map,
      hud,
      focus,
      metric,
      stamp,
      undo = [],
      redo = [],
      tool = 1,
      radius = 0,
      square = false,
      kind = 2,
      rot = 0,
      color = 25,
      group = 0,
      mode = 'new',
      moving = -1,
      material = -1,
      start = -1,
      vehicle = 0,
      stop = 0,
      chart = 0,
      flash,
      alarm,
      flashUntil = 0,
      routeEdit = false;
    const slot = () => (free ? 'free' : 'main'),
      base = () => account()[slot()] || C.original,
      dirty = () => base() !== code;
    const actors = () => [sim.player, ...sim.residents];
    const editing = () => tab === 1 || tab === 2 || (tab === 3 && routeEdit);
    function say(msg, bad = false) {
      hint.textContent = msg;
      hint.classList.toggle('bad28', bad);
    }
    function center(i) {
      cam = point(i);
      follow = false;
      hover = -1;
    }
    function focusPlayer() {
      follow = true;
      cam = { x: sim.player.x + 0.5, y: sim.player.y + 0.5 };
    }
    function load(p, i, graph = C.graph(p), keep = false) {
      const before = keep ? sim : null;
      plan = p;
      code = C.pack(plan);
      g = graph;
      const friends = local();
      if (friends.length < 4)
        for (const id of Neighbors.guests(play().neighbors, VillageFair.dateKey(new Date())))
          if (!friends.includes(id) && friends.length < 4) friends.push(id);
      sim = CityRoutes.create(p, g, friends, i);
      if (before) {
        const old = new Map(before.residents.map((a) => [a.id, a]));
        for (const a of sim.residents) {
          const n = old.get(a.id)?.i;
          if (g.seen[n]) Object.assign(a, { i: n, x: X(n), y: Y(n) });
        }
      }
      scene = U.world(plan, g, sim, weather);
      stop = Math.min(stop, Math.max(0, sim.stops.length - 1));
      stamp = null;
    }
    function reset(i) {
      owner = journal().owner;
      revision = account().rev;
      undo = [];
      redo = [];
      drag = null;
      start = moving = hover = -1;
      routeEdit = false;
      mode = 'new';
      material = -1;
      load(C.unpack(base()), i);
      focusPlayer();
    }
    function open(i) {
      if (!active && owner !== journal().owner) {
        free = false;
        tab = 0;
      }
      if (!weather) weather = {};
      if (!active) Object.assign(weather, { time: state.time, season: state.season, weather: state.weather });
      if (!plan || owner !== journal().owner || account().rev !== revision || !dirty())
        reset(i ?? (owner === journal().owner ? sim?.player.i : undefined) ?? C.start);
      else if (i !== undefined && g.seen[i]) {
        load(plan, i, g, true);
        focusPlayer();
      }
      if (i !== undefined) {
        tab = 0;
        routeEdit = false;
        pan = false;
      }
      active = true;
      show('city');
    }
    function close() {
      if (!active) return;
      active = false;
      prev = dir = drag = null;
      hover = -1;
      flash = null;
    }
    const locked = () => guest || sim.player.ride || sim.player.trip;
    let transitLock = false;
    function fail(reason, i) {
      if (i >= 0) {
        alarm = i;
        flashUntil = performance.now() + 1700;
      }
      say(tr(error[reason] || error.bounds) + (i >= 0 ? ' · ' + position(i) : ''), true);
      return false;
    }
    function change(modify, where, construction = false) {
      if (locked()) return false;
      const p = structuredClone(plan);
      modify(p);
      if (p.things.length > 900 || p.lines.length > 32 || p.stars.length > 32) return fail('limit');
      const next = C.graph(p);
      if (next.why) return fail(next.why, next.i);
      if (!C.available(account(), p, free)) return fail('locked', where);
      const stranded = actors().find((a) => !a.ride && !next.seen[a.i]);
      if (stranded) return fail('actor', stranded.i);
      const packed = C.pack(p);
      if (packed.length > 42000) return fail('limit');
      if (packed === code) return false;
      undo.push(code);
      if (undo.length > 70) undo.shift();
      redo = [];
      load(p, sim.player.i, next, true);
      if (where >= 0) {
        flash = { i: where, t: performance.now(), construction };
        sound.sound('tap');
      }
      say(tr('미리보기 · 저장하면 반영돼요.|Preview · Save to apply.|プレビュー・保存で反映'));
      footer();
      return true;
    }
    function history(src, dst) {
      if (!src.length || locked()) return;
      dst.push(code);
      load(C.unpack(src.pop()), sim.player.i, undefined, true);
      moving = start = -1;
      mode = 'new';
      refresh();
    }
    const bill = () => (free ? 0 : C.quote(account(), plan).total);
    function commit(op) {
      if (locked() || owner !== journal().owner) return;
      let paid;
      const ok = studio.change((j) => {
        if (j.owner !== owner) return false;
        paid = C.act(
          j.fair.play,
          revision,
          { ...op, free, avoid: actors().map((a) => a.i) },
          VillageFair.balance(j.fair),
        );
        return !!paid;
      });
      if (!ok) {
        say(
          tr(
            '저장하지 못했어요. 잔액·빈터·다른 창의 저장을 확인해 주세요.|Not saved. Check funds, space and other tabs.|残高、空き地、別タブを確認してね。',
          ),
          true,
        );
        return;
      }
      const i = sim.player.i,
        view = cam,
        followed = follow;
      const before = plan,
        walkers = sim.residents;
      reset(i);
      cam = view;
      follow = followed;
      for (const a of sim.residents) {
        const j = walkers.find((n) => n.id === a.id)?.i;
        if (g.seen[j]) Object.assign(a, { i: j, x: X(j), y: Y(j) });
      }
      const added = plan.things.find((q) => !before.things.some((t) => t[1] === q[1] && t[0] === q[0]));
      if (added) {
        center(added[1]);
        flash = { i: added[1], t: performance.now(), construction: true };
      }
      refresh();
      sound.sound('greet');
      redraw();
      if (!studio.durable()) {
        say(
          tr(
            '저장 공간이 부족해요. 창을 닫기 전에 기록을 내보내 주세요.|Storage full. Export a backup before closing.|空き容量不足です。閉じる前にバックアップしてね。',
          ),
          true,
        );
        return;
      }
      say(
        tr('저장 완료|Saved|保存しました') +
          ' · ' +
          (free ? '∞' : '✦ ' + (paid.coins > 0 ? '+' : '') + paid.coins),
      );
    }
    function footer() {
      actions.replaceChildren();
      if (guest) {
        actions.append(el('strong', tr('방문 중 · 읽기 전용|Visiting · Read only|見学中・読み取り専用')));
        return;
      }
      const amount = bill(),
        busy = !!locked(),
        caption = tr('도시 저장|Save city|都市を保存');
      if (undo.length || redo.length || dirty() || editing()) {
        const back = btn('↶', () => history(undo, redo), false, busy || !undo.length),
          next = btn('↷', () => history(redo, undo), false, busy || !redo.length);
        back.title = tr('실행 취소|Undo|元に戻す');
        next.title = tr('다시 실행|Redo|やり直す');
        actions.append(
          back,
          next,
          btn(
            caption + (amount ? ' −' + (amount - (material !== -1 ? 1 : 0)) + '✦' : ''),
            () => commit({ type: 'apply', code, item: material }),
            dirty(),
            busy || !dirty(),
          ),
        );
        if (dirty())
          actions.append(
            btn(
              tr('변경 취소|Discard|破棄'),
              () => {
                reset(sim.player.i);
                refresh();
              },
              false,
              busy,
            ),
          );
      }
      actions.append(
        btn(
          (free ? '∞ ' : '✦ ' + money() + ' ') +
            tr(free ? '자유 → 일반|Free → Normal|自由 → 通常' : '일반 → 자유|Normal → Free|通常 → 自由'),
          () => {
            free = !free;
            reset(C.start);
            tab = 0;
            refresh();
            say(
              tr(
                free
                  ? '자유 건설 · 별사탕과 재료를 쓰지 않아요.|Creative · No spending.|自由建設・消費なし'
                  : '일반 모드 · 저장한 도시를 공유해요.|Normal · Share your saved city.|通常・保存した街を共有',
              ),
            );
          },
          free,
          busy || dirty(),
        ),
      );
    }

    function choose(n) {
      tab = n;
      hover = moving = start = -1;
      mode = 'new';
      routeEdit = false;
      drag = null;
      dir = null;
      pan = false;
      if (n === 0) focusPlayer();
      else follow = false;
      refresh();
    }
    function refresh() {
      nav.replaceChildren();
      side.replaceChildren();
      map = focus = null;
      stamp = null;
      tabs.forEach((s, n) => {
        if (!guest || ![1, 2].includes(n)) nav.append(btn(tr(s), () => choose(n), n === tab));
      });
      by('panelTitle').textContent =
        tr('강변 도시|River City|川辺の街') +
        ' · ' +
        (guest
          ? tr('방문|Visit|訪問')
          : free
            ? tr('자유 건설|Creative|自由建設')
            : tr('도시 건설|Normal|街づくり'));
      footer();
      say(
        dirty()
          ? tr(
              '저장 전 · 다른 구역도 둘러볼 수 있어요.|Draft · You can explore before saving.|下書き・保存前にも散歩できます。',
            )
          : tr(
              '드래그로 둘러보고, 톡 눌러 걸어요.|Drag to look around. Tap to walk.|ドラッグで見渡し、タップで歩きます。',
            ),
      );
      [walkPanel, landPanel, buildPanel, transitPanel, mapPanel, hallPanel, exportPanel][tab]();
      side.scrollTop = 0;
      controls();
    }
    function mini() {
      map = el('canvas', '', 'overview28');
      map.width = 384;
      map.height = 240;
      map.setAttribute('aria-label', tr('전역 지도|World map|全体地図'));
      map.onclick = (e) => {
        const r = map.getBoundingClientRect();
        const i = at(
          Math.floor(((e.clientX - r.left) * W) / r.width),
          Math.floor(((e.clientY - r.top) * H) / r.height),
        );
        if (i >= 0) {
          center(i);
          chart = district(i);
          if (tab === 4) refresh();
        }
      };
      side.append(map);
    }
    const jump = (i) => {
      if (sim.player.ride || !g.seen[i]) return;
      load(plan, i, g, true);
      choose(0);
    };
    const coordinates = (i) => area(district(i)).split(' · ')[0] + ' (' + position(i) + ')';
    function walkPanel() {
      focus = el('div', '', 'focus28');
      side.append(focus);
      const prefs = [
        ['time', ['day', 'sunset', 'night'], ['낮|Day|昼', '노을|Dusk|夕暮れ', '밤|Night|夜']],
        [
          'season',
          ['spring', 'summer', 'autumn', 'winter'],
          ['봄|Spring|春', '여름|Summer|夏', '가을|Fall|秋', '겨울|Winter|冬'],
        ],
        ['weather', ['clear', 'rain', 'snow'], ['맑음|Clear|晴れ', '비|Rain|雨', '눈|Snow|雪']],
      ];
      side.append(
        row(
          ...prefs.map(([key, values, labels]) =>
            select(
              tr(labels[0]),
              values.map((v, j) => [v, tr(labels[j])]),
              weather[key],
              (v) => {
                weather[key] = v;
                if (key === 'season') scene = U.world(plan, g, sim, weather);
              },
            ),
          ),
        ),
      );
      mini();
      side.append(
        row(
          btn(tr('마을로 돌아가기|Back to village|村へ戻る'), dismiss),
          btn(tr('내 위치|Find me|現在地'), focusPlayer),
        ),
      );
    }
    function status() {
      const a = sim.player,
        i = a.ride?.i ?? a.i,
        m = a.ride?.m ?? a.trip?.m;
      const text = a.ride
        ? tr('탑승 중|On board|乗車中')
        : a.trip
          ? tr('정류장으로|Boarding|乗り場へ')
          : a.activity === 'arrive'
            ? tr('도착|Arrived|到着')
            : '';
      line.textContent =
        (m !== undefined ? tr(rides[m]) + ' · ' : area(district(i)) + ' ') + text + '  ' + position(i);
      if (metric)
        metric.textContent =
          fps + ' FPS · ' + sim.residents.length + ' NPC · ' + sim.cars.length + ' ' + tr('노선|lines|路線');
      if (transitLock !== !!locked()) {
        transitLock = !!locked();
        footer();
      }
      if (!focus) return;
      const friend = sim.residents.find((n) => !n.ride && C.distance(n.i, i) <= 2),
        b = plan.things.find((t) => C.isBuilding(t[0]) && C.distance(front(t), i) <= 1);
      const service = sim.stops.findIndex((e) => C.distance(e.l, i) <= 1);
      const key = [a.ride ? 'vehicle' : i, m, friend?.id, friend?.activity, b?.[0], text, service].join('/');
      if (stamp === key) return;
      stamp = key;
      focus.replaceChildren();
      footer();
      if (m !== undefined) {
        focus.append(el('strong', tr(rides[m]) + ' → ' + coordinates(a.goal)));
        if (a.trip) focus.append(btn(tr('취소|Cancel|中止'), () => sim.move(i)));
        return;
      }
      const response = {
        garden: '물방울이 반짝거려!|Look at the dewdrops!|しずくがきれい！',
        shop: '빵 냄새를 따라왔어!|I followed the smell of bread!|パンのいい香り！',
        music: '광장에서 한 곡 들을래?|A tune at the square?|広場で一曲どう？',
        rest: '여기 앉아서 쉬자.|Let’s rest here.|ここで休もう。',
        picnic: '공원에서 도시락 먹자!|Picnic at the park?|公園でお弁当！',
        work: '새 길이 참 편해!|Love the new streets!|新しい道、便利だね！',
        photo: '정원이 사진에 쏙 담겨!|What a garden shot!|お庭が映えるね！',
      };
      if (friend)
        focus.append(
          btn(animal(friend.id) + ' · ' + tr(response[friend.activity] || '안녕!|Hi!|やあ！'), () =>
            parish.open(friend.id),
          ),
        );
      if (b) {
        const k = b[0],
          route = { 5: 'cafe', 14: 'garden', 15: 'farm', 20: 'sky', 26: 'aquarium', 38: 'train' }[k];
        const visit = route
          ? () => travel(route)
          : [25, 28].includes(k)
            ? () => explore.open(k === 25 ? 'port' : 'museum')
            : k >= HOUSE
              ? () => parish.open(C.resident(k))
              : k === 33
                ? () => choose(5)
                : null;
        focus.append(visit ? btn(title(k) + ' ↗', visit) : el('strong', title(k)));
      }
      if (service >= 0)
        focus.append(
          btn(tr(rides[sim.stops[service].m]) + ' →', () => {
            stop = service;
            choose(3);
          }),
        );
      if (i === C.gate) focus.append(btn(tr('서쪽 문|West gate|西門'), dismiss));
      if (!focus.childElementCount)
        focus.append(
          el(
            'strong',
            tr('강변을 걸으며 친구를 만나 보세요.|Meet friends along the river.|川辺で友だちに会おう。'),
          ),
        );
    }
    function landPanel() {
      say(
        tr(
          '한 번에 한 획씩 · 노란 칸은 입구예요.|One stroke at a time · Yellow marks entrances.|一筆ずつ。黄色は入口です。',
        ),
      );
      const options = row(
        select(
          tr('브러시 크기|Brush size|ブラシ幅'),
          [1, 3, 5, 7].map((v, j) => [j, v + ' × ' + v]),
          radius,
          (v) => (radius = +v),
        ),
        btn(
          tr('원형|Round|丸'),
          () => {
            square = false;
            refresh();
          },
          !square,
        ),
        btn(
          tr('사각|Square|四角'),
          () => {
            square = true;
            refresh();
          },
          square,
        ),
      );
      side.append(options);
      const list = el('div', '', 'tools28');
      for (const j of [0, 1, 2, 3, 4, 5, 6, 7, 18, 19, 9, 10, 11, 12, 13, 14, 15, 16, 17, 8]) {
        const b = btn(
          tr(terrain[j]),
          () => {
            tool = j;
            pan = false;
            refresh();
          },
          tool === j,
        );
        const c = el('canvas');
        c.width = c.height = 24;
        if (j < 18) {
          const tiles = [];
          tiles[C.start] = j < 8 ? j : (j - 8) * 10 + (j === 12 ? 5 : 0);
          G.paint(c.getContext('2d'), U.tile(tiles, C.start, weather));
          b.prepend(c);
        } else b.prepend(j === 18 ? '▲ ' : '▼ ');
        list.append(b);
      }
      side.append(
        list,
        el(
          'small',
          tr(
            '물길에는 다리를, 절벽에는 계단을 놓아요. 길을 지운 뒤 물을 채워 주세요.|Bridge water, use steps on cliffs. Clear roads before flooding.|水には橋、崖には階段。道を消してから水を張ってね。',
          ),
        ),
      );
    }
    function icon(k, r, c, scale = 0.82) {
      const image = el('canvas');
      image.width = 72;
      image.height = 64;
      G.paint(image.getContext('2d'), U.object(k, r, c, weather), 36, 60, scale);
      return image;
    }
    const sets = [
      range(52),
      range(30).map((i) => i + 52),
      range(50).map((i) => i + 82),
      range(20).map((i) => i + 132),
    ];
    const tier = C.tier;
    function buildPanel() {
      const cats = [
        '건물|Buildings|建物',
        '나무|Trees|木',
        '꽃·수풀|Flowers|草花',
        '정원|Garden|庭',
        '주택|Homes|住宅',
        '개인 정원|Yards|個人の庭',
      ];
      const lists = [...sets, local().map((id) => HOUSE + id), local().map((id) => C.garden + id)];
      const list = lists[group];
      const info =
        mode === 'new'
          ? '빈 땅을 눌러 배치해요.|Tap clear land to place.|空き地に配置。'
          : mode === 'store'
            ? '보관할 대상을 눌러 주세요.|Tap to store.|タップで収納。'
            : moving < 0
              ? '옮길 대상을 먼저 눌러 주세요.|Pick an object first.|移動する物を選んでね。'
              : '새 자리를 누르면 이동해요.|Tap the new location.|新しい場所をタップ。';
      say(tr(info));
      side.append(
        row(
          ...['새로 짓기|New|新築', '이동·수정|Move / edit|移動・変更', '보관|Store|収納'].map((s, j) =>
            btn(
              tr(s),
              () => {
                mode = ['new', 'move', 'store'][j];
                pan = false;
                moving = -1;
                refresh();
              },
              mode === ['new', 'move', 'store'][j],
            ),
          ),
        ),
      );
      if (mode === 'store' || (mode === 'move' && moving < 0)) return;
      if (mode === 'new') {
        side.append(
          select(
            tr('종류|Category|種類'),
            cats.map((l, j) => [j, tr(l) + ' · ' + lists[j].length]),
            group,
            (v) => {
              group = +v;
              kind = lists[group][0] ?? 2;
              refresh();
            },
          ),
        );
        if (list.length && !list.includes(kind)) kind = list[0];
        if (!list.length) {
          side.append(
            el(
              'p',
              tr(
                '주민을 초대하면 집을 옮길 수 있어요.|Invite residents to move their homes.|住民を招くと家を移せます。',
              ),
            ),
          );
          return;
        }
      }
      const num = C.inventory(account(), plan, kind),
        cost = free || moving >= 0 || num || kind >= HOUSE ? 0 : C.cost(kind);
      side.append(
        row(
          icon(kind, rot, color),
          el('strong', title(kind) + ' · ' + (num ? '×' + num : cost + ' ✦')),
          btn('↻ ' + rot * 90 + '°', () => {
            rot = (rot + 1) % 4;
            refresh();
          }),
        ),
      );
      if (C.isBuilding(kind)) {
        side.append(
          row(
            ...['지붕|Roof|屋根', '외벽|Wall|外壁', '창|Glass|窓', '간판|Sign|看板'].map((name, k) => {
              const j = k * 3,
                h = (color >> j) & 7,
                b = btn(tr(name), () => {
                  color = (color & ~(7 << j)) | ((h + 1) % 8 << j);
                  refresh();
                });
              b.style.borderBottom = '6px solid ' + (k === 1 || k === 2 ? U.accents : U.colors)[h];
              return b;
            }),
          ),
        );
      }
      if (moving >= 0) {
        side.append(btn(tr('현재 위치에 적용|Apply here|ここで変更'), () => place(plan.things[moving][1])));
        return;
      }
      const grid = el('div', '', 'shelf28');
      for (const k of list) {
        const locked = !free && tier(k) > account().opened;
        const b = btn(
          title(k) + (locked ? ' · ' + tier(k) + '/6' : ''),
          () => {
            kind = k;
            rot = 0;
            color = (k % 8) + 8 * ((k + 3) % 8) + 128 + 512 * (k % 8);
            pan = false;
            const y = side.scrollTop;
            refresh();
            side.scrollTop = y;
          },
          kind === k,
          locked,
        );
        b.prepend(icon(k, 0, (k % 8) + 8 * ((k + 3) % 8) + 128 + 512 * (k % 8)));
        grid.append(b);
      }
      side.append(grid);
    }
    function place(i) {
      if (mode === 'new' && group >= 4 && !local().length) return;
      const n = g.occupied[i];
      if (mode === 'store') {
        if (n >= 0 && change((p) => p.things.splice(n, 1), i)) refresh();
        return;
      }
      if (mode === 'move' && moving < 0) {
        if (n < 0) return;
        moving = n;
        [kind, , rot, color] = plan.things[n];
        refresh();
        return;
      }
      const previous =
        moving >= 0 ? moving : kind >= HOUSE ? plan.things.findIndex((q) => q[0] === kind) : -1;
      if (
        change(
          (p) => {
            const q = [
              kind,
              i,
              rot,
              color,
              previous < 0 ? Math.floor(Date.now() / 60000) : p.things[previous][4],
            ];
            if (previous >= 0) p.things.splice(previous, 1, q);
            else p.things.push(q);
          },
          i,
          true,
        )
      ) {
        if (mode === 'move') moving = -1;
        refresh();
        say(title(kind) + ' · ' + position(i));
      }
    }

    function transitPanel() {
      const entry = sim.stops[stop],
        items = sim.stops.map((e, j) => [j, tr(rides[e.m]) + ' · ' + position(e.l) + ' → ' + position(e.r)]);
      if (items.length) {
        const c = el('canvas');
        c.width = 72;
        c.height = 54;
        G.paint(c.getContext('2d'), U.vehicle(entry.m), 36, 45);
        side.append(
          row(c, el('strong', tr(rides[entry.m]))),
          select(tr('출발지와 목적지|Departure and destination|出発地と目的地'), items, stop, (v) => {
            stop = +v;
            center(sim.stops[stop].l);
            refresh();
          }),
          el('small', coordinates(entry.l) + ' → ' + coordinates(entry.r)),
        );
        side.append(
          row(
            btn(tr('정류장 보기|Locate|乗り場'), () => center(entry.l)),
            btn(
              tr('탑승|Ride|乗る'),
              () => {
                if (sim.ride(entry)) {
                  choose(0);
                  sound.sound('go');
                }
              },
              true,
              !!sim.player.ride,
            ),
          ),
        );
      }
      if (!guest) {
        side.append(
          row(
            btn(
              tr('노선 설계|Plan a line|路線設計'),
              () => {
                routeEdit = !routeEdit;
                pan = false;
                start = -1;
                refresh();
              },
              routeEdit,
            ),
            btn(
              tr('노선 철거|Remove line|路線撤去'),
              () => {
                if (change((p) => p.lines.splice(Math.floor(stop / 2), 1))) refresh();
              },
              false,
              !entry,
            ),
          ),
        );
        if (routeEdit) {
          side.append(
            select(
              tr('교통수단|Vehicle|乗り物'),
              rides.map((s, i) => [i, tr(s)]),
              vehicle,
              (v) => {
                vehicle = +v;
                start = -1;
                refresh();
              },
            ),
          );
          say(
            tr(
              start < 0
                ? '첫 정류장을 찍어 주세요.|Tap the departure stop.|出発地点をタップ。'
                : '도착 정류장을 찍어 주세요.|Tap the destination.|到着地点をタップ。',
            ),
          );
          side.append(
            el(
              'small',
              tr(
                [
                  '도로 위|On roads|道路',
                  '자전거길·도로|Bike paths or roads|自転車道・道路',
                  '골목·선로|Tram lanes or rail|路地・線路',
                  '철도·도로|Rails or roads|線路・道路',
                  '걸을 수 있는 땅 옆 물 위|Water beside walkable land|岸辺の水面',
                  '이동 가능한 두 지점|Two reachable points|歩ける地点',
                ][vehicle],
              ) +
                ' · ' +
                plan.lines.length +
                '/32',
            ),
          );
        }
      }
      side.append(
        row(
          btn('SNFX-Train ↗', () => travel('train'), false, dirty()),
          btn(tr('섬 여행 ↗|Islands ↗|島旅 ↗'), () => explore.open('port')),
        ),
      );
    }
    function routeAt(i) {
      if (start < 0) {
        start = i;
        refresh();
        return;
      }
      if (change((p) => p.lines.push([vehicle, start, i]), i)) {
        start = -1;
        routeEdit = false;
        stop = sim.stops.length - 2;
        refresh();
      }
    }
    function mapPanel() {
      mini();
      const z = chart;
      side.append(
        select(
          tr('지역|District|地域'),
          groups.map((s, j) => [j, (free || guest || j < account().opened ? '' : '◇ ') + area(j)]),
          z,
          (v) => {
            chart = +v;
            center(zone(chart));
            refresh();
          },
        ),
      );
      side.append(
        row(
          btn(tr('상세 보기|Detail|詳細'), () => {
            center(zone(z));
            zoom = 1.45;
          }),
          btn(tr('빠른 이동|Jump|移動'), () => jump(zone(z))),
        ),
      );
      if (!guest) {
        const input = el('input');
        input.value = plan.names[z];
        input.placeholder = tr('지역 이름|District name|地域名');
        input.maxLength = 24;
        side.append(
          row(
            input,
            btn(tr('이름 변경|Rename|改名'), () => {
              const name = input.value.trim();
              if (!C.clean(name)) {
                say(tr('이름을 확인해 주세요.|Check the name.|名前を確認してね。'), true);
                return;
              }
              if (change((p) => (p.names[z] = name))) refresh();
            }),
          ),
        );
      }
      const favorites = plan.stars.map((i) =>
        btn('★ ' + position(i), () => {
          center(i);
          if (g.seen[i]) jump(i);
        }),
      );
      const i = sim.player.i;
      if (!guest)
        favorites.unshift(
          btn((plan.stars.includes(i) ? '−' : '+') + ' ★ ' + position(i), () => {
            if (
              change(
                (p) => (p.stars = plan.stars.includes(i) ? p.stars.filter((n) => n !== i) : [...p.stars, i]),
              )
            )
              refresh();
          }),
        );
      side.append(row(...favorites));
      const search = el('input'),
        list = el('div', '', 'results28');
      search.type = 'search';
      search.placeholder = tr('건물·주민·시설 찾기|Find buildings or residents|建物・住民・施設を検索');
      const results = () => {
        list.replaceChildren();
        const named = [
          ...Array.from(
            new Map(sim.stops.map((e) => [e.m + '/' + e.l, e])).values(),
            (e) => [tr(rides[e.m]) + ' ' + tr('정류장|Stop|乗り場'), e.l],
          ),
          ...sim.residents.map((n) => [animal(n.id), n.i, n]),
          ...plan.things.filter((q) => C.isBuilding(q[0])).map((q) => [title(q[0]), front(q)]),
        ];
        for (const [name, loc, n] of named) {
          if (!(name + ' ' + coordinates(loc)).toLowerCase().includes(search.value.trim().toLowerCase()))
            continue;
          list.append(
            row(
              btn(name + ' · ' + position(loc), () => center(n?.i ?? loc)),
              btn('↗', () => jump(n?.i ?? loc)),
            ),
          );
        }
        if (!list.childElementCount)
          list.append(el('small', tr('검색 결과가 없어요.|No matches.|見つかりません。')));
      };
      search.oninput = results;
      results();
      side.append(search, list);
    }
    function hallPanel() {
      const scores = C.stats(plan, local().length);
      const list = el('div', '', 'scores28');
      [
        '인구|Population|人口',
        '행복도|Joy|幸福度',
        '환경|Nature|環境',
        '교통|Mobility|交通',
        '관광|Tourism|観光',
      ].forEach((s, j) => list.append(row(el('span', tr(s)), el('strong', scores[j] + (j ? '%' : '')))));
      side.append(list);
      if (free || guest) {
        side.append(
          el(
            'p',
            tr(
              guest
                ? '방문 중 · 읽기 전용|Read only|見学中'
                : '자유 건설 · 6/6 · 모든 시설 개방|Creative · 6/6 · All unlocked|自由建設・6/6・全開放',
            ),
          ),
        );
        return;
      }
      side.append(
        el(
          'strong',
          tr('개방 구역|Open districts|開放済み') +
            ' ' +
            account().opened +
            '/6 → ' +
            C.earned(plan, account()) +
            '/6',
        ),
        el(
          'small',
          tr(
            '시설 하나 또는 장식 여덟 개를 지을 때마다 다음 구역이 열려요. 별사탕은 저장할 때만 써요.|A new building or eight decorations unlock the next district. Pay on save.|建物1つか飾り8個で次の区画を開放。保存時に精算。',
          ),
        ),
      );
      const f = play().field,
        items = range(344).filter((i) => C.materials(i) && TrailField.bag(f, i) > 0);
      side.append(
        select(
          tr('자재|Materials|資材'),
          [
            [-1, tr('자재로 1✦ 절약하기|Use a material to save 1✦|資材で1✦節約')],
            ...items.map((i) => [i, TrailCatalog.name(i, state.lang) + ' ×' + TrailField.bag(f, i)]),
          ],
          material,
          (v) => {
            material = +v;
            footer();
          },
        ),
      );
      side.append(el('strong', tr('주민의 공동 제안|Neighbors propose|住民の提案')));
      [1, 8, 20, 25].forEach((k, j) => {
        const done = (account().works >> j) & 1,
          price = 2 + (C.inventory(account(), plan, k) ? 0 : 2);
        side.append(
          btn(
            animal(sim.residents[j % sim.residents.length]?.id ?? j) +
              ' · ' +
              title(k) +
              (done ? ' ✓' : ' −' + price + '✦'),
            () => commit({ type: 'work', id: j }),
            false,
            !!done || dirty() || money() < price,
          ),
        );
      });
      side.append(el('strong', tr('첫 활동 지원금|First activity grants|活動助成金')));
      const ready = [
        f.farm > 0,
        Object.keys(play().purchases).length > 0,
        f.voyage.visited > 0 || f.voyage.donated.length > 0,
        f.voyage.donated.length > 0,
      ];
      side.append(
        row(
          ...['농장|Farm|農場', '상점|Shop|お店', '항구|Port|港', '박물관|Museum|博物館'].map((s, j) => {
            const done = (account().grants >> j) & 1;
            return btn(
              tr(s) + (done ? ' ✓' : ' +3✦'),
              () => commit({ type: 'grant', id: j }),
              false,
              dirty() || !!done || !ready[j],
            );
          }),
        ),
      );
    }
    function picture(time) {
      const target = el('canvas');
      target.width = W * 24;
      target.height = H * 24;
      const s = { ...weather, time };
      U.world(plan, g, sim, s).draw(
        target.getContext('2d'),
        { x: W / 2, y: H / 2 },
        performance.now() / 1000,
        {},
        avatar(),
        look(),
        festival(),
      );
      target.toBlob((blob) => {
        if (blob) saveFile('City-' + time + '.png', blob);
      });
    }
    function exportPanel() {
      const svg = (z) =>
        saveFile(
          'City' + (z < 0 ? '' : '-' + (z + 1)) + '.svg',
          U.svg(plan, weather, z, local()),
          'image/svg+xml;charset=utf-8',
        );
      side.append(
        row(
          btn(tr('도시 전경 SVG|City SVG|街の全景 SVG'), () => svg(-1)),
          btn(tr('지역 SVG|District SVG|地域 SVG'), () => svg(chart)),
        ),
        select(
          tr('지역|District|地域'),
          groups.map((_, j) => [j, area(j)]),
          chart,
          (v) => (chart = +v),
        ),
        row(
          btn(tr('낮 사진|Day photo|昼の写真'), () => picture('day')),
          btn(tr('야경 사진|Night photo|夜景写真'), () => picture('night')),
        ),
      );
      if (guest) return;
      side.append(el('strong', tr('설계도|Blueprint|設計図') + ' · ' + code.length + ' B'));
      side.append(
        row(
          btn(tr('설계도 내보내기|Export plan|書き出す'), () =>
            saveFile('City.json', JSON.stringify({ version: 28, code }), 'application/json'),
          ),
          btn(
            tr('편집 전 복구|Restore previous|編集前に復元'),
            () => commit({ type: 'restore' }),
            false,
            dirty() || !account().rev || base() === (account()[free ? 'sketch' : 'prior'] || C.original),
          ),
        ),
      );
      side.append(
        el(
          'small',
          tr(
            '복구는 배치만 되돌려요. 구입한 자산은 보관해요. 일반 도시와 지역명은 마이 월드의 방문 링크로 공유해요.|Restore layout only. Purchases stay in storage. My World shares normal mode and names.|配置のみ復元。購入品は保管。通常の街と地名はマイワールドで共有。',
          ),
        ),
      );
      if (!free) {
        side.append(
          btn(tr('기록 백업|Backups|バックアップ'), () => studio.open(3)),
          el(
            'small',
            tr(
              '설계도 가져오기는 자유 건설에서 가능해요.|Switch to Creative to import.|読み込みは自由建設で。',
            ),
          ),
        );
        return;
      }
      const file = el('input');
      file.type = 'file';
      file.accept = '.json,application/json';
      file.hidden = true;
      file.onchange = async () => {
        const rev = revision,
          own = owner;
        try {
          const f = file.files[0];
          if (!f || f.size > 50000) throw Error();
          const o = JSON.parse(await f.text());
          if (!active || !free || guest || revision !== rev || owner !== own) return;
          const p = o.version === 28 && o.code && C.unpack(o.code);
          if (!p) throw Error();
          if (o.code === code) {
            say(tr('같은 설계도예요.|Identical plan.|同じ設計図です。'));
            return;
          }
          undo.push(code);
          redo = [];
          load(p, C.start);
          focusPlayer();
          refresh();
        } catch {
          say(
            tr('설계도 오류 · 원본을 유지했어요.|Invalid plan · Original kept.|無効な設計図・変更なし'),
            true,
          );
        } finally {
          file.value = '';
        }
      };
      side.append(
        file,
        btn(tr('설계도 가져오기|Import plan|読み込む'), () => file.click()),
      );
    }

    const avatar = () => Town.friends.indexOf(player.id),
      look = () => play().look[avatar()],
      festival = () => fair.scene().theme >= 0;
    const keys = {
      arrowleft: [-1, 0],
      arrowright: [1, 0],
      arrowup: [0, -1],
      arrowdown: [0, 1],
      a: [-1, 0],
      d: [1, 0],
      w: [0, -1],
      s: [0, 1],
    };
    window.addEventListener('keydown', (e) => {
      if (!active || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('select,input,textarea'))
        return;
      const k = keys[e.key.toLowerCase()];
      if (k) {
        e.preventDefault();
        dir = k;
        if (tab === 0) follow = true;
      }
    });
    window.addEventListener('keyup', (e) => {
      if (keys[e.key.toLowerCase()] === dir) dir = null;
    });
    window.addEventListener('blur', () => (dir = drag = null));
    function controls() {
      const arrow = ['←', '↑', '↓', '→'].map((s, j) => {
        const b = btn(s, () => {});
        b.onpointerdown = (e) => {
          b.setPointerCapture(e.pointerId);
          dir = [
            [-1, 0],
            [0, -1],
            [0, 1],
            [1, 0],
          ][j];
          if (tab === 0) follow = true;
        };
        b.onlostpointercapture = b.onpointerup = () => (dir = null);
        return b;
      });
      bar.replaceChildren(
        btn('−', () => adjust(-1)),
        btn('+', () => adjust(1)),
        btn('◎', focusPlayer),
        ...arrow,
      );
      if (editing())
        bar.append(
          btn(
            tr('화면 이동|Pan|移動'),
            () => {
              pan = !pan;
              controls();
            },
            pan,
          ),
        );
      canvas.style.cursor = editing() && !pan ? 'crosshair' : 'grab';
    }
    const adjust = (d) => {
      zoom = Math.max(0.52, Math.min(2.2, zoom * 1.21 ** d));
    };
    function coord(e) {
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) * canvas.width) / r.width,
        y = ((e.clientY - r.top) * canvas.height) / r.height;
      return at(
        Math.floor((x + Math.round(cam.x * 24 - canvas.width / 2)) / 24),
        Math.floor((y + Math.round(cam.y * 24 - canvas.height / 2)) / 24),
      );
    }
    function pointer() {
      canvas.onwheel = (e) => {
        e.preventDefault();
        adjust(e.deltaY > 0 ? -1 : 1);
      };
      canvas.oncontextmenu = (e) => e.preventDefault();
      canvas.onpointerdown = (e) => {
        if (drag) return;
        canvas.setPointerCapture(e.pointerId);
        const i = (hover = coord(e));
        drag = {
          id: e.pointerId,
          x: e.clientX,
          y: e.clientY,
          base: { ...cam },
          i,
          move: false,
          paint: editing() && !pan && e.button === 0,
          tiles: new Set(),
        };
        if (i >= 0 && drag.paint && tab === 1) drag.tiles = new Set(C.stroke(i, i, radius, square));
      };
      canvas.onpointermove = (e) => {
        hover = coord(e);
        if (!drag || drag.id !== e.pointerId) return;
        if (drag.paint) {
          if (tab === 1 && hover >= 0) {
            for (const n of C.stroke(drag.i < 0 ? hover : drag.i, hover, radius, square)) drag.tiles.add(n);
            drag.i = hover;
          }
        } else {
          const dx = e.clientX - drag.x,
            dy = e.clientY - drag.y;
          if (Math.hypot(dx, dy) > 4 || drag.move) {
            follow = false;
            drag.move = true;
            cam.x = drag.base.x - (dx * canvas.width) / canvas.clientWidth / 24;
            cam.y = drag.base.y - (dy * canvas.height) / canvas.clientHeight / 24;
          }
        }
      };
      canvas.onpointercancel = () => (drag = null);
      canvas.onpointerleave = () => {
        if (!drag) hover = -1;
      };
      canvas.onpointerup = (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        const d = drag,
          i = coord(e);
        drag = null;
        hover = -1;
        if (i < 0 || d.move) return;
        if (d.paint) {
          if (tab === 1) {
            for (const n of C.stroke(d.i < 0 ? i : d.i, i, radius, square)) d.tiles.add(n);
            change((p) => C.paint(p, d.tiles, tool), i);
          }
          if (tab === 2) place(i);
          if (tab === 3) routeAt(i);
        } else if (tab === 0) {
          const thing = plan.things[g.occupied[i]];
          const to = thing && C.isBuilding(thing[0]) ? front(thing) : i;
          if (sim.move(to)) {
            follow = true;
            say(coordinates(to));
          } else if (!sim.player.ride) say(tr(error.door), true);
        } else if (tab === 4) {
          chart = district(i);
          center(i);
          refresh();
        }
      };
    }
    function ghost(ctx, b) {
      const mark = (i, c) => {
        if (i >= 0) b(X(i) * 24 + 1, Y(i) * 24 + 1, 22, 22, c);
      };
      const now = performance.now();
      if (now < flashUntil) mark(alarm, '#ef44449a');
      if (flash && now - flash.t < 1750) {
        const x = X(flash.i) * 24 + 12,
          y = Y(flash.i) * 24 + 14,
          f = (now - flash.t) / 1750;
        if (flash.construction && f < 0.6) {
          for (let j = -1; j <= 1; j++) b(x + 26 * j, y - 40, 3, 45, '#855048');
          for (let j = 0; j < 4; j++) b(x - 29, y - 11 * j, 58, 4, '#f5be75');
          for (let j = 0; j < 6; j++) b(x - 22 + 8 * j, y - 22, 4, 4, '#fff6c1');
        } else
          for (let j = 0; j < 11; j++) {
            const a = (2 * Math.PI * j) / 11,
              tx = x + 36 * Math.cos(a) * f,
              ty = y - 23 + 30 * Math.sin(a) * f - f * 11;
            b(tx - 3, ty, 7, 2, '#ffed74');
            b(tx, ty - 3, 2, 7, '#fff');
          }
      }
      if (!editing() || pan) return;
      if (start >= 0) mark(start, '#ffe35bdf');
      if (hover < 0) return;
      if (tab === 1) {
        const stroke = drag?.tiles || C.stroke(hover, hover, radius, square);
        for (const i of stroke) mark(i, tool >= 5 && tool < 8 ? '#108bd6b0' : '#fffba992');
      } else if (tab === 2 && (moving >= 0 || mode === 'new')) {
        const p = [kind, hover, rot],
          cells = C.cells(p);
        const ok = cells.every(
          (i) =>
            i >= 0 &&
            (!C.solid(kind) || !C.path(plan.tiles[i])) &&
            !C.wet(plan.tiles[i]) &&
            (g.occupied[i] < 0 || g.occupied[i] === moving) &&
            (free || district(i) < account().opened),
        );
        ctx.globalAlpha = 0.7;
        G.paint(ctx, U.object(kind, rot, color, weather), X(hover) * 24 + 12, Y(hover) * 24 + 20);
        ctx.globalAlpha = 1;
        for (const i of cells) mark(i, ok ? '#7effb989' : '#fa3c6099');
        if (C.isBuilding(kind)) mark(front(p), '#fff069bc');
      } else mark(hover, '#fff19790');
    }
    let lastUI = 0;
    function tick(now) {
      if (!active) return;
      const dt = prev ? Math.min(0.08, (now - prev) / 1000) : 0;
      prev = now;
      const w = Math.round(canvas.clientWidth / (1.24 * zoom)),
        h = Math.round(canvas.clientHeight / (1.24 * zoom));
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (dir) {
        if (tab === 0) sim.walk(...dir);
        else {
          follow = false;
          cam.x += dt * dir[0] * 10;
          cam.y += dt * dir[1] * 10;
        }
      }
      weather.theme = fair.scene().theme;
      sim.tick(
        dt,
        weather,
        (a) => Math.abs(a.x + 0.5 - cam.x) < w / 48 + 3 && Math.abs(a.y + 0.5 - cam.y) < h / 48 + 3,
      );
      const a = sim.player;
      if (follow) {
        cam.x += (a.x + 0.5 - cam.x) * Math.min(1, dt * 10);
        cam.y += (a.y + 0.5 - cam.y) * Math.min(1, dt * 10);
      }
      cam.x = Math.max(w / 48, Math.min(W - w / 48, cam.x));
      cam.y = Math.max(h / 48, Math.min(H - h / 48, cam.y));
      scene.draw(
        ctx,
        cam,
        now / 1000,
        { grid: editing(), routes: tab === 3, ghost },
        avatar(),
        look(),
        festival(),
      );
      frames++;
      if (now - clock >= 1000) {
        fps = Math.round((frames * 1000) / (now - clock));
        frames = 0;
        clock = now;
      }
      if (now - lastUI > 210) {
        lastUI = now;
        status();
        if (map) {
          const c = map.getContext('2d');
          U.overview(c, plan, sim, weather);
          c.strokeStyle = '#fff';
          c.lineWidth = 2;
          c.strokeRect((cam.x - w / 48) * 4, (cam.y - h / 48) * 4, w / 6, h / 6);
        }
      }
    }
    function render() {
      prev = dir = drag = null;
      clock = performance.now();
      frames = 0;
      canvas = el('canvas', '', 'world28');
      canvas.setAttribute('aria-label', tr('도시 편집 지도|City editor|都市編集マップ'));
      ctx = canvas.getContext('2d', { alpha: false });
      pointer();
      line = el('strong');
      bar = row();
      bar.classList.add('controls28');
      nav = row();
      nav.classList.add('tabs28');
      actions = row();
      actions.classList.add('actions28');
      hint = el('div', '', 'hint28');
      hint.setAttribute('role', 'status');
      side = el('div', '', 'side28');
      const board = el('div', '', 'board28');
      hud = el('div', '', 'hud28');
      metric = el('small');
      hud.append(line, metric);
      board.append(canvas, hud, bar);
      const main = el('div', '', 'main28');
      main.append(board, side);
      box.replaceChildren(nav, main, hint, actions);
      refresh();
    }
    return { notice, open, render, close, label, near, tap, tick, home };
  }
  root.CityBuilder = { create };
})(globalThis);
