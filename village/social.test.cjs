const test = require('node:test'),
  assert = require('node:assert/strict');
const S = require('./social'),
  D = require('./picnic'),
  P = require('./play'),
  C = require('./city');
const a = 'PAAAAAAA',
  b = 'PBBBBBBB',
  c = 'PCCCCCCC';
function fixture(visit = true) {
  let s = S.newState();
  for (const [i, k] of [a, b, c].entries()) S.register(s, k, i, 'Animal ' + i);
  const person = (k) => s.people[k];
  const command = (k, type, opts = {}) => {
    const p = person(k),
      h = S.room(s, p);
    return {
      type,
      seq: p.seq,
      host: h.code,
      epoch: h.epoch,
      round: h.round,
      goal: h.goal,
      partner: h.outing,
      pairs: h.pairs || 0,
      ...opts,
    };
  };
  const run = (k, cmd) => {
    s = S.apply(structuredClone(s), k, cmd);
    return s;
  };
  const act = (k, type, args) => run(k, command(k, type, args));
  if (visit) {
    act(a, 'access', { j: 1 });
    act(b, 'request', { to: a });
    act(a, 'accept', { to: b });
    act(b, 'enter', { to: a });
  }
  return { act, run, command, person, snapshot: () => s };
}
test('private by default, requester cannot self-accept, blocking and closing evict visitors', () => {
  const { act, person, snapshot } = fixture(false);
  assert.throws(() => act(b, 'enter', { to: a }), /denied/);
  act(b, 'request', { to: a });
  assert.throws(() => act(b, 'accept', { to: a }), /stale/);
  act(a, 'accept', { to: b });
  act(a, 'access', { j: 1 });
  act(b, 'enter', { to: a });
  assert.throws(() => act(c, 'enter', { to: a }), /denied/);
  act(a, 'access', { j: 0 });
  assert.equal(person(b).at, b);
  act(a, 'access', { j: 2 });
  act(b, 'enter', { to: a });
  act(a, 'block', { to: b });
  assert.equal(person(b).at, b);
  assert.throws(() => act(b, 'enter', { to: a }), /denied/);
  assert.ok(S.valid(snapshot()));
});
test('sanitized city, interior, neighbor and museum projections never include private ledgers', () => {
  const play = P.fresh(),
    city = C.unpack('');
  city.stars = [C.start];
  play.city.main = C.pack(city);
  const data = structuredClone(play);
  const v = S.publicView(play, [], { time: 'night', season: 'winter', user: 'private-login' });
  assert.ok(S.validView(v));
  assert.deepEqual(C.unpack(v.city).stars, []);
  assert.doesNotMatch(JSON.stringify(v), /private-login|candy|bag|notes/);
  assert.deepEqual(play, data);
  assert.equal(S.validView({ ...v, home: '<script>' }), false);
});
test('guests cannot direct the party, stamp twice or act on a stale scene', () => {
  const { act, person, command, run } = fixture();
  const h = person(a).view;
  act(b, 'sign', { j: 1 });
  assert.throws(() => act(b, 'sign', { j: 1 }), /duplicate/);
  assert.throws(() => act(b, 'scene', { j: 2 }), /denied/);
  const late = command(b, 'gather');
  act(a, 'scene', { j: 4 });
  assert.throws(() => run(b, late), /moved/);
  act(b, 'gather');
  assert.equal(person(b).bag[3], 3);
  assert.deepEqual(person(a).view, h);
  act(b, 'leave');
  assert.equal(person(b).at, b);
  assert.equal(person(b).recent[0], a);
});
test('gifts reserve once, serialize concurrent receipts and disallow third-party claims', () => {
  const { act, run, command, person, snapshot } = fixture();
  const send = command(a, 'send', { to: b, j: 5, card: 3, wrap: 1 });
  run(a, send);
  assert.throws(() => run(a, send), /stale/);
  const gift = snapshot().gifts[0].id;
  assert.throws(() => act(c, 'receive', { gift }), /denied/);
  assert.equal(person(a).bag[5], 0);
  const receipt = command(b, 'receive', { gift });
  run(b, receipt);
  assert.throws(() => run(b, receipt), /stale/);
  assert.throws(() => act(b, 'receive', { gift }), /duplicate/);
  assert.throws(() => act(a, 'cancel', { gift }), /duplicate/);
  assert.equal(person(b).bag[5], 2);
  assert.equal(snapshot().gifts[0].status, 1);
});
for (const choice of ['cancel', 'block', 'remove'])
  test(choice + ' refunds an unopened gift exactly once', () => {
    const { act, person, snapshot } = fixture();
    act(a, 'send', { to: b, j: 4, card: 0, wrap: 0 });
    const gift = snapshot().gifts[0].id;
    act(a, choice, { to: b, gift });
    assert.equal(person(a).bag[4], 1);
    assert.throws(() => act(b, 'receive', { gift }), /duplicate/);
    assert.throws(() => act(a, 'cancel', { gift }), /duplicate/);
    assert.ok(S.valid(snapshot()));
  });
test('cooking rolls back a missing ingredient and never charges a departing player', () => {
  const { act, person, snapshot } = fixture();
  act(a, 'scene', { j: 6 });
  act(b, 'together');
  act(b, 'leave');
  assert.equal(person(b).bag[1], 4);
  assert.equal(person(a).outing, '');
  act(b, 'enter', { to: a });
  act(b, 'together');
  act(b, 'make', { j: 4 });
  act(b, 'make', { j: 4 });
  const old = structuredClone(snapshot());
  assert.throws(() => act(a, 'together'), /stock/);
  assert.deepEqual(snapshot(), old);
  act(b, 'withdraw');
  act(a, 'scene', { j: 9 });
  act(b, 'gather');
  act(a, 'scene', { j: 6 });
  act(b, 'together');
  act(a, 'together');
  assert.equal(person(a).bag[4], 2);
  assert.equal(person(b).bag[4], 4);
  assert.equal(person(b).bag[1], 0);
  assert.equal(person(a).pairs, 1);
  assert.ok(S.valid(snapshot()));
});
test('four different turns and distinct project contributors grant a single team reward', () => {
  const { act, person, snapshot } = fixture();
  act(a, 'hit');
  assert.throws(() => act(a, 'hit'), /turn/);
  act(b, 'hit');
  act(a, 'hit');
  act(b, 'hit');
  assert.equal(person(a).wins, 1);
  assert.equal(person(b).wins, 1);
  act(a, 'build', { j: 0 });
  assert.throws(() => act(a, 'build', { j: 0 }), /duplicate/);
  act(b, 'build', { j: 0 });
  assert.equal(S.projectFlags(person(a)), 1);
  assert.equal(person(b).souvenirs, 1);
  assert.equal(person(a).bag[0], 4);
  assert.ok(S.valid(snapshot()));
});
test('local photo posting needs consent, reports are scoped and withdrawing unposts', () => {
  const { act, person, snapshot } = fixture();
  act(a, 'photo', { crew: [a, b].map((code, j) => ({ code, x: 120 + j * 90, y: 160, emote: 2 })) });
  const photo = person(a).album[0].id;
  assert.throws(() => act(a, 'publish', { photo }), /consent/);
  act(b, 'consent');
  act(a, 'publish', { photo });
  const post = snapshot().board[0].id;
  act(b, 'cheer', { post, j: 1 });
  act(b, 'cheer', { post, j: 2 });
  assert.deepEqual(snapshot().board[0].stickers, { [b]: 2 });
  act(b, 'report', { post, j: 0 });
  assert.equal(S.visible(snapshot(), person(b), snapshot().board[0]), false);
  assert.equal(S.visible(snapshot(), person(a), snapshot().board[0]), true);
  assert.ok(S.valid(snapshot()));
  act(b, 'consent');
  assert.equal(snapshot().board.length, 0);
});
test('backup roundtrip rejects a stale ledger, corruption, malformed identities and negative stock', () => {
  const { act, person, snapshot } = fixture();
  act(a, 'send', { to: b, j: 0, card: 0, wrap: 1 });
  const code = S.backup(snapshot());
  assert.deepEqual(S.parse(code), snapshot());
  assert.throws(() => S.parse(code.replace('Animal', 'Broken')));
  act(b, 'receive', { gift: snapshot().gifts[0].id });
  assert.throws(() => S.parse(code, snapshot()), /stale/);
  person(b).bag[2] = -1;
  assert.throws(() => S.backup(snapshot()));
  assert.equal(S.id('__proto__'), false);
  assert.equal(S.valid(null), false);
});
test('pixel artwork covers all twenty scenes without embedding raw names or identifiers', () => {
  const { act, person } = fixture();
  for (let scene = 0; scene < S.scenes.length; scene++) {
    act(a, 'scene', { j: scene });
    const view = person(a).view;
    const crew = [a, b].map((code, i) => {
      const [x, y] = D.spawn(scene, i, view);
      return { code, avatar: i, x, y, emote: i + 1 };
    });
    const svg = D.svg({ crew, view, scene, flags: 63, phase: 14500, pairs: 2 });
    assert.match(svg, /^<svg.*<\/svg>$/s);
    assert.doesNotMatch(svg, /undefined|NaN|PAAAAAAA|Animal|<script|https:\/\//);
    if (D.riding(scene)) assert.deepEqual(D.move(scene, view, 300, 252, 310, 260), [300, 252]);
  }
});
