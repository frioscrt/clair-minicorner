/* Âm thanh chung cho các game Port Lumi (Fashionista + 4 tiệm làm thêm).
   Clair chốt 06/12: trộn hai cách.
   - Tiếng bấm, mở/đóng, xu, lên cấp, thông báo và nhạc nền: tự tạo bằng Web Audio.
   - Tiếng đời thường (bước chân, cửa, vải, xu leng keng, lật sách): file thu sẵn CC0 trong ./tieng/
     (nguồn và giấy phép ở ./tieng/NGUON.md). Muốn thay một tiếng tự tạo bằng file: thêm file vào ./tieng/
     rồi khai trong registerSounds({ ten: ["file1", "file2"] }).
   Phong cách (Clair 06/12): vui tươi, nhộn, dễ thương, KHÔNG phải 8-bit. Nhạc cụ tròn tiếng: kalimba/marimba,
   chuông (music box), piano điện, đàn gảy kiểu ukulele, huýt sáo; trống nhẹ (vỗ tay, lắc, búng tay); có tiếng vang phòng.
   Tiếng bấm ngắn dưới 0,1 giây; nhạc nền nhỏ, không át tiếng.
   Một công tắc Tiếng + một công tắc Nhạc dùng chung cho mọi game (lưu ở máy, khoá KEY).
   Ở chế độ ca (?shift=1, game nhỏ mở trong Fashionista) game nhỏ không phát nhạc: nhạc của Fashionista vẫn chạy.
   iPhone/iPad chỉ cho phát tiếng sau lần chạm đầu tiên: module tự mở khoá ở lần chạm/phím đầu. */

const KEY = "portlumi:am-thanh";
const st = { sfx: true, music: true };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
export const SHIFT = new URLSearchParams(location.search).get("shift") === "1";

let ctx = null, master, sfxBus, musicBus, musicTone, noiseBuf, verb;
const listeners = new Set();
function ac() {
  if (ctx) return ctx;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
  // tiếng vang phòng: tạo đáp ứng xung bằng tiếng ồn tắt dần (khỏi tải file)
  verb = ctx.createConvolver();
  const len = Math.floor(ctx.sampleRate * 1.4), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
  verb.buffer = ir; verb.connect(master);
  const wet = (g, w) => { const s = ctx.createGain(); s.gain.value = w; g.connect(s); s.connect(verb); };
  sfxBus = ctx.createGain(); sfxBus.gain.value = st.sfx ? 0.8 : 0; sfxBus.connect(master); wet(sfxBus, 0.12);
  musicTone = ctx.createBiquadFilter(); musicTone.type = "lowpass"; musicTone.frequency.value = 9000; musicTone.connect(master); wet(musicTone, 0.22);
  musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(musicTone);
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

// ---- nhạc cụ tự tạo (dùng chung cho tiếng lẻ và nhạc nền) ----
const N = (name) => { const m = /^([A-G])(#|b)?(-?\d)$/.exec(name); const s = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); return 440 * 2 ** ((s + (+m[3] + 1) * 12 - 69) / 12); };
function env(g, t, vol, a, dur) {
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}
function osc(t, f, type, dur, vol, out, a = 0.003, detune = 0) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = f; o.detune.value = detune; env(g, t, vol, a, dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05); return o;
}
function noise(t, { dur = 0.05, vol = 0.15, hp = 1000, lp = 12000, out = sfxBus, a = 0.002, bp }) {
  const s = ctx.createBufferSource(), g = ctx.createGain(), h = ctx.createBiquadFilter(), l = ctx.createBiquadFilter();
  s.buffer = noiseBuf; h.type = bp ? "bandpass" : "highpass"; h.frequency.value = bp || hp; if (bp) h.Q.value = 1.2;
  l.type = "lowpass"; l.frequency.value = lp; env(g, t, vol, a, dur);
  s.connect(h); h.connect(l); l.connect(g); g.connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
}
const INST = {
  // kalimba / marimba: tiếng gỗ tròn, gõ một cái tắt nhanh
  kalimba(t, f, dur, vol, out) { const d = Math.min(0.9, Math.max(0.35, dur)); osc(t, f, "sine", d, vol, out); osc(t, f * 4.01, "sine", 0.09, vol * 0.35, out); osc(t, f * 2, "sine", d * 0.4, vol * 0.12, out); },
  // chuông / hộp nhạc: lấp lánh, ngân dài
  bell(t, f, dur, vol, out) { osc(t, f, "sine", 1.2, vol, out); osc(t, f * 2.76, "sine", 0.45, vol * 0.3, out); osc(t, f * 5.4, "sine", 0.18, vol * 0.12, out); },
  // piano điện (FM): ấm, hơi "ting" ở đầu nốt
  epiano(t, f, dur, vol, out) {
    const c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
    c.frequency.value = f; m.frequency.value = f; mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(f * 0.15, t + 0.35);
    m.connect(mg); mg.connect(c.frequency); env(g, t, vol, 0.004, Math.max(0.3, dur)); c.connect(g); g.connect(out);
    c.start(t); m.start(t); c.stop(t + dur + 0.1); m.stop(t + dur + 0.1);
  },
  // đàn gảy kiểu ukulele: tiếng sáng, tắt nhanh
  pluck(t, f, dur, vol, out) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), fl = ctx.createBiquadFilter(), g = ctx.createGain(), d = Math.min(0.5, Math.max(0.2, dur));
    o.type = "sawtooth"; o2.type = "triangle"; o.frequency.value = o2.frequency.value = f; o2.detune.value = 6;
    fl.type = "lowpass"; fl.frequency.setValueAtTime(f * 7, t); fl.frequency.exponentialRampToValueAtTime(f * 1.2, t + d * 0.7);
    env(g, t, vol, 0.002, d); o.connect(fl); o2.connect(fl); fl.connect(g); g.connect(out); o.start(t); o2.start(t); o.stop(t + d + 0.05); o2.stop(t + d + 0.05);
  },
  // huýt sáo: tròn, có rung nhẹ khi ngân
  whistle(t, f, dur, vol, out) {
    const o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(f * 0.97, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.04);
    lfo.frequency.value = 5.8; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.012, t + Math.min(0.25, dur));
    lfo.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03); g.gain.setValueAtTime(vol * 0.85, t + Math.max(0.04, dur - 0.05)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.06);
    o.connect(g); g.connect(out); o.start(t); lfo.start(t); o.stop(t + dur + 0.1); lfo.stop(t + dur + 0.1);
    noise(t, { dur: 0.05, vol: vol * 0.15, bp: f * 2, out });
  },
  // bè trầm: tròn, nảy
  bass(t, f, dur, vol, out) { const d = Math.min(0.45, dur); osc(t, f, "sine", d, vol, out, 0.006); osc(t, f * 2, "triangle", d * 0.5, vol * 0.25, out, 0.006); },
  // trống nhẹ
  kick(t, f, dur, vol, out) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.12); env(g, t, vol, 0.003, 0.18); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.25); },
  clap(t, f, dur, vol, out) { for (let i = 0; i < 3; i++) noise(t + i * 0.011, { dur: i === 2 ? 0.12 : 0.02, vol, bp: 1400, lp: 6000, out }); },
  snap(t, f, dur, vol, out) { noise(t, { dur: 0.04, vol, bp: 2600, out }); osc(t, 1900, "sine", 0.02, vol * 0.4, out); },
  shaker(t, f, dur, vol, out) { noise(t, { dur: 0.06, vol, hp: 6500, a: 0.012, out }); },
  block(t, f, dur, vol, out) { osc(t, 1200, "sine", 0.05, vol, out); osc(t, 1200 * 2.7, "sine", 0.02, vol * 0.3, out); },
};
const inst = (name, t, note, dur, vol, out = sfxBus) => INST[name](t, typeof note === "string" ? N(note) : note, dur, vol, out);
const seq = (name, t, notes, gap, dur, vol) => notes.forEach((n, i) => n && inst(name, t + i * gap, n, dur, vol));

// bộ tiếng giao diện dùng chung: tròn, vui, dễ thương
const KIT = {
  tap: (t) => { inst("kalimba", t, "G6", 0.12, 0.09); },
  open: (t) => seq("kalimba", t, ["C6", "G6"], 0.06, 0.2, 0.09),
  close: (t) => seq("kalimba", t, ["G6", "C6"], 0.06, 0.18, 0.07),
  toggle: (t) => { const o = osc(t, 500, "sine", 0.09, 0.12, sfxBus); o.frequency.exponentialRampToValueAtTime(1100, t + 0.07); },
  pop: (t) => { const o = osc(t, 420, "sine", 0.08, 0.13, sfxBus); o.frequency.exponentialRampToValueAtTime(1300, t + 0.06); },
  coin: (t) => { seq("bell", t, ["B6", "E7"], 0.075, 0.3, 0.07); playBuf(pickFile("coins-small"), { vol: FILE_VOL["coins-small"] * 0.6, at: 0.02 }); },
  buy: (t) => { playBuf(pickFile("coins"), { vol: FILE_VOL.coins }); seq("kalimba", t + 0.12, ["C6", "E6", "G6"], 0.06, 0.25, 0.08); },
  notify: (t) => seq("bell", t, ["E6", "A6"], 0.11, 0.4, 0.09),
  phone: (t) => seq("kalimba", t, ["G5", "C6", "E6", "G6"], 0.05, 0.25, 0.08),
  err: (t) => { const o = osc(t, 330, "sine", 0.22, 0.12, sfxBus); o.frequency.exponentialRampToValueAtTime(220, t + 0.2); },
  sparkle: (t) => seq("bell", t, ["E6", "G#6", "B6", "E7"], 0.045, 0.3, 0.045),
  star: (t, i = 0) => { seq("bell", t, [["C6", "E6"], ["E6", "G6"], ["G6", "C7"]][Math.min(2, i)], 0.07, 0.4, 0.08); },
  camera: (t) => { noise(t, { dur: 0.03, vol: 0.22, hp: 2500 }); noise(t + 0.06, { dur: 0.06, vol: 0.15, hp: 1500, lp: 6000 }); },
  lvup: (t) => {   // chúc mừng: marimba chạy lên + chuông + vỗ tay
    seq("kalimba", t, ["C5", "E5", "G5", "C6", "E6", "G6"], 0.07, 0.3, 0.09);
    seq("bell", t + 0.42, ["C7", "G6", "C7"], 0.12, 0.6, 0.07);
    seq("bass", t, ["C3", null, null, "G3", null, null, "C3"], 0.07, 0.3, 0.2);
    inst("clap", t + 0.42, 0, 0, 0.1); inst("clap", t + 0.66, 0, 0, 0.1);
  },
  win: (t) => { seq("kalimba", t, ["G5", "C6", "E6", "G6", "C7"], 0.08, 0.3, 0.09); seq("bell", t + 0.4, ["E7", "C7"], 0.14, 0.6, 0.06); inst("clap", t + 0.4, 0, 0, 0.1); },
  lose: (t) => { const o = osc(t, 520, "sine", 0.7, 0.12, sfxBus, 0.02); o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(260, t + 0.6); seq("kalimba", t + 0.05, ["E5", null, "C5"], 0.18, 0.3, 0.06); },
  draw: (t) => seq("kalimba", t, ["E5", "G5", "E5"], 0.1, 0.25, 0.08),
};
// Đồ nghề cho tiếng tự tạo riêng của từng game: registerSounds({ ten: (t, i, S) => ... }) nhận S.ctx, S.out (đường tiếng lẻ),
// S.osc, S.noise, S.inst, S.seq và S.file(tên, { vol, rate, at }) để trộn thêm file thu sẵn.
const S = { get ctx() { return ctx; }, get out() { return sfxBus; }, osc, noise, inst, seq,
  file: (n, o = {}) => FILES[n] && playBuf(pickFile(n), { vol: (o.vol ?? 1) * (FILE_VOL[n] ?? 0.5), rate: o.rate || 1, at: o.at || 0 }) };
/** Phát một tiếng theo tên: tiếng tự tạo trong KIT hoặc file trong FILES. opt.i: tham số cho tiếng tự tạo (vd sao thứ mấy). */
export function play(name, opt = {}) {
  if (!st.sfx || !ac() || !unlocked) return;
  if (KIT[name]) { try { KIT[name](ctx.currentTime + 0.01 + (opt.at || 0), opt.i, S); } catch (e) {} return; }
  if (FILES[name]) playBuf(pickFile(name), { vol: (opt.vol ?? 1) * (FILE_VOL[name] ?? 0.5), rate: opt.rate || 1, at: opt.at || 0 });
}
/** Bước chân: mặt đường "wood" | "concrete" | "snow" | "carpet" | "grass". */
export function step(surface) { play("step-" + surface, { rate: 0.94 + Math.random() * 0.12 }); }

// ---- nhạc nền: bộ chơi nhạc nhỏ, mỗi game khai bài của mình bằng registerSongs ----
// Bài = { bpm, swing (0–0.3, nhún nhảy), chords: [["F3","A3","C4"], ...] mỗi ô nhịp một hợp âm,
//   melody: ["C5 . F5 . A5 - G5 F5", ...] mỗi ô 8 móc đơn ("-" ngân, "." nghỉ), lead: tên nhạc cụ,
//   leadB: nhạc cụ cho nửa sau bài (đổi màu cho đỡ chán), double: nhạc cụ đánh chồng giai điệu cao hơn 1 quãng tám ở nửa sau,
//   comp: { inst, pat: "x..x..x." } đệm hợp âm, bass: "1.3.2.3." (số = nốt thứ mấy của hợp âm, 8 = gốc cao), 
//   drums: { kick: "x...x...", clap: "..x...x.", shaker: "xxxxxxxx", snap, block }, vol: { lead, comp, bass, drums } }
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
  musicTone.frequency.setTargetAtTime(night ? 2200 : 9000, t, 0.4);
  musicBus.gain.setTargetAtTime(st.music && playing ? (night ? 0.42 : 0.6) : 0, t, 0.4);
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
const hit = (pat, k) => pat && pat[k] && pat[k] !== ".";
function schedule() {
  const s = SONGS[playing]; if (!s || !ctx) return;
  const slow = mood === "night" ? 0.86 : 1, e = 60 / (s.bpm * slow) / 2, V = { lead: 0.1, comp: 0.05, bass: 0.22, drums: 0.12, ...s.vol };
  const bars = s.chords.length, half = Math.floor(bars / 2);
  while (nextT < ctx.currentTime + 0.25) {
    const bar = Math.floor(stepI / 8) % bars, k = stepI % 8, t = nextT + (k % 2 ? (s.swing || 0) * e * 2 : 0);
    const ch = s.chords[bar].map(N), second = bar >= half;
    const human = () => 0.85 + Math.random() * 0.15;
    // giai điệu (nửa sau có thể đổi nhạc cụ và có bè chồng)
    const mel = (s.melody[bar] || "").split(/\s+/), tok = mel[k];
    if (tok && tok !== "-" && tok !== ".") {
      let len = 1; while (mel[k + len] === "-") len++;
      const f = N(tok), acc = k === 0 ? 1.1 : 1;
      inst(second && s.leadB ? s.leadB : s.lead, t, f, e * len * 0.95, V.lead * acc * human(), musicBus);
      if (second && s.double) inst(s.double, t, f * 2, e * len, V.lead * 0.3, musicBus);
    }
    // đệm hợp âm: rải nhẹ như gảy đàn
    if (s.comp && hit(s.comp.pat, k)) ch.forEach((f, i) => inst(s.comp.inst, t + i * 0.012, f, e * 1.6, V.comp * human(), musicBus));
    // bè trầm theo nốt của hợp âm
    const bt = (s.bass || "")[k];
    if (bt && bt !== ".") inst("bass", t, bt === "8" ? ch[0] : ch[Math.min(ch.length - 1, +bt - 1)] / 2, e * 1.4, V.bass * human(), musicBus);
    // trống nhẹ
    for (const [d, pat] of Object.entries(s.drums || {})) if (hit(pat, k)) inst(d, t, 0, e, V.drums * (d === "kick" ? 2.5 : d === "shaker" ? 0.45 : 1) * human(), musicBus);
    nextT += e; stepI++;
  }
}
