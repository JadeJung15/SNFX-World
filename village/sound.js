// An original eight-bar music-box loop, scheduled on the audio clock.
(function (root) {
  'use strict';
  function create(prefs) {
    let audio,
      music,
      fx,
      beat = 0,
      next = 0,
      stopped = false;
    const chords = [
      [48, 55, 59, 64],
      [45, 52, 55, 60],
      [41, 48, 52, 57],
      [43, 50, 55, 59],
      [40, 47, 52, 55],
      [45, 52, 57, 60],
      [41, 48, 52, 57],
      [43, 50, 57, 59],
    ];
    const tune = [
      [76, null, 79, 81, 79, null, 74, null],
      [72, null, 76, null, 71, 72, null, null],
      [69, null, 72, 76, 79, 76, null, 72],
      [74, null, null, 71, 67, null, null, null],
      [71, 74, 76, null, 79, null, 83, null],
      [81, null, 79, 76, 72, null, 76, null],
      [77, null, 76, 72, 69, null, 72, null],
      [74, null, 71, null, 67, null, null, null],
    ];
    // Four original call-and-response motifs over the village's eight-bar harmony.
    const scores = {
      spring: [0, 0.35, [76, 79, 81, null, 83, 79, 76, null], [74, 76, 79, 76, 72, null, 67, null]],
      summer: [2, 0.3, [72, null, 79, 81, null, 79, 74, 76], [72, 74, null, 69, 67, null, 64, 67]],
      autumn: [-3, 0.4, [79, 76, 72, null, 71, 67, null, 64], [69, null, 67, 72, 74, null, 76, null]],
      winter: [5, 0.38, [67, null, 72, 76, 79, null, 83, null], [81, 79, null, 76, 74, 72, null, 67]],
    };
    function note(bus, pitch, start, length, volume, shape = 'sine') {
      const osc = audio.createOscillator(),
        env = audio.createGain();
      osc.type = shape;
      osc.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
      env.gain.setValueAtTime(0.0001, start);
      env.gain.exponentialRampToValueAtTime(volume, start + Math.min(0.022, length * 0.2));
      env.gain.exponentialRampToValueAtTime(0.0001, start + length);
      osc.connect(env).connect(bus);
      osc.start(start);
      osc.stop(start + length + 0.025);
    }
    function levels() {
      if (!audio) return;
      for (const [bus, on] of [
        [music, prefs.music],
        [fx, prefs.effects],
      ])
        bus.gain.setTargetAtTime(on ? 1 : 0, audio.currentTime, 0.025);
    }
    function wake() {
      if (stopped || (!prefs.music && !prefs.effects)) return;
      if (!audio) {
        const Audio = root.AudioContext || root.webkitAudioContext;
        if (!Audio) return;
        audio = new Audio();
        music = audio.createGain();
        fx = audio.createGain();
        music.connect(audio.destination);
        fx.connect(audio.destination);
        levels();
      }
      if (audio.state === 'suspended') audio.resume().catch(() => {});
    }
    function tick() {
      if (!audio || stopped || !prefs.music || audio.state !== 'running') return;
      const now = audio.currentTime;
      if (next < now) next = now + 0.025;
      const [transpose, pace, call, reply] = scores[prefs.season] || scores.spring;
      const eighth = pace * (prefs.time === 'night' ? 1.12 : 1);
      while (next < now + 0.18) {
        const bar = Math.floor(beat / 8) % 8,
          slot = beat % 8,
          phrase = bar === 0 ? call : bar === 1 ? reply : tune[bar],
          lead = phrase[slot] ? phrase[slot] + transpose : 0;
        const chord = chords[bar],
          p = chord[[0, 2, 1, 3, 1, 2, 1, 3][slot]];
        note(music, p + transpose, next, eighth * 4, slot === 0 ? 0.064 : 0.034);
        if (lead) {
          note(music, lead, next, 1.27, 0.067);
          note(music, lead + 12, next, 0.39, 0.012);
          note(music, lead, next + eighth * 1.5, 0.96, 0.012);
        }
        next += eighth;
        beat = (beat + 1) % 64;
      }
    }
    function sound(id) {
      if (!audio || stopped || !prefs.effects) return;
      const notes = {
        fair: (scores[prefs.season] || scores.spring)[2].filter(Boolean).slice(0, 4),
        walk: [44],
        go: [72, 79],
        greet: [76, 81, 84],
        tap: [79],
        enter: [72, 76, 79, 84],
      }[id];
      notes.forEach((p, i) =>
        note(
          fx,
          p,
          audio.currentTime + 0.01 + i * 0.072,
          id === 'walk' ? 0.07 : 0.26,
          id === 'walk' ? 0.026 : 0.055,
          'triangle',
        ),
      );
    }
    function pause(flag) {
      stopped = flag;
      if (!audio) return;
      if (flag) audio.suspend().catch(() => {});
      else wake();
    }
    return { wake, tick, sound, levels, pause, active: () => audio?.state === 'running' };
  }
  root.VillageSound = { create };
})(globalThis);
