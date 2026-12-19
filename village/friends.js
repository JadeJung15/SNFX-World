// Friends' Square. No network request, account lookup, clipboard access or free text chat.
(function (root) {
  'use strict';
  const S = root.Social,
    D = root.Picnic;
  function create({ state, studio, player, visit, show, names }) {
    const el = (id) => document.getElementById(id),
      chip = el('meet'),
      page = el('social'),
      panel = el('panel');
    const tr = (s) => VillageGoods.tr(s, state.lang),
      words = (s) => tr(s).split('/');
    const label = () => tr('친구 광장|Friends’ Square|ともだち広場');
    const invite = visit.guest && /^#meet=(P[A-Z2-9]{7})$/.exec(location.hash)?.[1];
    const seat = invite ? Number(new URLSearchParams(location.search).get('seat') || 1) : 0;
    const tabs = () =>
      words(
        '친구/함께 놀기/우편함/공동 건설/게시판/앨범/설정|Friends/Play together/Mail/Projects/Board/Album/Settings|友だち/一緒に遊ぶ/ポスト/共同建設/掲示板/アルバム/設定',
      );
    const scenes = () =>
      words(
        '꽃바람 광장/강변 도시/우리 집/박물관/노을 낚시/가지 줍기/빵 굽기/카페/꽃 키우기/밀밭/산호섬/깊은 숲/수정 동굴/별 관측/불꽃 축제/벤치/버스/기차/배/피크닉|Petal Square/River City/Home/Museum/Fishing/Twig hunt/Bake bread/Café/Flowers/Wheat/Coral island/Forest/Cave/Stargazing/Fireworks/Bench/Bus/Train/Ferry/Picnic|花風広場/川辺の街/家/博物館/夕釣り/枝拾い/パン作り/カフェ/花畑/小麦畑/サンゴ島/森/洞窟/星空/花火/ベンチ/バス/列車/船/ピクニック',
      );
    const items = () =>
      words(
        '들꽃/밀/나뭇가지/송어/우유빵/나무 벤치/꽃 모자/생선 파이/꽃다발|Flower/Wheat/Twig/Trout/Milk bun/Bench/Flower hat/Fish pie/Bouquet|野花/小麦/小枝/マス/ミルクパン/ベンチ/花帽子/魚パイ/花束',
      );
    const cards = () =>
      words(
        '반가워!/고마워!/생일 축하해!/또 만나자!/오늘도 응원해!/기념일 축하해!|Hello!/Thank you!/Happy birthday!/See you soon!/Cheering for you!/Happy anniversary!|こんにちは！/ありがとう！/誕生日おめでとう！/また会おう！/応援してるよ！/記念日おめでとう！',
      );
    const wraps = () => words('딸기/민트/별빛/벚꽃|Berry/Mint/Starlight/Blossom|イチゴ/ミント/星空/桜');
    const projects = () =>
      words(
        '무지개 다리/공원/도서관/공동 정원/환영 파티/기념 숲|Rainbow bridge/Park/Library/Community garden/Welcome party/Memory grove|虹の橋/公園/図書館/共同庭園/歓迎会/記念の森',
      );
    const rights = () =>
      words(
        '비공개/친구만/이 브라우저 전체|Closed/Friends only/All local players|非公開/友だちのみ/ブラウザ全員',
      );
    const emotes = () =>
      words('인사/하트/웃음/박수/춤|Wave/Heart/Smile/Clap/Dance|挨拶/ハート/笑顔/拍手/ダンス');
    const local = () =>
      tr('이 기기 · 같은 브라우저의 탭 전용|Local · tabs in this browser only|このブラウザのタブ限定');
    let net,
      s,
      me,
      host,
      who,
      tab = 0,
      stamp = '',
      busy = false,
      clock = 0,
      refreshing = false,
      session,
      timer,
      pose,
      goal,
      keys = new Set(),
      peers = new Map(),
      tickAt = 0,
      lastSend = 0,
      serial = 0,
      until = 0,
      lastLabel = 0,
      fps = 0,
      frames = 0,
      base = 0;
    let hall,
      nav,
      status,
      live,
      caption,
      canvas,
      tip,
      alert,
      coord,
      side,
      buttonRow,
      stage,
      previous = '',
      address = invite || '',
      draft = {},
      postCard = 0,
      spot = null;
    const on = () => !!net && panel.open && panel.dataset.view === 'social';
    const e = (tag, txt, cls) => {
      const b = document.createElement(tag);
      if (txt !== undefined) b.textContent = txt;
      if (cls) b.className = cls;
      return b;
    };
    const btn = (txt, fn, selected = false, disabled = false) => {
      const b = e('button', txt, selected ? 'on' : '');
      b.type = 'button';
      b.disabled = disabled;
      b.onclick = fn;
      return b;
    };
    const row = (...nodes) => {
      const b = e('div', undefined, 'row29');
      b.append(...nodes);
      return b;
    };
    const say = (t) => {
      alert.textContent = t;
      alert.hidden = !t;
    };
    const line = (t) => side.append(e('p', t));
    const title = (t) => side.append(e('h3', t));
    const grid = (...b) => side.append(row(...b));
    const pick = (name, values, current, change) => {
      const select = e('select');
      select.setAttribute('aria-label', name);
      values.forEach((text, i) => select.add(new Option(text, String(i))));
      select.value = String(current);
      select.onchange = () => change(+select.value);
      return select;
    };
    const input = (name, value, max, change) => {
      const x = e('input');
      x.placeholder = name;
      x.setAttribute('aria-label', name);
      x.maxLength = max;
      x.value = value;
      x.oninput = () => change(x.value);
      return x;
    };
    const name = (k) => s.people[k]?.name || '…';
    const stampText = (n) => new Date(n).toLocaleDateString(state.lang);
    const allowed = (k) => !S.denied(me, s.people[k]);
    const error = (err) => {
      const m = {
        local:
          '이 초대는 만든 기기의 같은 브라우저에서 열어 주세요.|Open this invite in the same browser on the original device.|招待元と同じブラウザで開いてね。',
        invalid:
          '코드나 저장 데이터를 확인해 주세요.|Check the code or save data.|コードかデータを確認してね。',
        stale:
          '기록이 바뀌었어요. 최신 상태를 확인해 주세요.|Data changed. Check the latest state.|記録が変わりました。最新の状態を確認してね。',
        stock: '재료나 가방 공간이 부족해요.|Check your materials and bag space.|材料か空きが足りないよ。',
        denied:
          '친구 관계와 방문 권한을 확인해 주세요.|Check friendship and visit permissions.|友だちと権限を確認してね。',
        duplicate: '이미 반영된 기록이에요.|Already recorded.|記録済みです。',
        turn: '친구 차례예요!|Your friend’s turn!|友だちの番だよ！',
        route:
          '마을 주인이 노선을 먼저 만들어 주세요.|The host needs to build a route first.|先に路線を作ってね。',
        consent:
          '사진 속 친구 모두 설정에서 게시를 허용해야 해요.|Every friend in the photo must opt in under Settings.|全員の掲載許可が必要です。',
        moved: '장소가 바뀌었어요.|The room changed.|場所が変わったよ。',
        full: '우편함을 먼저 비워 주세요.|Clear pending mail first.|ポストを整理してね。',
      };
      say(
        tr(
          m[err?.message] ||
            '로컬 연결이나 저장에 실패했어요. 광장을 다시 열어 주세요.|Local connection or save failed. Reopen the square.|接続か保存に失敗しました。広場を開き直してね。',
        ),
      );
    };
    function change(j) {
      tab = j;
      side.scrollTop = 0;
      say('');
      paint();
    }
    function adopt(next) {
      if (!net || !next || (s && s.rev >= next.rev)) return;
      const lastNote = me?.notes[0];
      const waiting = host && host.outing === who;
      s = next;
      who = s.seats[seat];
      me = s.people[who];
      host = S.room(s, me);
      const latest = me.notes[0];
      if (waiting && host.outing !== who) say('');
      if (latest && latest.when !== lastNote?.when && stamp && allowed(latest.from)) {
        if (latest.k === 12) {
          say('✓ ' + tr('함께 성공! 가방 +1|Together! Bag +1|二人で成功！かばん +1'));
          wave(2);
        }
        if (latest.k === 2 || latest.k === 3) {
          say(
            '♥ ' +
              name(latest.from) +
              ' · ' +
              tr(
                latest.k === 2
                  ? '첫 방문을 환영해요!|Welcome!|ようこそ！'
                  : '다시 와 줘서 반가워요!|Welcome back!|おかえり！',
              ),
          );
          wave(1);
        }
        if (latest.k === 7) say('✓ ' + tr('협동 성공! 재료 +1|Team win! Material +1|協力成功！素材 +1'));
      }
      const sig = who + host.code + ':' + host.epoch;
      if (sig !== stamp) {
        if (me === host && spot && spot.sig === sig) {
          pose = { ...spot.pose, moving: false, emote: 0 };
          spot = null;
        } else {
          const [x, y] = D.spawn(host.scene, seat, host.view);
          pose = { x, y, moving: false, emote: 0 };
        }
        stamp = sig;
        goal = null;
        keys.clear();
        send(true);
      }
      if (!me.online) net.emit({ type: 'bye', who, session });
      if (
        !side.contains(document.activeElement) ||
        !document.activeElement.matches('input,textarea') ||
        (me !== host && tab === 1)
      )
        paint();
      else {
        caption.textContent = host.name + ' · ' + scenes()[host.scene];
        status.textContent = tr('새 소식 · 보기|Updates · show|新着を見る');
        status.hidden = false;
      }
    }
    async function sync() {
      if (!net || refreshing) return;
      const n = net;
      refreshing = true;
      try {
        const next = await n.read();
        if (n === net) adopt(next);
      } catch (ex) {
        if (n === net) error(ex);
      } finally {
        refreshing = false;
      }
    }
    async function act(type, args = {}, nextTab) {
      if (!me || busy) return;
      const n = net;
      busy = true;
      say('');
      const cmd = { type, seq: me.seq, host: host.code, epoch: host.epoch, ...args };
      try {
        const next = await n.act(who, cmd);
        if (net !== n) return;
        if (type === 'enter' && me === host) spot = { sig: stamp, pose };
        if (nextTab !== undefined) {
          tab = nextTab;
          side.scrollTop = 0;
        }
        adopt(next);
        if (!status.hidden) paint();
        send(true);
        if (['together', 'gather', 'serve', 'hit', 'build', 'make', 'sign', 'receive', 'send'].includes(type))
          wave(type === 'serve' ? 2 : 4);
        const messages = {
          together: host.outing
            ? '친구를 기다려요.|Waiting for a friend.|友だちを待ってるよ。'
            : '함께 성공! 가방 +1|Together! Bag +1|二人で成功！かばん +1',
          send: '밤이가 선물을 맡았어요.|Bami is carrying your gift.|バミが預かったよ。',
          receive: '가방에 담았어요.|Added to your bag.|かばんに入れたよ。',
          cancel: '가방으로 돌려받았어요.|Returned to your bag.|返ってきたよ。',
          report:
            '이 브라우저에 기록하고 숨겼어요.|Recorded and hidden locally.|この端末で記録して非表示にしたよ。',
          gather: '가방에 담았어요.|Added to your bag.|かばんに入れたよ。',
          photo: '앨범에 저장했어요.|Saved to your album.|アルバムに保存したよ。',
          hit: host.goal
            ? '별을 잡았어요!|Caught a star!|星を取ったよ！'
            : '협동 성공! 재료 +1|Team win! Material +1|協力成功！素材 +1',
        };
        say('✓ ' + tr(messages[type] || '기록했어요.|Saved.|記録したよ。'));
      } catch (ex) {
        if (net === n) {
          await sync();
          error(ex);
        }
      } finally {
        busy = false;
      }
    }
    function send(force = false) {
      if (!net || !me?.online) return;
      const now = Date.now();
      if (!force && now - lastSend < (pose.moving ? 80 : 1100)) return;
      lastSend = now;
      net.emit({
        type: 'pose',
        who,
        host: host.code,
        epoch: host.epoch,
        session,
        order: ++serial,
        time: now,
        rev: s.rev,
        x: Math.round(pose.x),
        y: Math.round(pose.y),
        moving: pose.moving,
        emote: pose.emote,
      });
    }
    function message(m) {
      if (!m || !net || !me) return;
      if (m.type === 'change' || m.rev > s.rev) sync();
      if (!S.id(m.who) || m.who === who) return;
      const old = peers.get(m.who);
      if (m.type === 'bye') {
        if (old?.session === m.session) peers.delete(m.who);
        return;
      }
      if (
        m.type !== 'pose' ||
        !allowed(m.who) ||
        !s.people[m.who].online ||
        !Number.isInteger(m.x) ||
        !Number.isInteger(m.y) ||
        m.x < 0 ||
        m.y < 0 ||
        m.x > 4000 ||
        m.y > 2000 ||
        !Number.isInteger(m.emote) ||
        m.emote < 0 ||
        m.emote > 5 ||
        !Number.isFinite(m.time) ||
        Math.abs(Date.now() - m.time) > 8000 ||
        (old && (m.time < old.time || (m.session === old.session && m.order <= old.order)))
      )
        return;
      if (!old || old.session !== m.session) send(true);
      const same = old && old.host === m.host && old.epoch === m.epoch;
      peers.set(m.who, { ...m, u: same ? old.u : m.x, v: same ? old.v : m.y });
    }
    function group(smooth) {
      const crew = [{ code: who, avatar: me.avatar, ...pose, x: Math.round(pose.x), y: Math.round(pose.y) }];
      for (const [code, m] of peers) {
        const b = s.people[code];
        if (!b || !b.online || !allowed(code) || Date.now() - m.time > 7500) {
          peers.delete(code);
          continue;
        }
        if (b.at !== host.code || m.host !== host.code || m.epoch !== host.epoch || !S.canVisit(b, host))
          continue;
        m.u += (m.x - m.u) * 0.38;
        m.v += (m.y - m.v) * 0.38;
        crew.push({
          code,
          avatar: b.avatar,
          x: Math.round(smooth ? m.u : m.x),
          y: Math.round(smooth ? m.v : m.y),
          emote: m.emote,
          moving: m.moving,
        });
      }
      return crew;
    }
    function wave(n) {
      pose.emote = n;
      until = Date.now() + 2800;
      send(true);
    }
    const phase = () => Math.max(0, Date.now() - host.began) % 60000;
    const star = () => Math.round(50 + 46 * Math.sin(phase() / 670));
    function tick(now) {
      if (!on() || !me || now - tickAt < 31) return;
      const dt = Math.min(0.066, (now - tickAt) / 1000);
      tickAt = now;
      if (now - base >= 1000) {
        fps = Math.round((frames * 1000) / (now - base));
        base = now;
        frames = 0;
      }
      frames++;
      const key = (a, b) => Number(keys.has(a) || keys.has(b));
      let dx = key('d', 'arrowright') - key('a', 'arrowleft'),
        dy = key('s', 'arrowdown') - key('w', 'arrowup');
      if (goal) {
        dx = goal.x - pose.x;
        dy = goal.y - pose.y;
        if (Math.hypot(dx, dy) < 1) {
          goal = null;
          dx = dy = 0;
        }
      }
      const distance = Math.hypot(dx, dy),
        u = distance ? Math.min(dt * 105, goal ? distance : 100) / distance : 0;
      const [x, y] = D.move(host.scene, host.view, pose.x, pose.y, pose.x + dx * u, pose.y + dy * u);
      const stop = pose.moving && pose.x === x && pose.y === y;
      pose.moving = x !== pose.x || y !== pose.y;
      pose.x = x;
      pose.y = y;
      if (!pose.moving) goal = null;
      const clear = pose.emote && Date.now() > until;
      if (clear) pose.emote = 0;
      send(stop || clear);
      const crew = group(true);
      const { ox, oy } = D.draw(canvas.getContext('2d'), {
        crew,
        view: host.view,
        phase: phase(),
        pairs: host.pairs,
        flags: S.projectFlags(host),
        scene: host.scene,
        goal: host.goal,
      });
      coord = { ox, oy };
      if (tab === 1 && stage) stage.style.left = star() + '%';
      if (now - lastLabel > 200) {
        live.textContent =
          crew
            .map((c) => name(c.code) + ' ' + c.x + ',' + c.y + (c.emote ? ' ' + emotes()[c.emote - 1] : ''))
            .join(' · ') +
          '   ' +
          fps +
          ' FPS';
        lastLabel = now;
        const online = [...peers.keys()].sort().join();
        if (online !== previous) {
          previous = online;
          for (const el of side.querySelectorAll('[data-player]'))
            el.textContent = onlineLabel(el.dataset.player);
        }
      }
    }
    const onlineLabel = (k) =>
      peers.has(k) && allowed(k) && s.people[k].online
        ? '● ' + tr('접속 중|Online|オンライン')
        : '○ ' + tr('자리 비움|Away|離席中');
    function keyboard(ev) {
      if (!on() || !me || ev.altKey || ev.ctrlKey || ev.metaKey) return;
      const key = ev.key.toLowerCase();
      if (!['a', 'd', 'w', 's', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(key)) return;
      if (ev.type === 'keyup') keys.delete(key);
      else if (!ev.target.matches('input,select,textarea')) {
        ev.preventDefault();
        keys.add(key);
        goal = null;
      }
    }
    window.addEventListener('keydown', keyboard);
    window.addEventListener('keyup', keyboard);
    window.addEventListener('blur', () => keys.clear());
    document.addEventListener('visibilitychange', () => {
      keys.clear();
      if (on() && !document.hidden) {
        sync();
        send(true);
      }
    });

    function paint() {
      if (!me) return;
      status.hidden = true;
      const scroll = side.scrollTop;
      nav.replaceChildren(...tabs().map((t, j) => btn(t, () => change(j), j === tab)));
      side.replaceChildren();
      stage = null;
      caption.textContent =
        host.name +
        ' · ' +
        scenes()[host.scene] +
        '  ' +
        (me === host ? rights()[host.access] : tr('관람 중|Visiting|訪問中'));
      buttonRow.replaceChildren(
        ...emotes().map((t, j) => btn(t, () => wave(j + 1))),
        btn('▣ ' + tr('사진|Photo|写真'), () => act('photo', { crew: group(false) }, 5), true),
      );
      if (me !== host)
        buttonRow.append(btn(tr('내 마을 복귀|Return home|帰る'), () => act('leave', {}, 0), true));

      tip.textContent = tr(
        '화면을 톡 누르거나 방향키로 산책해요.|Tap the scene or walk with the arrow keys.|画面タップか矢印キーで散歩。',
      );
      if (me !== host)
        tip.textContent =
          host.name +
          '  ' +
          tr(
            '마을에 온 걸 환영해! 주인이 장소를 고르면 같이 이동해요.|Welcome! Follow your host to the next stop.|ようこそ！行き先は村主が選ぶよ。',
          );
      if (tab === 0) friends();
      if (tab === 1) play();
      if (tab === 2) mail();
      if (tab === 3) works();
      if (tab === 4) board();
      if (tab === 5) album();
      if (tab === 6) settings();
      side.scrollTop = scroll;
    }
    function access() {
      title(tr('내 마을 공개 범위|Who can visit|私の村の公開範囲'));
      grid(
        ...rights().map((t, j) =>
          btn(
            t,
            () => {
              const card = !invite && j ? studio.postcard() : null;
              act('access', { j, view: card ? S.publicView(card.home, card.layout, state) : me.view });
            },
            me.access === j,
          ),
        ),
      );
      line(
        tr(
          '공개를 누르면 도시·집·기증품을 이 브라우저에 복사해요. 변경 후 다시 누르면 갱신돼요.|Opening copies a local snapshot of town, home and exhibits. Press again to refresh.|公開で街と家、展示を端末にコピー。もう一度押すと更新します。',
        ),
      );
    }
    function friends() {
      title(me.name + '  ·  ' + me.code);
      if (!invite) {
        access();
        line(
          tr(
            '① 친구만 → ② 초대 탭에서 친구 신청 → ③ 여기서 수락 → ④ 친구가 마을 방문|Friends only → Add friend in invite tab → Accept here → Visit from invite tab|友だちのみ → 招待タブで申請 → ここで承認 → 招待タブで訪問',
          ),
        );
        const links = e('div', undefined, 'row29');
        for (let j = 1; j <= Math.min(3, s.seats.length); j++) {
          const url = new URL(location.href);
          url.search = new URLSearchParams({ lang: state.lang, visit: '', preview: '42', seat: String(j) });
          url.hash = 'meet=' + who;
          const a = e('a', '↗ ' + tr('초대 탭 열기|Open invite|招待タブを開く') + ' ' + (j + 1));
          a.href = url.href;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          links.append(a);
        }
        side.append(links);
        line(
          tr(
            '이 기기에서만 열려요. 각 번호는 같은 로컬 프로필을 다시 열어요.|Each number reopens its own local player on this device.|この端末限定。番号ごとに同じローカルプレイヤーで再開。',
          ),
        );
      }
      if (me.requests.length) title(tr('친구 신청|Requests|友だち申請'));
      for (const to of me.requests)
        grid(
          e('b', name(to)),
          btn(tr('수락|Accept|承認'), () => act('accept', { to }), true),
          btn(tr('거절|Decline|断る'), () => act('decline', { to })),
        );
      const addressInput = input(
        tr('친구 코드|Friend code|友だちコード'),
        address,
        8,
        (v) => (address = v.toUpperCase().trim()),
      );
      grid(
        addressInput,
        btn(tr('친구 신청|Add friend|友だち申請'), () => act('request', { to: address }), true),
      );
      if (s.people[address]?.requests.includes(who))
        line(tr('수락을 기다리는 중이에요.|Waiting for acceptance.|承認待ちです。'));
      const list = new Set([
        ...me.friends,
        ...me.fav,
        ...me.recent,
        ...s.seats.filter((k) => s.people[k].access === 2),
      ]);
      for (const to of list) {
        const p = s.people[to];
        if (to === who || !allowed(to)) continue;
        const tag = e('small', onlineLabel(to));
        tag.dataset.player = to;
        const isFriend = S.friends(me, p);
        const letter = btn(tr('선물과 편지|Mail & gifts|贈り物'), () => {
          draft.to = to;
          change(2);
        });
        grid(
          e(
            'b',
            (me.fav.includes(to) ? '★ ' : '') +
              p.name +
              (p.name === names()[p.avatar] ? '' : ' · ' + names()[p.avatar]),
          ),
          tag,
        );
        line(
          to +
            ' · ' +
            rights()[p.access] +
            (me.stamps[to] !== undefined ? ' · ◈ ' + stampText(me.stamps[to] * 86400000) : ''),
        );
        if (S.canVisit(me, p))
          grid(
            btn(tr('마을 방문|Visit|村を訪問'), () => act('enter', { to }, 1), true, host === p),
            btn('★', () => act('favorite', { to }), me.fav.includes(to)),
            btn('♥ ' + p.likes.filter(allowed).length, () => act('like', { to }), p.likes.includes(who)),
          );
        if (isFriend)
          grid(
            letter,
            btn(tr('친구 삭제|Unfriend|友だち解除'), () => act('remove', { to })),
          );
        grid(btn(tr('차단|Block|ブロック'), () => act('block', { to })));
      }
      if (me.recent.length)
        line(tr('최근 방문 · |Recent · |最近 · ') + me.recent.filter(allowed).map(name).join(' · '));
      title(tr('방명록|Guestbook|芳名帳'));
      if (me !== host)
        grid(
          pick(tr('인사말|Greeting|挨拶'), cards(), postCard, (n) => (postCard = n)),
          btn(tr('도장 찍기|Stamp|スタンプ'), () => act('sign', { j: postCard })),
        );
      for (const a of host.book.filter((m) => allowed(m.from)).slice(0, 12))
        line(stampText(a.when) + ' · ' + name(a.from) + '  ' + cards()[a.j]);
      if (!host.book.length)
        line(tr('첫 인사를 기다려요.|Waiting for a first greeting.|最初の挨拶を待ってるよ。'));
    }
    function bag() {
      title(tr('광장 가방 · 기존 재화와 분리|Square bag · separate from town|広場のかばん・村とは別'));
      line(
        items()
          .map((t, j) => t + ' ×' + me.bag[j])
          .join('  ·  '),
      );
    }
    function play() {
      if (me === host) {
        grid(pick(tr('함께 갈 곳|Destination|行き先'), scenes(), host.scene, (j) => act('scene', { j })));
        line(
          tr(
            '마을 주인이 고르면 모두 함께 이동해요.|The whole party follows the host.|村主が選ぶと全員で移動します。',
          ),
        );
      } else grid(btn(tr('방명록 쓰기|Guestbook|芳名帳'), () => change(0)));
      const k = host.scene;
      if (k === 1 || D.riding(k))
        line(tr('주인이 만든 도시 · 이동만 가능|Host’s city · view only|村主の街・閲覧のみ'));
      if (k === 3)
        line(tr('기증품 |Exhibits |展示 ') + Voyage.unpack(host.view.museum).donated.length + ' / 240');
      if ([4, 5, 8, 9, 10, 11, 12].includes(k))
        grid(btn('＋ ' + items()[S.places[k]], () => act('gather'), true));
      if ([6, 7, 19].includes(k))
        grid(btn(tr('빵 나누기|Share a bun|パンを分ける'), () => act('serve'), true, !me.bag[4]));
      const action = words(
        '꽃길 산책/함께 산책/집들이/전시 감상/함께 낚시/함께 채집/함께 굽기/차 마시기/꽃에 물 주기/밀 수확/조개 찾기/숲 탐험/동굴 탐험/별자리 찾기/불꽃놀이/쉬어 가기/버스 소풍/기차 여행/뱃놀이/소풍|Petal walk/City walk/Housewarming/View exhibits/Fish together/Gather together/Bake together/Tea time/Water flowers/Harvest wheat/Find shells/Forest trip/Cave trip/Find stars/Fireworks/Rest/Bus trip/Rail trip/Boat trip/Picnic|花散歩/街歩き/新居祝い/展示鑑賞/一緒に釣り/一緒に採集/一緒に焼く/お茶/水やり/小麦収穫/貝探し/森探検/洞窟探検/星座探し/花火/休憩/バス遠足/鉄道旅/船旅/ピクニック',
      )[k];
      title(action + ' · ' + (host.pairs || 0));
      line(
        tr(
          '둘이 한 번씩 누르면 각자 보상을 받아요.|Tap once each for a shared reward.|一人一回ずつ押すと二人に報酬。',
        ) +
          ' ' +
          (k === 6 ? items()[1] + ' −1 → ' : '') +
          items()[k === 6 ? 4 : S.places[k]] +
          ' +1',
      );
      if (host.outing === who)
        grid(btn(tr('기다리기 취소|Stop waiting|待機をやめる'), () => act('withdraw')));
      else
        grid(
          btn(
            (host.outing ? name(host.outing) + ' + ' : '') + action,
            () => act('together', { partner: host.outing, pairs: host.pairs || 0 }),
            true,
          ),
        );
      if (k === 0 || k === 15 || k === 19)
        grid(
          btn(tr('주민과 반려동물에게 인사|Greet pets & neighbors|住民やペットに挨拶'), () => {
            wave(1);
            say(tr('또 같이 산책하자!|Let’s walk again!|また散歩しようね！'));
          }),
        );
      title('✦ ' + tr('별빛 이어달리기|Star relay|星リレー') + '  ' + host.goal + ' / 4');
      line(
        tr(
          '번갈아 가운데 금빛 구간에서 눌러요. 네 번이면 모두에게 재료가 와요.|Take turns tapping in the gold zone. Four catches earn each helper a material.|交互に金色のところで押そう。4回で参加者に素材。',
        ),
      );
      stage = e('b', '✦');
      const bar = e('div', undefined, 'relay29');
      bar.append(stage);
      side.append(bar);
      grid(
        btn(
          host.last === who ? tr('친구 차례|Partner’s turn|友だちの番') : tr('별 잡기|Catch star|星を取る'),
          () => {
            if (Math.abs(star() - 50) > 22) {
              say(tr('조금 더 가운데에서!|Try closer to the middle!|もっと真ん中で！'));
              return;
            }
            act('hit', { round: host.round, goal: host.goal });
          },
          true,
          host.last === who,
        ),
        e('span', '★ ×' + me.wins),
      );
      bag();
      title(tr('요리와 만들기|Cook & craft|料理と工作'));
      S.recipes.forEach((r, j) => {
        if (r)
          grid(
            btn(items()[j], () => act('make', { j })),
            e('small', r.map((i) => items()[i]).join(' + ')),
          );
      });
    }
    function mail() {
      const to = me.friends.includes(draft.to) ? draft.to : me.friends[0];
      title(tr('밤이 우체국|Bami’s post office|バミ郵便局'));
      if (to) {
        grid(
          pick(
            tr('받는 친구|Recipient|宛先'),
            me.friends.map(name),
            me.friends.indexOf(to),
            (n) => (draft.to = me.friends[n]),
          ),
          pick(tr('메시지 카드|Card|カード'), cards(), draft.card || 0, (n) => (draft.card = n)),
          btn(tr('편지 보내기|Send letter|手紙を送る'), () =>
            act('letter', {
              to: draft.to && me.friends.includes(draft.to) ? draft.to : to,
              j: draft.card || 0,
            }),
          ),
        );
        grid(
          pick(
            tr('보낼 선물|Gift|贈り物'),
            items().map((i, j) => i + ' ×' + me.bag[j]),
            draft.item || 0,
            (n) => (draft.item = n),
          ),
          pick(tr('포장|Wrapping|包装'), wraps(), draft.wrap || 0, (n) => (draft.wrap = n)),
          btn(
            tr('포장해 보내기|Send gift|包んで送る'),
            () =>
              act('send', {
                to: me.friends.includes(draft.to) ? draft.to : to,
                j: draft.item || 0,
                card: draft.card || 0,
                wrap: draft.wrap || 0,
              }),
            true,
          ),
        );
      } else
        line(
          tr(
            '친구를 추가하면 선물을 보낼 수 있어요.|Add a friend to exchange gifts.|友だちを追加して贈ろう。',
          ),
        );
      const history = s.gifts.filter((g) => g.to === who || g.from === who).reverse();
      for (const g of history.filter((g) => !g.status).concat(history.filter((g) => g.status).slice(0, 20))) {
        const mine = g.from === who;
        const item = e('b', items()[g.item] + ' · ' + wraps()[g.wrap]);
        item.style.borderLeft = '8px solid ' + ['#ea7789', '#42c3ac', '#ac90e4', '#ffb5ce'][g.wrap];
        grid(
          item,
          e('small', (mine ? '↗ ' : '↙ ') + name(mine ? g.to : g.from) + ' · ' + cards()[g.card]),
          g.status
            ? e('span', tr(g.status === 1 ? '수령 완료|Received|受取済' : '취소됨|Cancelled|取消済'))
            : btn(
                tr(mine ? '취소|Cancel|取消' : '수령|Receive|受け取る'),
                () => act(mine ? 'cancel' : 'receive', { gift: g.id }),
                true,
              ),
        );
      }
      bag();
      title(tr('편지와 방문 소식|Letters & arrivals|手紙とお知らせ'));
      const news = words(
        '친구 신청/친구가 됐어요/첫 방문을 환영해!/다시 만나서 반가워!/방명록/편지/빵을 나눴어요/별빛 릴레이 성공/공동 건설 완료/선물 도착/선물 취소/선물 수령/함께한 하루|Friend request/New friend/Welcome!/Welcome back!/Guestbook/Letter/Shared a bun/Relay won/Project complete/Gift arrived/Gift cancelled/Gift received/Shared day|友だち申請/新しい友だち/ようこそ！/おかえり！/芳名帳/手紙/パンを分けたよ/星リレー成功/共同建設完成/贈り物到着/取消/受取/一緒の一日',
      );
      for (const m of me.notes.filter((m) => allowed(m.from)))
        line(
          stampText(m.when) +
            ' · ' +
            name(m.from) +
            ' · ' +
            news[m.k] +
            ([4, 5].includes(m.k)
              ? '  ' + cards()[m.j]
              : m.k === 8
                ? ' ' + projects()[m.j]
                : m.k === 12
                  ? ' ' + scenes()[m.j]
                  : ''),
        );
    }
    function works() {
      title(tr('두 사람의 힘으로|Made by two|二人で作ろう'));
      line(
        tr(
          '서로 한 개씩 보태면 광장 풍경이 달라지고 기념 배지를 받아요.|Give one each to change the square and earn badges.|一つずつ持ち寄ると広場が変わり、バッジがもらえるよ。',
        ),
      );
      host.works.forEach((w, j) => {
        grid(
          e('b', projects()[j] + ' ' + w.length + '/2'),
          btn(
            w.length === 2 ? '✓' : items()[S.supplies[j]] + ' −1',
            () => act('build', { j }),
            false,
            w.length === 2 || w.includes(who),
          ),
        );
        if (w.length) line(w.filter(allowed).map(name).join(' + '));
      });
      line(
        '★ ' +
          (projects()
            .filter((p, j) => me.souvenirs & (1 << j))
            .join(' · ') || '0 / 6'),
      );
      bag();
    }

    function image(img, scale = 1) {
      const c = e('canvas');
      c.width = 400 * scale;
      c.height = 240 * scale;
      const ctx = c.getContext('2d');
      ctx.scale(scale, scale);
      ctx.imageSmoothingEnabled = false;
      D.draw(ctx, img);
      return c;
    }
    function download(body, name) {
      const url = URL.createObjectURL(body),
        a = e('a');
      a.href = url;
      a.download = 'SNFX-' + name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
    function svg(img) {
      download(new Blob([D.svg(img)], { type: 'image/svg+xml;charset=utf-8' }), 'Friends.svg');
    }
    function board() {
      title(tr('이 브라우저의 광장 소식|Local bulletin|この端末の掲示板'));
      line(
        tr(
          '신고는 이 기기에만 기록되고 글은 숨겨져요.|Reports hide posts and stay on this device.|通報は端末内のみ。投稿を非表示にします。',
        ),
      );
      grid(btn(tr('도시 설계도 게시|Post blueprint|設計図を投稿'), () => act('publish'), false, !me.access));
      const towns = s.seats.filter((k) => k !== who && S.canVisit(me, s.people[k]));
      if (towns.length) {
        title(tr('오늘 가 볼 마을|Today’s visits|今日のおすすめ'));
        for (const k of towns)
          grid(
            btn(name(k) + ' · ♥ ' + s.people[k].likes.filter(allowed).length, () =>
              act('enter', { to: k }, 1),
            ),
          );
      }
      const posts = s.board.filter((p) => S.visible(s, me, p));
      if (!posts.length)
        line(
          tr('앨범에서 사진을 골라 올려 보세요.|Post a photo from your album.|アルバムから投稿してみよう。'),
        );
      for (const z of posts) {
        const post = z.id;
        title(name(z.by) + ' · ' + stampText(z.when));
        if (z.photo) side.append(image(z.photo));
        else {
          const img = {
            scene: 1,
            crew: [{ avatar: s.people[z.by].avatar, x: 300, y: 252 }],
            phase: 0,
            view: { ...s.people[z.by].view, city: z.plan },
          };
          side.append(image(img));
          grid(
            btn(tr('설계도 저장|Save blueprint|設計図保存'), () =>
              download(
                new Blob([JSON.stringify({ version: 28, code: City.pack(City.unpack(z.plan)) })], {
                  type: 'application/json',
                }),
                'City.json',
              ),
            ),
          );
        }
        const stickers = ['♥', '✦', '☀', '♫', '✿', '★'];
        line(
          Object.entries(z.stickers)
            .filter(([k]) => allowed(k))
            .map(([, i]) => stickers[i])
            .join(' '),
        );
        if (z.by === who) grid(btn(tr('게시 취소|Unpost|掲載取消'), () => act('unpost', { post })));
        else
          grid(
            ...stickers.map((v, j) => btn(v, () => act('cheer', { post, j }), z.stickers[who] === j)),
            btn(tr('신고·숨기기|Report & hide|通報・隠す'), () => act('report', { post, j: 0 })),
            btn(tr('차단|Block|ブロック'), () => act('block', { to: z.by })),
          );
      }
    }
    function album() {
      title(tr('최근 사진|Recent snapshots|最近の写真') + ' ' + me.album.length + ' / 24');
      line(
        tr(
          '마을 주인이 찍은 사진은 친구의 게시 허용 후 광장에 올릴 수 있어요.|Hosts can post their own photos with friends’ consent.|村主が撮った写真は友だちの許可で投稿できます。',
        ),
      );
      for (const img of me.album) {
        if (!img.crew.every((c) => allowed(c.code))) continue;
        line(
          stampText(img.when) +
            ' · ' +
            scenes()[img.scene] +
            ' · ' +
            img.crew.map((c) => name(c.code)).join(' + '),
        );
        side.append(image(img));
        grid(
          btn('README SVG', () => svg(img)),
          btn('PNG', () =>
            image(img, 3).toBlob((file) => {
              if (file) download(file, 'Friends.png');
              else error();
            }),
          ),
          btn(
            tr('게시|Post|投稿'),
            () => act('publish', { photo: img.id }, 4),
            false,
            !me.access || img.host !== who,
          ),
        );
      }
    }
    function settings() {
      title(
        tr('로컬 별명 · 실명은 피해주세요|Local nickname · avoid real names|ニックネーム・本名は避けてね'),
      );
      const field = input(tr('별명|Nickname|ニックネーム'), me.name, 16, () => {});
      const avatar = pick(tr('동물|Avatar|どうぶつ'), names(), me.avatar, () => {});
      grid(
        field,
        avatar,
        btn(tr('저장|Save|保存'), () => act('profile', { name: field.value.trim(), j: +avatar.value })),
      );
      grid(
        btn(
          tr('접속 표시|Show presence|接続表示') + ' ' + (me.online ? 'ON' : 'OFF'),
          () => act('visibility'),
          me.online,
        ),
        btn(
          tr('친구의 사진 게시 허용|Allow friends to post photos|写真の掲載を許可') +
            ' ' +
            (me.banner ? 'ON' : 'OFF'),
          () => act('consent'),
          !!me.banner,
        ),
      );
      access();
      for (const to of me.blocked)
        grid(btn(name(to) + ' · ' + tr('차단 해제|Unblock|解除'), () => act('unblock', { to })));
      if (invite) return;
      title(tr('이 기기 전체의 광장 백업|All local players · Square backup|端末全員の広場バックアップ'));
      line(
        tr(
          '친구·사진·우편 포함. 개인 보관만 해 주세요. 새 브라우저나 최신 기록만 복구할 수 있어요.|Private. Includes friends, photos and mail. Restore on a fresh browser or from a current backup.|全員の写真や手紙を含むため非公開で保管。新規ブラウザか最新の記録のみ復元可能。',
        ),
      );
      const file = e('textarea');
      file.setAttribute('aria-label', tr('광장 백업|Square backup|広場バックアップ'));
      file.spellcheck = false;
      const backup = () => S.backup(s);
      grid(
        btn(tr('백업 보기|Show backup|バックアップを見る'), () => {
          file.value = backup();
        }),
        btn('TXT', () => download(new Blob([backup()], { type: 'text/plain' }), 'Friends-backup.txt')),
        btn(tr('복구|Restore|復元'), async () => {
          if (busy) return;
          busy = true;
          const n = net;
          try {
            const next = await n.restore(who, file.value.trim());
            if (n === net) {
              adopt(next);
              paint();
              say(tr('복구 완료|Restored|復元完了'));
            }
          } catch (ex) {
            error(ex);
          } finally {
            busy = false;
          }
        }),
      );
      side.append(file);
    }
    function close() {
      if (!net) return;
      net.emit({ type: 'bye', who, session });
      net.close();
      net = null;
      clearInterval(timer);
      peers.clear();
      keys.clear();
      s = me = host = pose = goal = null;
      stamp = '';
      busy = false;
      page.replaceChildren();
    }
    function render() {
      close();
      if (location.protocol === 'file:') {
        page.replaceChildren(
          e(
            'p',
            tr(
              '탭 연결은 체험 페이지나 localhost에서 열어 주세요. 기존 마을은 오프라인으로 즐길 수 있어요.|Open the hosted page or localhost for tab play. Solo play works offline.|タブ接続は公開ページか localhost から。村はオフラインでも遊べます。',
            ),
          ),
        );
        return;
      }
      if (visit.guest && (!invite || ![1, 2, 3].includes(seat))) {
        page.replaceChildren(e('p', local()));
        return;
      }
      const note = e('div', local(), 'note29');
      nav = e('div', undefined, 'row29 nav29');
      caption = e('b');
      live = e('small');
      canvas = e('canvas');
      canvas.width = 400;
      canvas.height = 240;
      canvas.setAttribute('aria-label', label());
      canvas.tabIndex = 0;
      coord = { ox: 0, oy: 0 };
      const walk = (ev) => {
        if (!me) return;
        const r = canvas.getBoundingClientRect();
        goal = {
          x: coord.ox + ((ev.clientX - r.left) * 400) / r.width,
          y: coord.oy + ((ev.clientY - r.top) * 240) / r.height,
        };
      };
      canvas.onpointerdown = (ev) => {
        canvas.setPointerCapture(ev.pointerId);
        walk(ev);
      };
      canvas.onpointermove = (ev) => {
        if (canvas.hasPointerCapture(ev.pointerId)) walk(ev);
      };
      tip = e('small');
      buttonRow = e('div', undefined, 'row29 actions29');
      alert = e('div', undefined, 'alert29');
      alert.setAttribute('role', 'status');
      alert.hidden = true;
      status = btn('', paint);
      status.hidden = true;
      const left = e('div', undefined, 'scene29');
      left.append(caption, canvas, live, buttonRow, tip);
      side = e('div', undefined, 'menu29');
      hall = e('div', undefined, 'hall29');
      hall.append(left, side);
      page.replaceChildren(note, nav, alert, status, hall);
      session = Date.now() + '-' + Math.random();
      tab = 0;
      draft = {};
      previous = '';
      address = invite || '';
      const start = async () => {
        if (net) return;
        let n;
        try {
          n = net = PostOffice.open(message);
          const next = await n.join(invite, seat, names(), Town.friends.indexOf(player.id));
          if (n !== net) return;
          adopt(next);
          base = tickAt = performance.now();
          frames = fps = 0;
          timer = setInterval(() => {
            send();
            if (++clock % 5 === 0) sync();
          }, 1200);
        } catch (ex) {
          if (n === net || !n) {
            net?.close();
            net = null;
            error(ex);
          }
        }
      };
      if (invite) {
        hall.replaceChildren(
          e('p', tr('초대받은 로컬 플레이어|Invited local player|招待されたプレイヤー') + ' ' + (seat + 1)),
          btn(
            tr('초대 참여|Join invite|招待に参加'),
            () => {
              hall.replaceChildren(left, side);
              start();
            },
            true,
          ),
        );
      } else start();
    }
    chip.onclick = () => show('social');
    const notice = () => {
      chip.hidden = visit.guest && !invite;
      chip.textContent = '♥ ' + label();
      if (panel.dataset.view === 'social') el('panelTitle').textContent = label();
    };
    window.addEventListener('pagehide', close);
    window.addEventListener('pageshow', (ev) => {
      if (ev.persisted && panel.open && panel.dataset.view === 'social') render();
    });
    return { render, tick, close, notice, label, invite };
  }
  root.VillageFriends = { create };
})(globalThis);
