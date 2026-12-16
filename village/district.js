// The village shell supplies storage, language and navigation. The household runs without a network.
(function (root) {
  'use strict';
  const P = VillagePlay,
    G = VillageGoods,
    A = VillageAtelier,
    I = VillageInterior,
    L = VillageLife,
    F = VillageFair;
  const tabs = [
    '우리 집|Home|わが家',
    '옷장|Closet|衣装',
    '상점|Shops|お店',
    '일거리|Jobs|お仕事',
    '기록|History|履歴',
  ];
  const produce = ['딸기|Berries|いちご', '꽃다발|Bouquet|花束', '스콘|Scones|スコーン'];
  const jobs = [
    ['씨 뿌리기|Sow|種まき', '물 주기|Water|水やり', '수확하기|Harvest|収穫'],
    ['꽃 고르기|Pick|花選び', '가지 다듬기|Trim|枝切り', '리본 묶기|Tie ribbon|リボン結び'],
    ['반죽하기|Mix|こねる', '굽기|Bake|焼く', '카페 열기|Open café|カフェ開店'],
  ];
  const sellers = [
    '사슴 루루|Lulu the deer|鹿のルル',
    '너구리 콩|Kong the raccoon|たぬきのコン',
    '판다 톡|Tok the panda|パンダのトク',
    '새 초롱|Chorong the bird|小鳥のチョロン',
    '곰 마롱|Marron the bear|熊のマロン',
  ];
  const favs = [
    '리본과 폭신한 소파가 좋아!|Bows and soft sofas for me!|リボンとソファが大好き！',
    '베레모 쓰고 책을 읽을래.|A beret and a good book!|ベレー帽で読書したいな。',
    '꽃신이랑 꽃병은 짝꿍이야.|Petal shoes and a vase go together!|花靴と花瓶がお似合い！',
    '잠옷 입고 침대에서 뒹굴자!|PJs and a nap!|パジャマでお昼寝しよう！',
  ];
  const $ = (id) => document.getElementById(id);
  function el(tag, text = '', cl = '') {
    const b = document.createElement(tag);
    b.className = cl;
    b.textContent = text;
    return b;
  }
  function button(text, fn, on = false, off = false) {
    const b = el('button', text);
    b.type = 'button';
    b.disabled = off;
    if (on) b.classList.add('on24');
    b.onclick = fn;
    return b;
  }
  function art(a, box) {
    const e = el('span');
    e.innerHTML =
      '<svg aria-hidden="true" viewBox="' + box + '" shape-rendering="crispEdges">' + G.svg(a) + '</svg>';
    return e;
  }
  function download(name, svg) {
    const a = el('a'),
      url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    a.download = 'SNFX-' + name + '.svg';
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 15000);
  }
  function create({
    trips,
    state,
    studio,
    canPlay,
    visit,
    player,
    show,
    dismiss,
    go,
    redraw,
    sound,
    travel,
  }) {
    const page = $('living'),
      guest = visit.guest,
      me = () => Town.friends.indexOf(player.id),
      s = studio.journal,
      p = () => s().fair.play,
      t = (str) => G.tr(str, state.lang),
      name = (i) => G.name(i, state.lang),
      friendName = (i) => t(VillageOuting.names[i]),
      label = (i) =>
        t(i < 0 ? '노을 거리|Sunset Lane|夕暮れ通り' : i >= 6 ? TrailCatalog.zones[i - 6] : G.shops[i]),
      cash = () => F.balance(s().fair),
      day = L.day;
    const title = () => t('생활|Living|暮らし');
    let tab = 0,
      k = 0,
      sub = 0,
      who = 0,
      slot = 0,
      row,
      shop = 0,
      item = 0,
      job = 0,
      stages = [0, 0, 0],
      filter = 0,
      theme = 0,
      invite = -1,
      tea = false,
      rest = null,
      edit = false,
      piece = null,
      valid = false,
      past = [],
      future = [],
      msg = '',
      owner,
      date;
    let screen,
      tools,
      note,
      last = 0,
      lastPaint = 0,
      cell = P.start,
      path = [],
      at = I.xy(cell),
      pending = null,
      held = '',
      pressed = 0,
      offset = 0,
      dragging = false;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const room = () => p().rooms[k];
    const isOpen = (j) => (guest && p().open ? p().open[j] : j === 0 || P.owns(p(), 199 + j));
    function notice() {
      const b = $('hearth');
      b.replaceChildren(art(A.facade(0, p().house, false, false), '-94 -122 188 134'), el('span', title()));
      b.onclick = () => enter(0);
    }
    function close() {
      held = '';
      screen = null;
      last = 0;
      dragging = false;
    }
    function reset() {
      cell = P.start;
      at = I.xy(cell);
      path = [];
      pending = rest = null;
      held = '';
      piece = null;
      tea = edit = false;
      sub = 0;
    }
    function enter(n) {
      if (n >= 6) return trips.open(0, n - 6);
      if (!canPlay()) return show('book');
      if (owner !== s().owner || date !== day()) {
        stages = [0, 0, 0];
        owner = s().owner;
        date = day();
      }
      who = me();
      row = p().look[who].slice();
      k = 0;
      invite = -1;
      past = [];
      future = [];
      msg = '';
      reset();
      tab = n ? 2 : 0;
      if (n) chooseShop(n - 1);
      if (!guest && p().neighbors.friend >= 0)
        studio.change((cur) => !!Neighbors.track(cur.fair.play, n ? 9 : 14, day()));
      show('living');
    }
    function chooseShop(j) {
      shop = j;
      filter = 0;
      item = P.picks(j, day())[0] ?? P.stock(j)[0];
    }
    function changeTab(i) {
      $('panel').scrollTop = 0;
      reset();
      tab = i;
      msg = '';
      who = me();
      row = p().look[who].slice();
      slot = 0;
      if (i === 2) chooseShop(shop);
      render();
    }
    function write(fn, message = '') {
      if (guest || s().owner !== owner || !canPlay()) return false;
      const ok = studio.change((cur) => fn(cur.fair.play, cur));
      msg = ok
        ? message
        : t(
            '이미 처리했거나 이용할 수 없어요.|Already done or unavailable.|処理済み、または利用できません。',
          );
      if (ok) {
        notice();
        sound.sound('tap');
        redraw();
      }
      return ok;
    }
    function line(parent = tools, cl = 'line24') {
      const e = el('div', '', cl);
      parent.append(e);
      return e;
    }
    function tip(str) {
      tools.append(el('p', t(str)));
    }
    function action(str, fn, on = false, off = false) {
      return button(t(str), fn, on, off);
    }
    function reaction(i) {
      const likes = [
        [1, 100],
        [0, 104],
        [36, 116],
        [27, 101],
      ][i];
      return likes.includes(item) || (item >= 100 && likes[1] % 20 === item % 20)
        ? '♥ ' + t(favs[i])
        : t(
            [
              '이 색, 포근한 꿀 같아.|Such a warm honey color!|はちみつみたいな色だね。',
              '창가에서 같이 골라 볼까?|Let’s pick one by the window.|窓辺で一緒に選ぼう。',
              '다음 산책도 같이 가자!|Walk with me later!|あとで散歩しよう！',
              '여기서도 빵 냄새가 나!|I smell fresh bread!|パンのいい香り！',
            ][i],
          );
    }
    function choices(arr, current, fn, parent = tools) {
      const bar = line(parent);
      arr.forEach((str, j) =>
        bar.append(
          action(
            str,
            () => {
              msg = '';
              fn(j);
              render();
            },
            current === j,
          ),
        ),
      );
      return bar;
    }
    function walk(n) {
      tools.append(
        action('입구까지 걷기 ↗|Walk to door ↗|入口へ歩く ↗', () => {
          dismiss();
          go(Town.street[n].door);
        }),
      );
    }
    function picture(time) {
      const opts = {
        p: p(),
        state,
        k,
        who,
        friend: invite,
        rest,
        tea,
        player: at,
        edit,
        piece,
        valid,
        t: reduced.matches ? 1 : time,
        move: path.length ? Math.sin(time * 14) : 0,
      };
      if (tab === 1) opts.pose = row;
      if (tab === 2) Object.assign(opts, { shop, item });
      if (tab === 3)
        Object.assign(opts, { job, stage: Object.hasOwn(p().lots, '' + day() + job) ? 2 : stages[job] });
      const layers = I.scene(opts);
      if (tab === 0 || tab === 2)
        Porch.plus(layers, p().neighbors, time, tab === 0 ? 82 : 302, 216, tab === 0 ? 4 : 3);
      return layers;
    }
    function render() {
      close();
      const modal = $('panel'),
        y = modal.scrollTop;
      $('panelTitle').textContent =
        title() +
        (guest ? ' · ' + t('방문 중|Visiting|訪問中') : '   Lv.' + P.level(p()) + '    ✦ ' + cash());
      page.replaceChildren();
      const nav = line(page, 'line24 nav24');
      tabs.forEach((title, i) => {
        if (!guest || i < 3) nav.append(action(title, () => changeTab(i), i === tab));
      });
      nav.append(action('산책길|Trails|散歩道', () => trips.open(0)));
      if (!guest && !p().welcome)
        nav.append(
          action(
            '이사 선물 +12|Welcome +12|引越祝い +12',
            () => {
              write((q) => P.claim(q, day()), t('이사 축하해요!|Welcome home!|お引越しおめでとう！'));
              render();
            },
            true,
          ),
        );
      const body = line(page, 'body24'),
        left = line(body, 'left24');
      tools = line(body, 'tools24');
      if (tab !== 4) {
        screen = el('canvas');
        screen.width = I.W;
        screen.height = I.H;
        screen.setAttribute(
          'aria-label',
          tab === 0 ? t(G.rooms[k]) : tab === 2 ? label(shop + 1) : t(tabs[tab]),
        );
        left.append(screen);
        if (tab === 0) bindScreen();
      }
      note = el('div', msg, 'note24');
      note.setAttribute('role', 'status');
      left.append(note);
      if (guest)
        left.append(
          el(
            'p',
            t(
              '구경만 할 수 있어요. 내 기록은 그대로예요.|Tour only. Your save is safe.|見学中。自分の記録は変わりません。',
            ),
          ),
        );
      [home, closet, store, work, history][tab](left);
      if (screen) I.draw(screen.getContext('2d'), picture(performance.now() / 1000));
      modal.scrollTop = y;
    }
    function remember(next, mode = 'set') {
      if (!next) return;
      const before = p().rooms;
      if (
        write((q) => {
          if (JSON.stringify(q.rooms) !== JSON.stringify(before) || !P.okRooms(next)) return false;
          q.rooms = next;
          return true;
        }, t('배치를 저장했어요.|Layout saved.|配置を保存しました。'))
      ) {
        if (mode === 'undo') {
          past.pop();
          future.push(before);
        } else {
          past.push(before);
          if (past.length > 50) past.shift();
          if (mode === 'redo') future.pop();
          else future = [];
        }
        piece = null;
        rest = null;
        at = I.xy((cell = P.start));
      }
      render();
    }
    function preview(obj) {
      piece = obj;
      valid = !!P.place(p().rooms, k, obj);
      msg = valid
        ? t('초록 칸에 놓을 수 있어요.|Green means it fits.|緑の場所に置けます。')
        : t('가구나 통로가 겹쳐요.|Keep paths and furniture clear.|家具や通路と重なります。');
    }
    function selectPiece(id) {
      const here = room().find((a) => a[0] === id);
      if (here) preview([...here]);
      else {
        for (let j = 0; j < 84; j++) {
          const n = (j + 40) % 84,
            obj = [id, n % 12, Math.floor(n / 12), 0];
          if (P.place(p().rooms, k, obj)) {
            preview(obj);
            return;
          }
        }
        preview([id, 5, 3, 0]);
      }
    }
    function arrive() {
      if (!pending) return;
      const obj = pending;
      pending = null;
      rest = obj[0];
      const kind = rest % 20;
      tea = kind === 7;
      const line =
        kind === 1
          ? '포근한 꿈을 꿔요…|Sweet dreams…|おやすみ…'
          : kind === 3
            ? '오늘의 일기를 썼어요.|A page in my diary.|日記を書いたよ。'
            : kind === 7
              ? '따뜻한 차 한 모금.|A sip of tea.|お茶をひとくち。'
              : '잠시 쉬어 갈까요?|Time for a rest.|ひと休みしよう。';
      msg = t(line) + (invite >= 0 && [0, 4, 16, 1][invite] === kind ? ' · ' + t(favs[invite]) : '');
      note.textContent = msg;
      sound.sound('tap');
    }
    function moveTo(n) {
      if (n < 0 || n >= 84) return;
      const obj = room().find((o) => P.cells(o).includes(n));
      const route = obj ? P.near(room(), cell, obj) : P.route(room(), cell, n);
      if (!route) return;
      at = I.xy(cell);
      path = route;
      rest = pending = null;
      tea = false;
      if (obj) {
        if ([0, 1, 2, 3, 7, 8, 19].includes(obj[0] % 20)) pending = obj;
        msg = name(obj[0]);
        if (invite >= 0 && [0, 4, 16, 1][invite] === obj[0] % 20) msg += ' · ' + t(favs[invite]);
      } else msg = '';
      note.textContent = msg;
      if (!path.length) arrive();
    }
    function bindScreen() {
      const coord = (e) => {
        const r = screen.getBoundingClientRect();
        return I.cell(((e.clientX - r.left) * I.W) / r.width, ((e.clientY - r.top) * I.H) / r.height);
      };
      const drag = (n) => {
        if (n < 0 || !piece) return;
        const [id, , , r] = piece;
        preview([id, (n % 12) - (offset % 12), Math.floor(n / 12) - Math.floor(offset / 12), r]);
        note.textContent = msg;
      };
      screen.onpointerdown = (e) => {
        const n = coord(e);
        if (n < 0) return;
        if (!edit) {
          moveTo(n);
          return;
        }
        const hit = piece && P.cells(piece).includes(n) ? piece : room().find((o) => P.cells(o).includes(n));
        if (hit) {
          preview([...hit]);
          offset = n - hit[1] - hit[2] * 12;
        } else offset = 0;
        if (!piece) return;
        dragging = true;
        screen.setPointerCapture(e.pointerId);
        drag(n);
      };
      screen.onpointermove = (e) => {
        if (dragging) drag(coord(e));
      };
      screen.onpointerup = (e) => {
        if (dragging) {
          drag(coord(e));
          dragging = false;
          render();
        }
      };
      screen.onpointercancel = () => {
        dragging = false;
        render();
      };
    }
    function home(left) {
      const bar = line(left);
      G.rooms.forEach((str, j) => {
        if (guest && !isOpen(j)) return;
        const open = isOpen(j),
          cost = P.price(199 + j, day());
        bar.append(
          button(
            t(str) + (open ? '' : ' ✦' + cost),
            () => {
              msg = '';
              if (!open && !purchase(199 + j)) return render();
              k = j;
              reset();
              render();
            },
            k === j,
            !open && cash() < cost,
          ),
        );
      });
      if (!guest)
        choices(
          ['휴식|Rest|休憩', '가구 배치|Arrange|配置', '집 꾸미기|Style|模様替え'],
          sub,
          (j) => {
            reset();
            sub = j;
            edit = j === 1;
          },
          left,
        );
      if (sub === 0) {
        tip(
          '바닥을 눌러 걷거나 방향키로 움직여요. 가구를 누르면 다가가요.|Tap the floor or use arrows to walk. Tap furniture to visit it.|床をタップ、または矢印で移動。家具をタップして近づこう。',
        );
        const use = line();
        for (const [id, x, y] of room())
          if ([0, 1, 2, 3, 7, 8, 19].includes(id % 20))
            use.append(button(name(id), () => moveTo(x + 12 * y)));
        tools.append(
          action(
            '차 마시기|Sip tea|お茶にする',
            () => {
              tea = !tea;
              msg = tea ? t('따끈한 차 한 잔 ♡|A cup of tea ♡|温かいお茶 ♡') : '';
              render();
            },
            tea,
          ),
        );
        if (!guest) {
          tip(
            '집들이 · 친구를 초대하면 첫 방문에 선물을 받아요.|Housewarming · Invite friends for a first visit gift.|お披露目会 · 初訪問でプレゼント。',
          );
          const row = line();
          Town.friends.forEach((id, i) => {
            if (i !== me())
              row.append(
                button(
                  friendName(i) + ' ♥' + s().hearts[i],
                  () => {
                    if (i === invite) {
                      invite = -1;
                      msg = '';
                    } else {
                      invite = i;
                      let got = false;
                      write((q, cur) => {
                        const points = L.meet(cur, id, 'room', day());
                        got = P.invite(q, i, cur.hearts);
                        return !!points || got;
                      });
                      msg = friendName(i) + ' · ' + (got ? '🎁 ' + name(196 + i) : t(favs[i]));
                      sound.sound('greet');
                    }
                    render();
                  },
                  i === invite,
                ),
              );
          });
        }
        if (!guest && [2, 3].includes(k))
          tools.append(
            action(
              k === 2 ? '주방에서 요리|Cook here|ここで料理' : '제작대|Workbench|作業台',
              () => trips.open(k, 0, invite),
              true,
            ),
          );
        const links = line();
        links.append(
          button('SNFX-Room ↗', () => {
            if (canPlay()) travel('room', Town.friends[invite]);
          }),
          button(t('집 SVG|Home SVG|家 SVG'), () => download('Home-' + (k + 1), I.exportArt(picture(1)))),
        );
        walk(0);
        tools.append(action('마을로|Outside|外へ', dismiss));
      } else if (sub === 1) arrange(left);
      else {
        const labels = [
          '벽지|Wall|壁',
          '바닥|Floor|床',
          '창문|Window|窓',
          '문|Door|ドア',
          '조명|Lamp|照明',
          '외벽|Siding|外壁',
          '지붕|Roof|屋根',
          '마당|Yard|庭',
        ];
        left.append(
          art(A.facade(0, p().house, state.time === 'night', state.season === 'winter'), '-94 -121 188 132'),
        );
        labels.forEach((str, i) => {
          const row = line();
          row.append(el('b', t(str)));
          for (let j = 0; j < [6, 6, 4, 4, 4, 6, 6, 6][i]; j++) {
            const btn = button(
              String(j + 1),
              () => {
                write(
                  (q) => {
                    (i >= 5 ? q.house : q.skin[k])[i % 5] = j;
                    return true;
                  },
                  t(str) + ' ' + (j + 1),
                );
                render();
              },
              (i >= 5 ? p().house : p().skin[k])[i % 5] === j,
            );
            btn.setAttribute('aria-label', t(str) + ' ' + (j + 1));
            row.append(btn);
          }
        });
      }
    }
    function arrange(left) {
      const undo = line(left);
      undo.append(
        action('↶ 취소|↶ Undo|↶ 戻す', () => remember(past.at(-1), 'undo'), false, !past.length),
        action('↷ 다시|↷ Redo|↷ やり直す', () => remember(future.at(-1), 'redo'), false, !future.length),
      );
      if (piece) {
        const [id, x, y, r] = piece;
        undo.append(
          action('회전|Rotate|回転', () => {
            preview([id, x, y, (r + 1) % 4]);
            render();
          }),
          action(
            '보관|Store|収納',
            () => remember(p().rooms.map((arr) => arr.filter((o) => o[0] !== id))),
            false,
            !room().some((o) => o[0] === id),
          ),
          action('놓기|Place|置く', () => remember(P.place(p().rooms, k, piece)), true, !valid),
        );
        tools.append(el('b', name(id)));
      }
      tip(
        '가구를 고르고 빈 칸을 누르거나 끌어 놓으세요. ✓ 배치 중|Select and tap an empty tile, or drag. ✓ In use|家具を選び空いたマスをタップかドラッグ。✓ 配置中',
      );
      const ids = Array.from({ length: 100 }, (_, i) => 100 + i).filter((i) => P.owns(p(), i));
      grid(
        ids,
        piece?.[0],
        (i) => {
          selectPiece(i);
          render();
        },
        (i) =>
          p()
            .rooms.flat()
            .some((o) => o[0] === i)
            ? '✓ '
            : '',
      );
      tools.append(action('가구 도감 →|Furniture index →|家具図鑑 →', () => changeTab(4)));
    }
    function grid(ids, active, choose, badge = () => '', parent = tools) {
      const box = line(parent, 'grid24');
      let focus;
      for (const i of ids) {
        const b = button('', () => choose(i), i === active);
        if (i === active) focus = b;
        if (i < 84) {
          const v = P.blank(),
            slot = Math.floor(i / 14);
          v[slot] = (i % 14) + 1;
          b.append(
            art(
              G.outfit(v, who),
              [
                '-24 -55 48 33',
                '-19 -20 38 23',
                '-17 -17 34 22',
                '-23 -37 46 28',
                '-12 -22 38 24',
                '-30 -40 60 43',
              ][slot],
            ),
          );
        } else b.append(art(A.furniture(i), '-30 -55 60 58'));
        b.append(el('span', badge(i) + name(i)));
        box.append(b);
      }
      if (!ids.length) box.append(el('span', t('아직 비었어요.|Nothing yet.|まだ空です。')));
      if (focus)
        requestAnimationFrame(() => {
          if (box.isConnected) box.scrollTop = Math.max(0, focus.offsetTop - 60);
        });
    }
    function purchase(i) {
      return write(
        (q, cur) => P.buy(q, i, day(), F.balance(cur.fair), cur.hearts),
        name(i) + ' · ' + t('구매 완료|Purchased|購入しました'),
      );
    }
    function buyControls(i, parent = tools) {
      const bar = line(parent),
        price = P.price(i, day()),
        lock = P.bond(i),
        owned = P.owns(p(), i);
      if (guest) return;
      if (owned) bar.append(el('b', t('보유 중|Owned|所持')));
      else if (lock >= 0 && (i >= 196 || s().hearts[lock] < 3))
        bar.append(el('b', friendName(lock) + ' ♥3 · ' + t('집들이|Housewarming|お披露目会')));
      else
        bar.append(
          button(
            t('구매|Buy|購入') + ' ✦' + price,
            () => {
              purchase(i);
              render();
            },
            true,
            cash() < price,
          ),
        );
      if (!owned && i < 196) {
        const on = p().wish.includes(i);
        bar.append(
          action(
            on ? '♥ 찜 해제|♥ Unsave|♥ 外す' : '♡ 찜하기|♡ Wishlist|♡ お気に入り',
            () => {
              write((q) => {
                if (P.owns(q, i)) return false;
                q.wish = on ? q.wish.filter((n) => n !== i) : [...new Set([...q.wish, i])];
                return true;
              });
              render();
            },
            on,
          ),
        );
      }
      if (!owned && cash() < price) bar.append(action('일거리 →|Jobs →|仕事 →', () => changeTab(3)));
      if (tab === 2 && owned)
        bar.append(
          action(i < 84 ? '옷장 →|Closet →|衣装 →' : '배치 →|Arrange →|配置 →', () => {
            if (i < 84) {
              changeTab(1);
              slot = Math.floor(i / 14);
              row[slot] = (i % 14) + 1;
            } else {
              changeTab(0);
              sub = 1;
              edit = true;
              selectPiece(i);
            }
            render();
          }),
        );
    }
    function details(i, parent) {
      const season = P.season(i);
      const prefix =
        season >= 0
          ? t(
              [
                '봄 축제|Spring fest|春祭り',
                '여름 축제|Summer fest|夏祭り',
                '가을 축제|Autumn fest|秋祭り',
                '겨울 축제|Winter fest|冬祭り',
              ][season],
            ) + ' · '
          : P.rare(i)
            ? '★ '
            : P.bond(i) >= 0
              ? '♥ '
              : '';
      parent.append(el('b', prefix + name(i)));
      buyControls(i, parent);
    }
    function closet(left) {
      choices(
        VillageOuting.names,
        who,
        (i) => {
          who = i;
          row = p().look[i].slice();
        },
        left,
      );
      const controls = line(left);
      if (!guest) {
        const ok = row.every((v, j) => !v || P.owns(p(), P.styleItem(j, v)));
        controls.append(
          action(
            '착용 저장|Wear|着る',
            () => {
              const other = (who + 1) % 4;
              write(
                (q) => {
                  q.look[who] = row.slice();
                  return true;
                },
                friendName(other) +
                  ' · ' +
                  friendName(who) +
                  t(', 새 코디가 잘 어울려!|, you look lovely!|、新しい服が似合うね！'),
              );
              render();
            },
            true,
            !ok,
          ),
          action(
            '★ 코디 저장|★ Save look|★ コーデ保存',
            () => {
              write((q) => {
                q.favorites[who] = [
                  row.slice(),
                  ...q.favorites[who].filter((a) => a.join() !== row.join()),
                ].slice(0, 4);
                return true;
              }, t('최근 코디 4개를 보관해요.|Keeps four favorite looks.|最新4件を保存。'));
              render();
            },
            false,
            !ok,
          ),
        );
        p().favorites[who].forEach((look, j) =>
          controls.append(
            button('★ ' + (j + 1), () => {
              row = look.slice();
              msg = '';
              render();
            }),
          ),
        );
      }
      controls.append(
        button(t('코디 SVG|Outfit SVG|コーデ SVG'), () =>
          download('Look-' + Town.friends[who], I.exportArt(picture(1))),
        ),
      );
      if (guest) {
        for (let j = 0; j < 6; j++)
          if (row[j]) tools.append(el('p', t(G.slots[j]) + ' · ' + name(P.styleItem(j, row[j]))));
        return;
      }
      choices(G.slots, slot, (j) => (slot = j));
      const code = row[slot],
        id = P.styleItem(slot, code);
      if (code) {
        details(id, tools);
        const pal = line();
        pal.append(
          action('벗기|Off|外す', () => {
            row[slot] = 0;
            msg = '';
            render();
          }),
        );
        for (let j = 0; j <= 8; j++) {
          const b = button(
            j ? '' : '↺',
            () => {
              row[slot] = (code % 16) + j * 16;
              msg = '';
              render();
            },
            j === Math.floor(code / 16),
          );
          b.setAttribute('aria-label', t('염색|Dye|染色') + ' ' + j);
          b.classList.add('dye24');
          if (j) b.style.background = G.dye[j - 1];
          pal.append(b);
        }
      } else
        tip('입어 보고 색을 골라요. ✓ 보유 중|Try a style and dye it. ✓ Owned|試着して色を選ぼう。✓ 所持');
      grid(
        Array.from({ length: 14 }, (_, n) => slot * 14 + n),
        code ? id : -1,
        (i) => {
          row[slot] = (i % 14) + 1;
          msg = '';
          render();
        },
        badge,
      );
    }
    function badge(i) {
      return guest ? '' : P.owns(p(), i) ? '✓ ' : P.bond(i) >= 0 ? '♥ ' : '✦' + P.price(i, day()) + ' ';
    }
    function store(left) {
      choices(G.shops.slice(1), shop, chooseShop, left);
      const other = (who + (shop % 3) + 1) % 4;
      left.append(
        el(
          'p',
          t(sellers[shop]) + ' · ' + t('오늘의 추천은 ✦2 할인!|Today’s picks are ✦2 off!|おすすめは✦2引き！'),
        ),
        el('p', friendName(other) + ' · ' + reaction(other)),
      );
      if (!guest) left.append(action('가방에서 판매|Sell from bag|持ち物を売る', () => trips.open(4)));
      walk(shop + 1);
      details(item, tools);
      const picks = P.picks(shop, day());
      choices(
        [
          '오늘 추천|Today|本日',
          '이번 계절|In season|今季',
          '축제 다시보기|Festival archive|祭りの復刻',
          '★ 희귀|★ Rare|★ レア',
          '♡ 찜|♡ Saved|♡ お気に入り',
        ],
        filter,
        (j) => (filter = j),
      );
      const stock = P.stock(shop),
        regular = stock.filter((i) => P.season(i) < 0 || Town.seasons[P.season(i)] === state.season);
      if (filter === 2)
        tip('지난 축제 상품도 이곳에서 만나요.|Past festival items return here.|過去の限定品もここで復刻。');
      grid(
        [
          picks,
          regular,
          stock.filter((i) => P.season(i) >= 0),
          stock.filter(P.rare),
          stock.filter((i) => p().wish.includes(i)),
        ][filter],
        item,
        (i) => {
          item = i;
          msg = '';
          render();
        },
        badge,
      );
    }
    function work(left) {
      choices(produce, job, (j) => (job = j), left);
      const complete = Object.hasOwn(p().lots, '' + day() + job);
      const phase = stages[job];
      left.append(
        button(
          complete
            ? t('오늘 작업 완료|All done today|本日完了')
            : t(jobs[job][phase]) + ' ' + (phase + 1) + '/3',
          () => {
            if (++stages[job] === 3) {
              write((q) => P.produce(q, day(), job), t(produce[job]) + ' +1');
              stages[job] = 0;
            } else msg = t(jobs[job][phase]) + ' ✓';
            render();
          },
          true,
          complete,
        ),
      );
      tip(
        '하루에 하나씩 만들어요. Farm 수확, Garden 물 주기, Cafe 디저트 나누기로 하나씩 더 얻을 수 있어요.|Make one of each daily. Harvest on Farm, water Garden or share dessert at Cafe for extras.|毎日各1個。Farmの収穫、Gardenの水やり、Cafeのおやつでもう1個ずつ。',
      );
      for (let j = 0; j < 3; j++) {
        const inv = P.inventory(p(), j),
          lot = inv[0],
          bar = line();
        bar.append(
          el('b', t(produce[j]) + ' ×' + inv.length),
          button(
            t('판매|Sell|売る') + ' +' + P.rates[j],
            () => {
              write((q) => P.sell(q, j, day(), lot), t(produce[j]) + ' ✦ +' + P.rates[j]);
              render();
            },
            false,
            !lot,
          ),
        );
      }
      const links = line();
      ['farm', 'garden', 'cafe'].forEach((a) =>
        links.append(
          button('SNFX-' + a[0].toUpperCase() + a.slice(1) + ' ↗', () => {
            if (canPlay()) travel(a);
          }),
        ),
      );
    }
    function history(left) {
      const outfits = P.stock(0),
        items = Array.from({ length: 100 }, (_, j) => 100 + j);
      const sum = (a) => a.filter((i) => P.owns(p(), i)).length + '/' + a.length;
      left.append(
        el(
          'b',
          t('의상|Clothes|衣装') + ' ' + sum(outfits) + ' · ' + t('가구|Furniture|家具') + ' ' + sum(items),
        ),
      );
      choices(
        ['가구|Furniture|家具', '의상|Clothes|衣装', '찜|Wishlist|お気に入り'],
        theme,
        (j) => (theme = j),
        left,
      );
      grid(
        [items, outfits, p().wish][theme],
        -1,
        (i) => {
          if (i >= 196) {
            msg = name(i) + ' · ' + friendName(i - 196) + ' ♥3';
            render();
            return;
          }
          changeTab(2);
          shop = P.shop(i);
          filter = P.season(i) < 0 ? 1 : 2;
          item = i;
          render();
        },
        badge,
        left,
      );
      tools.append(el('b', t('생활 거래|Transactions|生活の取引') + ' · ✦' + cash()));
      const list = line(tools, 'ledger24');
      if (TrailField.net(p().field))
        list.append(el('p', t('산책길 누적|Trail earnings|散歩道の収入') + ' +' + TrailField.net(p().field)));
      for (const { day, i, n, kind } of P.records(p())) {
        list.append(
          el(
            'p',
            String(day).slice(2) +
              ' · ' +
              (kind === 'welcome' ? t('이사|Welcome|引越し') : kind === 'sell' ? t(produce[i]) : name(i)) +
              ' ' +
              (n > 0 ? '+' : '') +
              n,
          ),
        );
      }
      if (!list.children.length) tip('거래가 없어요.|No purchases yet.|まだ取引はありません。');
      tools.append(action('백업 · 복구|Backup · Restore|バックアップ · 復元', () => studio.open(3)));
    }
    const directions = {
      ArrowLeft: -1,
      KeyA: -1,
      ArrowRight: 1,
      KeyD: 1,
      ArrowUp: -12,
      KeyW: -12,
      ArrowDown: 12,
      KeyS: 12,
    };
    window.addEventListener('keydown', (e) => {
      if (!screen || tab !== 0 || edit || !directions[e.code] || e.altKey || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      if (!e.repeat) {
        held = e.code;
        pressed = 0;
        manual(performance.now());
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === held) held = '';
    });
    window.addEventListener('blur', () => (held = ''));
    function manual(now) {
      if (!held || path.length || now - pressed < 112) return;
      pressed = now;
      const to = cell + directions[held];
      if (to < 0 || to >= 84 || Math.abs((to % 12) - (cell % 12)) > 1) return;
      if (room().some((o) => P.cells(o).includes(to))) return;
      moveTo(to);
    }
    function tick(now) {
      if (owner !== s().owner) {
        enter(0);
        return;
      }
      if (date !== day()) {
        date = day();
        stages = [0, 0, 0];
        msg = '';
        render();
      }
      if (!screen || now - lastPaint < (path.length || dragging ? 16 : reduced.matches ? 160 : 50)) return;
      const dt = Math.min(60, now - (last || now));
      last = lastPaint = now;
      if (tab === 0 && !edit) {
        manual(now);
        if (path.length) {
          const target = I.xy(path[0]),
            dist = Math.hypot(target[0] - at[0], target[1] - at[1]);
          if (dist <= dt * 0.2 || reduced.matches) {
            cell = path.shift();
            at = target;
            if (!path.length) arrive();
          } else at = at.map((n, i) => n + ((target[i] - n) * dt * 0.2) / dist);
        }
      }
      I.draw(screen.getContext('2d'), picture(now / 1000));
    }
    return { label, enter, notice, render, close, tick };
  }
  root.VillageDistrict = { create };
})(globalThis);
