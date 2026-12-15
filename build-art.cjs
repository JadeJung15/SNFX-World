// Rebuild the collection artwork with the same pixel sprites as the editors.
'use strict';
const fs = require('node:fs'),
  path = require('node:path');
const pet = require('./pet/pet.js'),
  room = require('./room/room.js'),
  profile = require('./profile/fox.js');
const { art, companion, at, landscape, motion, heart, berry, sprite } = pet.studio;
const base = path.join(__dirname, 'art');
fs.mkdirSync(base, { recursive: true });
const write = (file, s) => fs.writeFileSync(path.join(base, file + '.svg'), s);
const wrap = (w, h, body) =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
  w +
  ' ' +
  h +
  '" width="' +
  w * 4 +
  '" height="' +
  h * 4 +
  '" shape-rendering="crispEdges">' +
  body +
  '</svg>';
const sky = '<g transform="translate(0 -74) scale(1.25)">' + landscape('spring', false, true) + '</g></g>';
const mist =
  '<defs><linearGradient id="mist"><stop stop-color="#ffe6ee"/><stop offset=".27" stop-color="#ffe9dc" stop-opacity=".97"/><stop offset=".56" stop-color="#ffebd8" stop-opacity="0"/></linearGradient></defs><rect width="500" height="110" fill="url(#mist)"/>';
let world = motion + sky + mist;
for (const [i, key] of pet.buddies.entries()) {
  const x = 267 + i * 57;
  const y = i % 2 ? 40 : 49;
  world += '<path fill="#372a6a" opacity=".3" d="M' + (x - 13) + ' ' + (y + 42) + 'h31v4h-31z"/>';
  world += at(companion(['play', 'eat', 'love', 'play'][i], pet.tones[[3, 1, 0, 4][i]], 3, key), x, y, 1.07);
}
world +=
  at(heart, 282, 29, 1.32, 'float') +
  at(heart, 404, 24, 1.55, 'float') +
  at(berry, 290, 92, 1.1) +
  at(berry, 394, 94, 1);
write('world', wrap(500, 110, world));
write('room', room.scene({ pet: 'fox', time: 'night', theme: 'lavender', total: 24 }));
write(
  'pet',
  pet.scene(
    { user: 'Demo', total: 19 },
    { name: 'Nabi', color: 1, season: 'summer', pet: 'cat', lang: 'en' },
    'eat',
  ),
);
const home = profile.house('SNFX', 0, {
  season: 'spring',
  animate: true,
  pet: 'fox',
  accent: profile.accents[0],
});
let town = home
  .replace('width="480" height="234" viewBox="0 0 160 78"', 'width="960" height="510" viewBox="13 0 134 71"')
  .split('<path d="M0 54')[0];
if (town.includes('</svg>')) throw Error('House shape changed');
town +=
  '<g shape-rendering="crispEdges"><rect x="0" y="53" width="160" height="22" fill="#89b587"/><path d="M69 53H91V57H95V62H100V67H106V72H54V67H60V62H65V57H69Z" fill="#fae8b7"/>';
town += '<path d="M0 57H22V54H43V57H56V61H35V63H11V61H0ZM101 56H136V54H158V62H125V60H101Z" fill="#c5d98e"/>';
town +=
  motion +
  at(companion('play', '8859ec', 3, 'fox'), 97, 33, 0.82) +
  at(heart, 111, 28, 0.8, 'float') +
  at(berry, 54, 56, 0.8) +
  at(berry, 117, 62, 0.65) +
  '</g></svg>';
write('profile', town);
const colors = {
  '#': '382b51',
  w: 'fff9e7',
  p: 'ff849a',
  s: 'db497e',
  y: 'ffcb5a',
  o: 'ed8558',
  v: '9c80ec',
  d: '6751a2',
  m: '5dc79b',
  g: '338878',
  c: '90dcff',
  b: '4180d1',
  x: 'ffffff',
};
const icons = {
  garden: [
    '.....###.....',
    '..##.#p#.##..',
    '.#pp#ppp#pp#.',
    '.#xppppppps#.',
    '..#ppyyyps#..',
    '.#ppyxyyypp#.',
    '.#spy yyyp s#.',
    '..#sppppps#..',
    '...##sss##...',
    '..##.###.##..',
    '.#mm##g##mm#.',
    '..#mg#g#gm#..',
    '...###g###...',
    '.....###.....',
  ],
  aquarium: [
    '........##....',
    '.......#cc#...',
    '....###.##....',
    '...#oyo###..##',
    '..#yyyyoyo##c#',
    '.#yx#yyowyobb#',
    '.#yy#yyowyoob#',
    '..#yyyyowy##c#',
    '...#ooooy#..##',
    '....##oo#.....',
    '......##......',
  ],
  cafe: [
    '....#...#.....',
    '...#...#......',
    '....#...#.....',
    '.##########...',
    '#oooooooooo##.',
    '#wwwwwwwww#ww#',
    '#wwppwppww##w#',
    '#wwpppppww#ww#',
    '#wwspppsww###.',
    '.#wwspsww#....',
    '..#wwwww#.....',
    '#############.',
    '.#vvvvvvvvv#..',
    '..#########...',
  ],
  train: [
    '......#######.',
    '.###..#vvvvv#.',
    '.#d#...#####..',
    '.#v#..#xcccx#.',
    '.#####xccccx#.',
    '#ppppp######..',
    '#ypppppppppp#.',
    '#ypspspspsps#.',
    '#############.',
    '.#vd#...#vd#..',
    '..##.....##...',
  ],
  sky: [
    '.......##....',
    '......#yy#...',
    '......#xy#...',
    '.....#xyyy#..',
    '.####xyyyy###',
    '#yyyyyyyyyyy#',
    '.#oyyyyyyyy#.',
    '..#oyyyyyy#..',
    '...#yyyyyy#..',
    '..#yyyoyyy#..',
    '..#yo###oy#..',
    '..##....###..',
  ],
  farm: [
    '....###......',
    '..##yoy###...',
    '.#xyyyyyyy#..',
    '.#yyyyyyyyy#.',
    '#yy#yyyy#yy#.',
    '#yyyoooo yyy#',
    '#yppyooyppy#',
    '. #yyyyyyyy#..',
    '#w#yyyyyy#w#.',
    '#ww##yy##ww#.',
    '.#wwwwwwww#..',
    '..########...',
  ],
};
for (const [k, rows] of Object.entries(icons)) {
  const normalized = rows.map((s) => s.replaceAll(' ', ''));
  const w = Math.max(...normalized.map((s) => s.length));
  write(
    k,
    wrap(16, 16, at(sprite(normalized, colors), Math.floor((16 - w) / 2), Math.floor((16 - rows.length) / 2))),
  );
}
