(function (root) {
  'use strict';
  const V = Voyage,
    M = Isles,
    A = VoyageArt,
    D = VoyageAtlas,
    C = TrailCatalog,
    F = TrailField,
    I = VillageInterior,
    G = VillageGoods;
  const $ = (id) => document.getElementById(id);
  const controls = [
    '길잡이|Guide|ガイド',
    '여행 지도|Map|旅の地図',
    '가방|Bag|持ち物',
    '도감|Guidebook|図鑑',
    '앨범|Album|アルバム',
    '박물관|Museum|博物館',
  ];
  const props = ['탐험|Explore|探検', '달빛 항구|Moonlit Harbor|月の港', '박물관|Museum|博物館'];
  const actions = [
    '잠자리채|Net|虫とり網',
    '촬영|Photo|撮影',
    '물가 관찰|Observe|水辺の観察',
    '정령 촬영|Spirit photo|精霊撮影',
  ];
  const special = [
    '탐험 준비|Outfit|探検の準備',
    '항구로|Harbor|港へ',
    '도착|Land|上陸',
    '수집|Collect|採集',
    '채굴|Mine|採掘',
    '봉인 풀기|Solve|封印を解く',
    '보물상자|Open chest|宝箱',
    '기증하기|Donate|寄贈する',
    '전시 보기|View|展示を見る',
    '대화|Talk|話す',
  ];
  const skills = [
    '잠자리채 범위 증가|Wider net|網の範囲アップ',
    '황금빛 출현 증가|More golden variants|黄金色が出やすい',
    '빠른 발걸음|Faster walks|早足',
    '더 밝은 랜턴|Wider light|広い灯り',
  ];
  const climate = [
    ['봄|Spring|春', '여름|Summer|夏', '가을|Autumn|秋', '겨울|Winter|冬'],
    ['낮|Day|昼', '노을|Dusk|夕方', '밤|Night|夜'],
    ['맑음|Clear|晴', '비|Rain|雨', '눈|Snow|雪'],
  ];
  const kinds = [V.seasons, Town.times, Town.skies],
    fields = ['season', 'time', 'weather'];
  const reactions = [
    '우와, 수첩에 꼭 남겨야지!|This one belongs in our journal!|手帳に残そう！',
    '반짝이는 눈을 봐!|Look at those sparkling eyes!|目がキラキラ！',
    '꿈속에서 본 것 같아!|I saw one in a dream!|夢で見たよ！',
    '살금살금… 깨우지 말자.|Soft steps… let it sleep.|静かに、起こさないでね。',
  ];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function el(tag, cl = '', str = '') {
    const n = document.createElement(tag);
    n.className = cl;
    n.textContent = str;
    return n;
  }
  function group(parent, cl = 'row26') {
    const a = el('div', cl);
    parent.append(a);
    return a;
  }
  function icon(i, variant = 0) {
    const e = el('span', 'icon26');
    e.innerHTML =
      '<svg viewBox="-16 -27 32 30" shape-rendering="crispEdges" aria-hidden="true">' +
      G.svg(A.icon(i, variant)) +
      '</svg>';
    return e;
  }
  function btn(str, fn, active = false, disabled = false) {
    const b = el('button', active ? 'chosen26' : '', str);
    b.type = 'button';
    b.disabled = disabled;
    b.onclick = fn;
    return b;
  }
  function create({ state, studio, visit, player, show, canPlay, sound, trips, redraw }) {
    const guest = visit.guest,
      journal = studio.journal,
      f = () => journal().fair.play.field,
      v = () => f().voyage,
      who = () => Town.friends.indexOf(player.id);
    const t = (str) => C.tr(str, state.lang),
      name = (i) => D.name(i, state.lang),
      pal = (j) => t(VillageOuting.names[j]),
      place = (z) => t(D.places[z]),
      label = (j) => t(props[j]);
    const B = (str, ...args) => btn(t(str), ...args),
      text = (parent, s) => parent.append(el('p', '', t(s)));
    const root = $('explore'),
      panel = $('panel');
    let owner,
      env,
      friend,
      z,
      map,
      port,
      tab,
      selected,
      filter,
      groupId,
      page,
      pos,
      trail,
      partner,
      goal,
      path,
      canvas,
      right,
      foot,
      status,
      nav,
      main,
      chartOpen = false,
      chartPainted = false,
      minimap = false,
      step = 0,
      lantern = 1,
      relaxed = false;
    let mini,
      photo,
      answer,
      boatStart,
      arrival,
      clock = 0,
      fx = 0,
      last = 0,
      frames = 0,
      since = 0,
      fps = 0,
      keys = new Set(),
      dir = null,
      active = false,
      msg = '',
      cool = new Map(),
      lastAction = '',
      lastNearest;
    const stock = (i) => V.available(f(), i, F.bag);
    const rank = () => V.rank(v()),
      stamp = () => performance.now(),
      angle = (now) => (reduced.matches || relaxed ? 0 : Math.sin((now - mini.start) * 0.0026));
    const cooldown = (a) => cool.get(z + '-' + a.type + '-' + a.i) > stamp();
    const seasons = () => kinds.map((k, j) => k.indexOf(env[fields[j]]));
    function notice() {
      const b = $('expedition');
      b.replaceChildren(icon(0), el('span', '', label(0)));
      b.onclick = () => open('port');
    }
    function stop() {
      keys.clear();
      dir = null;
      path = [];
      goal = null;
      step = 0;
    }
    const charting = () => chartOpen && !guest && tab === 1 && filter !== 5 && !boatStart;
    function close() {
      active = false;
      chartOpen = false;
      stop();
      canvas = null;
      last = since = frames = 0;
      mini = photo = answer = boatStart = null;
    }
    function open(mode = 'port') {
      if (!canPlay()) return show('book');
      if (guest) mode = 'museum';
      close();
      owner = journal().owner;
      friend = (who() + 1) % 4;
      env = { ...state };
      msg = '';
      selected = -1;
      groupId = 0;
      filter = 0;
      page = 0;
      active = true;
      cool.clear();
      port = mode !== 'museum';
      tab = mode === 'bag' ? 2 : port ? 1 : 0;
      z = port ? 0 : 12;
      reset();
      if (!port) visitGallery(z);
      show('explore');
    }
    function reset(start = M.start) {
      stop();
      pos = start.slice();
      partner = pos.slice();
      trail = [];
      photo = answer = mini = null;
      map = M.build(z, v(), env, page);
      page = map.page;
      const shifts = [
        [-2, 0],
        [2, 0],
        [-1, 0],
        [1, 0],
        [0, 1],
        [0, -1],
      ];
      const [x, y] = M.tile(pos);
      for (const [dx, dy] of shifts)
        if (M.walkable(map, x + dx, y + dy) && M.walkable(map, x + Math.sign(dx), y + dy)) {
          partner = M.center(x + dx, y + dy);
          break;
        }
      trail.push(partner.slice(), pos.slice());
      lastNearest = null;
    }
    function transact(action, rev = f().rev) {
      if (guest || owner !== journal().owner || !canPlay()) return false;
      let r;
      const ok = studio.change((s) => {
        if (s.owner !== owner) return false;
        const p = s.fair.play;
        r = F.trade(p.field, rev, 'voyage', { i: 0, friend, action });
        if (!r) return false;
        p.field = r.next;
        if (action.op === 'visit') Neighbors.track(p, action.z < 6 ? 10 : 11, VillageLife.day());
        s.hearts[friend] = Math.min(99999, s.hearts[friend] + r.points);
        return true;
      });
      if (!ok) {
        msg = t(
          '다른 기록이 반영됐어요. 다시 확인해 주세요.|Stock changed. Please check again.|記録が変わりました。ご確認ください。',
        );
        return false;
      }
      fx = stamp();
      sound.sound(r.award ? 'greet' : 'tap');
      redraw();
      msg = [r.coins ? '✦ +' + r.coins : '', r.points ? pal(friend) + ' ♥ +' + r.points : '']
        .filter(Boolean)
        .join(' · ');
      return true;
    }
    function tell(s) {
      msg = s + (msg ? ' · ' + msg : '');
    }
    function visitGallery(n) {
      const companion = journal().fair.play.neighbors.friend;
      if (guest || companion < 0) return;
      studio.change((s) => !!Neighbors.track(s.fair.play, 12, VillageLife.day()));
      tell(
        t(Neighbors.rows[companion].name) +
          ' · ' +
          t(
            v().donated.some((i) => V.category(i) === n - 12)
              ? '저 전시품, 네가 찾았구나!|You found that exhibit!|あれを見つけたんだね！'
              : '다음에는 우리도 기증해 보자.|Let’s donate next time.|次は一緒に寄贈しよう。',
          ),
      );
    }
    function go(n, spawn = M.start) {
      if (guest && n < 12) return;
      if (n < 12 && !guest && !transact({ op: 'visit', z: n })) {
        boatStart = null;
        render();
        return;
      }
      if (guest || n >= 12) msg = '';

      port = false;
      z = n;
      tab = 0;
      page = 0;
      selected = -1;
      groupId = n;
      boatStart = null;
      reset(spawn);
      tell(place(z));
      if (n >= 12) visitGallery(n);
      render();
    }
    function sail(n) {
      chartOpen = false;
      if (boatStart || guest) return;
      z = n;
      port = true;
      tab = 1;
      page = 0;
      msg = place(n);
      reset();
      boatStart = stamp();
      arrival = reduced.matches ? 0 : 3400;
      sound.sound('greet');
      render();
    }
    function harbor() {
      chartOpen = false;
      filter = 0;
      port = true;
      tab = 1;
      z = 0;
      page = 0;
      selected = -1;
      msg = '';
      reset();
      render();
    }
    function choose(j) {
      chartOpen = j === 1 && !port;
      if (j === 1) filter = 0;
      tab = j;
      stop();
      photo = mini = answer = null;
      selected = -1;
      msg = '';
      if (j === 5) {
        if (z < 12 || port) return go(12);
        tab = 0;
      }
      if (j === 3) groupId = port ? 0 : z;
      if (j === 2) filter = 0;
      render();
    }
    function scene(now) {
      const p = journal().fair.play,
        e = photo
          ? { ...env, ...Object.fromEntries(fields.map((k, j) => [k, kinds[j][photo[5 + j]]])) }
          : env;
      return {
        map: photo ? M.build(V.origin(photo[0]), v(), e) : map,
        p,
        v: photo ? { ...v(), outfit: photo[8] } : v(),
        state: e,
        who: who(),
        friend,
        pos,
        pal: partner,
        t: reduced.matches ? 1 : now / 1000,
        walk: step,
        target: goal,
        lantern,
        mini,
        sailing: port && !photo,
        progress: boatStart ? Math.min(1, (now - boatStart) / Math.max(1, arrival)) : 0.7,
        photo,
        cooling: map.points.filter(cooldown),
        aim: mini ? angle(now) : 0,
        effect: !reduced.matches && fx && now - fx < 700 ? (now - fx) / 700 : 0,
      };
    }
    function draw(now) {
      if (!canvas) return;
      const g = canvas.getContext('2d');
      if (charting()) {
        if (chartPainted) return;
        I.draw(g, [{ art: A.chart(v(), port ? -1 : z), x: 0, y: 0, scale: 1, angle: 0 }]);
        g.textAlign = 'center';
        g.font = 'bold 11px Galmuri11, sans-serif';
        for (const [i, [x, y]] of A.pins.entries()) {
          const str = place(i) + ' ' + V.full(v(), i) + '%',
            w = Math.min(i === 3 || i === 4 || i === 5 ? 95 : 116, Math.ceil(g.measureText(str).width) + 9);
          g.fillStyle = '#543653';
          g.fillRect(x - Math.floor(w / 2), y + 3, w, 18);
          g.fillStyle = !port && i === z ? '#ffdd76' : '#fffbed';
          g.fillText(str, x, y + 16, w - 6);
        }
        chartPainted = true;
        return;
      }
      I.draw(g, A.layers(scene(now)));
      if (minimap && !port && !mini && !answer && !photo) {
        g.save();
        g.translate(294, 6);
        g.fillStyle = '#503752';
        g.fillRect(-2, -2, 103, 73);
        map.cells.forEach((n, k) => {
          g.fillStyle = [
            '#8fcb89',
            '#fff2aa',
            '#5693da',
            '#367f65',
            '#7a6173',
            '#54435c',
            '#bc8b5a',
            '#5d416b',
          ][n];
          g.fillRect((k % 33) * 3, Math.floor(k / 33) * 3, 3, 3);
        });
        for (const a of map.points)
          if (!cooldown(a)) {
            g.fillStyle = ['gate', 'port', 'desk'].includes(a.type) ? '#ff8c26' : '#553654';
            g.fillRect(a.x * 3, a.y * 3, 3, 3);
          }
        const [x, y] = M.tile(pos);
        g.fillStyle = '#fff';
        g.fillRect(x * 3 - 2, y * 3 - 2, 7, 7);
        g.fillStyle = '#ef4060';
        g.fillRect(x * 3 - 1, y * 3 - 1, 5, 5);
        g.restore();
      }
    }
    function saveSvg() {
      const src = I.exportArt(A.layers(scene(stamp())), ...M.view);
      const a = el('a');
      a.href = URL.createObjectURL(new Blob([src], { type: 'image/svg+xml;charset=utf-8' }));
      a.download =
        'SNFX-' +
        (photo
          ? 'Photo'
          : port
            ? 'Voyage'
            : z < 6
              ? 'Island'
              : z < 9
                ? 'Forest'
                : z < 12
                  ? 'Cave'
                  : 'Museum') +
        '-' +
        (photo ? photo[0] + 1 : z + 1) +
        '.svg';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 25000);
    }
    function pointName(a) {
      if (a.type === 'species' || a.type === 'find' || a.type === 'mine') return name(a.i);
      if (a.type === 'gate') return place(a.i) + ' →';
      if (a.type === 'desk')
        return t(guest ? '전시 안내대|Visitor desk|案内所' : '기증 접수대|Donation desk|寄贈受付');
      if (a.type === 'case') return a.i < 0 ? t('빈 진열장|Empty case|空の展示台') : name(a.i);
      if (a.type === 'guide')
        return t(a.i ? '연구원 솔|Sol · researcher|研究員ソル' : '관장 밤톨|Chestnut · curator|館長マロン');
      return t(special[{ port: 1, lock: 5, chest: 6, desk: 7 }[a.type]]);
    }
    function closest() {
      if (!map || port) return null;
      return map.points
        .filter((a) => !cooldown(a) && M.distance(pos, a.p) < 31)
        .sort((a, b) => M.distance(pos, a.p) - M.distance(pos, b.p))[0];
    }
    function actionName(a) {
      if (a.type === 'desk' && guest) return t(controls[3]);
      if (a.type === 'species') return t(actions[[1, 0, 2, , , , 3][V.category(a.i)]]);
      return t(
        special[
          { mine: 4, find: 3, desk: 7, guide: 9, case: 8, port: 1, gate: 2, chest: 6, lock: 5 }[a.type]
        ],
      );
    }
    function updateAction() {
      const a = closest(),
        s = photo
          ? ''
          : boatStart
            ? t('바로 도착|Land now|すぐ上陸')
            : mini
              ? t(
                  mini.kind === 'mine'
                    ? '곡괭이 두드리기|Strike|たたく'
                    : mini.kind === 'net'
                      ? '잠자리채 휘두르기|Swing net|網を振る'
                      : '셔터 누르기|Take photo|撮影する',
                )
              : goal
                ? '➜ ' + pointName(goal)
                : a
                  ? actionName(a) + ' · ' + pointName(a)
                  : t('가까운 곳으로|Approach nearest|近くへ');
      if (lastAction !== s) {
        main.textContent = s;
        lastAction = s;
      }
      main.disabled = !!goal;
      if (lastNearest !== a) {
        lastNearest = a;
        if (!msg && status)
          status.textContent = a
            ? pointName(a)
            : t('바닥을 눌러 걸어보세요.|Tap the ground to walk.|地面をタップして歩こう。');
      }
    }
    function render() {
      stop();
      root.replaceChildren();
      $('panelTitle').textContent =
        (port ? label(1) : z >= 12 ? 'SNFX-Museum · ' + place(z) : place(z)) +
        (guest ? ' · ' + t('방문 중|Visiting|訪問中') : '   ✦ ' + VillageFair.balance(journal().fair));
      nav = group(root, 'row26 nav26');
      controls.forEach((s, j) => {
        if (!(guest && [2, 4].includes(j)))
          nav.append(B(s, () => choose(j), tab === j || (j === 5 && z >= 12 && tab === 0), !!boatStart));
      });
      const body = group(root, 'body26'),
        front = group(body, 'left26');
      chartPainted = false;
      canvas = el('canvas', 'world26');
      [canvas.width, canvas.height] = M.view;
      canvas.setAttribute('aria-label', charting() ? t(controls[1]) : port ? label(1) : place(z));
      canvas.onpointerup = tap;
      front.append(canvas);
      status = el(
        'div',
        'status26',
        msg ||
          t(
            port
              ? '친구와 함께 떠날 곳을 골라요.|Choose a destination with a friend.|仲間と行き先を選んでね。'
              : '바닥이나 대상을 눌러 걸어요. 방향키와 E도 쓸 수 있어요.|Tap the ground or a find. Arrows and E work too.|地面や目標をタップ。矢印とEも使えます。',
          ),
      );
      if (charting())
        status.textContent = t(
          '지도의 여행지를 눌러 떠나요. 금빛 별은 가 본 곳이에요.|Tap a destination. Gold stars mark previous trips.|行き先をタップ。金の星は訪れた場所です。',
        );
      status.setAttribute('role', 'status');
      front.append(status);
      foot = group(front, 'row26 foot26');
      lastAction = '';
      if (!port && !charting() && !mini && !photo && !answer) pad(foot);
      main = btn('', interact, true);
      main.classList.add('main26');
      lastNearest = null;
      if ((!port || boatStart) && !photo && !answer && !charting()) {
        foot.append(main);
        updateAction();
      }
      if (!port && !map.hall && (map.cave || env.time === 'night') && !photo && !mini && !charting()) {
        for (const [i, title] of ['랜턴|Lantern|ランタン', '횃불|Torch|たいまつ'].entries())
          foot.append(
            B(
              title,
              () => {
                lantern = lantern === i + 1 ? 0 : i + 1;
                render();
              },
              lantern === i + 1,
            ),
          );
      }
      if (!guest && tab === 1 && filter !== 5 && !boatStart)
        foot.append(
          B(
            charting() ? '풍경 보기|Scenery|風景' : '항로 보기|Route chart|航路図',
            () => {
              chartOpen = !chartOpen;
              msg = '';
              render();
            },
            charting(),
          ),
        );
      if (!port && !mini && !photo && !answer && !charting())
        foot.append(
          B(
            '미니맵|Mini map|ミニマップ',
            () => {
              minimap = !minimap;
              render();
            },
            minimap,
          ),
        );
      if (!charting()) foot.append(btn('SVG ↓', saveSvg));
      if (!mini && !photo && !boatStart && !answer) {
        const row = group(front);
        for (let j = 0; j < 4; j++)
          if (j !== who())
            row.append(
              btn(
                pal(j),
                () => {
                  friend = j;
                  msg = '';
                  render();
                },
                friend === j,
              ),
            );
        row.append(el('small', '', t(skills[friend])));
        if (!guest)
          front.append(
            el(
              'small',
              '',
              t(D.titles[rank() - 1]) +
                ' · Lv.' +
                rank() +
                ' · ' +
                V.xp(v()) +
                ' XP   /   ' +
                V.count(v()) +
                ' / 120',
            ),
          );
      }
      right = group(body, 'side26');
      if (boatStart) text(right, '갈매기와 함께 항해 중이에요.|Sailing with the gulls.|カモメと航海中。');
      else if (mini) challenge();
      else if (answer) puzzle();
      else [guide, travel, bag, book, album][tab]();
      draw(stamp());
      panel.scrollTop = 0;
    }
    function pad(parent) {
      const bar = group(parent, 'pad26');
      for (const [arrow, dx, dy] of [
        ['←', -1, 0],
        ['↑', 0, -1],
        ['↓', 0, 1],
        ['→', 1, 0],
      ]) {
        const b = btn(arrow, () => {});
        b.onpointerdown = (e) => {
          b.setPointerCapture(e.pointerId);
          stop();
          dir = [dx, dy];
          move(dx, dy, 8);
        };
        b.onlostpointercapture =
          b.onpointercancel =
          b.onpointerup =
            () => {
              dir = null;
            };
        bar.append(b);
      }
    }
    function move(dx, dy, d) {
      const len = Math.hypot(dx, dy);
      if (!len) return;
      M.move(map, pos, (dx * d) / len, (dy * d) / len);
      if (M.distance(pos, trail.at(-1)) > 3) trail.push(pos.slice());
      while (trail.length > 1 && M.distance(trail[1], pos) > 33) trail.shift();
      if (trail.length > 13) trail.shift();
      partner = trail[0];
      step = Math.sin(clock * 0.016);
    }
    function headTo(a, cell) {
      if (boatStart || mini || photo || answer || port) return;
      stop();
      msg = '';
      status.textContent = '';
      if (a && cooldown(a)) {
        status.textContent = t('잠깐 숨었어요. 주변을 둘러보세요.|It will return soon.|少し隠れています。');
        return;
      }
      if (a && M.distance(pos, a.p) < 23) return meet(a);
      path = M.route(map, pos, a ? a.p : cell);
      if (!path.length) {
        status.textContent = t('바위와 물을 돌아가세요.|Walk around water and rocks.|岩や水を回りましょう。');
        return;
      }
      goal = a;
      updateAction();
      panel.scrollTop = 0;
    }
    function tap(e) {
      if (charting()) {
        const box = canvas.getBoundingClientRect(),
          u = ((e.clientX - box.left) * 400) / box.width,
          w = ((e.clientY - box.top) * 270) / box.height;
        const i = A.pins.findIndex(([x, y]) => Math.abs(x - u) < 50 && Math.abs(y - w) < 30);
        if (i >= 0) i < 6 ? sail(i) : go(i);
        return;
      }
      if (e.button !== 0 || photo || answer) return;
      if (mini || boatStart) return interact();
      if (port) return;
      const box = canvas.getBoundingClientRect(),
        offset = M.camera(pos),
        x = ((e.clientX - box.left) * 400) / box.width + offset[0],
        y = ((e.clientY - box.top) * 270) / box.height + offset[1];
      const d = (a) => Math.hypot(a.p[0] - x, a.p[1] - y - (a.type === 'case' ? 23 : 11));
      const p = map.points.filter((a) => d(a) < 19).sort((a, b) => d(a) - d(b))[0];
      headTo(p, [x, y]);
    }
    function interact() {
      if (charting()) return;
      if (boatStart) {
        go(z);
        return;
      }
      if (mini) return finish();
      if (photo || answer || port || goal) return;
      const a = closest();
      if (a) return meet(a);
      const p = map.points
        .filter((a) => !cooldown(a) && a.i >= 0)
        .sort((a, b) => M.distance(pos, a.p) - M.distance(pos, b.p))[0];
      if (p) headTo(p);
    }
    function meet(a) {
      stop();
      if (cooldown(a)) return;
      const { type, i } = a;
      selected = i;
      tab = 0;
      msg = '';
      if (type === 'gate') {
        const spawn =
          a.x < 6
            ? M.center(z >= 12 ? 26 : 29, a.y)
            : a.x >= 28
              ? M.center(z >= 12 ? 6 : 3, a.y)
              : M.center(16, a.y < 10 ? 19 : 3);
        return go(i, spawn);
      }
      if (type === 'port') return harbor();
      if (type === 'desk') {
        if (!guest) return choose(2);
        return choose(3);
      }
      if (type === 'guide') {
        msg =
          pointName(a) +
          ' · ' +
          t(
            i
              ? '생물을 살펴보고 수첩에 기록해 봐!|Observe a creature for your notes!|生き物を手帳に記録しよう！'
              : '기증품이 늘면 전시대도 늘어난단다.|Donations open new display cases.|寄贈すると展示台が増えるよ。',
          );
        selected = -1;
      } else if (type === 'case') {
        if (i < 0) msg = pointName(a);
        else {
          groupId = z;
          tab = 3;
        }
      } else if (guest) return;
      else if (type === 'lock') {
        answer = [];
        msg = t('바위에 새긴 순서를 따라요.|Match the symbols etched on the rock.|岩に刻まれた順に押そう。');
      } else if (type === 'species') {
        mini = { i, kind: V.category(i) === 1 ? 'net' : 'camera', start: stamp(), rev: f().rev };
        msg = name(i) + ' · ' + t(D.rank[V.rarity(i)]);
      } else if (type === 'mine') {
        mini = { i, kind: 'mine', start: stamp(), rev: f().rev };
        msg = name(i);
      } else if (['chest', 'find'].includes(type)) {
        if (transact({ op: type, i, z })) {
          tell(name(i) + ' +1');
          cool.set(z + '-find-' + i, stamp() + 4500);
          map = M.build(z, v(), env);
        }
      }
      render();
    }
    function challenge() {
      text(
        right,
        mini.kind === 'net'
          ? '곤충이 흰 테두리 안에 오면 채를 휘둘러요.|Swing when the insect enters the frame.|白い枠に入ったら網を振ろう。'
          : mini.kind === 'mine'
            ? '광석이 중앙에 오면 곡괭이로 두드려요.|Strike in the center.|中央で鉱石をたたこう。'
            : '흰 테두리 안에서 셔터를 눌러요.|Press the shutter inside the frame.|白枠の中でシャッターを押そう。',
      );
      right.append(
        B(
          '편안한 관찰|Relaxed timing|のんびり観察',
          () => {
            relaxed = !relaxed;
            render();
          },
          relaxed || reduced.matches,
        ),
        B('그만두기|Cancel|やめる', () => {
          mini = null;
          msg = '';
          render();
        }),
      );
    }
    function finish() {
      if (Math.abs(angle(stamp())) > (mini.kind === 'net' && friend === 0 ? 0.56 : 0.42) + rank() * 0.012) {
        status.textContent = t('조금 더 가운데에서 한 번 더!|Try again near the center!|真ん中でもう一度！');
        return;
      }
      const { i, kind, rev } = mini;
      mini = null;
      const sample = V.measure(i, friend);
      const action =
        kind === 'mine'
          ? { op: 'find', z, i }
          : {
              op: 'record',
              z,
              i,
              ...sample,
              state: env,
              photo: kind === 'camera' ? [who(), ...seasons(), v().outfit] : null,
            };
      if (transact(action, rev)) {
        cool.set(z + '-' + (kind === 'mine' ? 'mine' : 'species') + '-' + i, stamp() + 3800);
        if (kind === 'mine') tell(name(i) + ' +1');
        else {
          if (V.rarity(i) >= 2) tell(pal(friend) + ' · ' + t(reactions[friend]));
          tell(name(i) + ' ' + sample.mm / 10 + ' cm · ' + t(D.colors[sample.variant]));
        }
      }
      render();
    }
    function puzzle() {
      const symbols = ['☀', '◆', '☾'],
        pattern = V.code(z);
      right.append(
        el('b', 'runes26', pattern.map((n, j) => (answer.length > j ? '✓' : symbols[n])).join('  ')),
      );
      const row = group(right);
      symbols.forEach((s, j) =>
        row.append(
          btn(s, () => {
            if (pattern[answer.length] !== j) {
              msg = t('빛이 사라졌어요. 처음부터 다시!|The light faded. Try again.|光が消えたよ。もう一度！');
              answer = [];
            } else answer.push(j);
            if (answer.length === 3) {
              if (transact({ op: 'unlock', z, answer })) {
                map = M.build(z, v(), env);
                tell(t('바위 뒤에 길이 열렸어요!|A hidden path opened!|隠し道が開いた！'));
              }
              answer = null;
            }
            render();
          }),
        ),
      );
      right.append(
        B('돌아가기|Back|戻る', () => {
          answer = null;
          msg = '';
          render();
        }),
      );
    }

    function options(parent, list, value, fn, label) {
      const s = el('select');
      s.setAttribute('aria-label', t(label));
      list.forEach((name, i) => s.add(new Option(name, '' + i)));
      s.value = '' + value;
      s.onchange = () => fn(+s.value);
      parent.append(s);
    }
    function climateRow() {
      const row = group(right);
      climate.forEach((str, j) =>
        options(
          row,
          str.map(t),
          seasons()[j],
          (n) => {
            env[fields[j]] = kinds[j][n];
            msg = '';
            map = M.build(z, v(), env, page);
            render();
          },
          ['계절|Season|季節', '시간|Time|時刻', '날씨|Weather|天気'][j],
        ),
      );
    }
    function guide() {
      if (port) return travel();
      if (map.hall) {
        const head = group(right);
        head.append(
          el('b', '', t('기증|Gifts|寄贈') + ' ' + v().donated.length + '/240 · Lv.' + V.size(v())),
        );
        if (!guest) head.append(B(special[7], () => choose(2), true));
        if (map.pages > 1)
          head.append(
            btn('▶ ' + (map.page + 1) + ' / ' + map.pages, () => {
              page++;
              reset(pos);
              render();
            }),
          );
        const h = group(right, 'halls26');
        V.halls.forEach((all, j) => {
          const n = all.filter((i) => v().donated.includes(i)).length;
          const b = btn(place(j + 12) + ' ' + n + '/' + all.length, () => go(j + 12), j + 12 === z);
          b.prepend(icon(all[0]));
          h.append(b);
        });
        const fest = [1, 2, 4, 6][seasons()[0]];
        const featured = v().donated.filter((i) => V.category(i) === fest);
        const row = group(right);
        row.append(
          btn(
            t(climate[0][seasons()[0]]) + ' ' + t('기획전|Showcase|特別展') + ' · ' + place(12 + fest),
            () => {
              go(12 + fest);
              groupId = 12 + fest;
              tab = 3;
              selected = featured[0] ?? -1;
              render();
            },
          ),
        );
        if (!guest)
          text(
            right,
            '기증할수록 전시대가 늘어나요. 한 전시관을 채우면 ✦15를 받아요.|Each completed hall earns ✦15. Donations add cases.|寄贈で展示台が増えます。各館完成で✦15。',
          );
        const people = group(right);
        map.points
          .filter((a) => ['guide', 'gate', 'desk'].includes(a.type))
          .forEach((a) => people.append(btn(pointName(a), () => headTo(a))));
        if (guest)
          text(
            right,
            '관람 중에는 개인 기록이 바뀌지 않아요.|Your own progress stays private.|見学中は自分の記録が変わりません。',
          );
        return;
      }
      const line = group(right);
      line.append(el('b', '', place(z) + ' · ' + V.full(v(), z) + '%'), B('항구로|Harbor|港へ', harbor));
      climateRow();
      text(
        right,
        '대상을 선택하면 그곳까지 걸어가요.|Select a target to walk there.|選んだ場所まで歩きます。',
      );
      const sites = group(right, 'paths26');
      for (const a of map.points) {
        if (a.type === 'port') continue;
        const b = btn(pointName(a), () => headTo(a));
        if (['species', 'find', 'mine'].includes(a.type)) b.prepend(icon(a.i));
        sites.append(b);
      }
      if (guest) return;
      const row = group(right);
      row.append(
        B('탐험 가방|Field bag|探検バッグ', () => {
          const i = selected;
          choose(2);
          if (i >= 0 && stock(i)) {
            selected = i;
            render();
          }
        }),
        B('산책길|Trails|散歩道', () => trips.open(0)),
      );
      orderCard();
    }
    function orderCard() {
      if (guest || v().orders[friend] >= 12) return;
      const i = V.order(v(), friend),
        rev = f().rev,
        row = group(right);
      row.append(
        btn(pal(friend) + ' · ' + name(i) + ' ' + t('관찰 의뢰|Report|観察依頼'), () => {
          groupId = V.origin(i);
          selected = i;
          tab = 3;
          render();
        }),
        B(
          '보고 ✦4|Report ✦4|報告 ✦4',
          () => {
            if (transact({ op: 'order', i }, rev))
              tell(t('관찰 기록을 전했어요!|Notes delivered!|記録を届けました！'));
            render();
          },
          false,
          !v().found[i],
        ),
      );
    }
    function travel() {
      if (guest) {
        right.append(B(props[2], () => go(12)));
        text(
          right,
          '방문 중에는 박물관을 관람할 수 있어요.|Tour the museum during a visit.|訪問中は博物館を見学できます。',
        );
        return;
      }
      const row = group(right);
      row.append(
        el('b', '', label(1) + ' · ' + V.bits(v().visited) + '/12'),
        B(
          '배와 탐험복|Boat & gear|船と探検服',
          () => {
            tab = 1;
            chartOpen = false;
            filter = filter === 5 ? 0 : 5;
            render();
          },
          filter === 5,
        ),
      );
      if (filter === 5) {
        const save = (boat, outfit) => {
          transact({ op: 'style', boat, outfit });
          render();
        };
        for (const [j, title] of ['선체|Hull|船体', '돛|Sail|帆'].entries()) {
          const bar = group(right);
          bar.append(el('b', '', t(title)));
          for (let k = 0; k < 6; k++) {
            const b = btn(
              v().boat[j] === k ? '✓' : '',
              () => {
                let arr = v().boat.slice();
                arr[j] = k;
                save(arr, v().outfit);
              },
              v().boat[j] === k,
            );
            b.style.backgroundColor = (j ? G.dye : A.hull)[k];
            b.setAttribute('aria-label', t(title) + ' ' + (k + 1));
            b.classList.add('chip26');
            bar.append(b);
          }
        }
        options(
          right,
          [
            '내 코디|My outfit|マイコーデ',
            '숲 정찰복|Forest scout|森の斥候',
            '바다 탐험복|Sea rover|海の探検家',
            '별빛 탐사복|Star seeker|星の旅人',
          ].map(t),
          v().outfit,
          (n) => save(v().boat, n),
          '탐험복|Gear|探検服',
        );
        right.append(
          B(
            '여행지 선택|Destinations|行き先',
            () => {
              filter = 0;
              render();
            },
            true,
          ),
        );
        return;
      }
      climateRow();
      for (let j = 0; j < 2; j++) {
        right.append(
          el(
            'b',
            '',
            t(
              j
                ? '숲과 동굴 · 도보|Forest & caves · Walk|森と洞窟 · 徒歩'
                : '섬 · 배 타기|Islands · Sail|島 · 出航',
            ),
          ),
        );
        const area = group(right, 'zone26');
        for (let n = 0; n < 6; n++) {
          const i = n + 6 * j;
          const b = btn(place(i), () => (j ? go(i) : sail(i)), i === z && !port);
          b.prepend(icon(i * 10 + (j ? 3 : 0)));
          b.append(el('small', '', V.full(v(), i) + '%'));
          b.style.borderTopColor = A.colors[i];
          area.append(b);
        }
      }
      if (!port) right.append(B(props[1], harbor));
    }
    function detail(i) {
      const r = group(right, 'row26 detail26');
      r.append(icon(i, i < 120 ? V.skin(v(), i) : 0), el('b', '', name(i)));
      if (v().donated.includes(i)) r.append(el('span', '', t('✓ 기증 완료|✓ Donated|✓ 寄贈済')));
      if (i < 120) {
        r.append(
          el(
            'small',
            '',
            t(D.rank[V.rarity(i)]) + ' · ' + place(V.origin(i)) + ' · ' + t(D.when[V.conditions(i)]),
          ),
        );
        if (v().best[i]) r.append(el('b', '', t('최고|Best|最大') + ' ' + v().best[i] / 10 + ' cm'));
        for (let j = 0; j < 3; j++) if (v().colors[i] & (1 << j)) r.append(el('small', '', t(D.colors[j])));
        text(right, D.lore[i % 10]);
      }
    }
    function cards(ids, action, quantities = false) {
      const cards = group(right, 'cards26');
      for (const i of ids) {
        const known = i >= 180 ? f().got[V.old(i)] : v().found[i];
        const b = btn(
          (v().donated.includes(i) ? '◇ ' : known ? '✓ ' : '') +
            name(i) +
            (quantities ? ' ×' + stock(i) : ''),
          () => action(i),
          selected === i,
        );
        b.prepend(icon(i));
        cards.append(b);
        if (selected === i)
          requestAnimationFrame(() => {
            if (cards.isConnected) cards.scrollTop = Math.max(0, b.offsetTop - 35);
          });
      }
      if (!ids.length)
        text(
          cards,
          '아직 없어요. 산책길과 탐험지에서 만나요.|Find more on the trails.|散歩や探検で見つけよう。',
        );
    }
    function bag() {
      const r = group(right),
        rev = f().rev;
      ['전체|All|すべて', '기증 가능|Donatable|寄贈可', '요리·제작|Camp|料理と工作'].forEach((s, j) =>
        r.append(
          B(
            s,
            () => {
              filter = j;
              selected = -1;
              msg = '';
              render();
            },
            j === filter,
          ),
        ),
      );
      const ids = V.items.filter((i) =>
        filter === 2
          ? i >= 156 && i < 180
          : stock(i) > 0 && (filter !== 1 || (V.category(i) >= 0 && !v().donated.includes(i))),
      );
      const i = selected;
      const doIt = (op) => {
        if (transact({ op, i }, rev)) {
          tell(
            name(i) +
              ' · ' +
              t(
                {
                  sell: '판매|Sold|売却',
                  donate: '기증 완료|Donated|寄贈完了',
                  make: '완성!|Made!|完成！',
                  share: '함께 나눴어요|Shared|分けました',
                }[op],
              ),
          );
          map = M.build(z, v(), env, page);
          if (!M.walkable(map, ...M.tile(pos))) reset();
        }
        render();
      };
      if (i >= 0) {
        detail(i);
        const row = group(right);
        if (V.category(i) >= 0) {
          const h = 12 + V.category(i);
          row.append(
            B(special[7], () => doIt('donate'), true, !stock(i) || v().donated.includes(i)),
            btn(place(h) + ' →', () => {
              go(h);
              const collection = v().donated.filter((k) => V.category(k) === h - 12);
              page = Math.max(0, Math.floor(collection.indexOf(i) / map.capacity));
              reset();
              render();
            }),
          );
        } else {
          const [a, b] = V.need(i);
          right.append(
            el(
              'small',
              '',
              name(a) +
                ' ' +
                stock(a) +
                '/1 + ' +
                C.name(b, state.lang) +
                ' ' +
                F.bag(f(), b) +
                '/1 · ' +
                place(V.origin(i)),
            ),
          );
          row.append(
            B(
              i < 168 ? '요리하기|Cook|料理する' : '제작하기|Craft|作る',
              () => doIt('make'),
              true,
              stock(a) < 1 || F.bag(f(), b) < 1,
            ),
            B('친구와 나누기|Share|分ける', () => doIt('share'), false, !stock(i)),
          );
        }
        if (i < 180)
          row.append(
            btn(
              t(
                i < 120 && [0, 6].includes(V.category(i))
                  ? '기록 판매|Sell print|記録を売る'
                  : '판매|Sell|売る',
              ) +
                ' ✦' +
                V.price(i),
              () => doIt('sell'),
              false,
              !stock(i),
            ),
          );
      }
      cards(
        ids,
        (i) => {
          selected = i;
          msg = '';
          render();
        },
        true,
      );
      if (filter === 2)
        text(
          right,
          '섬과 숲의 재료에 산책길에서 얻은 밀이나 나뭇가지를 더해요.|Combine finds with wheat or twigs from Trails.|探検素材に散歩道の小麦か小枝を合わせます。',
        );
      else
        text(
          right,
          '◇ 기증한 종류 · 전시품과 창고 물건은 회수 후 사용할 수 있어요.|◇ Donated. Retrieve stored or displayed items first.|◇ 寄贈済。展示品と倉庫の物は回収してね。',
        );
      const links = group(right);
      links.append(
        B('산책길 가방|Trail bag|散歩バッグ', () => trips.open(4)),
        el('small', '', t('누적 수입|Earnings|収入') + ' ✦' + V.net(v())),
      );
      for (const [op, i, n] of v().log.slice(0, 3))
        right.append(
          el(
            'small',
            '',
            t(['판매|Sold|売却', '의뢰|Report|依頼', '보물|Treasure|宝', '보상|Reward|報酬'][op]) +
              ' · ' +
              (op === 2 ? place(i) : name(i)) +
              ' ✦' +
              n,
          ),
        );
    }
    function book() {
      const ids = groupId < 12 ? V.species.filter((i) => V.origin(i) === groupId) : V.halls[groupId - 12];
      const groupSelect = group(right);
      options(
        groupSelect,
        D.places.map(t),
        groupId,
        (n) => {
          groupId = n;
          selected = -1;
          render();
        },
        '서식지와 전시관|Habitat or hall|生息地と展示館',
      );
      groupSelect.append(
        el(
          'b',
          '',
          ids.filter((i) => (groupId < 12 ? v().found[i] : v().donated.includes(i))).length +
            ' / ' +
            ids.length,
        ),
      );
      if (selected >= 0) {
        detail(selected);
        const id = selected;
        if (!guest && stock(id) > 0)
          right.append(
            B('가방에서 보기|In bag|持ち物へ', () => {
              filter = 0;
              tab = 2;
              render();
            }),
          );
        if (id < 120 && !guest) {
          const site = V.origin(id);
          if (z === site && !port) {
            const a = map.points.find((p) => p.type === 'species' && p.i === id);
            if (a)
              right.append(
                B('찾아가기|Track|探しに行く', () => {
                  tab = 0;
                  render();
                  headTo(a);
                }),
              );
            else climateRow();
          } else right.append(btn(place(site) + ' →', () => (site < 6 ? sail(site) : go(site))));
        }
      }
      cards(guest ? ids.filter((i) => v().donated.includes(i)) : ids, (i) => {
        selected = i;
        msg = '';
        render();
      });
      if (!guest)
        text(
          right,
          '✓ 발견  ◇ 기증 · 생물 120종을 만나면 ✦25|✓ Seen  ◇ Donated · All 120 earn ✦25|✓ 発見  ◇ 寄贈 · 全120種で✦25',
        );
    }
    function album() {
      right.append(el('b', '', t('밤이의 탐험 편지|Mail from Bami|バミの探検便り')));
      const next = V.zones.find((n) => !(v().visited & (1 << n)));
      right.append(
        el(
          'p',
          '',
          next !== undefined
            ? t('다음 여행은 여기 어때? |How about a trip to |次の旅はどう？ ') + place(next)
            : t('모든 길을 걸었구나!|Every route explored!|全ての道を歩いたね！'),
        ),
      );
      const last = v().album[0];
      if (last)
        right.append(
          el('p', '', name(last[0]) + t(' 사진이 도착했어!| photo just arrived!|の写真が届いたよ！')),
        );
      orderCard();
      right.append(
        el(
          'b',
          '',
          pal(friend) + ' · ' + t('함께한 여행|Our trips|一緒の旅') + ' ' + V.bits(v().crew[friend]) + '/12',
        ),
      );
      const row = group(right);
      V.zones
        .filter((n) => v().crew[friend] & (1 << n))
        .forEach((n) => row.append(btn(place(n), () => (n < 6 ? sail(n) : go(n)))));
      right.append(el('b', '', t('여행 사진|Photos|旅の写真') + ' ' + v().album.length));
      if (photo)
        right.append(
          el(
            'p',
            '',
            pal(photo[1]) + ' · ' + name(photo[0]) + ' · ' + photo[3] / 10 + ' cm · ' + t(D.colors[photo[2]]),
          ),
        );
      cards(
        v().album.map((a) => a[0]),
        (i) => {
          photo = v().album.find((a) => a[0] === i);
          selected = i;
          msg = place(V.origin(i));
          render();
        },
      );
      text(
        right,
        '동물과 정령의 최근 사진을 종류별로 보관해요.|The latest portrait per species is kept.|種類ごとに最新の写真を保存。',
      );
      right.append(B('백업 · 복구|Backup · Restore|バックアップ・復元', () => studio.open(3)));
    }

    const control = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      KeyW: [0, -1],
      KeyS: [0, 1],
      KeyA: [-1, 0],
      KeyD: [1, 0],
    };
    window.addEventListener('keydown', (e) => {
      if (
        !active ||
        !panel.open ||
        e.target.matches?.('input,select,textarea') ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return;
      if (e.code === 'KeyE' || (e.code === 'Space' && !e.target.matches?.('button'))) {
        e.preventDefault();
        if (!e.repeat) interact();
        return;
      }
      if (control[e.code] && !charting() && !port && !mini && !answer && !photo) {
        e.preventDefault();
        keys.add(e.code);
        path = [];
        goal = null;
      }
    });
    window.addEventListener('keyup', (e) => keys.delete(e.code));
    window.addEventListener('blur', () => {
      if (active) stop();
    });
    function tick(now) {
      if (!active || !canvas || now - last < 31 || (chartPainted && charting())) return;
      clock = now;
      const dt = Math.min(64, now - last);
      last = now;
      if (charting()) {
        draw(now);
        last = since = frames = 0;
        return;
      }
      if (!since) since = now;
      else if (++frames > 0 && now - since >= 1000) {
        fps = Math.round((frames * 1000) / (now - since));
        frames = 0;
        since = now;
      }
      if (boatStart && now - boatStart >= arrival) {
        go(z);
        return;
      }
      if (!port && !charting() && !mini && !answer && !photo) {
        let [x, y] = dir || [0, 0];
        for (const code of keys) {
          x += control[code][0];
          y += control[code][1];
        }
        const d = dt * (friend === 2 ? 0.18 : 0.135);
        if (x || y) {
          move(x, y, d);
          const gate = map.points.find((a) => a.type === 'gate' && M.distance(pos, a.p) < 9);
          if (gate) {
            meet(gate);
            return;
          }
        } else if (path.length) {
          const next = path[0],
            len = M.distance(next, pos);
          move(next[0] - pos[0], next[1] - pos[1], Math.min(d, len));
          if (M.distance(next, pos) < 0.1) path.shift();
          if (!path.length && goal) {
            const a = goal;
            goal = null;
            meet(a);
            return;
          }
        } else step = 0;
        updateAction();
      }
      draw(now);
    }
    const performanceLabel = () => (fps ? ' · ' + label(0) + ' ' + fps + ' FPS' : '');
    return { open, notice, render, close, tick, performanceLabel, label };
  }
  root.VillageExplore = { create };
})(globalThis);
