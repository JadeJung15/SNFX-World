# 🦊 Fox Profile Generator

Give your GitHub README a tiny companion. Pick a fox, cat, rabbit or puppy, dress them in your favorite color and turn your public repos into a village.

![Example of a pixel fox, spring landscape and sample project stats](./example.svg)

**English · 한국어 · 日本語**
The picture above uses sample data. The editor runs locally in a modern browser, with no account connection, API key, build step or third-party analytics.

## Make a profile

1. Download the source ZIP and extract it. Open `index.html` in a browser.
2. Load your GitHub username. Pick a pet, landscape and scarf. Toggle animation, milestones and the village independently.
3. Download your ZIP. Keep the `fox/` directory intact and upload it to the root of [your profile repository](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme). Check for existing files with those names before copying.
4. Copy the Markdown into the root `README.md`. The ZIP includes the same snippet in `fox-snippet.md`. Preview your changes and save.

The village links each building to its project. Long names are shortened visually and preserved in the link and image description. The sample ZIP has placeholder links and no updater. Load your own username for real links.

### 한국어

`index.html`을 열고 GitHub 아이디를 불러오세요. 캐릭터와 배경을 선택한 다음 ZIP을 내려받으세요. 압축을 풀고 `fox/` 폴더를 프로필 저장소 최상위에 올리세요. **README 복사**를 눌러 기존 `README.md`에 코드를 붙여 넣으면 됩니다. 같은 이름의 기존 파일은 덮어쓰기 전에 확인하세요.

### 日本語

`index.html` を開き、GitHub のユーザー名を読み込みます。仲間と背景を選び、ZIP をダウンロードします。展開した `fox/` フォルダーをプロフィール用リポジトリのルートにアップロードし、コピーしたコードを `README.md` に貼り付けます。既存のファイルを上書きする前に確認してください。

## What counts

- On load, the browser requests the [public repository list](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) directly from GitHub. It inspects the first 100 results sorted by most recent push, then excludes forks, archived repositories and projects owned by others. Up to six eligible projects appear in the village.
- Every eligible repository earns 2 XP and every star on those repositories earns 1 XP. Level is 1 plus the integer part of the square root of half the XP. A sprout appears at 8 XP and a crown at 32 XP.
- The four personal badges track 1 repo, 3 repos, 1 star and 10 stars. These are milestones in this app. GitHub achievements and contribution counts are independent.
- Auto season uses the UTC month at generation time. Spring starts in March, summer in June, autumn in September and winter in December. Animation respects reduced motion.
- Only the username goes to GitHub when you request a lookup. Anonymous requests may be rate limited. The exported images use no scripts, fonts from external servers or tracking pixels.

## Refresh a card

The ZIP is a snapshot. To refresh, generate again or run the optional `fox-update.cjs` from your extracted kit, using Node.js 20 or newer. Review the script and run it in a directory you control.

```sh
node fox-update.cjs
```

This fetches the account's current public repositories, rewrites the generated images under `fox/` and the snippet, and leaves your README and Git history alone. Commit the updated images and replace the previous Markdown snippet if any links, names or project counts changed. If a repository becomes private, check earlier images and links for stale references before sharing again.

## Development

The browser and exported updater use the same renderer in `fox.js`. `pack.js` creates a ZIP in memory. `app.js` handles editing and translations. Run the offline tests with Node.js 20 or newer.

```sh
node --test test.cjs
```

The sample illustration, sprites and layouts were created for this project.
