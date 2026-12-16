// The calendar and ledger take local dates and actions, independent of any account provider.
(function (root) {
  'use strict';
  const dateKey = (d = new Date()) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const dateOf = (k) => new Date(Math.floor(k / 10000), (Math.floor(k / 100) % 100) - 1, k % 100, 12);
  const validDay = (k) => Number.isInteger(k) && k >= 10000101 && k <= 99991231 && dateKey(dateOf(k)) === k;
  const validBirthday = (k) =>
    k === 0 || (Number.isInteger(k) && k > 0 && k <= 1231 && validDay(20000000 + k));
  const Play = typeof module !== 'undefined' ? require('./play.js') : root.VillagePlay;
  const fresh = () => ({
    play: Play.fresh(),
    ledger: {},
    bought: [],
    wear: 0,
    birthday: 0,
    replay: 0,
    when: 0,
  });
  function season(day) {
    const month = Math.floor(day / 100) % 100;
    return month < 3 || month === 12 ? 3 : Math.floor(month / 3) - 1;
  }
  function festival(day, birthday = 0) {
    const md = day % 10000;
    return md === birthday ? 5 : md <= 107 ? 4 : season(day);
  }
  function current(s, d, manual = -1) {
    if (s.when === d) return s.replay;
    const auto = festival(d, s.birthday);
    return auto >= 4 || manual < 0 || manual > 3 ? auto : manual;
  }
  const palette = (i) => (i >= 4 ? 3 : i);
  function ordinal(day) {
    const d = dateOf(day);
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  }
  function plan(day, connected) {
    const n = ordinal(day);
    const list = [
      ['hello', 'talk', 'walk'][n % 3],
      ['garden', 'aquarium', 'cafe', 'train', 'pick', 'sky', 'water'][n % 7],
      'party',
      'hunt',
    ];
    if (connected) list.push('work');
    return list;
  }
  // A town-wide draw is stable across reloads, trial levels, and account refreshes.
  function draw(day) {
    let x = Math.imul(day ^ 0x4512ab, 0x45d9f3b);
    x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
    return (x ^ (x >>> 16)) >>> 0;
  }
  function guestOf(day) {
    const n = draw(day) % 16;
    return n === 0 ? 0 : 1 + ((n - 1) % 5);
  }
  // One integer per day. Bits 0–4 are quests, 5–14 events, 15 invitation, 16–19 treats,
  // 20 rain, 21–26 stamps and 27 the alternative flower quest. Never store a mutable balance.
  const flags = { invite: 15, rain: 20, stamp: 21, water: 27 };
  const has = (s, d, n) => !!(s.ledger[d] & (1 << n));
  function mark(s, d, n) {
    if (!validDay(d) || has(s, d, n)) return false;
    s.ledger[d] = (s.ledger[d] || 0) | (1 << n);
    return true;
  }
  function events(s, d, time, weather) {
    const list = [guestOf(d), 6];
    if (weather === 'clear') {
      if (time === 'night') list.push(8);
      else if (draw(d) % 3 === 0 || has(s, d, flags.rain)) list.push(7);
      if (has(s, d, flags.rain)) list.push(9);
    }
    return list;
  }
  function rain(s, d) {
    return mark(s, d, flags.rain);
  }
  const value = (i) => (i < 5 ? [3, 4, 5, 4, 5][i] : i <= 15 ? 3 : i < 20 ? -2 : 0);
  function journal(s) {
    const list = [];
    for (const [date, bits] of Object.entries(s.ledger).reverse()) {
      for (let i = 0; i < 20; i++) if (bits & (1 << i)) list.push({ day: Number(date), i, amount: value(i) });
    }
    return list;
  }
  const price = (i) => (i >= 100 ? 8 : 3 + (i % 5));
  const balance = (s) =>
    Play.net(s.play) +
    journal(s).reduce((n, e) => n + e.amount, 0) -
    s.bought.reduce((n, i) => n + price(i), 0);
  function act(s, d, key, connected = false) {
    let i = plan(d, connected).indexOf(key);
    if (['garden', 'farm', 'gift'].includes(key) && plan(d, false)[1] === 'garden') i = 1;
    // A community flower can always be watered when a destination is still locked.
    if (key === 'water') i = 1;
    if (i < 0 || !mark(s, d, i)) return 0;
    if (key === 'water') mark(s, d, flags.water);
    return value(i);
  }
  function join(s, d, id, invited = false, manual = -1) {
    if (current(s, d, manual) !== id) return 0;
    mark(s, d, flags.stamp + id);
    const candy = act(s, d, 'party');
    return candy + (invited && mark(s, d, flags.invite) ? 3 : 0);
  }
  function discover(s, d, i, time, weather) {
    if (!events(s, d, time, weather).includes(i) || !mark(s, d, i + 5)) return 0;
    return 3 + (i === 6 ? act(s, d, 'hunt') : 0);
  }
  function buy(s, i) {
    if (!Number.isInteger(i) || i < 60 || i > 103 || s.bought.includes(i) || balance(s) < price(i))
      return false;
    s.bought.push(i);
    if (i >= 100) s.wear = i;
    return true;
  }
  function treat(s, d, i) {
    if (!Number.isInteger(i) || i < 0 || i > 3 || balance(s) < 2 || !mark(s, d, 16 + i)) return false;
    act(s, d, 'gift');
    return true;
  }
  function validate(s) {
    if (
      !s ||
      !validBirthday(s.birthday) ||
      !(s.when === 0 || validDay(s.when)) ||
      !Number.isInteger(s.replay) ||
      s.replay < 0 ||
      s.replay > 5 ||
      !Array.isArray(s.bought) ||
      s.bought.length > 44 ||
      new Set(s.bought).size !== s.bought.length ||
      s.bought.some((i) => !Number.isInteger(i) || i < 60 || i > 103) ||
      !(s.wear === 0 || (s.wear >= 100 && s.bought.includes(s.wear))) ||
      !s.ledger ||
      typeof s.ledger !== 'object' ||
      Array.isArray(s.ledger)
    )
      return null;
    for (const [date, bits] of Object.entries(s.ledger)) {
      if (
        !/^\d{8}$/.test(date) ||
        !validDay(Number(date)) ||
        !Number.isInteger(bits) ||
        bits <= 0 ||
        bits >= 2 ** 28
      )
        return null;
    }
    const play = s.play === undefined ? Play.fresh() : Play.validate(s.play);
    if (!play || balance({ ...s, play }) < 0) return null;
    const { ledger, bought, wear, birthday, replay, when } = s;
    return { play, ledger: { ...ledger }, bought: [...bought], wear, birthday, replay, when };
  }
  function merge(a, b) {
    const ledger = { ...a.ledger };
    for (const [d, mask] of Object.entries(b.ledger)) ledger[d] = (ledger[d] || 0) | mask;
    return validate({
      ...a,
      play: Play.merge(a.play, b.play),
      ledger,
      bought: [...new Set([...a.bought, ...b.bought])],
    });
  }
  const api = {
    dateKey,
    dateOf,
    validDay,
    validBirthday,
    fresh,
    season,
    festival,
    current,
    palette,
    ordinal,
    plan,
    draw,
    guestOf,
    events,
    flags,
    has,
    rain,
    journal,
    price,
    balance,
    act,
    join,
    discover,
    buy,
    treat,
    validate,
    merge,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.VillageFair = api;
})(globalThis);
