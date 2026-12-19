# 🦊 SNFX World 2.9

[![Bori, Nabi, Mochi and Dubu on a picnic](art/world.svg)](https://jadejung15.github.io/SNFX-World/)

**[🌏 Enter SNFX World](https://jadejung15.github.io/SNFX-World/?lang=en)** · [한국어](https://jadejung15.github.io/SNFX-World/?lang=ko) · [日本語](https://jadejung15.github.io/SNFX-World/?lang=ja) · [Source ZIP](https://github.com/JadeJung15/SNFX-World/archive/refs/heads/main.zip)

Take a pixel scene home to your GitHub README. Pick a place below or extract the ZIP and open the top-level `index.html` offline.

[월드에 입장](https://jadejung15.github.io/SNFX-World/?lang=ko)해 마을과 반려동물, 나만의 방과 꽃밭, 수족관과 카페를 꾸미고 기차 여행을 떠나 보세요. 농장에서 친구들과 작물을 수확하고, 밤에는 천문대에서 나만의 별자리를 만날 수 있어요. 체험용 샘플은 오프라인에서도 열 수 있습니다. GitHub 아이디를 불러올 때만 공개 기록을 조회합니다.

## ♥ Friends’ Square · 친구 광장 · ともだち広場

**One device, one browser, up to four local players.** Open **Friends’ Square → Friends only → Open invite 2**. In the new tab choose **Join invite → Add friend**. Accept in the first tab, then visit from the second. Each numbered link reopens a local profile. Keep the tabs in separate visible windows for simultaneous play. Use arrows, WASD or tap the scene. The host chooses destinations under **Play together**.

**한국어**  같은 브라우저에서 **친구 광장 → 친구만 → 초대 탭 열기 2**를 선택하세요. 새 탭의 **초대 참여 → 친구 신청**을 누르고 첫 탭에서 수락하면 새 탭에서 **마을 방문**을 할 수 있어요. 주인이 **함께 놀기**에서 장소를 정합니다. 별명만 사용해 주세요. 설정에서 모든 로컬 플레이어의 광장 기록을 함께 백업할 수 있어요.

**日本語**  同じブラウザで **ともだち広場 → 友だちのみ → 招待タブを開く 2** を選びます。新しいタブで **招待に参加 → 友だち申請**、最初のタブで承認したら **村を訪問**。村主が行き先を選びます。ニックネームを使ってください。

- The main player opens a read-only snapshot of the normal city, routes, home, decorations, neighbors and museum. Press the same access button to refresh it. Additional players start with a sample village. The original offline game, My World links and backups remain separate.
- The square has 20 shared scenes, paired actions, a star relay and six projects. The moving city uses real saved tiles and the first available route per transport type. Other activities are compact scenes. The square has its own materials and recipes. Gifts never spend regular stock or candy. The local photo board requires permission from everyone pictured. A report hides the post for that player on this device. A downloaded file cannot be recalled.
- Use the hosted page or serve this folder from localhost. [BroadcastChannel](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API) exchanges movement and action signals between tabs in the same storage partition. Browser background throttling can interrupt presence. Reopen the square to reconnect. No internet matchmaking, sign-in, external social server or third-party account link is active.
- [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) commits commands in one transaction. Sequence numbers and receipt status prevent replay and double delivery through the UI. The four players share one trusted browser profile. Anyone with access to it can reopen seats, view data or change local storage. Codes are local identifiers. Avoid personal information in nicknames or district names. Keep the all-player backup private. Restore the text from Settings on a new browser or with a current snapshot. Older snapshots are rejected on a newer ledger. Clearing site data without a backup loses progress.
- `village/social.js` owns game rules, `post-office.js` implements local transport and storage, `picnic.js` draws Canvas and SVG, and `friends.js` connects the UI. Existing saves are read through their public projections and keep their original format.

### Online release options

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) serves the client. For a future server, isolate one authoritative room per [Durable Object](https://developers.cloudflare.com/durable-objects/) and use a separate authoritative transaction ledger with unique gift IDs, idempotent claims and an audit trail. [Free allowances](https://developers.cloudflare.com/durable-objects/platform/pricing/) suit a small prototype. [Workers Paid](https://developers.cloudflare.com/workers/platform/pricing/) starts at USD 5/month plus usage. This requires room lifecycle, reconnect and abuse controls. [Supabase](https://supabase.com/pricing) offers a free tier and Pro from USD 25/month. PostgreSQL makes inventory transactions portable, with [row policies](https://supabase.com/docs/guides/database/postgres/row-level-security), backups and real-time quotas to manage. Recheck prices before deployment. Both require authenticated sessions, server-side inventory, moderation and privacy review. Keep local creative items outside an online economy.

## 🌉 River City · 강변 도시 · 川辺の街

**도시 건설 → 지형 / 건설 / 교통**을 열어 나만의 강변을 만들어 보세요. 기존 마을 동쪽 끝의 도시역이나 지도에서도 들어갈 수 있어요. 6개 구역이 연결된 96 × 60칸 지도입니다. 바깥 마을의 9개 장소와 2.7 생활 공간은 계속 이용할 수 있어요.

- **산책**에서 방향키, WASD, 화면 화살표 또는 갈 곳을 눌러 걸어요. 드래그와 휠, ＋와 −로 둘러보고 ◎로 돌아와요. 전역 지도에서 지역을 골라 이름을 붙이고 건물·주민·정거장을 찾아보세요. 별표는 내 기기에만 남아요.
- **지형**에서 반경과 모양을 고르고 한 획씩 그려요. 물을 채우기 전 기존 길을 지우고, 절벽엔 계단이나 터널을 놓으세요. 건물 입구는 노란 칸이에요. 막힌 통로, 고립된 보행자와 끊어진 노선은 저장 전에 검사해요.
- **건설**에서는 건물 52종, 나무·꽃·정원 소품 100종, 이주한 주민의 집과 개인 정원을 배치해요. 이동·수정에서 대상을 먼저 고른 뒤 방향과 색을 바꾸거나 다른 곳을 누르세요. 보관한 물건은 같은 품목에서 다시 꺼낼 수 있어요.
- **교통**에서 양방향 노선을 골라 탑승하세요. 노선 설계에서 두 지점을 누르면 정류장이 생겨요. 버스는 도로, 자전거는 자전거길이나 도로, 전차는 골목이나 선로, 기차는 철도, 배는 걸을 수 있는 물가, 케이블카는 접근 가능한 두 지점에서 시작해요. 장거리 기차와 섬 여행은 기존 여행 화면으로 이어져요.
- **회관**에서 인구와 생활 지표, 주민 공동 사업, 농장·상점·항구·박물관의 첫 활동 지원금을 확인하세요. 일반 모드에서 첫 구역은 바로 편집할 수 있어요. 시설 한 채 또는 장식 여덟 개 분량을 추가하고 저장하면 다음 구역이 열려요. 미리 보기는 무료예요. 기본 수량을 넘는 건물은 2✦, 장식은 1✦이며 가방에서 자재 한 개를 골라 1✦를 대신할 수 있어요.
- **도시 저장** 전에 실행 취소와 다시 실행을 할 수 있어요. 저장하지 않은 작업은 새로고침하면 사라집니다. **설계도 → 편집 전 복구**는 직전 배치를 복원하며 거래와 해금 기록은 유지해요. 전체 백업은 **마을 공방 → 백업**에서 저장하세요.
- **일반 → 자유**로 전환하면 비용 없이 별도 지도에 지을 수 있어요. 다른 사람의 JSON 설계도는 자유 건설에서만 불러와요. 두 모드 모두 지역별 SVG와 도시 전경 SVG, 낮·야경 PNG를 저장할 수 있어요. **마이 월드 → 공유하기**는 저장한 일반 모드의 지형, 건물, 노선, 정원과 지역 이름을 공개해요. 공개할 수 있는 이름을 쓰세요. 긴 링크는 메신저에서 잘릴 수 있어 설계도 파일도 보관해 주세요.

**English** · Choose **City** and use Walk, Land, Build or Transit. Drag to look around. Tap the map to walk. Select two stops to plan a line. Save city commits a draft. Switch **Normal → Free** for a separate unlimited budget and blueprint imports. **Plans** exports your city and restores the previous layout. Visitors see your saved normal layout and district names in read-only mode.

**日本語** · **街づくり**で川辺へ。地形はドラッグで描き、建物は空き地をタップして配置します。交通では乗り場を二つ選んで路線を引けます。**都市を保存**で確定します。**通常 → 自由**で別の街を無料で作り、設計図を読み込めます。通常の街と地域名は訪問リンクで公開され、訪問者は見学のみです。

### City storage and simulation

The browser keeps a version 28 city record inside the existing local journal. Older journals start with the seed map. The two modes have independent current and previous blueprints. Checksums detect damaged layouts, and the journal can fall back to its last valid backup. Checksums do not authenticate the owner. Conflict checks reject stale city writes. Imports preserve cumulative purchases and consumption.

* `village/city.js` holds terrain, construction, reachability, cost and a bounded run-length codec. Keep the seed and IDs stable for version 28. Add a migration before changing either. Each map allows 900 objects including the seed and 32 two-way connections.
* `village/routes.js` schedules local paths and rides, budgets one new destination per tick and batches distant actors. Residents follow the city simulation while the city is open. The 40 named residents are shared with Neighbors. The 100-actor test uses synthetic IDs.
* `village/avenue.js` draws original pixel art, generates 12 × 12 terrain chunks on demand and keeps up to 20 cached. The complete tile state stays in memory. `village/builder.js` connects local play, UI and file export. No new account or network provider is required.
* The regular share URL carries a compact city snapshot in its fragment. It omits private favorites, balance, inventory, history and creative mode. Existing GitHub lookups remain optional. City rides use the local map and link out to the existing Train and island itineraries.

## 🐾 Neighbors · 이웃 마을 · 住民の村

**주민 → 대화하기 → 편지 쓰기 → 이주 권유** 순서로 첫 이웃을 맞아 보세요. 우체통을 꿈꾸는 여울에게 답장이 오면 강가에 집과 정원을 골라 줄 수 있어요. 주민 수가 2명, 5명, 9명, 14명에 도달할 때마다 숲속, 해변, 언덕, 호숫가 순서로 주택 부지가 열립니다. **동쪽 광장으로**를 누르거나 노을 거리에서 동쪽 길을 따라 걸어 보세요.

* **주민 수첩**에서 여행자를 부르거나 이웃의 집을 구경하세요. 친밀도 ♥8부터 주민마다 다른 꿈의 뒷이야기가 열려요. 방을 꾸미는 이웃에게 의상·가구 디자인을 나누거나 가방 속 음식, 재료, 제작품 한 개를 선물하세요. 이사를 직접 확정할 때만 주민이 떠나며, 다시 초대해도 추억은 남아요.
* **함께하기**에서 장면을 골라 추억을 남기세요. ↗ 버튼으로 직접 출발할 수도 있어요. 산책 중인 주민은 생활과 탐험에 따라오고, 정원·수족관·카페·기차·천문대·농장·방의 동행 버튼으로 함께 활동해요.
* **마을 회관**에서 별사탕으로 공원·도서관·다리·공연장을 완성하고 공공시설끼리 자리를 바꿀 수 있어요. 주택은 주민마다 한 채, 구역마다 여덟 필지이며 빈 부지로 옮길 수 있어요. 지역 단장은 정해진 길에 적용됩니다. 지역별 추가 다리는 공동 다리 완공 후 열려요.
* **장터**에는 직업별 특산품과 오늘의 부탁이 있어요. 첫 입주 보상은 주민당 ✦5, 부탁은 하루 한 번 ✦3입니다. 노점 특산품은 각 노점에서 따로 보관하고 나눌 수 있어요. **관계도**와 **추억**에서 주민 간 우정, 편지 50통, 사진 64장과 최근 소식 24건을 돌아보세요.
* 낮에는 마을을 보고 있는 동안 42초 간격으로 산책·일·모임 등 여섯 일과가 이어져요. 노을에는 물가, 비가 오면 찻집, 밤에는 집을 찾아갑니다. 창을 닫아도 친밀도가 줄어들지 않아요. **주민 → 추억 → 백업 · 복구**에서 저장하세요. 같은 마을의 누적 보상과 소비 기록은 이전 백업으로 되돌리지 않으며, 서로 다른 기기에서 양쪽 모두 진행해 충돌한 기록은 합치지 않습니다.

**Locals → Chat → Write → Invite to move**. Choose a garden and a free plot. Meet 40 neighbors, hear their stories at ♥8, share local produce, walk east to the square and watch friendships grow. Visits share public plots and town improvements. Letters, gifts, balances and bonds stay on your device.

**住民 → 話す → 手紙 → 移住を誘う**。空き地と庭を選びましょう。40人の仲間と出会い、♥8で夢の続きを聞けます。東の広場で暮らしを眺め、屋台や共同建設を楽しんでください。手紙、残高、親密度は端末に残ります。

The local version 27 journal lives under `fair.play.neighbors`. Old saves get an empty journal on read. `neighbors.js` owns transactions, day stamps and the public layout codec. `commons.js` schedules and routes walkers over the shared collision map. `porch.js` draws original pixel sprites, homes and SVG scenes. `parish.js` connects the game and album. No account, network, new external service or API key is needed. Duplicate checks protect normal play and backup imports within the local save. Users control their own device data.

## ⛵ Explore · 탐험 · 探検

**탐험 → 여행 지도**에서 친구와 배를 골라 여섯 섬으로 떠나거나 숲길을 따라 동굴까지 걸어 보세요. 마을 지도에서 달빛 항구와 박물관을 골라도 돼요. 방향키, WASD, 화면 방향 버튼으로 걷고 E로 조사합니다. 지면이나 대상을 누르면 길을 찾아가요. 흰 테두리 안에 들어올 때 채를 휘두르거나 셔터를 눌러 보세요. **편안한 관찰**을 켜면 타이밍에 신경 쓰지 않아도 돼요.

- 생물 120종의 서식지와 출현 조건은 도감에서 확인하세요. 계절, 날씨와 시간은 여행 중에만 따로 바꿀 수 있어요. 항로 보기에서 금빛 별을 찾으면 방문했던 곳이에요. 미니맵의 빨간 점은 현재 위치입니다. 수정 동굴에서는 랜턴이나 횃불을 켜고 바위에 새겨진 문양을 순서대로 눌러 보세요.
- 탐험 가방에서 판매하거나 **SNFX-Museum**의 일곱 전시관에 기증해요. 기증품은 종류당 하나씩, 총 240종입니다. 기존 산책길의 물고기 64종과 광물 20종도 포함해요. 창고와 전시품은 먼저 가방으로 되돌려 주세요.
- 12개 지역의 식재료와 광물에 산책길의 밀이나 나뭇가지를 더하면 음식 12종과 기념품 12종을 만들 수 있어요. 동물과 정령의 사진은 종별 최신 기록을 픽셀 장면으로 재구성해요. 마음에 드는 장면은 **SVG ↓**로 간직하세요.
- 앨범의 **백업 · 복구**에서 이 브라우저의 기록을 저장하세요. 구버전 기록은 불러올 때 탐험 항목이 추가돼요. 방문자는 박물관을 관람할 수 있어요. 탐험에서 공유하는 항목은 기증 종류와 배 색상뿐이에요.

**Explore → Map** opens six islands and six connected forest and cave regions. Walk with the arrow keys or WASD, use E, or tap a destination. Match the stone symbols for hidden trails. Use Relaxed timing for nets, photos and mining. Donate one of each species or find in seven museum wings, or sell from the field bag. Keep your latest portraits as SVGs. Back up local progress in Album. Visitors can view the exhibits without changing their saves.

**探検 → 旅の地図**で六つの島へ出航。森と洞窟の六つの地域も歩いて回れます。矢印キーと E、またはタップで移動と調査ができます。岩の模様を順番に押すと秘密の道が開きます。虫とり、撮影、採掘には「のんびり観察」も使えます。七つの展示室に寄贈するか、探検バッグで売却できます。写真は SVG で、記録はアルバムから保存できます。訪問中は自分の記録を変えずに見学できます。

The offline simulation in `village/voyage.js` and `village/isles.js` has no account or network dependencies. Schema 26 is nested inside the field ledger. Older saves add an empty expedition on load. The same revision check covers a donation, sale or camp recipe and its material costs. Incompatible transaction histories cannot be merged. The visit link contains a 264-bit exhibit mask and boat colors for this feature. The album and inventory remain local. The art in `village/voyage-art.js` is drawn from original pixel primitives shared by the canvas and SVG exporter.

## 🎣 Trails · 산책길 · 散歩道

**산책길**을 열거나 마을 지도에서 단풍숲 강가, 꽃밭 연못, 조개 해변, 수정굴 폭포를 골라 걸어가세요. 친구를 고르고 물을 눌러 낚싯대를 던집니다. **!**가 뜨면 당기고 초록 구간에서 한 번 더 눌러요. ‘편안한 낚시’에서는 시간 제한이 사라져요. 채집은 물건을 누르거나 방향키와 E로 할 수 있어요. 비가 지나간 숲과 밤의 연못에는 특별한 재료가 자라요. 반짝이는 꽃과 보석 뒤에는 샘터도 숨어 있어요.

**주방과 제작대**는 집을 확장하기 전에도 마을 공용으로 쓸 수 있어요. 가방에 넣어 둔 딸기와 밀로 토스트를 만들고, 나뭇가지와 도토리로 소파를 만들어 보세요. 요리와 제작은 재료 두 가지를 고르고 장면이나 동작 버튼을 세 번 누르면 완성됩니다. 수첩에서 도감, 최고 기록, 숙련도, 추억, 친구들의 부탁과 밤이의 편지를 확인하세요. 친구별 특기는 보리의 요리, 나비의 낚시, 모찌의 채집, 두부의 제작입니다.

**散歩道**で行き先と仲間を選びましょう。水面をタップし、！が出たら引き、緑でもう一度。「のんびり」なら時間制限はありません。光る素材をタップして採集し、台所とアトリエで材料を組み合わせます。家を広げる前でも共同設備を使えます。手帳で図鑑、記録、友達のお願いを確認しましょう。

- **Fish and gather** at four waterside trails. Cast on the water, pull at the exclamation mark, then reel inside the green band. Relaxed mode removes the timing challenge. Tap a resource or move with arrows or WASD and press E. Resources grow back. Look for secret springs, bottle letters and rainy-day mushrooms.
- **Cook and craft** in the shared facilities or your own kitchen and studio. Select two ingredients and act on the scene three times. New ranks open recipes. Festival food stays available out of season. The starter bag can make strawberry toast and a sofa. Farm harvests also provide ingredients. Only common, unstarred catches are chosen automatically. You can choose a specific edible catch.
- **Bag and journal** track 64 aquatic species, 80 finds, 100 dishes and 100 projects. Store, gift, display or sell individual items. Filtered sales exclude favorites. Each exhibit reserves a copy until retrieved or replaced. The Aquarium features your catch and the Cafe displays or sells food. Register crafted pieces once, then use the existing home, closet (including dyes) and village editor. Upgrade rods, lures, watering cans, bags, pans and hammers through five tiers.
- A **shared tour** adds only the three exhibit IDs. Visitors can view the scenes and export SVGs. Inventory, best sizes, progress and requests stay local. Use the Backup tab before changing devices. Existing journals keep their original storage keys and gain a version 25 inventory under the version 24 household. A restore keeps a newer compatible inventory and rejects conflicting spending histories. Use one active tab per save. Local checks cannot prevent deliberate save editing.
- The **standalone core** uses stable item IDs from `village/catalog.js`. `village/field.js` takes a local player ledger, revision and action without identity, network or browser APIs. The host supplies the owner and maps activity to receipts. All four pursuits work without GitHub. No new service is connected. `village/wild.js` draws original patterns on the existing SNFX character and room layers for both canvas and SVG.

## 🏡 Sunset Lane · 노을 거리 · 夕暮れ通り

**생활**을 누르거나 지도 동쪽으로 걸어가세요. 이사 선물로 별사탕 12개를 받고, 일거리에서 딸기와 꽃다발, 스콘을 만들어 팔 수 있어요. 집 안에서 바닥을 눌러 걷고 가구를 눌러 쉬어 보세요. 집들이에 초대한 친구와 소파에서 차를 마실 수도 있어요. 생활 레벨은 거래와 생산, 집들이 선물로 성장하며 GitHub 활동 레벨과 따로 표시됩니다.

**暮らし**を選ぶか東へ歩いて、家と5軒のお店を訪ねましょう。引越祝いを受け取り、お仕事で作った品を売って、服と家具を集めよう。家では床をタップして歩き、ソファで友達とお茶を楽しめます。

- Choose **Living** or walk east to find your home and five shops. Claim 12 star candies once. Grow berries, arrange flowers or bake scones under Jobs. Sell each batch once for 5, 4 or 6 candies. Farm harvest, Garden watering and Cafe dessert sharing each offer another daily batch. Activity days follow the device calendar. Purchases, quests and festivals use the same balance.
- **Closet** lets you try on 84 pieces, dye them, dress all four friends and keep four looks each. Each shop rotates three discounted picks daily. Previous seasonal items return in the festival archive. Reach three friendship points for special clothes and invite a friend over for their furniture gift.
- **Home** opens in the living room. Each extra room button shows its one-time expansion cost. Walk with arrow keys, WASD or a tap. Tap a bed, computer, seat or tea table to use it. Arrange any of 100 furniture designs. Choose an item and tap a tile or drag an existing piece, then confirm with Place. Each design has one movable copy across the five rooms. Store, rotate, undo and redo within a decorating session. Paths and exits stay clear.
- **History** shows collections, wishes and transactions. Use Backup to export this village's journal including household data. A shared visit carries public styles, unlocked rooms and furniture positions. The visitor can tour and export art. Balances, transactions, favorite looks and wishes stay local. The home and outfit SVGs capture your current preview. The world postcard shows your saved outfits and cottage.
- **Standalone play** runs with the demo profile. Household rules in `village/play.js` use a version 24 record in the existing per-owner journal. They accept item IDs, dates, friendship points and available candy. They have no browser, identity or network dependency. The shell injects the activity lookup into `WorldBook.start`. A future service can map its account to a separate local owner, characters to stable friend IDs and rewards to unique receipt IDs. No other service is connected. Local saves are validated for consistency but are editable by their owners.
- Art in `goods.js`, `atelier.js` and `interior.js` uses original pixel patterns and the existing SNFX-Pet faces. Canvas and portable SVG share the same artwork.

## 🎆 Town news · 마을 소식 · 村だより

[별꽃 마을 여름밤 산책](https://jadejung15.github.io/SNFX-World/?lang=ko&fair=1202&visit=&town=%EB%B3%84%EA%BD%83+%EB%A7%88%EC%9D%84&preview=42&plan=-5B4y6guEdByBeBW8fZWDgC4FgiO6jyu) · [Play in your own village](https://jadejung15.github.io/SNFX-World/?lang=en)

미니맵 옆 **마을 소식**에서 밤이의 편지를 읽고 친구를 축제에 초대해 보세요. 달력에서 놓친 축제를 다시 열 수 있어요. 보물상자를 찾으면 **퀘스트 보상 4알과 행사 보상 3알**을 받아요. 별사탕으로 의상과 계절 장식을 사거나 친구에게 간식을 선물할 수 있어요. 풍경에서 계절을 직접 골랐다면 달력의 **달력에 맞추기**로 자동 전환할 수 있어요.

ミニマップのそばの**村だより**からお祭りへ。暦から過去のお祭りも楽しめます。こんぺいとうで季節の飾りや衣装を選び、仲間におやつを贈れます。お休みしても連続記録や報酬を失うことはありません。

- **Today** offers four quests without an account. Tap a quest to find its activity. Watering flowers in Garden is always available as a substitute for the second slot. A public account adds a fifth task when its latest indexed commit is dated today. Use My World → Refresh to check for updates. There are no streaks, paid items or missed-day penalties.
- **Calendar** uses local dates. Cherry blossoms run March–May, fireworks June–August, harvest September–November and snow December–February. January 1–7 welcomes the new year. An optional birthday overrides the date using only month and day. Scenery keeps a manual season until you choose Use calendar season. Replaying a festival changes today's theme. Party rewards and invitation bonuses are each capped once per date. Stamps for all six festivals can be collected at any time.
- **Events** change by day. Tap a sparkling encounter, approach and press E, or take the route in Town news. Visit after rain or on a clear night. A hidden chest pays 3 event candy and 4 quest candy. The album holds dated keepsakes and ten encounters.
- **Shop** rotates ten decorations, one outfit and a treat per season. Bring back any season to shop. Each friend can receive a special treat once daily. Check the ledger for earnings, treats and purchases.
- **Privacy** — Save files contain the optional birthday and the local ledger. Keep them private. Share links carry the visible festival, time, weather and outfit. They omit the birthday field, candy and activity log. The chosen birthday party can also be a replay.

## 💌 Village studio · 마을 공방 · 村の工房

[Visit a decorated demo village](https://jadejung15.github.io/SNFX-World/?lang=ko&visit=&town=%EB%B3%84%EA%BD%83+%EB%A7%88%EC%9D%84&preview=42&plan=25B4A6gu07By38BWv9ZW4AC4TAiOhDyu) · [Open your own studio](https://jadejung15.github.io/SNFX-World/?lang=en)

마을 공방에서 장식을 골라 민트색 칸에 놓아 보세요. 친구 탭에서 선물을 건네고 함께 걸으면 밤이가 편지를 배달합니다. 체험과 GitHub 계정의 기록은 따로 보관합니다.

村の工房で飾りを選び、緑のマスに置きましょう。仲間とお散歩したりプレゼントを贈ったりすると、バムが手紙を届けます。体験とGitHubの記録は別々です。

- **Decor** offers 100 collectibles, including 40 at the festival shop. Ten are ready to place. Your best village XP unlocks another 46, including all nine destination themes. Each friend's statue unlocks at eight hearts. A new high score or friendship level grants a unique piece only once.
- **Place** a preview on a mint square with a tap, click or drag. Drag toward an edge to scroll, or pan the map without a selection. Rotate with Turn or R. Tap an existing object to move or store it. Placement, storage, undo and redo save immediately. Selecting Done with a valid preview also places it. Gold marks show your decorations on the map.
- **Friends** can greet, talk and walk with you. To take your current character for a walk, switch to another playable friend first. Bring flowers from Garden, cookies or cake from Cafe and harvested produce from Farm. Join a friend at Aquarium, Train, Sky or Room. Use the companion row below the scene when entering from the village.
- **Memories and mail** stay with each friend. Each of ten activities awards hearts once per friend per local day. Walk together for about 85 game pixels to earn the walk memory. Friendship never decays. Bori loves strawberry cake, Nabi loves flowers, Mochi loves carrots and Dubu loves cookies. Check Bam’s mailbox at levels 2 through 5.
- **Backup** exports a local JSON file for the current profile or demo. Import checks the owner, coordinates and rewards before asking to replace the layout. Friendship progress, best XP and daily stamps merge by maximum. 2.3 reads existing 2.2 journals. Festival entries merge by date and activity. Owned items merge by item ID. Conflicting imports that would overdraw the balance are rejected. Earlier movement preferences, GitHub cache and Farm care stay separate. The previous journal is kept for automatic recovery under `snfx-world:2.2:`. Store your export offline before clearing browser data.

## Explore the village

Start by the fountain without signing in. Choose Bori, Nabi, Mochi or Dubu in the top left. The other three friends wander nearby. Say hello, cross the river or follow the path south to see the train.

| Action | How to play |
| --- | --- |
| Walk | Arrow keys, WASD, the touch joystick or a click/tap on the ground |
| Run | Hold Shift or toggle Run |
| Visit | Click a building or choose a destination on the map to walk to its door. Use the on-screen Enter button, E or Space to go inside. Use the World link to return. |
| Greet a friend | Select a friend in the village, then use Say hello, E or Space |
| Find a place | Open the minimap or press M. The red dot marks your position. Travel opens the original nine cards for instant access. |
| Change the scene | Scenery offers four seasons, three times of day and three weather options. Settings includes language and separate controls for the original music and sound effects. |

**한국어** · 왼쪽 위에서 친구를 고르고 방향키나 WASD, 조이스틱으로 이동하세요. 건물이나 지도 속 장소를 누르면 입구까지 걸어가요. 입장과 인사는 E 또는 스페이스, 달리기는 Shift, 지도는 M입니다. **바로 가기**에서 기존 체험을 바로 열 수 있어요.

**日本語** · 左上で仲間を選び、矢印キーや WASD、スティックで散歩しよう。建物や地図の行き先を押すと入口まで歩きます。入場とあいさつは E またはスペース、ダッシュは Shift、地図は M です。**移動** から各体験を直接開けます。

The game remembers your character, position and preferences in this browser under `snfx-world:v2`. A tab keeps a separate return point during visits. Blocking storage can prevent restoration. Existing scene saves and README exports are independent. Music starts after interaction when enabled. GitHub activity is optional.

## 🌱 My World · 마이 월드 · マイワールド

Select the sprout above the square. Try growing a demo village from the first seed, or enter a GitHub username once to use public activity in all nine destinations. Give your village a name and visit the collection to walk to any building. The demo has its own counter and never contributes to GitHub progress.

- Each public commit found by GitHub search adds 1 XP. Each public repository adds 3 XP and each star received adds 2 XP. A player can reach all ten decoration tiers with commits alone. Bam delivers the daily post even at level 1 in your own village. Stars also have their own optional achievement.
- Counts reflect the last successful lookup. GitHub indexing can lag and public activity can go down. Stars cover up to 500 recently pushed public repositories owned by the account. Sky uses the first 100. Profile and Train skip forks and archived projects among those 100.
- One read normally takes three unauthenticated API calls. Additional repository pages and a single retry for incomplete commit searches can add calls. Returning within 15 minutes reuses the local snapshot. Use Refresh for an immediate update. When a request fails, the last valid snapshot stays available.
- Owner snapshots and a recovery copy use `snfx-world:2.1:home:` in local storage. A visitor link carries language, village name, a compact read-only layout and either a public login or demo count. Recreate the link after editing. No letters, daily stamps or friendship totals are embedded in the link. Visits use separate tab storage and leave local walk and Farm saves alone. Sharing a link does not synchronize private preferences.
- The Share tab exports a self-contained `snfx-world.svg` with all nine places, four friends, the festival display, friendship hearts and placed keepsakes arranged for the postcard. Commit it next to your profile README and paste the supplied Markdown. Download a new postcard to reflect later growth. The linked village fetches public activity when visited.

## 🍓 Pick a place

| [SNFX-Profile](https://jadejung15.github.io/SNFX-World/profile/) | [SNFX-Pet](https://jadejung15.github.io/SNFX-World/pet/) |
| --- | --- |
| [![A little house](art/profile.svg)](https://jadejung15.github.io/SNFX-World/profile/) | [![Nabi's picnic](art/pet.svg)](https://jadejung15.github.io/SNFX-World/pet/) |
| 🏡 Build a village from public repositories. | 🐾 Raise a pet with public commits. |
| **[SNFX-Room](https://jadejung15.github.io/SNFX-World/room/)** · Preview | **[SNFX-Garden](https://jadejung15.github.io/SNFX-World/garden/)** |
| [![Bori's desk at night](art/room.svg)](https://jadejung15.github.io/SNFX-World/room/) | [![Four pals visiting a full flower garden](art/garden.svg)](https://jadejung15.github.io/SNFX-World/garden/) |
| 🛏️ Decorate a room and spin a record. | 🌷 Grow a flower with every public commit. |

Both [Profile](https://jadejung15.github.io/SNFX-World/profile/) and [Pet](https://jadejung15.github.io/SNFX-World/pet/) are part of SNFX World.

## 🌾 [SNFX-Farm](https://jadejung15.github.io/SNFX-World/farm/)

[![Bori waters a spring field while Nabi feeds the chicks, Mochi pulls carrots and Dubu packs the harvest for the café](art/farm.svg)](https://jadejung15.github.io/SNFX-World/farm/)

[한국어](https://jadejung15.github.io/SNFX-World/farm/?lang=ko) · [English](https://jadejung15.github.io/SNFX-World/farm/?lang=en) · [日本語](https://jadejung15.github.io/SNFX-World/farm/?lang=ja)

공개 커밋 하나에 씨앗 한 알을 심어요. 세 번 더 커밋하면 수확할 수 있고, 물을 주면 한 단계 빨리 자라요. 동물에게 먹이를 주고 사계절의 농장을 README에 담아 보세요.

公開コミットごとに種をまき、さらに3回のコミットで収穫できます。水やりで一段階成長します。動物にえさをあげて、好きな季節の農園を README に飾ろう。

1. Start the demo at zero or load a GitHub username. Every indexed public commit plants one seed, cycling through strawberries, carrots, tomatoes, corn, potatoes and pumpkins. After three more commits it is ripe. **Water** advances growth one stage for the current commit. **Harvest** picks the oldest ripe crop. When the 36 plots fill up, replanting a plot automatically collects its previous crop.
2. Collect 19 journal entries. Hens, cows and sheep produce an egg, milk and wool on arrival and every six commits after that. **Feed** adds one extra of each available product. Water and feed once per commit. The weather changes the scenery. It leaves your crop schedule intact.
3. On a loaded account, care progress is stored locally in this browser under the public username. The demo has separate, temporary progress. Refresh after GitHub search indexes new public commits. No token or private data is required. The editor never writes to GitHub.

| Public commits | 0 | 3 | 4 | 8 | 9 | 12 | 14 | 18 | 24 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| New arrivals | Chick | Hen | Barn | Cow | Orchard | Duck pond | Sheep | Greenhouse | Windmill |

Choose a season, time of day and weather. Save the SVG beside your profile README and include this line.

```md
![SNFX-Farm](./snfx-farm.svg)
```

The SVG is a snapshot. Export again to include new chores, or extract your personalized ZIP and run `node update.cjs` with Node.js 20+ to refresh the adjacent SVG with new public commits. The updater contains your public username, care progress at export and scene settings. Review the image and commit it yourself. The demo ZIP omits the updater.

## 🌠 [SNFX-Sky](https://jadejung15.github.io/SNFX-World/sky/)

[![Bori, Nabi, Mochi and Dubu watch four animal constellations rise over the village](art/sky.svg)](https://jadejung15.github.io/SNFX-World/sky/)

[한국어](https://jadejung15.github.io/SNFX-World/sky/?lang=ko) · [English](https://jadejung15.github.io/SNFX-World/sky/?lang=en) · [日本語](https://jadejung15.github.io/SNFX-World/sky/?lang=ja)

공개 커밋으로 별을 모으고, 하늘의 별자리를 눌러 연결된 저장소를 확인하세요. 스타가 없어도 천체 도감을 모두 채울 수 있어요.

公開コミットで星を集めよう。星座をタップすると、対応するリポジトリがわかります。スターがなくても天体図鑑を完成できます。

1. Try the demo from zero or load a GitHub username. Each indexed public commit adds a star. The latest 96 shine against a fixed field of stardust. GitHub search can lag, so refresh after a new commit appears there.
2. Tap a constellation for the repository name, stars, language, description and GitHub link. The observatory maps up to 100 recently pushed public repositories owned by the account, four per sky. A short page repeats its repositories to fill the sky. The star total counts each just once. A refresh may reorder the skies.
3. GitHub stars brighten individual constellations. All nine discoveries are possible with zero stars, even without any public repositories. Choose sunset, a starry night, the Milky Way or the aurora.

| Public commits | 0 | 1 | 3 | 4 | 7 | 9 | 12 | 16 | 25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Discovery | Crescent | Fox | Meteors | Cat | Ringed planet | Rabbit | Comet | Puppy | Wish star |

Save the SVG next to your profile README and add this line.

```md
![SNFX-Sky](./snfx-sky.svg)
```

The SVG is a snapshot. Repository details are interactive in the observatory. To refresh the picture, export again or extract the personalized ZIP and run `node update.cjs` with Node.js 20+. It includes your public username and updates the adjacent SVG with the chosen sky, page and motion setting. Review the image and commit it yourself. The demo ZIP omits the updater.

## 🚂 [SNFX-Train](https://jadejung15.github.io/SNFX-World/train/)

[![Bori drives a little red train through the cherry blossoms with Nabi, Mochi and Dubu](art/train.svg)](https://jadejung15.github.io/SNFX-World/train/)

[한국어](https://jadejung15.github.io/SNFX-World/train/?lang=ko) · [English](https://jadejung15.github.io/SNFX-World/train/?lang=en) · [日本語](https://jadejung15.github.io/SNFX-World/train/?lang=ja)

1. Try **Start at 0 → Ride 10 km** or load your GitHub username. Each public commit found by GitHub search adds 10 km. Use **Refresh** after committing. Search indexing can lag and totals can change.
2. The train cycles through up to six public repository names from your 100 most recently pushed repositories, excluding forks and archives. The names are reassigned on refresh. They need not match the repository of a particular commit. Without an eligible repository the train uses the destination name.
3. Collect all nine stamps and souvenirs. Tap a stamp to revisit your first arrival, or use the arrows to travel one commit at a time. After 340 km the train loops through all nine destinations, one per commit.

| Distance | Destination | Souvenir |
| --- | --- | --- |
| 10 km | Meadow | Four-leaf clover |
| 30 km | [Garden](https://jadejung15.github.io/SNFX-World/garden/) | Strawberry |
| 50 km | Cherry blossom village | Flower charm |
| 80 km | Seaside | Pearl shell |
| 120 km | [Aquarium](https://jadejung15.github.io/SNFX-World/aquarium/) | Fish pin |
| 160 km | Maple woods | Maple leaf |
| 210 km | [Cafe](https://jadejung15.github.io/SNFX-World/cafe/) | Heart mug |
| 270 km | Snow peak | Snowflake |
| 340 km | Starlight city | Wishing star |

Choose **Add to README** to capture the station on screen. Save the SVG next to your README and insert this line.

```md
![SNFX-Train](./snfx-train.svg)
```

For a newer picture, export again or extract the personalized ZIP and run `node update.cjs` with Node.js 20+. The updater includes your public username. It refreshes the adjacent SVG at the latest station and keeps your train color, lighting and motion setting. Review and commit it yourself. The demo ZIP omits the updater.

**한국어** · **출발역으로 → 10km 출발**로 체험하거나 GitHub 아이디를 불러오세요. 공개 커밋마다 10km씩 달리고 최근 공개 저장소 이름을 최대 6개까지 역명으로 사용해요. 스탬프를 누르면 첫 방문 거리로 돌아가요. 정원과 수족관, 카페에서는 해당 장소에 놀러 갈 수 있어요. 새 커밋은 **다시 불러오기**로 확인한 뒤 README의 SVG를 교체하세요.

**日本語** · **始発駅へ → 10km進む** で体験するか、GitHub ユーザー名を読み込んでください。公開コミットごとに10km進み、最近の公開リポジトリ名を最大6件まで駅名に使います。スタンプで初回の訪問地点に戻れます。庭、水族館、カフェにも遊びに行けます。コミット後は再読み込みして README の SVG を入れ替えてください。

## ☕ [SNFX-Cafe](https://jadejung15.github.io/SNFX-World/cafe/)

[![Bori and Nabi prepare drinks while Mochi and Dubu serve sweets](art/cafe.svg)](https://jadejung15.github.io/SNFX-World/cafe/)

[한국어](https://jadejung15.github.io/SNFX-World/cafe/?lang=ko) · [English](https://jadejung15.github.io/SNFX-World/cafe/?lang=en) · [日本語](https://jadejung15.github.io/SNFX-World/cafe/?lang=ja)

1. Choose **Start at 0 → Invite a guest**, or load your GitHub username. Each indexed public commit brings one guest. The latest three sit at the tables. Use **Refresh** after committing. GitHub search can lag and the total can change if commits stop appearing in public search.
2. Discover 12 recipes from coffee to parfait. Pick a recipe to see its ingredients and instructions. **Serve** gives it to the newest guest at the middle table. Decorations arrive at 1, 3, 5, 10, 20 and 30 visits.
3. Pick daylight, sunset or night and choose **Add to README**. Place the SVG beside your README and insert the line below.

```md
![SNFX-Cafe](./snfx-cafe.svg)
```

The SVG captures the current scene, including the dish you served. Download it again to refresh it, or extract your personalized ZIP and run `node update.cjs` with Node.js 20+. The updater contains your public username and refreshes only the adjacent SVG with the latest guests and their original orders. Review and commit the updated image yourself. Demo ZIPs omit the updater.

**한국어** · **0명부터 → 손님 초대**로 시작하거나 GitHub 아이디를 불러오세요. 공개 커밋마다 손님 한 명이 찾아와요. 도감에서 레시피를 골라 **대접하기**를 누르면 가운데 손님이 맛을 봐요. 새 커밋을 반영하려면 **다시 불러오기**로 갱신한 뒤 README의 SVG를 교체하세요.

**日本語** · **0人から → 一人呼ぶ** で体験するか、GitHub ユーザー名を読み込んでください。公開コミットごとにお客さんが一人増えます。図鑑でレシピを選び、真ん中のお客さんにごちそうしましょう。コミット後は再読み込みして README の SVG を入れ替えてください。

## 🐠 [SNFX-Aquarium](https://jadejung15.github.io/SNFX-World/aquarium/)

[![Nabi dives among tropical fish above a coral reef](art/aquarium.svg)](https://jadejung15.github.io/SNFX-World/aquarium/)

[한국어](https://jadejung15.github.io/SNFX-World/aquarium/?lang=ko) · [English](https://jadejung15.github.io/SNFX-World/aquarium/?lang=en) · [日本語](https://jadejung15.github.io/SNFX-World/aquarium/?lang=ja)

1. Try **Start at 0 → Invite a fish** or load your GitHub username. Each indexed public commit adds one fish. Use **Refresh** after committing. Search indexing can lag and totals can change if commits stop appearing in public search.
2. The first tank shows the latest 12 arrivals. Use the arrows to see earlier fish. Pick a diving buddy, feed the fish or find one of eight species in the guide.
3. Choose **Add to README** to save the current tank. Put the SVG next to your README and paste this line.

```md
![SNFX-Aquarium](./snfx-aquarium.svg)
```

The SVG is a snapshot. Download it again or extract the personalized ZIP and run `node update.cjs` with Node.js 20+. The updater includes your public username and refreshes only the adjacent aquarium SVG with the latest tank. Review and commit the new image yourself. The demo ZIP omits the updater.

**한국어** · **0마리부터 → 한 마리 초대**로 체험하거나 GitHub 아이디를 불러오세요. 공개 커밋마다 한 마리씩 찾아와요. 수조마다 최대 12마리씩 헤엄치고, 화살표로 먼저 온 물고기도 볼 수 있어요. 새 커밋은 **다시 불러오기**로 확인하고 README의 SVG를 교체하세요.

**日本語** · **0匹から → 一匹呼ぶ** で体験するか、GitHub ユーザー名を読み込んでください。公開コミットごとに一匹増えます。水槽には最大12匹ずつ、先に来た魚も矢印で見られます。コミット後は再読み込みして README の SVG を入れ替えてください。

## 🌷 Garden

[한국어](https://jadejung15.github.io/SNFX-World/garden/?lang=ko) · [English](https://jadejung15.github.io/SNFX-World/garden/?lang=en) · [日本語](https://jadejung15.github.io/SNFX-World/garden/?lang=ja)

1. In the demo, choose **Start at 0** and **Grow a bloom**. Bori, Nabi, Mochi and Dubu arrive at 1, 5, 10 and 20 flowers. Tap a pal to say hello.
2. Load your GitHub username. Each indexed public commit adds a flower. The beds show the latest 24 blooms, with each new one replacing the oldest. Use **Refresh garden** after committing. Search indexing can lag, and this count can differ from the contribution graph.
3. Pick your colors and scenery, then select **Add to README**. Put the SVG next to your README and paste the line below.

```md
![SNFX-Garden](./snfx-garden.svg)
```

The SVG is a snapshot. Download it again to refresh it, or extract the personalized ZIP and run `node update.cjs` with Node.js 20+. The updater contains your public username and replaces only the neighboring `snfx-garden.svg`. Review and commit the updated image yourself. The demo ZIP omits the updater.

**한국어** · 체험 정원에서 **씨앗부터 → 한 송이 피우기**를 눌러 보세요. 아이디를 불러오면 공개 커밋 한 개마다 꽃 한 송이가 피고, 꽃밭에는 최근 24송이가 남아요. 새 커밋은 **다시 불러오기**로 확인하세요. README에는 새 SVG를 교체해 올려 주세요.

**日本語** · お試しの庭で **種から → 一輪咲かせる** を押してみよう。ユーザー名を読み込むと公開コミットごとに一輪咲き、最近の24輪が花壇に残ります。コミット後は再読み込みして README の SVG を入れ替えてください。

## 🎧 Room

1. [Open Room](https://jadejung15.github.io/SNFX-World/room/) and pick a friend, an activity, a color and the weather. Live time follows your device. Rain and snow are manual choices.
2. Try the sample room or load a GitHub username. The six decorations appear at 1, 5, 10, 20, 30 and 50 indexed public commits. No account token or private repository access is required.
3. Select **Add to README**, save the SVG and place it next to your README. The ZIP includes the same SVG and a Markdown snippet.

```md
![SNFX-Room](./snfx-room.svg)
```

The export preserves the scene at download time. CSS motion remains available where supported. Audio is generated in the editor after you press Play. Get a fresh export to update the time or your commit count. The editor never writes to GitHub.

## Development

The village uses plain Canvas 2D and Web Audio. `village/town.js` owns the walkable map, routing and save validation. `world.js` connects inputs, visits and translations. `village/paint.js` draws scenery in depth order and `village/sound.js` schedules the music. `village/growth.js` checks public data, handles storage and computes progress. `village/book.js` controls the collection and sharing screens. `village/postcard.js` renders the SVG. `village/tiles.js` supplies the pixel art for the game and the SVG. `village/life.js` validates placements, rewards and backups. `village/studio.js` handles editing and friend interactions. `village/outing.js` connects destination scenes. Decorations use stable place keys and leave collision geometry unchanged.

`village/fair.js` contains the calendar and economy. It runs without a DOM, network or account SDK. `village/growth.js` translates a snapshot into `{connected, workAt}` for the optional work quest. `village/festival.js` connects the journal, clock, daily routines and controls. `village/parade.js` draws costumes, stalls, weather events and festival effects. Local receipts protect against repeated claims on reload. This browser game does not authenticate edited saves or the device clock.

Run `node --test test.cjs profile/test.cjs pet/test.cjs garden/test.cjs aquarium/test.cjs cafe/test.cjs train/test.cjs sky/test.cjs farm/test.cjs village/test.cjs village/growth.test.cjs village/life.test.cjs village/fair.test.cjs village/play.test.cjs village/field.test.cjs village/voyage.test.cjs village/neighbors.test.cjs village/city.test.cjs village/social.test.cjs` with Node 20 or newer from this directory. Rebuild the illustrations with `node build-art.cjs`. No build is required to open the editors. Keep the folders together so Farm, Sky, Train, Cafe, Aquarium, Garden and Room can share editor styles and Pet’s characters, ZIP writer and font.

[MIT](./LICENSE) · JadeJung15 · [Galmuri license](./pet/OFL.txt) · [Jua license](./pet/Jua-OFL.txt)
