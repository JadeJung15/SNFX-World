# 🦊 SNFX World

[![Bori, Nabi, Mochi and Dubu on a picnic](art/world.svg)](https://jadejung15.github.io/SNFX-World/)

**[🌏 Enter SNFX World](https://jadejung15.github.io/SNFX-World/?lang=en)** · [한국어](https://jadejung15.github.io/SNFX-World/?lang=ko) · [日本語](https://jadejung15.github.io/SNFX-World/?lang=ja) · [Source ZIP](https://github.com/JadeJung15/SNFX-World/archive/refs/heads/main.zip)

Take a pixel scene home to your GitHub README. Pick a place below or extract the ZIP and open the top-level `index.html` offline.

[월드에 입장](https://jadejung15.github.io/SNFX-World/?lang=ko)해 마을과 반려동물, 나만의 방을 꾸며 보세요. 체험용 샘플은 오프라인에서도 열 수 있습니다. GitHub 아이디를 불러올 때만 공개 기록을 조회합니다.

## 🍓 Pick a place

| [SNFX-Profile](https://jadejung15.github.io/SNFX-World/profile/) | [SNFX-Pet](https://jadejung15.github.io/SNFX-World/pet/) | [SNFX-Room](https://jadejung15.github.io/SNFX-World/room/) |
| --- | --- | --- |
| [![A little house](art/profile.svg)](https://jadejung15.github.io/SNFX-World/profile/) | [![Nabi's picnic](art/pet.svg)](https://jadejung15.github.io/SNFX-World/pet/) | [![Bori's desk at night](art/room.svg)](https://jadejung15.github.io/SNFX-World/room/) |
| 🏡 Open · 입장 가능 | 🐾 Open · 입장 가능 | 🛏️ Preview · 미리보기 |
| Build a village from public repositories. | Raise a pet with public commits. | Decorate a room and spin a record. |

The original [Profile](https://jadejung15.github.io/SNFX-Profile/) and [Pet](https://jadejung15.github.io/SNFX-Pet/) sites remain available. This repository brings both editors and their Git histories together with the first Room preview.

## 🚧 In development

| Place | Status | Plan |
| --- | --- | --- |
| 🌷 SNFX-Garden | 개발 중 | A flower for each commit |
| 🐠 SNFX-Aquarium | 개발 중 | Fish swimming across your profile |
| ☕ SNFX-Cafe | 개발 중 | A café run by pixel pals |
| 🚂 SNFX-Train | 개발 중 | A train between repositories |
| 🌠 SNFX-Sky | 개발 중 | Constellations made of stars |
| 🐣 SNFX-Farm | 개발 중 | A farm that grows as you code |

These six places are on the map as placeholders. A walkable SNFX World game is a future idea. Imagine riding the train with Bori and bringing strawberries from the garden to the café.

## 🎧 Room

1. [Open Room](https://jadejung15.github.io/SNFX-World/room/) and pick a friend, an activity, a color and the weather. Live time follows your device. Rain and snow are manual choices.
2. Try the sample room or load a GitHub username. The six decorations appear at 1, 5, 10, 20, 30 and 50 indexed public commits. No account token or private repository access is required.
3. Select **Add to README**, save the SVG and place it next to your README. The ZIP includes the same SVG and a Markdown snippet.

```md
![SNFX-Room](./snfx-room.svg)
```

The export preserves the scene at download time. CSS motion remains available where supported. Audio is generated in the editor after you press Play. Get a fresh export to update the time or your commit count. The editor never writes to GitHub.

## Development

Run `node --test test.cjs profile/test.cjs pet/test.cjs` with Node 20 or newer from this directory. Rebuild the illustrations with `node build-art.cjs`. No build is required to open the editors. Keep the folders together so Room can share Pet’s characters, ZIP writer and font.

[MIT](./LICENSE) · JadeJung15 · [Galmuri license](./pet/OFL.txt) · [Jua license](./pet/Jua-OFL.txt)
