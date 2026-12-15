'use strict';
const { test } = require('node:test'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const pet = require('./pet/pet.js'),
  room = require('./room/room.js');
const read = (name) => fs.readFileSync(__dirname + '/' + name, 'utf8');
test('automatic window changes at the four local time boundaries and the minute hand moves', () => {
  for (const [h, expected] of [
    [0, 'night'],
    [4, 'night'],
    [5, 'dawn'],
    [7, 'dawn'],
    [8, 'day'],
    [16, 'day'],
    [17, 'sunset'],
    [19, 'sunset'],
    [20, 'night'],
    [23, 'night'],
  ])
    assert.equal(room.normalize({ time: 'auto' }, h).time, expected);
  assert.equal(room.normalize({ time: 'sunset' }, 12).time, 'sunset');
  assert.notEqual(room.scene({ time: 'auto' }, 12, 0), room.scene({ time: 'auto' }, 12, 30));
  assert.equal(room.scene({ time: 'day' }, 10, 0), room.scene({ time: 'day' }, 13, 30));
});
test('all 576 variants generate self-contained SVG without executable or external resources', () => {
  const images = new Set();
  for (const key of pet.buddies)
    for (const theme of Object.keys(room.themes))
      for (const time of Object.keys(room.skies))
        for (const weather of ['clear', 'rain', 'snow'])
          for (const action of ['code', 'listen', 'rest']) {
            const svg = room.scene({ pet: key, theme, time, weather, action, total: 24 });
            assert.match(svg, /^<svg .*<title>SNFX-Room/);
            assert.match(svg, /prefers-reduced-motion:no-preference/);
            assert.equal((svg.match(/<g[ >]/g) || []).length, (svg.match(/<\/g>/g) || []).length);
            assert.doesNotMatch(svg, /NaN|undefined|<script|href=|foreignObject|onload=/);
            images.add(
              require('node:crypto')
                .createHash('sha256')
                .update(svg.replace(/<title>.*?<\/title>/, ''))
                .digest('hex'),
            );
          }
  assert.equal(images.size, 576);
});
test('untrusted settings, static export and upgrade thresholds', () => {
  const safe = room.scene(
    {
      pet: '</title><script>',
      theme: '__proto__',
      weather: 'constructor',
      time: '<img>',
      action: '<script>',
      animated: false,
      total: -1,
    },
    11,
  );
  assert.equal(safe, room.scene({ animated: false }, 11));
  assert.doesNotMatch(safe, /<style|<script|<image|undefined/);
  for (const threshold of room.gifts) {
    const drawing = (total) => room.scene({ total, time: 'night' }).replace(/<title>.*?<\/title>/, '');
    assert.notEqual(drawing(threshold), drawing(threshold - 1));
    assert.equal(drawing(threshold), drawing(threshold + 1));
  }
});
test('preview tiles and portable Pet edition are self-contained', () => {
  const html = require('./pet/snapshot.cjs')({ user: 'Sample', last: 1, total: 1 }, 1);
  assert.doesNotMatch(html, /href="\.\.\/index\.html"/);
  for (const f of ['world', 'profile', 'pet', 'room', 'garden', 'aquarium', 'cafe', 'train', 'sky', 'farm']) {
    const svg = read('art/' + f + '.svg');
    assert.match(svg, /^<svg/);
    assert.doesNotMatch(svg, /undefined|NaN|<script|<image/);
  }
});
test('the README and map link to the farm alongside the existing editors', () => {
  const markdown = read('README.md');
  assert.ok(markdown.includes('[SNFX-Garden](https://jadejung15.github.io/SNFX-World/garden/)'));
  assert.ok(read('index.html').includes('href="garden/index.html"'));
  assert.ok(markdown.includes('[SNFX-Aquarium](https://jadejung15.github.io/SNFX-World/aquarium/)'));
  assert.ok(read('index.html').includes('href="aquarium/index.html"'));
  assert.ok(markdown.includes('[SNFX-Cafe](https://jadejung15.github.io/SNFX-World/cafe/)'));
  assert.ok(read('index.html').includes('href="cafe/index.html"'));
  assert.ok(markdown.includes('[SNFX-Train](https://jadejung15.github.io/SNFX-World/train/)'));
  assert.ok(read('index.html').includes('href="train/index.html"'));
  assert.ok(markdown.includes('[SNFX-Sky](https://jadejung15.github.io/SNFX-World/sky/)'));
  assert.ok(read('index.html').includes('href="sky/index.html"'));
  assert.ok(markdown.includes('[SNFX-Farm](https://jadejung15.github.io/SNFX-World/farm/)'));
  assert.ok(read('index.html').includes('href="farm/index.html"'));
  assert.ok(!read('index.html').includes('id="future"'));
});
