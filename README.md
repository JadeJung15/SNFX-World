# 🦊 SNFX-Pet

Meet Bori, a little fox that eats strawberries after a commit and curls up under a blanket when you take a break.

<p align="center">
  <img src="./example.svg" width="480" alt="Bori eating a strawberry under cherry blossoms at level 3. Illustration with sample data.">
</p>

**English · 한국어 · 日本語** · [SNFX-Profile](https://github.com/JadeJung15/SNFX-Profile) · [MIT](./LICENSE)

## Give your fox a home

1. Download and extract the source, then open [index.html](./index.html) locally in a browser. The demo uses a sample total of 19 commits. Pet the fox, offer a berry or tuck it in.
2. Load your GitHub username. Choose a scarf and tap the name to change it. Select **Add to README** to get an SVG or a ZIP.
3. Put `snfx-pet.svg` next to your repository's root `README.md`. Check for a file with the same name first. Paste the following line into your README.

```md
![SNFX-Pet](./snfx-pet.svg)
```

**한국어** · 압축을 풀고 `index.html`을 여세요. GitHub 아이디를 불러온 뒤 이름과 목도리를 골라 주세요. **README에 데려가기**에서 SVG를 내려받아 저장소 최상위에 넣고 위 한 줄을 README에 추가하세요.

**日本語** · 解凍して `index.html` を開き、GitHub のユーザー名を読み込みます。名前とマフラーを選んで **README に追加** を押してください。SVG をリポジトリ直下に置き、上の一行を README に追加します。

## A day in the meadow

| Time since the latest public commit | Bori |
| --- | --- |
| Under 24 hours | 🍓 Chews a strawberry |
| 24 to under 48 hours | 🌸 Explores the meadow |
| 48 hours or more, or no commits yet | 🌙 Naps under a blanket |

One indexed public commit gives 1 XP. The first four level-ups happen at 5, 15, 30 and 50 XP. A flower appears at level 3 and changes color at level 5. Time off never subtracts XP. The count can change if the underlying GitHub results change. Play buttons briefly change the scene. The saved pose always follows commit activity.

## Refresh your fox

The SVG is animated where supported. The activity data is a **snapshot**. To update it, load your username again and replace the SVG. You can also extract a personalized ZIP, review its `update.cjs` and run the command below with Node.js 20 or later. The demo ZIP omits the updater.

```sh
node update.cjs
```

The updater reads public data and replaces only the sibling `snfx-pet.svg`. Review the result and commit the SVG yourself. No scheduled job or repository write access is needed.

If a browser cannot load the search results, run the following from the source directory, replacing `USERNAME` with the login. Open the resulting `SNFX-Pet-USERNAME.html` in a browser. This portable file includes the username, count, latest commit time, snapshot time and local assets. Use a new filename to save another edition.

```sh
node snapshot.cjs USERNAME
node snapshot.cjs USERNAME my-new-fox.html
```

한국어 · 브라우저에서 조회가 안 되면 소스 폴더에서 `node snapshot.cjs 내아이디`를 실행하고 만들어진 HTML을 여세요. README에 올린 SVG는 저장 당시 모습이에요. 최신 상태는 ZIP 안의 `node update.cjs`로 다시 만들 수 있어요.

## Data and development

The editor and command-line tools ask GitHub for [public commits by author](https://docs.github.com/en/search-github/searching-on-github/searching-commits). They use the search total and most recent author date, excluding future dates. A separate public user lookup checks empty results. Search looks at default branches. Indexing delays, rate limits and changes to repository visibility can affect results. This count can differ from the profile contribution graph.

No tokens, account passwords, trackers or third-party font requests. The browser sends the entered login to GitHub on load. Saved image content includes the pet name and public count. The personalized updater also contains the GitHub login.

Run the offline tests with `node --test test.cjs`. The editor and updater share `pet.js`. The ZIP writer is adapted from SNFX-Profile. The artwork is drawn with SVG and animated with CSS. Source and original artwork are licensed under [MIT](./LICENSE). [Jua](https://fonts.google.com/specimen/Jua) and [Galmuri11 Bold](https://github.com/quiple/galmuri) are distributed with their respective [Jua](./Jua-OFL.txt) and [Galmuri](./OFL.txt) font licenses.
