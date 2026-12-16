(function (root) {
  'use strict';
  const L = VillageLife;
  const word = (text, lang) => text.split('|')[['ko', 'en', 'ja'].indexOf(lang)] || text.split('|')[0];
  const names = ['보리|Bori|ボリ', '나비|Nabi|ナビ', '모찌|Mochi|モチ', '두부|Dubu|ドゥブ'];
  const actions = [
    '꽃 선물|Give flowers|花を贈る',
    '디저트 나누기|Share dessert|おやつを分ける',
    '수확물 선물|Give produce|収穫物を贈る',
    '물고기 구경|Watch fish|魚を見る',
    '기차 여행|Ride together|列車で旅する',
    '별 관찰|Stargaze|星を見る',
    '방에 초대|Invite home|部屋に招く',
  ];
  const scenes = [
    '꽃 향기가 좋아! 책갈피로 간직할게.|A flower for my bookmark!|いい香り！しおりにするね。',
    '한입씩 나눠 먹으니 더 맛있어!|It tastes better when we share!|半分こするとおいしいね！',
    '우리 밭에서 자란 거야? 고마워!|From our farm? Thank you!|畑で育てたの？ありがとう！',
    '저기 봐, 물고기가 우릴 따라와!|Look! That fish is following us!|見て、魚がついてくる！',
    '다음 역까지 창가에 같이 앉자.|Share my window seat until the next stop.|次の駅まで窓辺に座ろう。',
    '우리 둘만 아는 별자리가 생겼어.|We found our own constellation.|ふたりだけの星座を見つけたよ。',
    '포근한 방이네. 조금 더 있다 갈래.|Your room feels like home.|居心地がいいね。もう少しいてもいい？',
  ];
  const tile = [3, 45, 11, 44, 46, 47, 42];
  const owner = (data) => data.user.toLowerCase() || '~';
  function available(k, n, harvest) {
    if (k < 3) return !!L.gift(L.stops[k], 0, n, harvest);
    return k === 5 || k === 6 || n >= 1;
  }
  function reaction(k, i, n, harvest, lang) {
    const gift = L.gift(L.stops[k], i, n, harvest);
    const loved = [
      '딸기 케이크! 맨 위 딸기는 네 몫이야.|Strawberry cake! The berry on top is yours.|いちごケーキ！上のいちごは君にあげる。',
      '이 꽃을 내 책에 끼워 둘래, 냐옹!|A flower for my favorite book, meow!|この花を本に挟むね、ニャー！',
      '아삭아삭! 내 당근이라니, 깡총!|Crunch! A carrot for me!|シャキシャキ！大好きな人参！',
      '바삭한 쿠키다! 꼬리가 멈추질 않아!|Cookies! My tail won’t stop wagging!|クッキーだ！しっぽが止まらない！',
    ];
    return word(gift === L.favorites[i] ? loved[i] : scenes[k], lang);
  }
  function mount(place, data, read) {
    const ctx = VillageGrowth.context(location.search);
    if (ctx.guest) {
      root.TrailShowcase?.guest(place, ctx, read);
      return;
    }
    if (!data) return;
    const k = L.stops.indexOf(place),
      vault = L.vault(owner(data)),
      bar = document.createElement('div');
    bar.className = 'outing';
    const stage = document.getElementById('stage');
    stage.after(bar);
    let buddy = L.ids.indexOf(new URLSearchParams(location.search).get('with'));
    if (buddy < 0) buddy = 1;
    let reply = '';
    function action(type) {
      const cur = read();
      if (cur.user !== data.user || cur.total !== data.total) return 0;
      const s = vault.load(),
        earned = VillageFair.act(s.fair, L.day(), type);
      const source = { pick: 3, water: 4 }[type];
      const field = s.fair.play.field;
      const harvest =
        type === 'pick' &&
        cur.picked > s.harvest &&
        TrailField.trade(field, field.rev, 'farm', {
          picked: cur.picked,
          i: [64, 87, 88, 89, 86, 85][(cur.picked - 1) % 6],
        });
      if (harvest) s.fair.play.field = harvest.next;
      if ((source && VillagePlay.produce(s.fair.play, L.day(), source)) || earned || harvest) vault.save(s);
      return earned;
    }
    function draw() {
      const cur = read(),
        tr = (s) => word(s, cur.lang);
      bar.hidden = cur.user !== data.user || cur.total !== data.total;
      root.TrailShowcase?.draw(place, vault, bar, cur.lang);
      if (bar.hidden) return;
      const s = vault.load();
      if (k === 2 && cur.picked > s.harvest) {
        s.harvest = cur.picked;
        vault.save(s);
      }
      const possible = available(k, cur.total, s.harvest);
      const face = document.createElement('span');
      face.innerHTML = Pet.icon(L.ids[buddy]);
      face.className = 'outingFace';
      const select = document.createElement('select');
      select.setAttribute('aria-label', tr('함께할 친구|Companion|いっしょの仲間'));
      names.forEach((n, i) => select.add(new Option(tr(n) + ' ♥' + s.hearts[i], String(i))));
      select.value = String(buddy);
      select.onchange = () => {
        buddy = Number(select.value);
        reply = '';
        draw();
      };
      const act = document.createElement('button');
      act.type = 'button';
      act.textContent = tr(actions[k]);
      act.disabled = !possible;
      const note = document.createElement('div');
      note.setAttribute('role', 'status');
      note.textContent = !vault.durable()
        ? tr('기록을 저장할 수 없어요.|Storage unavailable.|保存できません。')
        : reply ||
          (!possible
            ? tr(
                k === 1
                  ? '두 번째 커밋으로 쿠키를 열어 주세요.|Cookies unlock at two commits.|2コミットでクッキーが登場します。'
                  : k === 2
                    ? '밭에서 먼저 수확해 주세요.|Harvest a crop first.|先に収穫してね。'
                    : '첫 커밋이 필요해요.|Needs a first commit.|最初のコミットが必要です。',
              )
            : '');
      bar.replaceChildren(face, select, act, note);
      const mate = s.fair.play.neighbors.friend;
      if (mate >= 0) {
        const member = document.createElement('button'),
          ico = document.createElement('span');
        ico.className = 'outingFace';
        ico.innerHTML = Porch.face(mate);
        const activity = [0, 2, 5, 1, 10, 4, 6][k],
          d = L.day();
        const verbs = [
          '꽃 돌보기|Tend flowers|花の手入れ',
          '차 마시기|Tea time|お茶を飲む',
          '밭 돌보기|Tend crops|畑仕事',
          '물고기 구경|Watch fish|魚を見る',
          '기차 여행|Rail trip|列車の旅',
          '별 관찰|Stargaze|星を見る',
          '방 초대|Visit room|部屋へ招待',
        ];
        member.type = 'button';
        member.append(
          ico,
          document.createTextNode(
            tr(Neighbors.rows[mate].name) +
              ' · ' +
              tr(verbs[k]) +
              (Neighbors.done(s.fair.play.neighbors, mate, d, activity + 8) ? ' ✓' : ''),
          ),
        );
        member.onclick = () => {
          const now = vault.load();
          if (now.fair.play.neighbors.friend !== mate) return draw();
          const result = Neighbors.track(now.fair.play, activity, d);
          if (result) vault.save(now);
          reply = tr(scenes[k]) + (result ? ' ♥ +' + result.delta : ' ✓');
          draw();
        };
        bar.insertBefore(member, note);
      }
      if (place === 'garden') {
        const water = document.createElement('button');
        water.type = 'button';
        water.textContent = tr('꽃에 물 주기|Water flowers|花に水をやる');
        water.onclick = () => {
          const earned = action('water');
          reply =
            tr('꽃잎에 물방울이 맺혔어요!|Dewdrops on the petals!|花びらにしずくが光ったよ！') +
            (earned ? ' ✦ +' + earned : '');
          draw();
          const spray = document.createElement('div');
          spray.className = 'outingPair';
          spray.innerHTML = VillageTiles.svg(3) + '<b>•••</b>' + VillageTiles.svg(60);
          bar.prepend(spray);
          if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
            spray.animate(
              [
                { transform: 'translateY(-15px)', opacity: 0 },
                { transform: 'translateY(0)', opacity: 1 },
              ],
              { duration: 600 },
            );
          setTimeout(() => spray.remove(), 3200);
        };
        bar.insertBefore(water, note);
      }
      act.onclick = () => {
        const now = vault.load(),
          id = L.ids[buddy],
          points = L.meet(now, id, place, L.day(), cur.total);
        if (points) {
          if (place === 'cafe') VillagePlay.produce(now.fair.play, L.day(), 5);
          vault.save(now);
        }
        reply =
          reaction(k, buddy, cur.total, now.harvest, cur.lang) +
          ' ' +
          (points
            ? '♥ +' + points
            : tr('오늘의 추억을 이미 담았어요.|Already remembered today.|今日の思い出は記録済みだよ。'));
        draw();
        const pair = document.createElement('div');
        pair.className = 'outingPair';
        pair.innerHTML = Pet.icon(id) + '<b>♥</b>' + VillageTiles.svg(tile[k]);
        bar.prepend(pair);
        setTimeout(() => pair.remove(), 4500);
      };
    }
    return { draw, action };
  }
  root.VillageOuting = { names, word, owner, reaction, actions, scenes, tile, available, mount };
})(globalThis);
