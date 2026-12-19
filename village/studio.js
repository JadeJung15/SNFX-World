(function (root) {
  'use strict';
  const L = VillageLife,
    V = VillageTiles,
    T = Town,
    O = VillageOuting;
  const $ = (id) => document.getElementById(id);
  function el(tag, text, cl) {
    const a = document.createElement(tag);
    if (text !== undefined) a.textContent = text;
    if (cl) a.className = cl;
    return a;
  }
  function btn(label, fn, cl) {
    const b = el('button', label, cl);
    b.type = 'button';
    b.onclick = fn;
    return b;
  }
  function sprite(svg, cl = '') {
    const a = el('span', undefined, cl);
    a.innerHTML = svg;
    return a;
  }
  function create({
    state,
    book,
    player,
    npcs,
    canvas,
    cam,
    sound,
    show,
    dismiss,
    stop,
    goOut,
    speak,
    visit,
  }) {
    const tr = (s) => O.word(s, state.lang),
      name = (i) => tr(O.names[i]),
      item = (i) => V.names(i, state.lang);
    const view = $('studio'),
      bar = $('editBar'),
      guest = visit.guest,
      reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let fair, trips, explore, parish, city;
    let tab = 0,
      category = 0,
      selected = 1,
      dialogue = '',
      slot = -1,
      owner,
      db,
      s,
      hist,
      editing = false,
      ghost = null,
      valid = false,
      hold = null,
      glitter = null;
    let companion = '',
      distance = 0,
      elapsed = 0,
      approach = '',
      nextHello = 10,
      mail = '',
      wantsRestore = '';
    let coords = { x: 0, y: 0 },
      clock = 0,
      candidates = [],
      message = '',
      newItems = 0;
    const portrait = (i) => sprite(Pet.icon(L.ids[i]), 'portrait');
    const title = () => tr('마을 공방|Village studio|村の工房');
    const changed = () => !guest && db && (!db.durable() || db.recovered());
    const unlocked = () => (guest ? s.layout.length : L.count(s));
    const envelope = () => s.hearts.some((n, i) => L.level(n) > 1 && L.level(n) > s.read[i]);
    function notice() {
      $('atelier').replaceChildren(sprite(V.svg(2)), el('span', title()));
      $('atelier').classList.toggle('hasMail', !guest && (envelope() || newItems > 0));
      fair?.notice();
      $('bond').textContent = tr('친구|Friends|仲間');
    }
    function relocate() {
      T.decorate(s.layout.map(L.footprint));
      for (const a of [player, ...npcs()]) {
        if (!T.free(a.x, a.y)) {
          a.x = T.home.x;
          a.y = T.home.y;
        }
        a.path = [];
        a.restSpot = null;
        a.seated = false;
        a.look = 0;
      }
    }
    function sync() {
      const data = book.snapshot(),
        next = O.owner(data);
      if (next !== owner) {
        owner = next;
        companion = '';
        approach = '';
        dialogue = '';
        wantsRestore = '';
        mail = '';
        newItems = 0;
        message = '';
        db = guest ? null : L.vault(owner);
      }
      s = db ? db.load() : L.fresh(owner);
      if (guest) {
        s.layout = L.unpack(visit.plan);
        const h = VillagePlay.unpack(visit.house);
        if (h) Object.assign(s.fair.play, h);
        s.fair.play.field.voyage = Voyage.unpack(visit.museum);
        s.fair.play.neighbors = Neighbors.unpack(visit.neighbors);
        if (visit.city && City.unpack(visit.city)) s.fair.play.city.main = visit.city;
        s.fair.play.field.display = TrailField.unpack(visit.display) || [-1, -1, -1];
      } else {
        const n = unlocked(),
          xp = book.progress().xp;
        if (xp > s.best) {
          s.best = xp;
          db.save(s);
          newItems += unlocked() - n;
        }
      }
      hist = L.history(s.layout);
      relocate();
      fair?.sync();
      notice();
    }
    function save() {
      if (!db) return;
      // Merge daily stamps and memories from other open tabs. Never copy another owner's state.
      const now = db.load();
      for (const k of ['hearts', 'read', 'days', 'mem'])
        s[k] = s[k].map((n, i) => (k === 'mem' ? n | now[k][i] : Math.max(n, now[k][i])));
      s.fair = VillageFair.merge(now.fair, s.fair) || now.fair;
      s.harvest = Math.max(s.harvest, now.harvest);
      s.best = Math.max(s.best, now.best);
      db.save(s);
      notice();
    }
    function affinity(id) {
      return L.level(s.hearts[L.ids.indexOf(id)] || 0);
    }
    function earn(id, action) {
      if (guest || !L.ids.includes(id)) return 0;
      const now = db.load();
      const n = L.count(now),
        points = L.meet(now, id, action, L.day(), book.snapshot().total);
      if (points) {
        now.layout = s.layout;
        s = now;
        newItems += L.count(s) - n;
        save();
        const friend = npcs().find((a) => a.id === id);
        if (friend) {
          friend.greeting = 2.8;
          friend.dir = 'down';
        }
      } else s = { ...now, layout: s.layout };
      return points;
    }
    function summary(page) {
      const b = btn('', () => open(0), 'summary22');
      b.append(
        sprite(V.svg(s.layout[0]?.i ?? 2)),
        el(
          'span',
          title() +
            ' · ' +
            tr('배치|Placed|配置') +
            ' ' +
            s.layout.length +
            (guest ? '' : '  /  ♥ ' + s.hearts.reduce((a, b) => a + b, 0)),
        ),
        el('b', '›'),
      );
      page.append(b);
      fair.summary(page);
      page.append(
        btn(
          tr('주민과 마을 |Neighbors |住民と村 ') + Neighbors.count(s.fair.play.neighbors) + ' / 40',
          () => parish.open(),
          'summary22',
        ),
      );
      page.append(btn(tr('도시 건설|Build a city|都市づくり'), () => city.open(), 'summary22'));
      if (!guest)
        page.append(
          btn(
            tr('친구 광장|Friends’ Square|ともだち広場'),
            () => document.getElementById('meet').click(),
            'summary22',
          ),
        );
      const f = s.fair.play.field;
      page.append(
        btn(
          tr('박물관과 탐험 |Museum & voyages |博物館と探検 ') + f.voyage.donated.length + ' / 240',
          () => explore.open('museum'),
          'summary22',
        ),
      );
      page.append(
        btn(
          tr('산책 수첩|Field notes|散歩ノート') +
            (guest ? '' : ' · ' + [0, 1, 2, 3].map((g) => TrailField.count(f, g)).join(' / ')),
          () => trips.open(guest ? 0 : 5),
          'summary22',
        ),
      );
      page.append(
        btn(
          tr('우리 집과 옷장|Home & closet|家と衣装') +
            (guest ? '' : ' · Lv.' + VillagePlay.level(s.fair.play) + '   ✦ ' + VillageFair.balance(s.fair)),
          () => $('hearth').click(),
          'summary22',
        ),
      );
    }
    function shareHint() {
      return tr(
        '방문 링크에는 일반 도시 설계도와 지역 이름, 마을 이름과 장식 배치, 집과 주민 배치, 코디, 전시품, 기증 목록, 배 색상, 축제 풍경과 공개 아이디 또는 체험 수치가 담겨요. 친구 기록과 편지는 공유하지 않아요.|Visits include the standard city plan, area names, resident lots, your cottage, outfits, exhibits, donations, boat colors, festival, layout, village name and public login or demo count. Letters and friendship records stay private.|訪問リンクには通常都市の設計図、地域名、村名、配置、住民と家、衣装、展示品、寄贈、船の色、祭り、公開IDまたは体験の数値が入ります。手紙と親密度は非公開です。',
      );
    }
    function open(n = 0, i) {
      tab = guest ? 0 : n;
      message = '';
      if (i >= 0) selected = i;
      dialogue = '';
      mail = '';
      if (!editing) slot = -1;
      wantsRestore = '';
      show('studio');
    }
    function render() {
      $('panelTitle').textContent = title();
      view.replaceChildren();
      if (!book.canEnter()) {
        view.append(el('p', tr('마을을 불러오는 중이에요.|Loading the village…|村を読み込んでいます。')));
        return;
      }
      const tabs = el('div', undefined, 'studioTabs');
      if (!guest && !editing) {
        ['꾸미기|Decor|飾る', '친구|Friends|仲間', '편지함|Mail|手紙', '백업|Backup|保存'].forEach((t, i) => {
          const b = btn(tr(t) + (i === 2 && envelope() ? ' ♥' : ''), () => {
            tab = i;
            dialogue = '';
            mail = '';
            wantsRestore = '';
            slot = -1;
            render();
            $('panel').scrollTop = 0;
          });
          b.setAttribute('aria-pressed', String(tab === i));
          tabs.append(b);
        });
        view.append(tabs);
      }
      if (changed())
        view.append(
          el(
            'p',
            db.durable()
              ? tr(
                  '이전 정상 기록으로 복구했어요.|Recovered the last working save.|前の記録から復元しました。',
                )
              : tr(
                  '이 기기에 저장할 수 없어요. 백업을 내려받아 주세요.|Local save unavailable. Export your backup.|保存できません。バックアップを取得してください。',
                ),
            'warn22',
          ),
        );
      [catalogue, friends, letters, backup][tab]();
    }
    function catalogue() {
      const count = unlocked();
      if (guest)
        view.append(
          el(
            'p',
            tr(
              '방문 중에는 배치된 장식만 볼 수 있어요.|Visitors can view placed decorations.|訪問中は配置した飾りを見られます。',
            ),
            'studioTip',
          ),
        );
      else {
        const head = el('div', undefined, 'row22');
        head.append(
          el('strong', tr('장식 도감|Collection|飾り図鑑') + '  ' + count + '/' + L.limit),
          btn(
            tr(editing ? '편집 계속|Resume|編集に戻る' : '마을 편집|Edit village|村を編集'),
            () => edit(),
            'primary22',
          ),
        );
        view.append(head);
        const note = el(
          'p',
          (owner === '~' ? tr('체험|Demo|体験') : '@' + book.snapshot().user) +
            ' · ' +
            tr('최고|Best|最高') +
            ' ' +
            s.best +
            ' XP · ' +
            tr('배치|Placed|配置') +
            ' ' +
            s.layout.length +
            (newItems ? '  ✦ +' + newItems : ''),
          'studioTip',
        );
        view.append(note);
        newItems = 0;
        notice();
        const groups = el('div', undefined, 'groups22');
        const filters = [
          '전체|All|すべて',
          '보관함|Owned|保管',
          '배치함|Placed|配置済',
          '자연|Nature|自然',
          '계절|Seasons|季節',
          '장소|Places|施設',
          '조각상|Statues|像',
          '축제|Festival|お祭り',
        ];
        filters.forEach((label, i) => {
          const b = btn(tr(label), () => {
            category = i;
            if (!editing) slot = -1;
            render();
          });
          b.setAttribute('aria-pressed', String(category === i));
          groups.append(b);
        });
        view.append(groups);
      }
      const grid = el('div', undefined, 'grid22');
      for (let i = 0; i < L.limit; i++) {
        const placed = s.layout.find((p) => p.i === i),
          owned = L.unlocked(s, i);
        if (
          guest
            ? !placed
            : ![
                true,
                owned && !placed,
                !!placed,
                i >= 10 && i < 20,
                i >= 30 && i < 40,
                i >= 40 && i < 49,
                i >= 56 && i < 60,
                i >= 60,
              ][category]
        )
          continue;
        const b = btn(
          '',
          () => {
            if (!guest && owned) edit(i);
            else if (guest) {
              dismiss();
              stop();
              player.path = T.route(player, { x: placed.x, y: placed.y + 16 });
            }
          },
          guest || owned ? 'piece22' : 'piece22 locked22',
        );
        b.disabled = !guest && !owned && (i < 60 || editing);
        if (!guest && !owned && i >= 60 && !editing)
          b.onclick = () => fair.open(2, Math.floor((i - 60) / 10));
        const desc = placed
          ? tr('배치 중|Placed|配置済')
          : owned
            ? tr('보유|Owned|所持')
            : i >= 60
              ? '✦ ' + VillageFair.price(i)
              : i >= 56
                ? name(i - 56) + ' ♥8'
                : L.need(i) + ' XP';
        b.append(sprite(V.svg(i, placed?.r)), el('b', item(i)), el('small', desc));
        grid.append(b);
      }
      view.append(grid);
      if (!grid.children.length)
        view.append(el('p', tr('아직 장식이 없어요.|No decorations here yet.|まだ飾りはありません。')));
      if (!guest)
        view.append(
          el(
            'p',
            tr(
              '성장 보상과 별사탕 상점에서 모아요. 장식 하나당 한 곳에 놓을 수 있어요.|Collect rewards or visit the candy shop. Place each once.|成長報酬と星のお店で集めよう。飾りは1個ずつ置けます。',
            ),
          ),
        );
    }
    function line(i) {
      const lv = L.level(s.hearts[i]);
      const text = [
        [
          '오늘은 어디까지 걸어 볼까?|Where shall we explore?|どこまで歩こうか？',
          '네 발소리를 들으면 꼬리가 먼저 흔들려!|I hear your steps and my tail starts wagging!|足音でしっぽが揺れちゃう！',
          '오래 걸린 날엔 여기서 쉬자. 내가 옆에 있을게.|After a long day, rest here beside me.|長い一日の終わりは隣で休もう。',
        ],
        [
          '졸린데… 인사는 할래, 냐옹.|Sleepy… but hi, meow.|眠いけど、こんにちは。',
          '여기 햇살 한 칸은 네 자리야.|I saved you a sunny spot.|この日だまりは君の席だよ。',
          '네 옆에서라면 안심하고 잠들 수 있어.|I can nap peacefully next to you.|隣なら安心して眠れるよ。',
        ],
        [
          '깡총! 오늘은 꽃잎을 세는 중이야.|Hop! Counting petals today.|ぴょん！花びらを数えてるよ。',
          '나랑 같이 뛰면 꽃길이 더 길어져!|Hop with me down flower lane!|一緒に花道を跳ねよう！',
          '네가 온 날마다 마음에 꽃이 하나씩 피어.|Each visit makes a flower bloom in my heart.|会うたびに心に花が咲くよ。',
        ],
        [
          '멍! 같이 산책 갈래?|Woof! Want to take a walk?|ワン！お散歩しよう？',
          '다리 건너 좋은 냄새가 나. 같이 가자!|Something smells good across the bridge!|橋の向こうからいい匂い！',
          '아무것도 안 해도 돼. 같이 있는 게 제일 좋아!|We can just sit together. That’s my favorite!|一緒にいるだけでうれしいよ！',
        ],
      ];
      return tr(text[i][lv < 2 ? 0 : lv < 4 ? 1 : 2]);
    }
    const bonus = (n) => (n ? '  ♥ +' + n : '  ' + tr('오늘 기록 완료|Remembered today|今日は記録済み'));
    function friends() {
      const row = el('div', undefined, 'portraits22');
      L.ids.forEach((id, i) => {
        const b = btn('', () => {
          selected = i;
          dialogue = '';
          render();
        });
        b.setAttribute('aria-pressed', String(i === selected));
        b.append(portrait(i), el('b', name(i)), el('small', '♥ ' + s.hearts[i]));
        row.append(b);
      });
      view.append(row);
      const i = selected,
        id = L.ids[i],
        lv = L.level(s.hearts[i]);
      const favorites = [
        '딸기 케이크|Strawberry cake|いちごケーキ',
        '정원 꽃|Garden flowers|庭の花',
        '갓 캔 당근|Fresh carrots|掘りたての人参',
        '바삭한 쿠키|Cookies|クッキー',
      ];
      const traits = [
        '탐험가|Explorer|冒険家',
        '낮잠 대장|Nap expert|お昼寝名人',
        '꽃 친구|Flower lover|花好き',
        '산책 대장|Trail scout|お散歩好き',
      ];
      const hero = el('div', undefined, 'story22');
      const stats = el('div');
      stats.append(
        el('b', name(i) + ' · ' + tr(traits[i]) + ' · Lv. ' + lv),
        el(
          'small',
          '♥ ' +
            s.hearts[i] +
            ' / ' +
            (L.threshold[lv] ?? 'MAX') +
            '  ·  ' +
            tr('좋아해요|Loves|好物') +
            '  ' +
            tr(favorites[i]),
        ),
      );
      const speech = el('p', dialogue || fair.greeting(i) || line(i));
      speech.setAttribute('role', 'status');
      stats.append(speech);
      hero.append(portrait(i), stats);
      if (dialogue) hero.classList.add('joy22');
      view.append(hero);
      const buttons = el('div', undefined, 'groups22');
      const action = (label, key) =>
        btn(tr(label), () => {
          const points = earn(id, key);
          dialogue = (key === 'hello' ? tr('기다렸어!|I missed you!|待ってたよ！') : line(i)) + bonus(points);
          sound.sound('greet');
          render();
        });
      const walk = btn(
        tr(companion === id ? '산책 마치기|End walk|散歩を終える' : '함께 산책|Take a walk|お散歩'),
        () => {
          companion = companion === id ? '' : id;
          distance = 0;
          elapsed = 0;
          approach = '';
          dismiss();
          for (const a of npcs()) a.path = [];
          speak(
            companion
              ? name(i) + ' · ' + tr('나란히 걸어 봐!|Let’s walk together!|一緒に歩こう！')
              : tr('즐거운 산책이었어!|That was fun!|楽しかったね！'),
          );
        },
        'primary22',
      );
      walk.disabled = player.id === id;
      buttons.append(action('인사|Greet|挨拶', 'hello'), action('대화|Talk|話す', 'talk'), walk);
      buttons.append(btn(tr('축제 초대|Invite to festival|お祭りに誘う'), () => fair.invite(i)));
      view.append(buttons);
      if (player.id === id)
        view.append(
          el(
            'small',
            tr(
              '다른 캐릭터로 바꾸면 함께 걸을 수 있어요.|Switch your character to walk with this friend.|別のキャラに切り替えると一緒に歩けます。',
            ),
          ),
        );
      const gifts = el('div', undefined, 'outingGrid');
      O.actions.forEach((label, k) => {
        const place = L.stops[k];
        const complete = s.days[i * 10 + k + 3] >= L.day();
        const available = O.available(k, book.snapshot().total, s.harvest);
        const b = btn('', () => {
          if (k < 3 && available) {
            const points = earn(id, place);
            dialogue = O.reaction(k, i, book.snapshot().total, s.harvest, state.lang) + bonus(points);
            sound.sound('greet');
            render();
          } else goOut(place, id);
        });
        const text = el('span', tr(label));
        text.append(
          el(
            'small',
            (complete ? '✓ ' : '') +
              place[0].toUpperCase() +
              place.slice(1) +
              (k >= 3 || !available
                ? ' ↗'
                : L.favorites[i] === L.gift(place, i, book.snapshot().total, s.harvest)
                  ? ' ♥'
                  : ''),
          ),
        );
        b.append(sprite(V.svg(O.tile[k])), text);
        gifts.append(b);
      });
      view.append(gifts);
      view.append(
        el(
          'small',
          tr(
            '활동마다 하루 한 번 ♥ · 쉬어도 줄지 않아요.|Hearts once daily per activity. No decay.|各活動の♥は1日1回。お休みしても減りません。',
          ),
        ),
      );
      const memories = el('div', undefined, 'groups22');
      const list = [
        '첫 인사|First hello|初めての挨拶',
        '속마음|Heart to heart|お話',
        '발자국|Footprints|足あと',
        '꽃갈피|Petal bookmark|花のしおり',
        '둘만의 간식|Tea for two|おやつ',
        '작은 수확|Harvest|収穫',
        '물빛 산책|Blue lagoon|水の散歩',
        '창가 좌석|Window seat|窓側の席',
        '별똥별|Meteor|流れ星',
        '포근한 초대|Cozy visit|お部屋',
      ];
      list.forEach((t, j) => {
        if (s.mem[i] & (1 << j)) memories.append(el('span', '✦ ' + tr(t), 'memory22'));
      });
      view.append(
        el('b', tr('추억 앨범|Memories|思い出') + ' · ' + memories.children.length + '/10'),
        memories,
      );
    }

    function letters() {
      fair.summary(view);
      view.append(el('p', fair.mail(), 'studioTip'));
      const greetings = [
        '지도를 접어 두고 같이 걸었던 길을 그려 봤어.|I sketched a trail just for us.|ふたりで歩く道を描いたよ。',
        '네가 좋아할 햇살을 봉투에 조금 넣었어.|I tucked some sunshine in this envelope.|封筒に日だまりを少し入れたよ。',
        '분홍 꽃잎을 한 장 말렸어. 소원을 빌어 봐!|I pressed a pink petal. Make a wish!|桃色の花びらに願いをこめてね。',
        '산책길에서 제일 동그란 돌을 찾아 두었어.|I saved the roundest pebble for you.|いちばん丸い石を見つけたよ。',
      ];
      const tail = [
        '',
        '고마워!|Thank you!|ありがとう！',
        '첫 편지를 받아 줘서 기뻐.|My very first letter to you!|初めてのお手紙だよ。',
        '내 조각상을 공방에 보냈어!|My statue is waiting in the studio!|工房に僕の像を送ったよ！',
        '내일도 네 옆에 앉고 싶어.|Save me a seat tomorrow.|明日も隣に座りたいな。',
        '언제 돌아와도 나는 여기 있을게.|I’ll be here whenever you return.|いつ帰ってもここにいるよ。',
      ];
      view.append(
        el(
          'p',
          tr(
            '밤이의 우편 가방 · 친구가 Lv.2부터 레벨이 오를 때마다 편지를 보내요.|Bam delivers a letter at each friendship level from Lv.2.|バムの郵便かばん。仲間がLv.2から毎回手紙を届けます。',
          ),
          'studioTip',
        ),
      );
      L.ids.forEach((id, i) => {
        for (let lv = L.level(s.hearts[i]); lv >= 2; lv--) {
          const b = btn(
            '',
            () => {
              s.read[i] = Math.max(s.read[i], lv);
              mail = i + ':' + lv;
              save();
              render();
            },
            'letter22',
          );
          b.append(portrait(i), el('span', name(i) + ' · Lv. ' + lv + (s.read[i] < lv ? ' ♥' : '  ✉')));
          if (mail === i + ':' + lv) b.append(el('p', tr(greetings[i]) + ' ' + tr(tail[lv])));
          view.append(b);
        }
      });
    }
    function backup() {
      view.append(
        el(
          'p',
          tr(
            '도시 설계와 자유 건설, 현재 마을의 주민, 관계, 공동 사업, 집, 의상, 가방, 창고, 탐험과 기증, 사진, 생활 도감과 거래, 축제 기록, 별사탕, 생일(월·일), 장식 배치, 보상, 친밀도, 편지와 추억을 저장해요. 같은 계정 또는 같은 체험 모드에서만 복원돼요. 복원하면 배치를 교체하고 획득 기록은 합쳐요.|Save residents, bonds, projects, this village’s home, outfits, bag, storage, exploration, donations, photos, discoveries, transactions, festival log, candy, birthday (month/day), decorations, rewards, friendships, letters and memories. Restore to the same account or demo to replace the layout and merge progress.|この村の住民、関係、共同事業、家、衣装、持ち物、倉庫、探検、寄贈、写真、図鑑、取引、祭り、星の砂糖、誕生日（月日）、配置、報酬、親密度、手紙と思い出を保存。同じアカウントか体験モードに配置を復元し、記録を統合します。',
          ),
          'studioTip',
        ),
      );
      const raw = JSON.stringify(s);
      const out = btn(
        tr('기록 내보내기|Export save|書き出し'),
        () => {
          const a = el('a');
          a.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
          a.download = 'snfx-world-28-' + (owner === '~' ? 'demo' : owner) + '.json';
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 60000);
        },
        'primary22',
      );
      const area = el('textarea');
      area.rows = 4;
      area.placeholder = tr(
        '백업 파일 또는 JSON을 사용하세요.|Choose a backup file or enter JSON.|ファイルを選ぶかJSONを入力',
      );
      area.setAttribute('aria-label', area.placeholder);
      const file = el('input');
      file.type = 'file';
      file.accept = '.json,application/json';
      const note = el('p', message, 'studioTip');
      note.setAttribute('role', 'status');
      const invalid = tr(
        '이 마을의 올바른 백업이 아니에요. 현재 기록을 유지했어요.|Invalid backup for this village. Nothing changed.|この村のデータではありません。変更はありません。',
      );
      const confirm = btn(
        tr('배치 복원 확정|Confirm restore|復元を確定'),
        () => {
          if (!wantsRestore || !db.restore(wantsRestore)) {
            note.textContent = invalid;
            return;
          }
          wantsRestore = '';
          message = tr('복원했어요.|Restored.|復元しました。');
          sync();
          render();
        },
        'primary22',
      );
      confirm.hidden = true;
      function reset() {
        confirm.hidden = true;
        wantsRestore = '';
        note.textContent = '';
      }
      area.oninput = reset;
      file.onchange = async () => {
        reset();
        const f = file.files[0];
        area.value = '';
        if (f)
          try {
            if (f.size > 512000) throw Error();
            area.value = await f.text();
          } catch {
            note.textContent = invalid;
          }
      };
      file.setAttribute('aria-label', tr('백업 파일|Backup file|バックアップファイル'));
      const check = btn(tr('가져오기|Import|読み込み'), () => {
        reset();
        const input = L.parse(area.value, owner);
        if (!input) {
          note.textContent = invalid;
          return;
        }
        wantsRestore = area.value;
        note.textContent =
          tr('배치할 장식|Pieces to place|復元する飾り') +
          ' ' +
          input.layout.length +
          ' · ♥ ' +
          input.hearts.reduce((a, b) => a + b, 0);
        confirm.hidden = false;
      });
      view.append(
        el('strong', owner === '~' ? tr('체험|Demo|体験') : '@' + book.snapshot().user),
        out,
        file,
        area,
        check,
        note,
        confirm,
      );
    }
    const clamp = (n, a, b) => Math.max(a, Math.min(n, b));
    function clampCam() {
      cam.x = clamp(cam.x, 0, T.W - canvas.width);
      cam.y = clamp(cam.y, 0, T.H - canvas.height);
    }
    function others() {
      return s.layout.filter((p) => p.i !== slot);
    }
    function can(p) {
      return L.fits(p, others(), [player, ...npcs()]);
    }
    function preview(p) {
      ghost = p;
      valid = !!ghost && can(p);
      if (!ghost) candidates = [];
      refreshBar();
    }
    function spots() {
      candidates = [];
      for (let y = 56; y < 752; y += 8)
        for (let x = 32; x < T.west - 32; x += 8) {
          const p = { i: slot, x, y, r: ghost.r };
          if (can(p)) candidates.push(p);
        }
    }
    function center(p) {
      cam.x = p.x - canvas.width * 0.5;
      cam.y = p.y - canvas.height * 0.47;
      clampCam();
    }
    function edit(i) {
      if (guest) return;
      if (!editing) {
        hist = L.history(s.layout);
        coords = { x: cam.x, y: cam.y };
      }
      stop();
      dismiss();
      editing = true;
      bar.hidden = false;
      $('game').classList.add('editing22');
      slot = i ?? -1;
      hold = null;
      ghost = null;
      message = '';
      if (slot >= 0) {
        const old = s.layout.find((a) => a.i === slot);
        ghost = { i: slot, r: old?.r ?? 0, x: 0, y: 0 };
        spots();
        const mid = { x: cam.x + canvas.width * 0.5, y: cam.y + canvas.height * 0.47 };
        const nearest = candidates.sort((a, b) => T.distance(mid, a) - T.distance(mid, b))[0];
        ghost = old ||
          nearest || { i: slot, r: 0, x: Math.round(mid.x / 8) * 8, y: Math.round(mid.y / 8) * 8 };
        center(ghost);
      }
      preview(ghost);
    }
    function finish() {
      editing = false;
      hold = null;
      ghost = null;
      slot = -1;
      bar.hidden = true;
      $('game').classList.remove('editing22');
      canvas.focus({ preventScroll: true });
      cam.x = coords.x;
      cam.y = coords.y;
    }
    function commit(kind) {
      if (kind === 'place' && (!ghost || !valid)) return;
      const ok =
        kind === 'undo'
          ? hist.undo()
          : kind === 'redo'
            ? hist.redo()
            : hist.change(kind === 'store' ? others() : [...others(), ghost]);
      if (ok) {
        if (kind === 'place') {
          glitter = { ...ghost, time: clock };
          sound.sound('greet');
        } else sound.sound('tap');
        s.layout = hist.get();
        save();
        relocate();
      }
      hold = null;
      slot = -1;
      message = !db.durable() ? tr('저장 공간 부족|Cannot save|保存できません') : tr('저장됨|Saved|保存済み');
      preview(null);
    }
    function rotate() {
      if (!ghost) return;
      ghost = { ...ghost, r: (ghost.r + 1) % 4 };
      spots();
      preview(ghost);
    }
    function refreshBar() {
      if (!editing) return;
      const top = el('div', undefined, 'editTop');
      const panel = el('div', undefined, 'editBottom');
      const caption = el('div', undefined, 'editState');
      const tips = ghost
        ? valid
          ? tr('배치 가능|Ready|設置可能')
          : tr('길·입구·장애물을 피해주세요|Clear the path and obstacles|道や障害物を避けてね')
        : message ||
          tr('장식 선택 · 드래그로 지도 이동|Select a piece or drag to pan|飾りを選択・ドラッグで移動');
      caption.append(
        el('strong', ghost ? item(slot) + ' · ' + ghost.r * 90 + '°' : title()),
        el('small', tips),
      );
      if (ghost && !valid) caption.classList.add('blocked22');
      top.append(
        btn(tr('보관함|Shelf|一覧'), () => open(0)),
        caption,
        btn(
          tr('완료|Done|完了'),
          () => {
            if (ghost && valid) commit('place');
            else if (ghost) return;
            finish();
          },
          'primary22',
        ),
      );
      top.lastChild.disabled = !!ghost && !valid;
      const buttons = el('div', undefined, 'editBtns');
      function tool(text, fn, off, cls) {
        const b = btn(tr(text), fn, cls);
        b.disabled = off;
        buttons.append(b);
      }
      if (ghost) {
        tool('취소|Cancel|取消', () => {
          slot = -1;
          message = '';
          preview(null);
        });
        tool('회전|Turn|回転', rotate);
        tool('보관|Store|収納', () => commit('store'), !s.layout.some((p) => p.i === slot));
        tool('배치|Place|設置', () => commit('place'), !valid, 'primary22');
      } else {
        tool('실행 취소|Undo|戻す', () => commit('undo'), !hist.back());
        tool('다시 실행|Redo|やり直す', () => commit('redo'), !hist.ahead());
        tool('장식 추가|Add decor|飾り追加', () => open(0), false, 'primary22');
      }
      panel.append(
        el(
          'small',
          ghost
            ? tr('민트색 칸을 누르거나 드래그하세요|Tap or drag onto mint squares|緑のマスをタップ・ドラッグ')
            : tr(
                '배치한 장식을 누르면 다시 편집할 수 있어요|Tap a placed decoration to edit|配置した飾りをタップして編集',
              ),
        ),
        buttons,
      );
      bar.replaceChildren(top, panel);
    }
    function position(e) {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) * canvas.width) / r.width,
        y: ((e.clientY - r.top) * canvas.height) / r.height,
      };
    }
    function down(e) {
      if (!editing || hold || e.button !== 0) return;
      const z = position(e),
        q = { x: z.x + cam.x, y: z.y + cam.y };
      const hit = s.layout.findLast((p) => Math.abs(p.x - q.x) < 21 && q.y >= p.y - 38 && q.y <= p.y + 6);
      if (!ghost && hit) {
        slot = hit.i;
        ghost = hit;
        spots();
        preview(hit);
      }
      const on = ghost && Math.abs(ghost.x - q.x) < 21 && q.y >= ghost.y - 38 && q.y <= ghost.y + 6;
      hold = {
        id: e.pointerId,
        z,
        x: cam.x,
        y: cam.y,
        dx: on ? ghost.x - q.x : 0,
        dy: on ? ghost.y - q.y : 0,
        original: ghost,
      };
      canvas.setPointerCapture(e.pointerId);
      if (!on) move(e);
    }
    function move(e) {
      if (!hold || e.pointerId !== hold.id) return;
      const z = position(e);
      hold.pos = z;
      if (!ghost) {
        cam.x = hold.x + hold.z.x - z.x;
        cam.y = hold.y + hold.z.y - z.y;
        clampCam();
        return;
      }
      dragTo(z);
    }
    function dragTo(z) {
      const x = Math.round((cam.x + z.x + hold.dx) / 8) * 8,
        y = Math.round((cam.y + z.y + hold.dy) / 8) * 8;
      if (ghost.x === x && ghost.y === y) return;
      const p = { ...ghost, x, y };
      const near = candidates.find((a) => T.distance(a, p) <= 8);
      preview(can(p) ? p : near || p);
    }
    function up(e) {
      if (!hold || hold.id !== e.pointerId) return;
      if (e.type === 'pointercancel') preview(hold.original);
      else move(e);
      hold = null;
    }
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('lostpointercapture', () => {
      hold = null;
    });
    function hotkey(e) {
      if (e.code === 'Escape') {
        if (ghost) {
          slot = -1;
          preview(null);
        } else finish();
      }
      if (e.code === 'KeyR') rotate();
      if (e.code === 'Enter' && ghost && e.target === canvas) commit('place');
      if (!e.code.startsWith('Arrow')) return;
      e.preventDefault();
      const x = Number(e.code === 'ArrowRight') - Number(e.code === 'ArrowLeft'),
        y = Number(e.code === 'ArrowDown') - Number(e.code === 'ArrowUp');
      if (ghost) preview({ ...ghost, x: ghost.x + x * 8, y: ghost.y + y * 8 });
      else {
        cam.x += x * 16;
        cam.y += y * 16;
        clampCam();
      }
    }

    function draw(g, t) {
      clock = t;
      if (ghost) {
        g.fillStyle = '#26335124';
        g.fillRect(cam.x, cam.y, canvas.width, canvas.height);
        for (const { x, y } of candidates) {
          if (x < cam.x || y < cam.y || x > cam.x + canvas.width || y > cam.y + canvas.height) continue;
          g.fillStyle = '#88fff39a';
          g.fillRect(x - 4, y - 4, 7, 7);
          g.fillStyle = '#ecffdd';
          g.fillRect(x - 1, y - 1, 2, 2);
        }
        const { x, y } = ghost;
        g.fillStyle = valid ? '#6affbb' : '#ff5576';
        g.fillRect(x - 21, y - 5, 42, 9);
        g.fillStyle = valid ? '#1e946c' : '#9a2449';
        g.fillRect(x - 19, y - 3, 38, 5);
        V.paint(g, ghost, t, state.time === 'night');
        for (const d of [-1, 1]) {
          g.fillStyle = '#fffefa';
          g.fillRect(x + 20 * d - 1, y - 39, 2, 9);
          g.fillRect(x + 20 * d - (d > 0 ? 7 : 1), y - 39, 9, 2);
        }
      }
      if (glitter && !reduce.matches) {
        const a = t - glitter.time;
        if (a > 1.4) {
          glitter = null;
          return;
        }
        for (let j = 0; j < 11; j++) {
          const x = Math.round(glitter.x + Math.cos(j * 2.4) * (16 + a * 11)),
            y = Math.round(glitter.y - 15 + Math.sin(j * 2.4) * 14 - 18 * a);
          g.fillStyle = j % 2 ? '#ffdb38' : 'white';
          g.fillRect(x - 3, y, 7, 1);
          g.fillRect(x, y - 3, 1, 7);
        }
      }
    }
    function tick(dt) {
      if (editing) {
        if (ghost && hold?.pos) {
          const { x, y } = hold.pos;
          const dx = x < 22 ? -1 : x > canvas.width - 22 ? 1 : 0,
            dy = y < 32 ? -1 : y > canvas.height - 32 ? 1 : 0;
          if (dx || dy) {
            cam.x += dt * dx * 125;
            cam.y += dt * dy * 125;
            clampCam();
            dragTo(hold.pos);
          }
        }
        clampCam();
      }
      if (guest || editing) return;
      nextHello -= dt;
      const list = npcs();
      if (companion === player.id) companion = '';
      if (!companion && nextHello <= 0 && !approach) {
        nextHello = 45;
        const f = list
          .filter((n) => n.id !== 'courier' && T.distance(n, player) < 175 && n.greeting <= 0)
          .sort((a, b) => affinity(b.id) - affinity(a.id))[0];
        if (f) {
          approach = f.id;
          elapsed = 0;
        }
      }
      if (!approach && !companion) return;
      const f = list.find((n) => n.id === (companion || approach));
      if (!f) {
        approach = '';
        return;
      }
      const gap = T.distance(player, f);
      elapsed -= dt;
      if (!companion && gap > 210) {
        approach = '';
        f.path = [];
        return;
      }
      if (companion && f.greeting > 0) f.greeting = Math.max(0, f.greeting - dt);
      if (gap < 51 && T.clear(f, player) && !companion) {
        approach = '';
        f.greeting = 2.5;
        f.moving = false;
        f.dir = 'down';
        f.path = [];
        speak(name(L.ids.indexOf(f.id)) + ' · ' + line(L.ids.indexOf(f.id)));
        return;
      }
      if (companion && gap < 85 && player.moving && distance < 85) {
        distance += dt * (player.running ? 164 : 88);
        if (distance >= 85) {
          const points = earn(companion, 'walk');
          speak(
            name(L.ids.indexOf(companion)) +
              ' · ' +
              tr('바람이 참 좋아!|What a lovely breeze!|風が気持ちいい！') +
              bonus(points),
          );
        }
      }
      if (gap <= 41 && T.clear(f, player)) {
        if (gap < 30 && !player.moving) {
          const spot = [-39, 39]
            .map((dx) => ({ x: player.x + dx, y: player.y + 3 }))
            .find(
              (p) =>
                T.clear(f, p) && T.clear(player, p) && !list.some((a) => a !== f && T.distance(a, p) < 28),
            );
          if (spot) {
            f.path = [spot];
            T.advance(f, dt, 0, 0, false, 104);
            return;
          }
        }
        f.path = [];
        f.moving = false;
        return;
      }
      if (elapsed <= 0) {
        elapsed = 0.45;
        f.path = T.route(f, player);
      }
      T.advance(f, dt, 0, 0, false, companion ? Math.max(100, gap > 72 ? 180 : 105) : 53);
    }
    function atRest(n, dt) {
      if (n.id === 'courier' || n.id === companion || n.id === approach) return false;
      n.look = (n.look || 0) - dt;
      if (n.look > 0) {
        n.moving = false;
        n.dir = 'down';
        return true;
      }
      n.seated = false;
      if (n.look < -7 && !n.restSpot) {
        n.look = -1;
        const found = s.layout.find(
          (p) => [0, 3, 6, 8, 13, 14, 27, 42, 50].includes(p.i) && T.distance(p, n) < 85,
        );
        if (found) {
          const spot = { x: found.x, y: found.y + 12 };
          if (T.free(spot.x, spot.y) && T.clear(n, spot)) {
            n.path = [spot];
            n.restSpot = found;
            n.wait = 0;
            n.look = 0;
          }
        }
      }
      if (n.restSpot && !n.path.length) {
        const p = n.restSpot;
        n.restSpot = null;
        if (T.distance(p, n) < 26) {
          n.look = 3;
          n.seated = p.i === 0 || p.i === 42;
          n.moving = false;
          n.dir = 'down';
          n.greeting = 0.65;
          return true;
        }
      }
      return false;
    }
    function refresh() {
      sync();
      if ($('panel').open && $('panel').dataset.view === 'studio') render();
    }
    return {
      bind(controller, journeys, exploration, neighbors, cityController) {
        city = cityController;
        parish = neighbors;
        explore = exploration;
        trips = journeys;
        fair = controller;
      },
      journal: () => s,
      durable: () => !!db && db.durable(),
      change(fn) {
        if (!db || guest || !book.canEnter()) return false;
        const current = db.load();
        const changed = fn(current);
        if (changed) db.save(current);
        s = { ...current, layout: s.layout };
        if (changed) notice();
        return changed;
      },
      place(i) {
        if (!guest && L.unlocked(s, i)) edit(i);
      },
      escort(id) {
        if (guest || player.id === id) return;
        companion = id;
        distance = 0;
        elapsed = 0;
        approach = '';
        const f = npcs().find((n) => n.id === id);
        if (f) {
          f.path = [];
          f.greeting = 2;
          f.dir = 'down';
        }
      },
      sync: refresh,
      notice,
      render,
      open,
      summary,
      shareHint,
      postcard: () => ({
        ...fair.postcard(),
        home: s.fair.play,
        layout: s.layout,
        bonds: guest ? [] : s.hearts.map((n) => (n ? L.level(n) : 0)),
      }),
      companion: () => (guest ? '' : companion),
      decorations: () => (ghost ? others() : s.layout),
      editing: () => editing,
      down,
      hotkey,
      draw,
      tick,
      atRest,
      affinity,
      tags: (id) => !!id && (id === companion || id === approach),
      talk(id) {
        if (id === 'courier' || guest) return '';
        return bonus(earn(id, 'hello'));
      },
      courier: () => fair.mail(),
    };
  }
  root.VillageStudio = { create };
})(globalThis);
