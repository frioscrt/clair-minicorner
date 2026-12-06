/* Âm thanh chung cho các game Port Lumi (Fashionista + 4 tiệm làm thêm).
   Clair chốt 06/12: trộn hai cách.
   - Tiếng bấm, mở/đóng, xu, lên cấp, thông báo và nhạc nền: tự tạo bằng Web Audio (nhẹ, hợp pixel 8-bit).
   - Tiếng đời thường (bước chân, cửa, vải, xu leng keng, lật sách): file thu sẵn CC0 trong ./tieng/
     (nguồn và giấy phép ở ./tieng/NGUON.md). Muốn thay một tiếng tự tạo bằng file: thêm file vào ./tieng/
     rồi khai trong registerSounds({ ten: ["file1", "file2"] }).
   Phong cách: dịu, ấm, không chói; tiếng bấm ngắn dưới 0,1 giây; nhạc nền nhỏ, không át tiếng.
   Một công tắc Tiếng + một công tắc Nhạc dùng chung cho mọi game (lưu ở máy, khoá KEY).
   Ở chế độ ca (?shift=1, game nhỏ mở trong Fashionista) game nhỏ không phát nhạc: nhạc của Fashionista vẫn chạy.
   iPhone/iPad chỉ cho phát tiếng sau lần chạm đầu tiên: module tự mở khoá ở lần chạm/phím đầu. */

const KEY = "portlumi:am-thanh";
const st = { sfx: true, music: true };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
export const SHIFT = new URLSearchParams(location.search).get("shift") === "1";

let ctx = null, master, sfxBus, musicBus, musicTone, pulse25, pulse12, noiseBuf;
const listeners = new Set();
function ac() {
  if (ctx) return ctx;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.gain.value = st.sfx ? 0.8 : 0; sfxBus.connect(master);
  musicTone = ctx.createBiquadFilter(); musicTone.type = "lowpass"; musicTone.frequency.value = 6000; musicTone.connect(master);
  musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(musicTone);
  // sóng xung 25% và 12,5% cho tiếng kiểu máy chơi game cũ
  const pw = (d) => { const n = 32, re = new Float32Array(n), im = new Float32Array(n); for (let k = 1; k < n; k++) im[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * d); return ctx.createPeriodicWave(re, im); };
  pulse25 = pw(0.25); pulse12 = pw(0.125);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}

// ---- mở khoá ở lần chạm đầu (iOS), tạm dừng khi ẩn app ----
let unlocked = false;
export function unlock() {
  const c = ac(); if (!c) return;
  if (c.state !== "running") c.resume?.();
  if (!unlocked) {
    unlocked = true;
    const b = c.createBufferSource(); b.buffer = c.createBuffer(1, 1, 22050); b.connect(c.destination); b.start(0);
    preload();
    if (want) startSong();
  }
}
for (const ev of ["pointerdown", "touchend", "keydown"]) addEventListener(ev, unlock, { capture: true, passive: true });
document.addEventListener("visibilitychange", () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend?.(); else if (unlocked) ctx.resume?.();
});

// ---- công tắc ----
export const settings = {
  get sfx() { return st.sfx; }, get music() { return st.music; },
  setSfx(on) { st.sfx = !!on; keep(); if (sfxBus) sfxBus.gain.setTargetAtTime(on ? 0.8 : 0, ctx.currentTime, 0.02); listeners.forEach((f) => f(st)); },
  setMusic(on) { st.music = !!on; keep(); if (on) startSong(); else stopSong(); listeners.forEach((f) => f(st)); },
  onChange(f) { listeners.add(f); return () => listeners.delete(f); },
};
// game khác (cùng máy) đổi công tắc thì game này theo
addEventListener("storage", (e) => {
  if (e.key !== KEY) return;
  try { const n = JSON.parse(e.newValue || "{}"); if (n.sfx !== st.sfx) settings.setSfx(n.sfx); if (n.music !== st.music) settings.setMusic(n.music); } catch (er) {}
});

// ---- file thu sẵn ----
const BASE = new URL("./tieng/", import.meta.url);
const bufs = new Map();
function load(name) {
  if (!bufs.has(name)) {
    const p = fetch(new URL(name + ".mp3", BASE)).then((r) => { if (!r.ok) throw new Error(name); return r.arrayBuffer(); })
      .then((b) => new Promise((res, rej) => ac().decodeAudioData(b, res, rej)))
      .catch(() => null);
    bufs.set(name, p);
  }
  return bufs.get(name);
}
const loaded = new Map();
function playBuf(name, { vol = 1, rate = 1, at = 0 } = {}) {
  const b = loaded.get(name);
  const go = (buf) => {
    if (!buf || !st.sfx) return;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buf; s.playbackRate.value = rate; g.gain.value = vol;
    s.connect(g); g.connect(sfxBus); s.start(ctx.currentTime + at);
  };
  if (b) return go(b);
  const t0 = performance.now();
  load(name).then((buf) => { if (buf) loaded.set(name, buf); if (performance.now() - t0 < 350) go(buf); });   // tải chậm quá thì bỏ, khỏi kêu trễ
}
const FILES = {
  // bước chân Lina theo mặt đường; 5 bản mỗi loại, đổi ngẫu nhiên cho khỏi lặp
  ...Object.fromEntries(["wood", "concrete", "snow", "carpet", "grass"].map((s) => ["step-" + s, [0, 1, 2, 3, 4].map((i) => `footstep_${s}_00${i}`)])),
  "door-open": ["doorOpen_1", "doorOpen_2"],
  "door-close": ["doorClose_1", "doorClose_2", "doorClose_3", "doorClose_4"],
  cloth: ["cloth1", "cloth2", "cloth3", "cloth4"],
  coins: ["handleCoins"],
  "coins-small": ["handleCoins2"],
  page: ["bookFlip1", "bookFlip2", "bookFlip3"],
};
const FILE_VOL = { "step-wood": 0.32, "step-concrete": 0.3, "step-snow": 0.3, "step-carpet": 0.34, "step-grass": 0.28, "door-open": 0.45, "door-close": 0.45, cloth: 0.5, coins: 0.55, "coins-small": 0.6, page: 0.55 };
const lastPick = {};
function pickFile(name) {
  const a = FILES[name]; if (a.length === 1) return a[0];
  let i; do { i = Math.floor(Math.random() * a.length); } while (a.length > 1 && i === lastPick[name]);
  lastPick[name] = i; return a[i];
}
let preloadList = ["cloth", "coins", "coins-small", "door-open", "door-close", "step-wood", "step-concrete"];
function preload() { for (const n of preloadList) for (const f of FILES[n] || []) load(f).then((b) => b && loaded.set(f, b)); }
/** Thêm tiếng riêng của game: { ten: ["file", ...] } (file trong ./tieng/, bỏ đuôi .mp3) hoặc { ten: (S) => {...} } tự tạo. */
export function registerSounds(map, { vol = {}, preload: pre = [] } = {}) {
  for (const [k, v] of Object.entries(map)) { if (typeof v === "function") KIT[k] = v; else FILES[k] = v; }
  Object.assign(FILE_VOL, vol); preloadList = [...preloadList, ...pre];
  if (unlocked) preload();
}

// ---- khuôn tự tạo ----
// tone: một nốt có bao (attack nhanh, tắt dần); f2 = trượt cao độ tới f2
function tone(t, { f, f2, type = "square", dur = 0.08, vol = 0.2, a = 0.004, out = sfxBus, wave, lp }) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  if (wave === 25) o.setPeriodicWave(pulse25); else if (wave === 12) o.setPeriodicWave(pulse12); else o.type = type;
  o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let n = o; if (lp) { const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = lp; o.connect(fl); n = fl; }
  n.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.02);
}
function noise(t, { dur = 0.05, vol = 0.15, hp = 1000, lp = 12000, out = sfxBus, a = 0.002 }) {
  const s = ctx.createBufferSource(), g = ctx.createGain(), h = ctx.createBiquadFilter(), l = ctx.createBiquadFilter();
  s.buffer = noiseBuf; h.type = "highpass"; h.frequency.value = hp; l.type = "lowpass"; l.frequency.value = lp;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(h); h.connect(l); l.connect(g); g.connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
}
const N = (name) => { const m = /^([A-G])(#|b)?(-?\d)$/.exec(name); const s = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); return 440 * 2 ** ((s + (+m[3] + 1) * 12 - 69) / 12); };
const arp = (t, notes, gap, o) => notes.forEach((n, i) => tone(t + i * gap, { f: N(n), ...o }));
// bộ tiếng giao diện dùng chung
const KIT = {
  tap: (t) => tone(t, { f: 1320, f2: 990, wave: 25, dur: 0.045, vol: 0.07 }),
  open: (t) => arp(t, ["E5", "B5"], 0.05, { wave: 25, dur: 0.09, vol: 0.07 }),
  close: (t) => arp(t, ["B5", "E5"], 0.05, { wave: 25, dur: 0.08, vol: 0.06 }),
  toggle: (t) => tone(t, { f: 660, f2: 880, type: "triangle", dur: 0.07, vol: 0.12 }),
  coin: (t) => { tone(t, { f: N("B5"), wave: 25, dur: 0.07, vol: 0.08 }); tone(t + 0.07, { f: N("E6"), wave: 25, dur: 0.25, vol: 0.08 }); playBuf(pickFile("coins-small"), { vol: FILE_VOL["coins-small"] * 0.7, at: 0.02 }); },
  buy: (t) => { playBuf(pickFile("coins"), { vol: FILE_VOL.coins }); arp(t + 0.12, ["C6", "G6"], 0.06, { type: "triangle", dur: 0.12, vol: 0.1 }); },
  notify: (t) => { arp(t, ["A5", "E6"], 0.09, { type: "sine", dur: 0.22, vol: 0.16 }); arp(t, ["A6", "E7"], 0.09, { type: "sine", dur: 0.12, vol: 0.03 }); },
  phone: (t) => arp(t, ["G5", "C6", "E6"], 0.055, { type: "sine", dur: 0.12, vol: 0.12 }),
  err: (t) => { tone(t, { f: 220, f2: 180, wave: 25, dur: 0.12, vol: 0.06, lp: 1800 }); tone(t + 0.1, { f: 196, f2: 160, wave: 25, dur: 0.14, vol: 0.06, lp: 1800 }); },
  pop: (t) => tone(t, { f: 500, f2: 1100, type: "sine", dur: 0.06, vol: 0.1 }),
  sparkle: (t) => arp(t, ["E6", "G#6", "B6", "E7"], 0.04, { type: "triangle", dur: 0.14, vol: 0.05 }),
  star: (t, i = 0) => arp(t, [["C6", "E6"], ["E6", "G6"], ["G6", "C7"]][Math.min(2, i)], 0.06, { wave: 25, dur: 0.14, vol: 0.07 }),
  camera: (t) => { noise(t, { dur: 0.03, vol: 0.25, hp: 2500 }); noise(t + 0.06, { dur: 0.06, vol: 0.18, hp: 1500, lp: 6000 }); tone(t + 0.02, { f: 2400, f2: 1800, type: "square", dur: 0.02, vol: 0.03 }); },
  lvup: (t) => {   // kèn nhỏ chúc mừng
    const o = { wave: 25, vol: 0.08 };
    arp(t, ["C5", "E5", "G5"], 0.09, { ...o, dur: 0.1 }); tone(t + 0.27, { f: N("C6"), ...o, dur: 0.5 });
    arp(t, ["C4", "C4", "G4"], 0.09, { type: "triangle", dur: 0.1, vol: 0.12 }); tone(t + 0.27, { f: N("C5"), type: "triangle", dur: 0.5, vol: 0.12 });
    arp(t + 0.3, ["E7", "G7", "C8"], 0.05, { type: "triangle", dur: 0.1, vol: 0.03 });
  },
  win: (t) => { arp(t, ["G5", "C6", "E6", "G6"], 0.08, { wave: 25, dur: 0.12, vol: 0.07 }); tone(t + 0.32, { f: N("C7"), wave: 25, dur: 0.45, vol: 0.06 }); arp(t, ["C4", "G4", "C5"], 0.12, { type: "triangle", dur: 0.2, vol: 0.12 }); },
  lose: (t) => { arp(t, ["E5", "D#5", "D5"], 0.16, { wave: 25, dur: 0.18, vol: 0.06, lp: 2500 }); tone(t + 0.48, { f: N("C#5"), wave: 25, dur: 0.5, vol: 0.06, lp: 2000 }); },
  draw: (t) => arp(t, ["E5", "G5", "E5"], 0.1, { type: "triangle", dur: 0.14, vol: 0.1 }),
};
/** Phát một tiếng theo tên: tiếng tự tạo trong KIT hoặc file trong FILES. opt.i: tham số cho tiếng tự tạo (vd sao thứ mấy). */
export function play(name, opt = {}) {
  if (!st.sfx || !ac() || !unlocked) return;
  if (KIT[name]) { try { KIT[name](ctx.currentTime + 0.01 + (opt.at || 0), opt.i); } catch (e) {} return; }
  if (FILES[name]) playBuf(pickFile(name), { vol: (opt.vol ?? 1) * (FILE_VOL[name] ?? 0.5), rate: opt.rate || 1, at: opt.at || 0 });
}
/** Bước chân: mặt đường "wood" | "concrete" | "snow" | "carpet" | "grass". */
export function step(surface) {
  play("step-" + surface, { rate: 0.94 + Math.random() * 0.12 });
}

// ---- nhạc nền: bộ chơi nhạc nhỏ, mỗi game khai bài của mình bằng registerSongs ----
// Bài: { bpm, chords: [["C4","E4","G4","B4"], ...] (mỗi ô nhịp một hợp âm),
//        melody: ["E5 - G5 - B4 - C5 -", ...] (8 móc đơn mỗi ô; "-" ngân, "." nghỉ),
//        bass: "R.5.R.5." (8 móc; R gốc, 5 quãng năm, 8 quãng tám, "." nghỉ), pad: "arp" | "hold",
//        drums: "k.h.s.k.hs" (8 móc; k trống trầm, s trống con, h chũm choẹ), lead: 25 | 12 | "triangle" }
const SONGS = {};
export function registerSongs(map) { Object.assign(SONGS, map); }
let want = null, mood = "day", playing = null, timer = 0, nextT = 0, stepI = 0;
/** Chọn bài: music("pho") / music("nha", "night") / music(null) để tắt. Gọi mỗi khung hình cũng được: cùng bài thì bỏ qua. */
export function music(name, m = "day") {
  if (SHIFT) return;
  if (name === want && m === mood) return;
  const moodOnly = name === want; want = name; mood = m;
  if (!ctx || !unlocked || !st.music) return;
  if (moodOnly && playing) return applyMood();
  startSong();
}
function applyMood() {
  const t = ctx.currentTime, night = mood === "night";
  musicTone.frequency.setTargetAtTime(night ? 1400 : 6000, t, 0.4);
  musicBus.gain.setTargetAtTime(st.music && playing ? (night ? 0.45 : 0.62) : 0, t, 0.4);
}
function startSong() {
  if (!ctx || !unlocked || !st.music || SHIFT || !want || !SONGS[want]) { if (!want) stopSong(); return; }
  if (playing === want) return applyMood();
  if (playing === "__fade") return;   // đang tắt dần bài cũ: hết tắt sẽ tự mở bài đang chọn
  const t = ctx.currentTime;
  if (playing) { musicBus.gain.setTargetAtTime(0, t, 0.15); clearInterval(timer); timer = 0; setTimeout(() => { playing = null; startSong(); }, 450); playing = "__fade"; return; }
  playing = want; stepI = 0; nextT = t + 0.08;
  musicBus.gain.cancelScheduledValues(t); musicBus.gain.setValueAtTime(0.0001, t);
  applyMood();
  clearInterval(timer); timer = setInterval(schedule, 60); schedule();
}
function stopSong() {
  clearInterval(timer); timer = 0; playing = null;
  if (ctx) musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
}
const SEMI = { R: 0, 3: 3, 5: 7, 8: 12, 7: 10 };
function schedule() {
  const s = SONGS[playing]; if (!s || !ctx) return;
  const slow = mood === "night" ? 0.88 : 1, e = 60 / (s.bpm * slow) / 2;   // độ dài một móc đơn
  const bars = s.chords.length;
  while (nextT < ctx.currentTime + 0.25) {
    const bar = Math.floor(stepI / 8) % bars, k = stepI % 8, t = nextT + (k % 2 ? (s.swing || 0) * e : 0);
    const ch = s.chords[bar].map(N), root = ch[0];
    // giai điệu
    const mel = (s.melody[bar] || "").split(/\s+/);
    const tok = mel[k];
    if (tok && tok !== "-" && tok !== ".") {
      let len = 1; while (mel[k + len] === "-") len++;
      tone(t, { f: N(tok), wave: s.lead === 12 ? 12 : s.lead === "triangle" ? undefined : 25, type: s.lead === "triangle" ? "triangle" : undefined, dur: e * len * 0.92, vol: s.leadVol ?? 0.07, a: 0.01, out: musicBus, lp: 3500 });
    }
    // bè trầm
    const bt = (s.bass || "R.......")[k];
    if (bt && bt !== ".") tone(t, { f: root / 2 * 2 ** ((SEMI[bt] || 0) / 12), type: "triangle", dur: e * 1.6, vol: 0.2, a: 0.008, out: musicBus });
    // hợp âm: rải từng nốt hoặc ngân cả ô
    if (s.pad === "hold") { if (k === 0) ch.forEach((f) => tone(t, { f, type: "sine", dur: e * 7.6, vol: 0.035, a: 0.15, out: musicBus })); }
    else { const f = ch[(k + (bar % 2)) % ch.length] * 2; tone(t, { f, type: "triangle", dur: e * 0.9, vol: 0.028, out: musicBus }); }
    // trống nhẹ
    const d = (s.drums || "")[k];
    if (d === "k") tone(t, { f: 140, f2: 50, type: "sine", dur: 0.12, vol: 0.22, out: musicBus });
    else if (d === "s") noise(t, { dur: 0.08, vol: 0.06, hp: 1500, lp: 7000, out: musicBus });
    else if (d === "h") noise(t, { dur: 0.025, vol: 0.03, hp: 7000, out: musicBus });
    nextT += e; stepI++;
  }
}
