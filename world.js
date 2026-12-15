'use strict';
const places = [
  [
    'Profile',
    '저장소마다 작은 집을 지어 내 마을을 만들어요.',
    'Turn public repositories into a little village.',
    '公開リポジトリを小さな村に。',
  ],
  [
    'Pet',
    '커밋으로 자라는 친구에게 딸기를 주세요.',
    'Feed a strawberry to a pal who grows with commits.',
    'コミットで育つ仲間にいちごをあげよう。',
  ],
  [
    'Room',
    '창밖에 눈을 내리고 보리와 음악을 들어요.',
    'Let it snow outside and spin a record with Bori.',
    '窓の外に雪を降らせて、ボリと音楽を聴こう。',
  ],
  [
    'Garden',
    '커밋으로 꽃을 피우고 놀러 온 친구들을 만나요.',
    'Grow a flower per commit and meet visiting pals.',
    'コミットで花を咲かせ、遊びに来た仲間に会おう。',
  ],
  [
    'Aquarium',
    '커밋마다 찾아온 물고기에게 먹이를 주세요.',
    'A new fish swims in with every commit.',
    'コミットごとにやって来る魚にえさをあげよう。',
  ],
  [
    'Cafe',
    '커밋마다 손님을 맞고 새 레시피를 모아요.',
    'Welcome a guest per commit and collect recipes.',
    'コミットでお客さんを迎え、レシピを集めよう。',
  ],
  [
    'Train',
    '보리와 저장소 역을 여행하며 스탬프를 모아요.',
    'Ride with Bori and collect a stamp at each stop.',
    'ボリとリポジトリの駅を巡り、スタンプを集めよう。',
  ],
  [
    'Sky',
    '천문대에서 내 저장소의 별자리를 찾아요.',
    'Find your repositories in the night sky.',
    '天文台でリポジトリの星座を探そう。',
  ],
  ['Farm', '개발 기록으로 가꾸는 작은 농장', 'A farm that grows as you code', '開発の記録で育つ農場'],
];
const labels = {
  ko: {
    intro: 'GitHub 프로필에 담을 작은 픽셀 세상. 오늘은 어디에서 놀까요?',
    go: '놀러 가기',
    soon: '만들고 있어요',
    open: '입장하기 ↗',
    peek: '미리보기 ↗',
    wip: '개발 중',
    end: '마음에 드는 풍경을 README에 담아 보세요.',
  },
  en: {
    intro: 'A tiny pixel world for your GitHub profile. Where shall we go today?',
    go: 'Pick a place',
    soon: 'Under construction',
    open: 'Enter ↗',
    peek: 'Preview ↗',
    wip: 'In development',
    end: 'Take a little scene home to your README.',
  },
  ja: {
    intro: 'GitHub プロフィールに飾れる小さなドット絵の世界。今日はどこで遊ぶ？',
    go: '遊びに行く',
    soon: 'ただいま制作中',
    open: '入る ↗',
    peek: 'プレビュー ↗',
    wip: '開発中',
    end: '好きな景色を README に飾ろう。',
  },
};
const $ = (id) => document.getElementById(id);
const requested = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
$('heart').innerHTML = Pet.heart;
$('berry').innerHTML = Pet.berry;
function render(lang) {
  const t = labels[lang],
    index = ['ko', 'en', 'ja'].indexOf(lang) + 1;
  document.documentElement.lang = lang;
  $('lang').value = lang;
  document.querySelectorAll('[data-i]').forEach((el) => (el.textContent = t[el.dataset.i]));
  for (const key of ['active', 'future']) $(key).replaceChildren();
  places.forEach((spec) => {
    const key = spec[0].toLowerCase(),
      active = ['profile', 'pet', 'room', 'garden', 'aquarium', 'cafe', 'train', 'sky'].includes(key),
      status = key === 'room' ? 'peek' : active ? 'open' : 'wip';
    const el = document.createElement(active ? 'a' : 'article');
    if (active) el.href = key + '/index.html?lang=' + lang;
    el.className = active ? 'destination' : 'future';
    el.innerHTML =
      '<img src="art/' +
      key +
      '.svg' +
      (key === 'garden' ? '?v=77184b3' : ['aquarium', 'cafe', 'train', 'sky'].includes(key) ? '?v=' + key : '') +
      '" alt=""><div class="placeBody"><div class="line"><h3>SNFX-' +
      spec[0] +
      '</h3><span class="tag ' +
      status +
      '">' +
      t[status] +
      '</span></div><p>' +
      spec[index] +
      '</p></div>';
    if (active) el.lastChild.className = 'place';
    $(active ? 'active' : 'future').append(el);
  });
}
$('lang').onchange = (e) => render(e.target.value);
render(Object.hasOwn(labels, requested) ? requested : 'en');
