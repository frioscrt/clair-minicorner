// Âm thanh (Phiên 6): tiếng bấm, thông báo và nhạc nền chill 8-bit.
// Tạo hết bằng Web Audio ngay trong trình duyệt (không có file âm thanh), chơi offline được.
// Hai công tắc riêng: tiếng (sfx) và nhạc (music), lưu ở minicorner-yourIdol-sound.
const KEY = "minicorner-yourIdol-sound";
const opt = { sfx: true, music: true };
try { Object.assign(opt, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(opt)); } catch (e) {} };

let ctx = null, sfxBus = null, musicBus = null;
function audio() {
  if (ctx) return ctx;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  sfxBus = ctx.createGain(); sfxBus.gain.value = 0.7; sfxBus.connect(ctx.destination);
  musicBus = ctx.createGain(); musicBus.gain.value = 0.0001; musicBus.connect(ctx.destination);
  return ctx;
}

// ---------- viên gạch ----------
const hz = n => 440 * Math.pow(2, (n - 69) / 12); // số nốt MIDI → tần số
function note(type, n, t, dur, peak, out, o = {}) {
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = type; osc.frequency.setValueAtTime(typeof n === "number" && n < 200 ? hz(n) : n, t);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to < 200 ? hz(o.to) : o.to, t + dur);
  const a = o.a || 0.005;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + dur);
  let last = osc;
  if (o.lp) { const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = o.lp; last.connect(f); last = f; }
  last.connect(g).connect(out || sfxBus);
  osc.start(t); osc.stop(t + a + dur + 0.05);
}
function noise(t, dur, peak, out, hp = 6000) {
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur)), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = buf; f.type = "highpass"; f.frequency.value = hp;
  g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(out || sfxBus); src.start(t);
}
const seq = (t, notes, step, fn) => notes.forEach((n, i) => n != null && fn(n, t + i * step, i));

// ---------- tiếng hiệu ứng ----------
const SFX = {
  tap(t)   { note("square", 84, t, 0.03, 0.035, null, { lp: 3000 }); },
  open(t)  { note("triangle", 72, t, 0.08, 0.09, null, { to: 84 }); note("square", 88, t + 0.05, 0.05, 0.025, null, { lp: 3500 }); },
  back(t)  { note("triangle", 79, t, 0.07, 0.08, null, { to: 67 }); },
  pick(t)  { note("square", 81, t, 0.04, 0.035, null, { lp: 2800 }); note("square", 88, t + 0.04, 0.05, 0.03, null, { lp: 2800 }); },
  send(t)  { note("triangle", 60, t, 0.18, 0.1, null, { to: 96, a: 0.01 }); noise(t, 0.15, 0.03); },
  viral(t) { seq(t, [72, 76, 79, 84, 88, 91, 96], 0.06, (n, s) => note("square", n, s, 0.12, 0.05, null, { lp: 5000 }));
             seq(t + 0.45, [96, 91, 96], 0.07, (n, s) => note("triangle", n, s, 0.2, 0.06)); },
  good(t)  { seq(t, [76, 81, 84], 0.08, (n, s) => note("square", n, s, 0.12, 0.045, null, { lp: 4000 })); },
  meh(t)   { seq(t, [72, 76], 0.1, (n, s) => note("triangle", n, s, 0.15, 0.08)); },
  flop(t)  { seq(t, [67, 63, 60], 0.14, (n, s) => note("triangle", n, s, 0.18, 0.08, null, { to: n - 1 })); },
  msg(t)   { note("triangle", 88, t, 0.12, 0.09); note("triangle", 93, t + 0.1, 0.18, 0.09); },
  coin(t)  { note("square", 83, t, 0.05, 0.04, null, { lp: 5000 }); note("square", 88, t + 0.06, 0.18, 0.04, null, { lp: 5000 }); },
  level(t) { seq(t, [72, 76, 79, 84], 0.07, (n, s) => note("square", n, s, 0.1, 0.045, null, { lp: 4500 })); },
  rank(t)  { seq(t, [67, 72, 76, 79, null, 76, 79, 84], 0.09, (n, s, i) => note("square", n, s, i === 7 ? 0.4 : 0.1, 0.05, null, { lp: 4500 }));
             seq(t, [48, null, 52, null, 55, null, 60, 60], 0.09, (n, s) => note("triangle", n, s, 0.12, 0.08)); },
  sleep(t) { seq(t, [79, 76, 72, 67, 64], 0.16, (n, s) => note("triangle", n, s, 0.3, 0.07, null, { a: 0.02 })); },
  morning(t) { seq(t, [72, 79, 84], 0.12, (n, s) => note("triangle", n, s, 0.35, 0.07, null, { a: 0.01 })); },
  bad(t)   { note("square", 58, t, 0.12, 0.04, null, { lp: 1200 }); note("square", 55, t + 0.13, 0.2, 0.04, null, { lp: 1200 }); },
  ending(t) { seq(t, [60, 64, 67, 72, 67, 72, 76, 79, 84], 0.11, (n, s, i) => note("square", n, s, i === 8 ? 0.7 : 0.12, 0.045, null, { lp: 4000 }));
              seq(t, [48, 52, 55, 60, 55, 60, 64, 67, 72], 0.11, (n, s, i) => note("triangle", n, s, i === 8 ? 0.7 : 0.12, 0.07)); },
};

export function sfx(name, delay = 0) {
  if (!opt.sfx || !SFX[name]) return;
  if (!audio()) return;
  if (ctx.state === "suspended") ctx.resume();
  try { SFX[name](ctx.currentTime + 0.01 + delay); } catch (e) {}
}

// ---------- nhạc nền: vòng 8 ô nhịp, hợp âm lo-fi, giai điệu ngũ cung đổi nhẹ mỗi vòng ----------
const BPM = 84, STEP = 60 / BPM / 2; // nốt móc đơn
const CHORDS = [ // [bass, ...hợp âm] (MIDI)
  [41, 57, 60, 64, 67], // Fmaj7
  [40, 55, 59, 62, 64], // Em7
  [38, 53, 57, 60, 64], // Dm9
  [36, 55, 59, 62, 64], // Cmaj7 (add9)
  [41, 57, 60, 64, 69], // Fmaj7
  [43, 55, 59, 62, 65], // G7sus
  [45, 55, 60, 64, 67], // Am7
  [43, 55, 59, 62, 67], // G
];
const PENTA = [72, 74, 76, 79, 81, 84];
let timer = null, nextT = 0, step = 0, melody = [];
function newMelody() {
  // 8 ô × 8 móc đơn; nghỉ nhiều cho chill, bước gần nhau cho dễ nghe
  let i = 2; melody = [];
  for (let k = 0; k < 64; k++) {
    if (k % 8 === 0 || Math.random() < 0.28) { i = Math.max(0, Math.min(PENTA.length - 1, i + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)])); melody.push(PENTA[i]); }
    else melody.push(null);
  }
}
function tick() {
  while (nextT < ctx.currentTime + 0.25) {
    const bar = Math.floor(step / 8) % 8, s = step % 8, ch = CHORDS[bar], t = nextT;
    if (s === 0) note("triangle", ch[0], t, STEP * 6, 0.11, musicBus, { a: 0.02 });
    if (s === 4) note("triangle", ch[0] + 12, t, STEP * 2.5, 0.06, musicBus, { a: 0.02 });
    // rải hợp âm: lên rồi xuống
    const arp = [1, 2, 3, 4, 3, 2, 1, 2][s];
    note("triangle", ch[arp], t, STEP * 1.6, 0.035, musicBus, { a: 0.01 });
    const m = melody[step % 64];
    if (m && step % 128 >= 32) note("square", m, t, STEP * 1.4, 0.018, musicBus, { lp: 1800, a: 0.01 });
    if (s % 2 === 1) noise(t, 0.04, 0.012, musicBus, 7000);
    nextT += STEP; step++;
    if (step % 64 === 0) newMelody();
  }
}
function musicOn() {
  if (!opt.music || timer || document.hidden) return;
  if (!audio()) return;
  if (ctx.state === "suspended") ctx.resume();
  if (!melody.length) newMelody();
  nextT = ctx.currentTime + 0.1;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setValueAtTime(Math.max(0.0001, musicBus.gain.value), ctx.currentTime);
  musicBus.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 1.5);
  timer = setInterval(tick, 60); tick();
}
function musicOff() {
  if (!timer) return;
  clearInterval(timer); timer = null;
  if (ctx) { musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setValueAtTime(0.0001, ctx.currentTime); }
}

export const soundOpt = () => ({ ...opt });
export function setSound(k, v) {
  opt[k] = v; keep();
  if (k === "music") v ? musicOn() : musicOff();
  if (k === "sfx" && v) sfx("pick");
}

// Trình duyệt chỉ cho phát tiếng sau lần chạm đầu tiên, nên nhạc bắt đầu từ lần chạm đó.
let unlocked = false;
export function initSound(root) {
  const first = () => {
    if (unlocked) return; unlocked = true;
    if (!audio()) return;
    ctx.resume?.();
    musicOn();
  };
  root.addEventListener("pointerdown", first, true);
  root.addEventListener("keydown", first, true);
  document.addEventListener("visibilitychange", () => { if (document.hidden) musicOff(); else if (unlocked) musicOn(); });
}
