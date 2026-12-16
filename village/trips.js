(function (root) {
  'use strict';
  const C = TrailCatalog,
    F = TrailField,
    A = TrailArt,
    I = VillageInterior,
    P = VillagePlay,
    L = VillageLife;
  const $ = (id) => document.getElementById(id);
  const tabs = [...C.groups, '가방|Bag|持ち物', '수첩|Journal|手帳'];
  const memories = [
    '물가에서 나란히|By the water|水辺で',
    '들꽃 산책|Wildflower walk|野花散歩',
    '앞치마 한 쌍|Matching aprons|おそろいのエプロン',
    '작업실의 오후|Workshop afternoon|工房の午後',
    '우리의 식탁|Our table|囲む食卓',
    '작은 선물|Little gift|小さな贈り物',
  ];
  const loves = [
    '딸기 향이 솔솔!|I love strawberries!|いちごの香り！',
    '버섯이 쫄깃해!|Mushrooms, my favorite!|きのこ大好き！',
    '당근이 정말 달아!|Such sweet carrots!|甘いにんじん！',
    '아삭한 사과가 최고야!|Crisp apples!|りんご最高！',
  ];
  const titles = [
    '물결의 친구|Friend of the tide|さざ波の友',
    '숲의 길잡이|Woodland guide|森の案内人',
    '별빛 요리사|Starlit chef|星の料理人',
    '노을 장인|Sunset artisan|夕暮れの職人',
  ];
  function el(tag, str = '', cl = '') {
    const e = document.createElement(tag);
    e.textContent = str;
    e.className = cl;
    return e;
  }
  function icon(i) {
    const s = el('span', '', 'icon25');
    s.innerHTML = A.thumb(i);
    return s;
  }
  function button(str, fn, on = false, disabled = false) {
    const b = el('button', str, on ? 'chosen25' : '');
    b.type = 'button';
    b.disabled = disabled;
    b.onclick = fn;
    return b;
  }
  function line(parent, cl = 'row25') {
    const l = el('div', '', cl);
    parent.append(l);
    return l;
  }
  function select(parent, label, opts, current, fn) {
    const s = el('select');
    s.setAttribute('aria-label', label);
    for (const [n, str] of opts) s.add(new Option(str, String(n)));
    s.value = String(current);
    s.onchange = () => fn(+s.value);
    parent.append(s);
    return s;
  }
  function create({ expedition, state, studio, canPlay, player, visit, show, home, redraw, sound, travel }) {
    const guest = visit.guest,
      page = $('trips'),
      me = () => Town.friends.indexOf(player.id),
      s = studio.journal,
      p = () => s().fair.play,
      field = () => p().field;
    const t = (x) => C.tr(x, state.lang),
      name = (i) => C.name(i, state.lang),
      pal = (i) => t(VillageOuting.names[i]);
    const text = (parent, str) => parent.append(el('p', t(str)));
    const bt = (str, ...args) => button(t(str), ...args);
    const title = () => t('산책길|Trails|散歩道');
    let owner,
      tab = 0,
      z = 0,
      friend = 1,
      front,
      right,
      canvas,
      note,
      tip,
      message = '',
      keys = new Set(),
      last = 0;
    let phase = 0,
      start = 0,
      spot = 258,
      fish = -1,
      easy = false,
      fishBtn,
      meter,
      hook,
      progress = 0;
    let at = [192, 186],
      target = null,
      walk = 0,
      nodes = [],
      respawn = [],
      hidden = false,
      spark = 0;
    let product = 144,
      stage = 0,
      meal = -1,
      fishId,
      selected = -1,
      group = 0,
      bagFilter = -1,
      ordered = 0,
      query = '',
      onlyPins = false,
      store = false,
      quantity = 1,
      cart = null,
      onlyReady = false;
    let fps = 0,
      frames = 0,
      since = 0;
    const performanceLabel = () => (fps ? ' · ' + title() + ' ' + fps + ' FPS' : '');
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    function notice() {
      const b = $('ramble');
      b.replaceChildren(icon(314), el('span', title()));
      b.onclick = () => open(0);
    }
    function close() {
      canvas = null;
      keys.clear();
      phase = 0;
      target = null;
      since = frames = last = 0;
    }
    function open(n, zone = 0, mate = -1) {
      if (!canPlay()) return show('book');
      owner = s().owner;
      z = zone;
      friend = mate >= 0 && mate !== me() ? mate : (me() + 1) % 4;
      selected = -1;
      pick(n);
      show('trips');
    }
    function pick(n) {
      close();
      tab = n;
      message = '';
      stage = 0;
      meal = -1;
      cart = null;
      fish = -1;
      fishId = undefined;
      if (tab === 1) populate(false);
      if (tab === 2 || tab === 3) {
        product = tab === 2 ? 144 : 244;
        onlyReady = false;
      }
      if (tab === 5) {
        group = 0;
        selected = -1;
      }
      if (tab === 4) {
        cart = null;
        query = '';
        store = false;
        onlyPins = false;
        bagFilter = -1;
        quantity = 1;
      }
    }
    function jump(n) {
      pick(n);
      if (n === 4) selected = -1;
      render();
      $('panel').scrollTop = 0;
    }
    function update(op, data, rev = field().rev) {
      if (guest || owner !== s().owner || !canPlay()) return null;
      let r;
      const ok = studio.change((cur) => {
        if (cur.owner !== owner) return false;
        const q = cur.fair.play;
        if (op === 'install' && data.i < 314) {
          const id = C.craftTarget(data.i);
          if (data.i < 294 ? P.owns(q, id) : L.unlocked(cur, id)) return false;
        }
        r = F.trade(q.field, rev, op, { ...data, friend });
        if (!r) return false;
        if (op === 'install' && data.i < 294) q.wish = q.wish.filter((i) => i !== C.craftTarget(data.i));
        q.field = r.next;
        if (op === 'catch' || op === 'gather' || op === 'make')
          Neighbors.track(
            q,
            op === 'catch' ? 7 : op === 'gather' ? 11 : data.i < 244 ? 8 : 15,
            VillageLife.day(),
          );
        if (r.points) cur.hearts[friend] = Math.min(99999, cur.hearts[friend] + r.points);
        return true;
      });
      if (!ok) {
        message = t(
          '재고가 바뀌었어요. 다시 확인해 주세요.|Inventory changed. Please check again.|在庫が変わりました。ご確認ください。',
        );
        return null;
      }
      spark = performance.now();
      sound.sound(r.award ? 'greet' : 'tap');
      redraw();
      message =
        (r.award ? t('도감 보상! |Collection reward! |図鑑ボーナス！ ') : '') +
        (r.coins ? '✦ +' + r.coins + ' ' : '') +
        (r.points ? pal(friend) + ' ♥ +' + r.points : '');
      return r;
    }
    function params(now) {
      return {
        p: p(),
        state,
        tab: tab >= 4 ? 2 : tab,
        z,
        who: me(),
        friend,
        t: reduced.matches ? 1 : now / 1000,
        step: walk,
        phase,
        spot,
        progress,
        fish,
        player: at,
        nodes,
        hidden,
        product,
        stage,
        meal,
        ingredient: tab === 2 && product % 10 === 3 ? F.ingredients(field(), product, fishId)[0] : -1,
      };
    }
    function draw(now) {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      I.draw(ctx, A.layers(params(now)));
      if (!reduced.matches && now - spark < 850 && spark) {
        const d = (now - spark) / 850;
        for (let j = 0; j < 15; j++) {
          const x = Math.round(192 + Math.cos(j * 2.4) * 130 * d),
            y = Math.round(153 + Math.sin(j * 2.4) * 83 * d - 35 * d);
          ctx.fillStyle = j % 2 ? '#ffdd52' : '#fffcea';
          ctx.fillRect(x - 2, y, 6, 2);
          ctx.fillRect(x, y - 2, 2, 6);
        }
      }
    }
    function download() {
      const link = el('a'),
        xml = I.exportArt(A.layers(params(performance.now())));
      const href = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
      link.href = href;
      link.download = 'SNFX-' + ['Fishing', 'Foraging', 'Kitchen', 'Workshop'][tab] + '.svg';
      link.click();
      setTimeout(() => URL.revokeObjectURL(href), 30000);
    }
    function render() {
      const y = $('panel').scrollTop;
      canvas = null;
      keys.clear();
      $('panelTitle').textContent =
        title() + (guest ? ' · ' + t('방문 중|Visiting|訪問中') : '   ✦ ' + VillageFair.balance(s().fair));
      page.replaceChildren();
      const nav = line(page, 'nav25 row25');
      tabs.forEach((label, i) => {
        if (guest && i >= 4) return;
        nav.append(bt(label, () => jump(i), tab === i));
      });
      nav.append(bt('우리 집|Home|わが家', home));
      const body = line(page, 'body25');
      front = line(body, 'front25');
      right = line(body, 'right25');
      if (tab < 4) {
        canvas = el('canvas');
        canvas.width = 384;
        canvas.height = 280;
        canvas.setAttribute('aria-label', t(tabs[tab]));
        front.append(canvas);
        canvas.onpointerup = (e) => {
          if (guest || e.button !== 0) return;
          const box = canvas.getBoundingClientRect(),
            x = ((e.clientX - box.left) * 384) / box.width,
            y = ((e.clientY - box.top) * 280) / box.height;
          if (tab === 0) cast(x);
          else if (tab === 1) tap(x, y);
          else make();
        };
      }
      note = el('div', message, 'msg25');
      note.setAttribute('role', 'status');
      front.append(note);
      if (!guest && tab < 4) {
        tip = el(
          'b',
          t(tabs[tab]) +
            ' Lv.' +
            F.rank(field(), tab) +
            ' · ' +
            F.count(field(), tab) +
            ' / ' +
            F.all(tab).length,
          'rank25',
        );
        right.append(tip);
      }
      if (tab <= 1) {
        const zoneBar = line(right);
        C.zones.forEach((label, j) =>
          zoneBar.append(
            bt(
              label,
              () => {
                z = j;
                jump(tab);
              },
              j === z,
            ),
          ),
        );
      }
      if (guest) {
        text(
          right,
          '마을 주인이 전시한 추억이에요. 내 기록은 그대로예요.|Your host’s exhibits. Your save stays safe.|村の展示です。自分の記録は変わりません。',
        );
        for (const i of field().display) if (i >= 0) line(right).append(icon(i), el('b', name(i)));
        fish = field().display[0];
        if (tab >= 2) {
          product = field().display[tab - 1];
          if (product < 0) product = tab === 2 ? 144 : 244;
          else stage = 3;
        }
        if (tab === 0) phase = 2;
        if (tab === 1) populate(false);
      } else [fishing, gathering, bench, bench, inventory, notes][tab]();
      if (tab < 4) {
        const bar = line(front);
        for (let j = 0; j < 4; j++)
          if (j !== me())
            bar.append(
              button(
                pal(j),
                () => {
                  friend = j;
                  message = '';
                  render();
                },
                j === friend,
              ),
            );
        bar.append(button('SVG ↓', download));
        if (!guest) {
          const skill = [2, 0, 1, 3][friend];
          front.append(
            el(
              'small',
              pal(friend) +
                ' · ' +
                t(tabs[skill]) +
                ' ' +
                t(
                  [
                    '특기 · 입질이 더 길어요',
                    '특기 · 더 빨리 걸어요',
                    '특기 · 숙련도 +1',
                    '특기 · 숙련도 +1',
                  ][skill] +
                    '|' +
                    ['· Longer bites', '· Faster walks', '· XP +1', '· XP +1'][skill] +
                    '|' +
                    ['得意 · 長い当たり', '得意 · 速い散歩', '得意 · XP +1', '得意 · XP +1'][skill],
                ),
            ),
          );
        }
        draw(performance.now());
      }
      $('panel').scrollTop = y;
    }
    function showItem(i, parent = right) {
      const r = line(parent);
      r.append(icon(i), el('strong', name(i)));
      if (i < 64 && field().best[i]) r.append(el('span', field().best[i] / 10 + ' cm'));
      if (i < 144 && C.tier(i) > 1)
        r.append(el('strong', t(C.tier(i) === 3 ? '전설|Legend|伝説' : '희귀|Rare|レア')));
      return r;
    }
    function intoBag(i) {
      pick(4);
      selected = i;
      onlyPins = store = false;
      query = '';
      bagFilter = -1;
      quantity = 1;
      render();
      $('panel').scrollTop = 0;
    }
    function exhibit(i, parent) {
      const rev = field().rev,
        up = field().display.includes(i);
      parent.append(
        bt(
          up
            ? '전시 회수|Retrieve|回収'
            : i < 64
              ? '수족관 전시|Exhibit in tank|水槽に展示'
              : i < 244
                ? '카페 전시|Cafe display|カフェに展示'
                : '작품 전시|Show work|作品展示',
          () => {
            if (update('show', { i }, rev))
              message =
                name(i) + ' · ' + t(up ? '가방으로|Back in bag|持ち物へ' : '전시 중|On display|展示中');
            render();
          },
          up,
          !up && F.bag(field(), i) < 1,
        ),
      );
    }
    function destination(key, parent = right) {
      parent.append(
        button('SNFX-' + key[0].toUpperCase() + key.slice(1) + ' ↗', () => {
          if (canPlay()) travel(key, Town.friends[friend]);
        }),
      );
    }
    function fishing() {
      fishBtn = button('', () => cast(), true);
      fishBtn.classList.add('main25');
      front.append(fishBtn);
      meter = line(front, 'meter25');
      hook = el('i');
      meter.append(hook);
      const bar = line(right);
      for (let j = 0; j < 2; j++) {
        const opts = [
          [0, t('기본|Basic|基本')],
          ...field()
            .installed.filter((i) => i >= 314 && C.craftTarget(i) === j)
            .map((i) => [C.tier(i), name(i)]),
        ];
        bar.append(el('span', t(C.tools[j])));
        select(bar, t(C.tools[j]), opts, F.equipped(field(), j), (v) => {
          update('equip', { i: j, q: v + 1 });
          phase = 0;
          render();
        });
      }
      right.append(
        bt(
          easy ? '편안한 낚시 ✓|Relaxed ✓|のんびり ✓' : '편안한 낚시|Relaxed|のんびり',
          () => {
            easy = !easy;
            phase = 0;
            render();
          },
          easy,
        ),
      );
      text(
        right,
        '물 위를 눌러 던져요. 찌에 !가 뜨면 당기고 초록 칸에서 한 번 더 눌러요. 편안한 낚시는 타이밍 제한이 없어요.|Tap water to cast. Pull at !, then tap in green. Relaxed mode has no timing limit.|水面で投げ、！で引き、緑でもう一度。のんびりなら時間制限なし。',
      );
      if (fish >= 0) {
        showItem(fish);
        const r = line(right);
        exhibit(fish, r);
        r.append(bt('가방에서 보기|In bag|持ち物へ', () => intoBag(fish)));
      }
      destination('aquarium');
      syncCast();
    }
    const relaxed = () => easy || reduced.matches;
    const aim = (now) => (relaxed() ? 0.5 : 0.5 - 0.49 * Math.cos((now - start) * 0.0035));
    const radius = () => 0.15 + 0.02 * (F.equipped(field(), 0) + F.rank(field(), 0));
    function syncCast() {
      fishBtn.textContent = t(
        [
          '낚싯대 던지기|Cast|投げる',
          '던지는 중…|Casting…|投げています…',
          '찌를 지켜봐요…|Watch the float…|ウキを見て…',
          '! 당기기|! Pull|! 引く',
          '릴 감기|Reel in|巻き上げる',
        ][phase],
      );
      meter.hidden = phase !== 4;
      meter.style.setProperty('--zone', radius() * 100 + '%');
      fishBtn.disabled = phase === 1 || phase === 2;
      if (note) note.textContent = message;
    }
    function cast(x = 264) {
      if (guest) return;
      const now = performance.now();
      if (phase === 0) {
        spot = Math.max(220, Math.min(x, 354));
        phase = 1;
        progress = 0;
        fish = -1;
        message = '';
        start = now;
        sound.sound('tap');
        render();
        return;
      }
      if (phase === 3) {
        phase = 4;
        start = now;
        syncCast();
        return;
      }
      if (phase !== 4) return;
      if (Math.abs(aim(now) - 0.5) > radius()) {
        message = t('조금 더 감아봐요!|Try the green band!|緑でもう一度！');
        syncCast();
        return;
      }
      const result = F.catchAt(field(), z, state);
      phase = 0;
      const r = update('catch', { ...result, zone: z });
      if (r) {
        fish = result.i;
        message =
          name(fish) +
          ' · ' +
          result.mm / 10 +
          ' cm ' +
          (r.record ? t('최고! |Record! |新記録！ ') : '') +
          message;
      }
      render();
    }
    function roll(n) {
      const f = field(),
        wet = VillageFair.has(s().fair, L.day(), VillageFair.flags.rain);
      return F.forage(f, z, state, n, hidden, wet);
    }
    function populate(secret) {
      hidden = secret;
      at = [192, 186];
      nodes = A.points.map((_, n) => roll(n));
      respawn = [];
      target = null;
      walk = 0;
    }
    function gathering() {
      const active = hidden ? t('숨은 샘터|Secret spring|秘密の泉') : t(C.zones[z]);
      front.append(el('b', active));
      text(
        right,
        '반짝이는 재료까지 걸어가요. 바닥이나 물건을 누르거나 방향키와 E를 쓰세요. 유난히 빛나는 꽃이나 보석도 찾아보세요.|Tap a find or walk with arrows and E. Look for a glowing bloom or jewel.|素材をタップ、または矢印とEで採集。光る花や宝石を探してね。',
      );
      const bar = line(right, 'nodes25');
      refreshNodes(bar);

      if (hidden)
        right.append(
          bt('길로 돌아가기|Return to path|戻る', () => {
            populate(false);
            message = '';
            render();
          }),
        );
      if (selected >= 64 && selected < 144 && F.bag(field(), selected) > 0)
        right.append(bt('친구와 나누기|Share find|分け合う', () => give(selected, 'gift')));
      text(
        right,
        '비가 오면 숲에 비송이, 밤에는 연못에 달빛꽃이 나타나요.|Look for rain caps in wet woods and moonflowers by the pond at night.|雨の日の森には雨きのこ、夜の池には月光花。',
      );
    }
    function refreshNodes(bar) {
      bar.replaceChildren();
      nodes.forEach((i, n) => {
        const b = button(i < 0 ? '…' : name(i), () => tap(...A.points[n]), false, i < 0);
        if (i >= 0) b.prepend(icon(i));
        bar.append(b);
      });
    }
    function tap(x, y) {
      if (Math.hypot(x - 358, y - 81) < 22) {
        populate(!hidden);
        message = hidden ? t('비밀 샘터를 찾았어요!|A hidden spring!|秘密の泉を発見！') : '';
        render();
        return;
      }
      const n = A.points.findIndex(([u, v], j) => nodes[j] >= 0 && Math.hypot(x - u, y - v + 11) < 26);
      target =
        n >= 0 ? [...A.points[n], n] : [Math.max(24, Math.min(360, x)), Math.max(118, Math.min(222, y)), -1];
    }
    function collect(n) {
      const i = nodes[n];
      if (i < 0) return;
      const r = update('gather', { i, zone: z, secret: hidden });
      if (r) {
        selected = i;
        nodes[n] = -1;
        respawn[n] = performance.now() + Math.max(1600, 4700 - 500 * F.gear(r.next, 2));
        message = name(i) + ' ×' + F.bag(r.next, i) + ' ' + message;
        if (i === 121)
          message += t(
            '  밤이의 편지 · 별빛은 물 위에서 길을 잃지 않아.|  Bami’s note · Starlight always finds the water.|  バミの手紙 · 星の光は水面に届くよ。',
          );
      }
      render();
    }
    function tool(i) {
      if (i < 314) return;
      const help = [
        '릴을 감는 초록 칸이 넓어져요.|Wider reel window|緑の範囲が拡大',
        '입질이 빨라지고 전설을 만날 확률이 올라요.|Earlier bites and more legends|当たりが早くなり伝説に会いやすい',
        '채집물이 더 빨리 자라요.|Faster regrowth|素材の再生が早まる',
        '가끔 채집물을 두 개씩 주워요.|Extra finds|ときどき素材が2個に',
        '요리 숙련도 보너스|Cooking XP bonus|料理の経験値ボーナス',
        '제작 숙련도 보너스|Crafting XP bonus|工作の経験値ボーナス',
      ];
      right.append(el('small', t(help[C.craftTarget(i)]) + ' · Lv.' + C.tier(i)));
    }
    function bench() {
      const f = field(),
        cook = tab === 2,
        base = cook ? 144 : 244,
        idx = product - base;
      const open = F.unlocked(f, product),
        ready = F.canMake(f, product, fishId);
      const ingredients = F.ingredients(f, product, fishId);
      const baking = C.bake(product);
      const stepLabels = cook
        ? [
            '씻기|Wash|洗う',
            '썰기|Chop|切る',
            baking ? '굽기|Bake|焼く' : lastCourse(product) ? '빚기|Shape|握る' : '끓이기|Simmer|煮る',
            '다시 만들기|Make again|もう一度',
          ]
        : [
            '재료 손질|Prepare|下準備',
            '다듬기|Shape|整える',
            '마무리|Finish|仕上げ',
            '다시 만들기|Make again|もう一度',
          ];
      const station = tab === 2 ? t('주방|Kitchen|台所') : t('작업실|Studio|アトリエ');
      const here = P.owns(p(), 199 + tab);
      tip.textContent +=
        ' · ' + (here ? t('우리 집|Home|わが家') : t('마을 공용|Shared|村の共同')) + ' · ' + station;
      const action = button(
        t(stepLabels[stage]) + (stage < 3 ? ' ' + (stage + 1) + '/3' : ''),
        make,
        true,
        stage !== 3 && !ready,
      );
      action.classList.add('main25');
      front.append(action);
      if (stage === 3) {
        const bar = line(front);
        bar.append(bt('가방에서 보기|In bag|持ち物へ', () => intoBag(product)));
        if (cook)
          bar.append(
            bt(
              '함께 식사|Eat together|一緒に食べる',
              () => give(product, 'eat'),
              false,
              F.bag(f, product) < 1,
            ),
          );
        else installButton(product, bar);
        bar.append(bt('선물하기|Gift|贈る', () => give(product, 'gift'), false, F.bag(f, product) < 1));
      }
      const mix = line(front);
      const choose = (main, opts, n) => {
        select(
          mix,
          t(main ? '주재료|Base|主材料' : '부재료|Pair|副材料'),
          opts.map((v, j) => [j, name(v) + (v >= 0 ? ' ×' + F.bag(f, v) : '')]),
          n,
          (j) => {
            product = base + (main ? j + Math.floor(idx / 10) * 10 : (idx % 10) + j * 10);
            stage = 0;
            meal = -1;
            fishId = undefined;
            message = '';
            render();
          },
        );
      };
      choose(true, cook ? C.mains : C.materials, idx % 10);
      mix.append(el('b', '+'));
      choose(false, cook ? C.sides : C.parts, Math.floor(idx / 10));
      if (cook && idx % 10 === 9) {
        const options = F.all(0)
          .filter((i) => C.fish(i) && F.bag(f, i) > 0)
          .map((i) => [i, name(i)]);
        if (options.length)
          select(
            front,
            t('사용할 생선|Choose catch|使う魚'),
            [[-1, t('일반 생선 자동|Auto · common|普通の魚を自動選択')], ...options],
            fishId ?? -1,
            (i) => {
              stage = 0;
              fishId = i < 0 ? undefined : i;
              render();
            },
          );
      }
      const title = showItem(product);
      tool(product);
      title.append(el('small', f.got[product] ? '✓ ×' + F.bag(f, product) : t('미발견|Undiscovered|未発見')));
      if (!open)
        right.append(
          el(
            'b',
            t(tabs[tab]) +
              ' Lv.' +
              C.tier(product) +
              ' · ' +
              F.xp(f, tab) +
              '/' +
              F.thresholds[C.tier(product) - 1],
          ),
        );
      if (cook && lastCourse(product)) {
        if (Town.seasons[C.seasonOf(product)] === state.season)
          title.append(el('b', t('✦ 제철|✦ In season|✦ 旬')));
        text(
          right,
          '축제 별미 · 계절을 추억하며 언제든 만들 수 있어요.|Festival menu · Revisit any season.|祭りの味 · 季節をいつでも再現。',
        );
      }
      const rq = line(right);
      for (const i of ingredients) {
        const qty = i < 0 ? 0 : F.bag(f, i);
        const b = button(
          name(i) + ' ' + qty + '/1' + (!qty ? ' ↗' : ''),
          () => {
            z = i < 0 ? 0 : C.zone(i);
            jump(i < 0 ? 0 : 1);
          },
          false,
          qty > 0,
        );
        if (i >= 0) b.prepend(icon(i));
        rq.append(b);
      }
      const methods = line(right);
      methods.append(
        bt(
          onlyReady ? '가능한 것 ✓|Ready ✓|作れる ✓' : '지금 만들기|Ready now|作れる物',
          () => {
            onlyReady = !onlyReady;
            render();
          },
          onlyReady,
        ),
        bt(
          '전체|All|すべて',
          () => {
            onlyReady = false;
            render();
          },
          !onlyReady,
        ),
      );
      const ids = F.all(tab).filter((i) => !onlyReady || F.canMake(f, i));
      grid(
        right,
        ids,
        product,
        (i) => {
          product = i;
          stage = 0;
          meal = -1;
          fishId = undefined;
          message = '';
          render();
          $('panel').scrollTop = 0;
        },
        (i) => (f.got[i] ? '✓ ' : F.unlocked(f, i) ? '' : 'Lv.' + C.tier(i) + ' ') + name(i),
      );
      if (cook) {
        const links = line(right);
        destination('cafe', links);
        destination('farm', links);
      } else
        text(
          right,
          '완성품은 가방에서 사용하면 집, 옷장, 마을 공방이나 도구함에 등록돼요.|Use finished items in the bag to unlock home decor, outfits, village pieces or tools.|完成品は持ち物から使うと、家具や衣装、村飾り、道具に登録されます。',
        );
    }
    function lastCourse(i) {
      return i >= 234 && i < 244;
    }
    function make() {
      if (stage === 3) {
        stage = 0;
        message = '';
        meal = -1;
        render();
        return;
      }
      if (!F.canMake(field(), product, fishId)) return;
      if (stage < 2) {
        stage++;
        sound.sound('tap');
        message = '';
        render();
        return;
      }
      const fresh = !field().got[product],
        result = update('make', { i: product, fishId });
      if (result) {
        stage = 3;
        message = (fresh ? t('새 발견! |New! |発見！ ') : '') + name(product) + ' +1 ' + message;
      }
      render();
    }
    function installButton(i, parent) {
      const f = field(),
        to = C.craftTarget(i),
        owned = i >= 314 ? f.installed.includes(i) : i >= 294 ? L.unlocked(s(), to) : P.owns(p(), to);
      const dest =
        i >= 314
          ? t('도구 장착|Equip|装備')
          : i >= 294
            ? t('마을 공방에 등록|Unlock village decor|村飾りに登録')
            : i >= 269
              ? t('옷장에 등록|Add to closet|衣装に登録')
              : t('집 가구로 등록|Furnish home|家具に登録');
      parent.append(
        button(
          owned ? '✓ ' + t('사용 중|Unlocked|登録済み') : dest,
          () => {
            if (update('install', { i }, f.rev)) message = '✓ ' + name(i) + ' · ' + dest;
            render();
          },
          false,
          owned || F.bag(f, i) < 1,
        ),
      );
    }
    function give(i, op) {
      const r = update(op, { i });
      if (r) {
        if (op === 'eat') {
          meal = i;
          stage = 3;
          tab = 2;
          product = i;
        }
        if (op === 'order') {
          cart = null;
          message +=
            ' · ' +
            t(
              '부탁한 걸 찾아왔구나, 고마워!|You brought just what I needed!|お願いを聞いてくれてありがとう！',
            );
          render();
          return;
        }
        message +=
          ' · ' +
          (F.liked(i, friend)
            ? t(loves[friend])
            : t(
                [
                  '같이 먹으니 더 맛있어!|Better together!|一緒だとおいしいね！',
                  '리본을 달아 두고 싶어!|I’ll tie a ribbon on it!|リボンを付けたいな！',
                  '우리 다음에도 같이 하자!|Let’s do this again!|また一緒にやろう！',
                  '고마워, 소중히 간직할게.|Thank you, I’ll treasure it.|大切にするね。',
                ][friend],
              ));
      }
      render();
    }
    function grid(parent, ids, active, choose, label) {
      const box = line(parent, 'grid25');
      for (const i of ids) {
        const b = button(label(i), () => choose(i), i === active);
        b.prepend(icon(i));
        box.append(b);
        if (i === active)
          requestAnimationFrame(() => {
            if (box.isConnected) box.scrollTop = Math.max(0, b.offsetTop - 54);
          });
      }
      if (!ids.length) text(box, '아직 없어요.|Nothing here yet.|まだありません。');
      return box;
    }
    function companions(parent) {
      const r = line(parent);
      for (let j = 0; j < 4; j++)
        if (j !== me())
          r.append(
            button(
              pal(j) + ' ♥' + s().hearts[j],
              () => {
                friend = j;
                message = '';
                cart = null;
                render();
              },
              j === friend,
            ),
          );
    }
    function inventory() {
      const f = field(),
        rev = f.rev;
      const available = (i) => (store ? f.box[i] || 0 : F.bag(f, i));
      const top = line(front);
      if (!guest) top.append(bt('탐험 가방|Field bag|探検バッグ', expedition));
      for (const [j, str] of ['가방|Bag|持ち物', '집 창고|Storage|倉庫'].entries())
        top.append(
          bt(
            str,
            () => {
              store = !!j;
              quantity = 1;
              cart = null;
              selected = -1;
              render();
            },
            store === !!j,
          ),
        );
      const pins = button(
        onlyPins ? '★' : '☆',
        () => {
          onlyPins = !onlyPins;
          cart = null;
          render();
        },
        onlyPins,
      );
      pins.setAttribute('aria-label', t('즐겨찾기만|Favorites only|お気に入りのみ'));
      pins.setAttribute('aria-pressed', String(onlyPins));
      top.append(pins);
      select(
        top,
        t('분류|Category|分類'),
        [[-1, t('전체|All|すべて')], ...C.groups.map((v, j) => [j, t(v)])],
        bagFilter,
        (i) => {
          bagFilter = i;
          cart = null;
          render();
        },
      );
      select(
        top,
        t('정렬|Order|並び順'),
        ['종류|Kind|種類', '수량|Count|数量', '값|Price|価格', '이름|Name|名前'].map((v, j) => [j, t(v)]),
        ordered,
        (i) => {
          ordered = i;
          cart = null;
          render();
        },
      );
      const search = el('input');
      search.type = 'search';
      search.value = query;
      search.placeholder = t('이름으로 찾기|Find by name|名前で探す');
      search.setAttribute('aria-label', search.placeholder);
      front.append(search);
      const result = line(front, 'products25');
      function listing() {
        const matches = F.ids.filter(
          (i) =>
            (available(i) > 0 || (!store && f.display.includes(i))) &&
            (bagFilter < 0 || C.group(i) === bagFilter) &&
            (!onlyPins || f.pins.includes(i)) &&
            name(i).toLowerCase().includes(query.trim().toLowerCase()),
        );
        matches.sort(
          (a, b) =>
            [a - b, available(b) - available(a), C.cost(b) - C.cost(a), name(a).localeCompare(name(b))][
              ordered
            ],
        );
        result.replaceChildren();
        grid(
          result,
          matches,
          selected,
          (i) => {
            selected = i;
            quantity = 1;
            cart = null;
            message = '';
            render();
          },
          (i) =>
            (f.pins.includes(i) ? '★ ' : '') +
            name(i) +
            ' ×' +
            available(i) +
            (f.display.includes(i) ? ' ◇' : ''),
        );
        const list = matches
          .filter((i) => !f.pins.includes(i) && available(i) > 0)
          .map((i) => [i, available(i)]);
        if (!store)
          result.append(
            bt(
              '검색 결과 일괄 판매|Sell filtered items|表示中をまとめて売る',
              () => {
                cart = list;
                render();
              },
              false,
              !list.length,
            ),
          );
      }
      search.disabled = !!cart;
      search.oninput = () => {
        query = search.value;
        listing();
      };
      listing();
      text(
        front,
        '★는 일괄 판매에서 제외돼요. ◇ 전시품은 회수 후 사용할 수 있어요.|Bulk sales skip ★. Retrieve ◇ exhibits before use.|★は一括売却の対象外。◇は回収後に使えます。',
      );
      if (cart) {
        right.append(
          el(
            'strong',
            cart.reduce((n, [, q]) => n + q, 0) +
              t('개 판매| items|個') +
              ' · ✦ ' +
              cart.reduce((n, [j, q]) => n + q * C.cost(j), 0),
          ),
        );
        const receipt = line(right, 'receipt25');
        for (const [j, q] of cart) receipt.append(el('p', name(j) + ' ×' + q));
        line(right).append(
          bt(
            '판매 확정|Confirm sale|売却確定',
            () => {
              update('sell', { i: cart[0][0], list: cart }, rev);
              cart = null;
              quantity = 1;
              render();
            },
            true,
          ),
          bt('취소|Cancel|キャンセル', () => {
            cart = null;
            render();
          }),
        );
        return;
      }
      const i = selected;
      if (i < 0 || (!available(i) && (store || !f.display.includes(i)))) {
        text(
          right,
          '물건을 선택해 보관하거나 판매해 보세요. 첫 여행을 위해 식재료와 나뭇가지를 넣어 두었어요.|Pick an item to store or sell. A few cooking supplies and twigs are packed for your first trip.|品物を選んで収納や売却。最初の旅に食材と小枝を用意しました。',
        );
        right.append(el('strong', t('산책길 수입|Trail earnings|散歩道の収入') + ' ✦ ' + F.net(f)));
        for (const [kind, id, n] of f.recent.slice(0, 6))
          right.append(
            el(
              'small',
              (kind === 4 ? t('판매|Sale|売却') : t('발견·부탁|Discovery / favor|発見・お願い')) +
                ' · ' +
                name(id) +
                ' +' +
                n,
            ),
          );
        return;
      }
      const qty = available(i);
      quantity = Math.min(quantity, Math.max(1, qty));
      const head = showItem(i),
        pin = button(f.pins.includes(i) ? '★' : '☆', () => {
          update('pin', { i }, rev);
          render();
        });
      pin.setAttribute('aria-label', t('즐겨찾기|Favorite|お気に入り'));
      pin.setAttribute('aria-pressed', String(f.pins.includes(i)));
      head.append(pin);
      right.append(
        el(
          'b',
          t('가방|Bag|持ち物') + ' ×' + F.bag(f, i) + ' · ' + t('창고|Stored|倉庫') + ' ×' + (f.box[i] || 0),
        ),
      );
      const adjust = line(right);
      if (qty)
        adjust.append(
          button(
            '−',
            () => {
              quantity--;
              render();
            },
            false,
            quantity <= 1,
          ),
          el('b', String(quantity)),
          button(
            '+',
            () => {
              quantity++;
              render();
            },
            false,
            quantity >= qty,
          ),
          bt('전부|Max|すべて', () => {
            quantity = qty;
            render();
          }),
          bt(store ? '꺼내기|Retrieve|取り出す' : '보관|Store|収納', () => {
            update(store ? 'take' : 'store', { i, q: quantity }, rev);
            quantity = 1;
            render();
          }),
        );
      if (store) return;
      if (qty)
        adjust.append(
          button(t('판매|Sell|売る') + ' ✦' + C.cost(i) * quantity, () => {
            cart = [[i, quantity]];
            render();
          }),
        );
      if (C.group(i) !== 1) exhibit(i, right);
      if (i >= 244) {
        installButton(i, right);
        tool(i);
      }
      if (qty) {
        companions(right);
        const r = line(right);
        r.append(bt('선물하기|Give|贈る', () => give(i, 'gift')));
        if (C.group(i) === 2) r.append(bt('함께 식사|Eat together|一緒に食べる', () => give(i, 'eat')));
      }
      if (C.group(i) === 2) destination('cafe');
      if (i < 64) destination('aquarium');
    }
    function notes() {
      const f = field(),
        nav = line(front);
      for (let j = 0; j < 4; j++)
        nav.append(
          button(
            t(tabs[j]) + ' ' + F.count(f, j) + '/' + F.all(j).length,
            () => {
              group = j;
              selected = -1;
              render();
            },
            j === group,
          ),
        );
      front.append(
        el(
          'b',
          'Lv.' +
            F.rank(f, group) +
            ' · ' +
            F.xp(f, group) +
            ' XP · ' +
            Math.floor((100 * F.count(f, group)) / F.all(group).length) +
            '% · ' +
            (F.medals(f, group) ? t(titles[group]) : t('새내기|Beginner|見習い')),
        ),
      );
      text(
        front,
        '1 · 5 · 15 · 30 · 50종과 완성 때마다 ✦3|✦3 at 1, 5, 15, 30, 50 and completion|1・5・15・30・50種と完成ごとに✦3',
      );
      grid(
        front,
        F.all(group),
        selected,
        (i) => {
          selected = i;
          render();
        },
        (i) => (f.got[i] ? '✓ ' : '') + name(i),
      );
      if (selected >= 0 && C.group(selected) === group) {
        const i = selected;
        showItem(i);
        if (i < 144)
          right.append(
            button(t(C.zones[C.zone(i)]) + ' ↗', () => {
              z = C.zone(i);
              jump(group);
            }),
          );
        else
          right.append(
            button(C.recipe(i).map(name).join(' + ') + ' ↗', () => {
              pick(group);
              product = i;
              render();
            }),
          );
        tool(i);
        if (F.bag(f, i) > 0) right.append(bt('가방에서 보기|In bag|持ち物へ', () => intoBag(i)));
      }
      right.append(el('b', t('밤이의 편지|Mail from Bami|バミの便り')));
      const suggested = F.all(group).find((i) => !f.got[i] && (i < 144 || F.unlocked(f, i)));
      if (suggested !== undefined)
        right.append(
          el(
            'p',
            t('다음 발견은 어때요? |Try this next · |次の発見は？ ') +
              name(suggested) +
              ' · ' +
              (group < 2 ? t(C.zones[C.zone(suggested)]) : C.recipe(suggested).map(name).join(' + ')),
          ),
        );
      right.append(
        el(
          'small',
          t('방문한 길|Trails|訪れた道') +
            ' ' +
            bits(f.visited) +
            '/4 · ' +
            t('비밀 샘터|Springs|秘密の泉') +
            ' ' +
            bits(f.secrets) +
            '/4',
        ),
      );
      companions(right);
      const order = F.request(f, friend);
      right.append(el('b', pal(friend) + ' · ' + t('부탁|Favor|お願い') + ' ' + name(order) + ' ×1'));
      right.append(bt('건네주기 ✦3|Deliver ✦3|渡す ✦3', () => give(order, 'order'), true, !F.bag(f, order)));
      text(right, '우리의 추억|Shared memories|思い出');
      const album = line(right);
      memories.forEach((v, j) => {
        if (f.memories[friend] & (1 << j)) {
          const frame = el('div', t(v), 'frame25');
          frame.prepend(icon([15, 101, 152, 244, 191, 80][j]));
          album.append(frame);
        }
      });
      if (!album.children.length)
        text(right, '친구와 함께 첫 추억을 만들어요.|Take a friend on a trip.|一緒に出かけよう。');
      right.append(bt('백업 · 복구|Backup · Restore|バックアップ・復元', () => studio.open(3)));
    }
    function bits(mask) {
      return mask.toString(2).split('1').length - 1;
    }

    const arrows = {
      ArrowLeft: [-1, 0],
      KeyA: [-1, 0],
      ArrowRight: [1, 0],
      KeyD: [1, 0],
      ArrowUp: [0, -1],
      KeyW: [0, -1],
      ArrowDown: [0, 1],
      KeyS: [0, 1],
    };
    window.addEventListener('keydown', (e) => {
      if (
        !canvas ||
        guest ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target.matches?.('input,select,textarea')
      )
        return;
      if (tab === 1 && arrows[e.code]) {
        e.preventDefault();
        target = null;
        keys.add(e.code);
        return;
      }
      if (e.repeat || !(e.code === 'KeyE' || (e.code === 'Space' && !e.target.matches?.('button')))) return;
      e.preventDefault();
      if (tab === 0) cast();
      else if (tab === 1) {
        const d = (j) => Math.hypot(at[0] - A.points[j][0], at[1] - A.points[j][1]);
        const nearest = nodes
          .map((_, j) => j)
          .filter((j) => nodes[j] >= 0)
          .sort((a, b) => d(a) - d(b))[0];
        if (nearest !== undefined) tap(...A.points[nearest]);
      } else make();
    });
    window.addEventListener('keyup', (e) => keys.delete(e.code));
    window.addEventListener('blur', () => keys.clear());
    function stroll(now, dt) {
      let changed = false;
      for (let n = 0; n < nodes.length; n++)
        if (nodes[n] < 0 && now >= respawn[n]) {
          nodes[n] = roll(n);
          changed = true;
        }
      if (changed) refreshNodes(right.querySelector('.nodes25'));
      let dx = 0,
        dy = 0;
      if (target) {
        dx = target[0] - at[0];
        dy = target[1] - at[1];
      } else
        for (const key of keys) {
          dx += arrows[key][0];
          dy += arrows[key][1];
        }
      const length = Math.hypot(dx, dy),
        speed = dt * (friend === 2 ? 0.19 : 0.14);
      if (target && length <= speed) {
        const [x, y, n] = target;
        at = [x, y];
        target = null;
        walk = 0;
        if (n >= 0) collect(n);
      } else if (length) {
        at = [
          Math.max(24, Math.min(360, at[0] + (dx * speed) / length)),
          Math.max(118, Math.min(222, at[1] + (dy * speed) / length)),
        ];
        walk = Math.sin(now * 0.013);
      } else walk = 0;
    }
    function tick(now) {
      if (!canvas || now - last < 32) return;
      const dt = Math.min(65, now - last);
      last = now;
      if (!since) {
        since = now;
        frames = 0;
      }
      frames++;
      if (now - since >= 1000) {
        fps = Math.round(((frames - 1) * 1000) / (now - since));
        frames = 0;
        since = 0;
      }
      if (!guest && tab === 0) {
        const elapsed = now - start;
        if (phase === 1) {
          progress = Math.min(1, elapsed / 460);
          if (progress === 1) {
            phase = 2;
            start = now;
            syncCast();
          }
        } else if (phase === 2 && elapsed > 980 - F.equipped(field(), 1) * 110) {
          phase = 3;
          start = now;
          sound.sound('greet');
          syncCast();
        } else if (phase === 3 && !relaxed() && elapsed > (friend === 1 ? 7000 : 4200)) {
          phase = 0;
          message = t(
            '물고기가 물속으로 쏙! 다시 던져봐요.|It darted away. Cast again!|逃げちゃった！もう一度。',
          );
          syncCast();
        } else if (phase === 4) hook.style.left = aim(now) * 100 + '%';
      }
      if (!guest && tab === 1) stroll(now, dt);
      draw(now);
    }
    return { open, render, close, notice, tick, performanceLabel };
  }
  root.VillageTrips = { create };
})(globalThis);
