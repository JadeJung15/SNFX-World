# 🦊 SNFX-Pet

Pick a pixel pal for your GitHub profile. They eat strawberries after a commit and curl up under a blanket when you take a break.

**[Play with a pet](https://jadejung15.github.io/SNFX-World/pet/)** · [Source ZIP](https://github.com/JadeJung15/SNFX-World/archive/refs/heads/main.zip) · [SNFX-Profile](https://github.com/JadeJung15/SNFX-World/tree/main/profile) · [MIT](./LICENSE)

<p align="center">
  <a href="https://jadejung15.github.io/SNFX-World/pet/"><img src="./example.svg" width="820" alt="Bori eating a strawberry on a cherry-blossom picnic at level 3. Illustration with sample data."></a>
</p>

<p align="center">
  <a href="https://jadejung15.github.io/SNFX-World/pet/?pet=fox"><img src="assets/fox.svg" height="38" alt="Bori the fox"></a>&nbsp;&nbsp;&nbsp;
  <a href="https://jadejung15.github.io/SNFX-World/pet/?pet=cat"><img src="assets/cat.svg" height="38" alt="Nabi the cat"></a>&nbsp;&nbsp;&nbsp;
  <a href="https://jadejung15.github.io/SNFX-World/pet/?pet=rabbit"><img src="assets/rabbit.svg" height="38" alt="Mochi the rabbit"></a>&nbsp;&nbsp;&nbsp;
  <a href="https://jadejung15.github.io/SNFX-World/pet/?pet=puppy"><img src="assets/puppy.svg" height="38" alt="Dubu the puppy"></a>
</p>

<p align="center">Click a face to meet Bori, Nabi, Mochi or Dubu. 🐾</p>

**English · 한국어 · 日本語**

## Give your pet a home

1. [Open the meadow](https://jadejung15.github.io/SNFX-World/pet/) or extract the SNFX World source ZIP and open `pet/index.html` locally. The demo uses a sample total of 19 commits. Choose a pet, offer a berry or tuck your friend in.
2. Load your GitHub username. Choose a scarf and tap the name to change it. Each friend keeps its own nickname until you reset or reload. Select **Add to README** to get an SVG or a ZIP.
3. Put `snfx-pet.svg` next to your repository's root `README.md`. Check for a file with the same name first. Paste the following line into your README.

```md
![SNFX-Pet](./snfx-pet.svg)
```

**한국어** · [체험 페이지](https://jadejung15.github.io/SNFX-World/pet/)를 열어 보세요. 여우 보리, 고양이 나비, 토끼 모찌, 강아지 두부 중 한 친구를 골라 주세요. GitHub 아이디를 불러온 뒤 이름과 목도리를 바꿀 수 있어요. **README에 데려가기**에서 SVG를 내려받아 저장소 최상위에 넣고 위 한 줄을 README에 추가하세요.

**日本語** · [体験ページ](https://jadejung15.github.io/SNFX-World/pet/)を開き、GitHub のユーザー名を読み込みます。キツネ、ネコ、ウサギ、イヌから好きな子を選び、名前とマフラーを決めて **README に追加** を押してください。SVG をリポジトリ直下に置き、上の一行を README に追加します。

## 🌸 SNFX-Profile + SNFX-Pet

Load a username, pick a season and a scarf, then choose **Add to README → Profile set → ZIP**. The set combines a 1200 × 474 banner and up to six clickable houses. The level and XP belong to your pet. The repository and star counts describe your public projects.

Extract the ZIP, place its `snfx/` directory at your repository root and paste `snippet.md` into your README. Check for existing files before copying. To refresh the set, load your username again and replace both the images and snippet. Remove stale links if a project becomes private. The separate **Pet only** ZIP has its own updater.

**한국어** · 아이디를 불러오고 계절과 목도리를 고른 뒤 **README에 데려가기 → 프로필 세트 → ZIP**을 선택하세요. 저장소 최상위에 `snfx/` 폴더를 올리고 `snippet.md`의 내용을 README에 넣으면 각 집이 공개 저장소로 연결돼요.

**日本語** · ユーザー名を読み込み、季節とマフラーを選んで **README に追加 → プロフィールセット → ZIP** を押します。`snfx/` をリポジトリ直下に置き、`snippet.md` の内容を README に追加します。

The set uses the first 100 repositories returned by GitHub in most recently pushed order, excluding forks, archived and non-public entries. The portable HTML may include this saved public summary and up to six repository names. The app and the portable updater never publish changes.

## A day in the meadow

| Time since the latest public commit | Your pet |
| --- | --- |
| Under 24 hours | 🍓 Chews a strawberry |
| 24 to under 48 hours | 🌸 Explores the meadow |
| 48 hours or more, or no commits yet | 🌙 Naps under a blanket |

One indexed public commit gives 1 XP. The first four level-ups happen at 5, 15, 30 and 50 XP. A flower appears at level 3 and changes color at level 5. Time off never subtracts XP. The count can change if the underlying GitHub results change. Play buttons briefly change the scene. The saved pose always follows commit activity.

## Refresh your pet

The SVG is animated where supported. The activity data is a **snapshot**. To update it, load your username again and replace the SVG. You can also extract a personalized ZIP, review its `update.cjs` and run the command below with Node.js 20 or later. The demo ZIP omits the updater.

```sh
node update.cjs
```

The updater reads public data and replaces only the sibling `snfx-pet.svg`. Review the result and commit the SVG yourself. No scheduled job or repository write access is needed.

If a browser cannot load the search results, run the following from the `pet/` directory, replacing `USERNAME` with the login. Open the resulting `SNFX-Pet-USERNAME.html` in a browser. This portable file includes the username, count, latest commit time, snapshot time and local assets. Use a new filename to save another edition.

```sh
node snapshot.cjs USERNAME
node snapshot.cjs USERNAME my-new-pet.html
```

한국어 · 브라우저에서 조회가 안 되면 소스 폴더에서 `node snapshot.cjs 내아이디`를 실행하고 만들어진 HTML을 여세요. README에 올린 SVG는 저장 당시 모습이에요. 최신 상태는 ZIP 안의 `node update.cjs`로 다시 만들 수 있어요.

## Data and development

The editor and command-line tools ask GitHub for [public commits by author](https://docs.github.com/en/search-github/searching-on-github/searching-commits). They use the search total and most recent author date, excluding future dates. A separate public user lookup checks empty results. Search looks at default branches. Indexing delays, rate limits and changes to repository visibility can affect results. This count can differ from the profile contribution graph.

No tokens, account passwords, trackers or third-party font requests. The browser sends the entered login to GitHub on load. Saved image content includes the pet name and public count. The personalized updater also contains the GitHub login.

From `pet/`, run the offline tests with `node --test test.cjs`. The editor and updater share `pet.js`. The ZIP writer, seasonal landscape, palettes and village sprites are adapted from SNFX-Profile (b7300f8). The artwork is drawn with SVG and animated with CSS. Source and original artwork are licensed under [MIT](./LICENSE). [Jua](https://fonts.google.com/specimen/Jua) and [Galmuri11 Bold](https://github.com/quiple/galmuri) are distributed with their respective [Jua](./Jua-OFL.txt) and [Galmuri](./OFL.txt) font licenses.
