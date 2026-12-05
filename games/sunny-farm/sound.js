/* Sunny Farm sound: mute switches, animal voices and soft background music.
   Everything is made with Web Audio in the browser (no sound files), so it works without wifi.
   Load after index.html's main script and market.js: it wraps beep(), blip() and tapPen(). */
"use strict";
const Sound = (() => {
  const KEY = "minicorner-sunnyfarm:sound";
  let st = { sfx: true, music: true };
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  // one shared audio context for the whole game (iPad allows only a few)
  let ctx = null, musicBus = null;
  function audio() {
    if (!ctx) {
      try { ctx = (typeof actx !== "undefined" && actx) || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
      try { actx = ctx; } catch (e) {}
      musicBus = ctx.createGain(); musicBus.gain.value = 0.0001; musicBus.connect(ctx.destination);
    }
    return ctx;
  }

  // ---------- small building blocks ----------
  function env(g, t, peak, a, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function tone(type, f, t, dur, peak, out, opts = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (opts.to) o.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
    env(g, t, peak, opts.a || 0.01, dur);
    let last = o;
    if (opts.lp) { const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = opts.lp; last.connect(fl); last = fl; }
    last.connect(g).connect(out || ctx.destination);
    o.start(t); o.stop(t + (opts.a || 0.01) + dur + 0.05);
    return o;
  }
  function wobble(o, t, dur, rate, depth) {
    const l = ctx.createOscillator(), lg = ctx.createGain();
    l.frequency.value = rate; lg.gain.value = depth;
    l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur + 0.1);
  }

  // ---------- animal voices ----------
  const VOICES = {
    chicken(t) {      // bok-bok-bAWK
      [[640, 0], [620, 0.13], [900, 0.27]].forEach(([f, d], i) => {
        tone("square", f, t + d, i === 2 ? 0.22 : 0.08, 0.06, null, { to: f * 0.7, lp: 2200 });
      });
    },
    cow(t) {          // long low moo that opens up and closes
      const o = ctx.createOscillator(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(150, t);
      o.frequency.linearRampToValueAtTime(165, t + 0.25); o.frequency.linearRampToValueAtTime(120, t + 1.0);
      fl.type = "lowpass"; fl.Q.value = 6; fl.frequency.setValueAtTime(250, t);
      fl.frequency.linearRampToValueAtTime(900, t + 0.35); fl.frequency.linearRampToValueAtTime(300, t + 1.0);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.14, t + 0.12);
      g.gain.setValueAtTime(0.14, t + 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.05);
      o.connect(fl).connect(g).connect(ctx.destination); o.start(t); o.stop(t + 1.1);
      wobble(o, t, 1, 5, 3);
    },
    sheep(t) {        // baa-aa with shaky voice
      const o = tone("sawtooth", 330, t, 0.6, 0.07, null, { to: 300, a: 0.04, lp: 1500 });
      wobble(o, t, 0.65, 9, 22);
    },
    pig(t) {          // oink oink
      [0, 0.22].forEach(d => {
        const o = tone("sawtooth", 260, t + d, 0.14, 0.09, null, { to: 150, lp: 700 });
        wobble(o, t + d, 0.15, 40, 30);
      });
    },
    bee(t) {          // bzzz that flies past
      const o = ctx.createOscillator(), g = ctx.createGain(), am = ctx.createOscillator(), amg = ctx.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(210, t); o.frequency.linearRampToValueAtTime(260, t + 0.35); o.frequency.linearRampToValueAtTime(200, t + 0.8);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
      am.frequency.value = 28; amg.gain.value = 0.02; am.connect(amg).connect(g.gain);
      const fl = ctx.createBiquadFilter(); fl.type = "bandpass"; fl.frequency.value = 900; fl.Q.value = 1.5;
      o.connect(fl).connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + 0.9); am.start(t); am.stop(t + 0.9);
    },
    llama(t) {        // soft curious hum, mmm-hm
      [[0, 0.32, 230, 260], [0.38, 0.22, 260, 210]].forEach(([d, dur, f, to]) => {
        const o = tone("sine", f, t + d, dur, 0.12, null, { to, a: 0.04, lp: 900 });
        wobble(o, t + d, dur, 6, 4);
      });
    },
    peacock(t) {      // loud may-AWE call
      tone("sawtooth", 620, t, 0.16, 0.06, null, { to: 900, lp: 2400 });
      tone("sawtooth", 900, t + 0.2, 0.32, 0.07, null, { to: 1150, lp: 2600 });
    },
    unicorn(t) {      // sparkly rising chime
      [784, 988, 1175, 1568].forEach((f, i) => tone("triangle", f, t + i * 0.07, 0.3, 0.08, null, { a: 0.004 }));
    },
  };
  let lastVoice = 0;
  function animal(id) {
    if (!st.sfx || !VOICES[id] || !audio()) return;
    const now = performance.now(); if (now - lastVoice < 350) return; lastVoice = now;
    try { ctx.resume && ctx.resume(); VOICES[id](ctx.currentTime + 0.02); } catch (e) {}
  }

  // ---------- background music: a soft music-box tune, made fresh in the browser ----------
  // 8 bars over C, Am, F, G, C, Am, Dm, G at a calm pace, melody picked from each chord's notes.
  const BPM = 92, STEP = 60 / BPM / 2;                     // one step = an eighth note
  const midi = n => 440 * Math.pow(2, (n - 69) / 12);
  const CHORDS = [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50], [48, 52, 55], [45, 48, 52], [38, 41, 45], [43, 47, 50]];
  const RHYTHM = ["x.x.x.x.", "x..xx.x.", "x.xxx...", "x...x.x.", "x.x..xx.", "xx.x..x."];
  const SCALE = [60, 62, 64, 67, 69, 72, 74, 76, 79];     // C major pentatonic, middle C up
  let tune = [];
  function makeTune() {
    let seed = 7, at = 4;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    tune = [];
    for (let half = 0; half < 2; half++) CHORDS.forEach((ch, bar) => {
      const r = RHYTHM[Math.floor(rnd() * RHYTHM.length)];
      const tones = ch.map(n => n % 12);
      for (let s = 0; s < 8; s++) {
        let note = null;
        if (r[s] === "x") {
          at = Math.max(0, Math.min(SCALE.length - 1, at + Math.round((rnd() - 0.5) * 3)));
          // on strong beats move to the nearest note of the chord so it sounds settled
          if (s % 4 === 0) { let best = -1; for (let k = 0; k < SCALE.length; k++) if (tones.includes(SCALE[k] % 12) && (best < 0 || Math.abs(k - at) < Math.abs(best - at))) best = k; if (best >= 0) at = best; }
          note = SCALE[at];
        }
        if (bar === 7 && half === 1 && s >= 4) note = s === 4 ? 72 : null;   // land home at the end
        tune.push({ ch, s, note });
      }
    });
  }
  makeTune();
  let pos = 0, nextT = 0, timer = null;
  function playStep(step, t) {
    const out = musicBus;
    if (step.note) {                                       // music box: bright triangle + tiny bell overtone
      tone("triangle", midi(step.note), t, 0.5, 0.5, out, { a: 0.005 });
      tone("sine", midi(step.note + 12), t, 0.25, 0.12, out, { a: 0.003 });
    }
    if (step.s === 0) tone("sine", midi(step.ch[0] - 12), t, STEP * 3.5, 0.55, out, { a: 0.02 });
    if (step.s === 4) tone("sine", midi(step.ch[2] - 12), t, STEP * 3.5, 0.4, out, { a: 0.02 });
    if (step.s === 0) step.ch.forEach(n => tone("triangle", midi(n + 12), t, STEP * 7, 0.07, out, { a: 0.25, lp: 1200 }));
  }
  function schedule() {
    if (!ctx) return;
    while (nextT < ctx.currentTime + 0.3) { playStep(tune[pos], nextT); pos = (pos + 1) % tune.length; nextT += STEP; }
  }
  function startMusic() {
    if (!st.music || timer || document.hidden || !audio()) return;
    if (ctx.state === "suspended") { ctx.resume().then(() => { if (st.music && !timer) startMusic(); }).catch(() => {}); return; }
    nextT = ctx.currentTime + 0.1;
    musicBus.gain.cancelScheduledValues(ctx.currentTime);
    musicBus.gain.setValueAtTime(0.0001, ctx.currentTime);
    musicBus.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 1.5);   // fade in, quiet
    timer = setInterval(schedule, 60); schedule();
  }
  function stopMusic() {
    if (!timer) return;
    clearInterval(timer); timer = null;
    if (ctx) { musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15); }
  }

  // iPad only lets sound start after a tap, so wake audio on the first touch.
  function wake() { if (!audio()) return; if (ctx.state === "suspended") ctx.resume().catch(() => {}); startMusic(); }
  ["pointerdown", "touchend", "keydown"].forEach(e => document.addEventListener(e, wake, { passive: true }));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { stopMusic(); if (ctx && ctx.suspend) ctx.suspend().catch(() => {}); }
    else if (ctx) { ctx.resume().catch(() => {}); startMusic(); }
  });

  // soft rain patter: looping filtered noise, only while it rains and sound is on
  let rainOn = false, rainNode = null;
  function rainSync() {
    const want = rainOn && st.sfx && ctx && ctx.state === "running" && !document.hidden;
    if (want && !rainNode) {
      const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.002 ? 3 : 0.5);   // hiss + odd drip
      const src = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = buf; src.loop = true; fl.type = "bandpass"; fl.frequency.value = 1800; fl.Q.value = 0.6;
      g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 2);
      src.connect(fl).connect(g).connect(ctx.destination); src.start();
      rainNode = { src, g };
    } else if (!want && rainNode) {
      const n = rainNode; rainNode = null;
      try { n.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4); n.src.stop(ctx.currentTime + 2); } catch (e) {}
    }
  }
  setInterval(rainSync, 1000);

  return {
    setRain(on) { rainOn = !!on; rainSync(); },
    get sfx() { return st.sfx; }, get music() { return st.music; },
    animal,
    toggleSfx() { st.sfx = !st.sfx; keep(); if (st.sfx) { audio(); beep("coin"); } },
    toggleMusic() { st.music = !st.music; keep(); st.music ? startMusic() : stopMusic(); },
    _playing: () => !!timer,
  };
})();

// Sound effects go quiet when the sound switch is off.
(() => {
  const realBeep = window.beep, realBlip = window.blip, realTapPen = window.tapPen;
  if (realBeep) window.beep = k => { if (Sound.sfx) realBeep(k); };
  if (realBlip) window.blip = () => { if (Sound.sfx) realBlip(); };
  // Tapping an animal makes it talk (feeding, collecting, or just saying hi).
  if (realTapPen) window.tapPen = (i, ev) => {
    try { if (viewing === me) { const p = mine().pens[i]; if (p && p.a) Sound.animal(p.a); } } catch (e) {}
    return realTapPen(i, ev);
  };
})();
window.Sound = Sound;
// the farm was drawn before this file loaded: redraw so the switches show the saved choice
try { if (me) render(); } catch (e) {}
