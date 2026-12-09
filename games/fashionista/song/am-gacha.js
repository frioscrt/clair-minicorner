// Âm thanh quay gacha (Phong 09/12). Tự tạo bằng Web Audio như mọi tiếng khác (games/chung/am-thanh.js), không tải file.
// Hai máy, hai giọng:
//  - "pearl"   máy đặc biệt Maison Pearl ở sảnh Glass Office: sang, trong, vang: đàn hạc, hộp nhạc, chuông, ngọc thuỷ tinh,
//               nền hợp âm êm. Nổ khác nhau theo độ hiếm: gift < common < rare < set (set có cả dàn: trầm, đàn hạc, chuông, vỗ tay).
//  - "capsule" máy gacha thường (8.1, phố Neon Y2K, CHƯA dựng máy): đồ chơi nhựa vui nhộn: xu rơi khe, tay quay lạch cạch,
//               viên nang lăn ra, vặn mở "pục". Độ hiếm: common / rare / super (rất hiếm).
// Nhịp tiếng khớp nhịp hình ở playSpin (song/gacha-ve.js): 1 lượt quay-1 0ms, quay-2 380, rơi 760, lắc 1140, nổ 1800;
// nhiều lượt: ngọc rơi mỗi 110ms (rơi 0,3s), lộ màu 1500. Máy thường dùng CAPSULE_T bên dưới khi dựng 8.1.
import { registerSounds, play } from "../../chung/am-thanh.js";

export const PEARL_T = { crank: 380, drop: 760, shake: 1140, burst: 1800, trayGap: 110, trayFall: 300, reveal: 1500 };
export const CAPSULE_T = { crank: 300, drop: 1000, open: 1700, trayGap: 120, reveal: 1600 };
const RANK = { set: 0, super: 0, rare: 1, common: 2, gift: 3 };
export const bestOf = (kinds) => [...kinds].sort((a, b) => (RANK[a] ?? 9) - (RANK[b] ?? 9))[0] || "gift";

let bus = null;   // đường tiếng của lượt quay đang chạy: bấm "bỏ qua" thì tắt nhanh phần còn lại
const N = (n) => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); return 440 * 2 ** (({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + (+m[3] + 1) * 12 - 69) / 12); };

// ---- nhạc cụ riêng ----
// đàn hạc: sine + bồi âm nhẹ, tắt dài
const harp = (S, t, n, vol, out) => { const f = N(n); S.osc(t, f, "sine", 1.1, vol, out, 0.004); S.osc(t, f * 2, "sine", 0.5, vol * 0.25, out, 0.004); S.osc(t, f * 3, "triangle", 0.18, vol * 0.08, out, 0.004); };
// ngọc thuỷ tinh chạm: hai tần số không hoà âm, rất ngắn
const clink = (S, t, f, vol, out) => { S.osc(t, f, "sine", 0.16, vol, out, 0.001); S.osc(t, f * 2.71, "sine", 0.07, vol * 0.5, out, 0.001); S.noise(t, { dur: 0.012, vol: vol * 0.6, hp: 5000, out }); };
// nền hợp âm êm (pad): sine lệch nhẹ, vào chậm, tắt chậm
function pad(S, t, notes, dur, vol, out) {
  for (const n of notes) for (const d of [-7, 7]) {
    const o = S.ctx.createOscillator(), g = S.ctx.createGain();
    o.type = "triangle"; o.frequency.value = N(n); o.detune.value = d;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
  }
}
// tiếng lấp lánh rắc lên: chuông cao ngẫu nhiên thưa dần
function shimmer(S, t, dur, vol, out, pool = ["E7", "G7", "B7", "C8", "D8"]) {
  for (let k = 0, x = 0; x < dur; k++, x += 0.045 + k * 0.006) S.inst("bell", t + x, N(pool[(k * 3 + (Math.random() * 2 | 0)) % pool.length]), 0.3, vol * (1 - x / dur * 0.7), out);
}
const swish = (S, t, vol, out, f = 3200, dur = 0.14) => S.noise(t, { dur, vol, bp: f, a: dur * 0.4, out });
// trầm êm (không gắt): sine trượt xuống
function boom(S, t, vol, out) { const o = S.osc(t, 110, "sine", 0.9, vol, out, 0.01); o.frequency.exponentialRampToValueAtTime(55, t + 0.6); S.noise(t, { dur: 0.35, vol: vol * 0.25, hp: 60, lp: 500, a: 0.01, out }); }

// ---- máy đặc biệt: nổ vỏ sò theo độ hiếm ----
function pearlBurst(S, t, best, out) {
  swish(S, t, 0.1, out, 2200, 0.18);   // vỏ sò mở
  if (best === "gift") { S.seq("bell", t + 0.05, ["G6", "C7", "E7"], 0.08, 0.4, 0.05); return; }
  if (best === "common") { S.seq("kalimba", t + 0.04, ["C6", "E6", "G6", "C7"], 0.07, 0.35, 0.08); shimmer(S, t + 0.25, 0.4, 0.03, out); return; }
  const gl = ["C5", "D5", "E5", "G5", "A5", "C6", "D6", "E6", "G6", "A6", "C7"];
  if (best === "rare") {
    gl.forEach((n, i) => harp(S, t + 0.03 + i * 0.03, n, 0.06, out));
    S.seq("bell", t + 0.38, [["E6", "G6", "B6"], ["G6", "B6", "E7"]].flat(), 0.06, 0.6, 0.045);
    pad(S, t + 0.3, ["E4", "G4", "B4", "D5"], 1.6, 0.025, out);
    shimmer(S, t + 0.45, 0.7, 0.03, out);
    return;
  }
  // set: dàn đầy đủ (sang nhất)
  boom(S, t, 0.3, out);
  [...gl, "D7", "E7", "G7"].forEach((n, i) => harp(S, t + 0.02 + i * 0.026, n, 0.065, out));
  pad(S, t + 0.15, ["C4", "E4", "G4", "B4", "D5"], 2.4, 0.03, out);
  S.seq("bell", t + 0.45, ["G6", "C7", "E7", "G7"], 0.11, 0.9, 0.06);
  S.inst("bell", t + 0.92, N("C8"), 1.2, 0.05, out);
  S.seq("bass", t + 0.45, ["C3", null, "G3", null, "C3"], 0.11, 0.3, 0.16);
  S.inst("clap", t + 0.9, 0, 0, 0.09, out); S.inst("clap", t + 1.12, 0, 0, 0.09, out);
  shimmer(S, t + 0.6, 1.3, 0.035, out);
}
// 1 lượt: bỏ vé → tay quay + hộp nhạc → ngọc rơi nảy → lắc rộn → nổ
function pearlOne(S, t, best, out) {
  const T = PEARL_T, s = (ms) => t + ms / 1000;
  swish(S, t, 0.12, out); S.inst("bell", s(120), N("E7"), 0.3, 0.035, out);                       // vé lướt vào khe + "ting"
  ["C6", "E6", "G6", "B6"].forEach((n, i) => {                                                    // tay quay: lạch cách + hộp nhạc
    const x = s(T.crank) + i * 0.095; S.noise(x, { dur: 0.022, vol: 0.2, bp: 2400, out }); S.inst("bell", x + 0.01, N(n), 0.4, 0.055, out);
  });
  [0, 0.12, 0.2, 0.25].forEach((d, i) => clink(S, s(T.drop) + 0.33 + d, 2300 + i * 90, 0.14 * 0.6 ** i, out));   // ngọc rơi chạm khay, nảy
  for (let k = 0; k < 9; k++) S.noise(s(T.shake) + k * 0.07, { dur: 0.03, vol: 0.03 + k * 0.006, bp: 3800 + (k % 2) * 900, out });   // lắc
  const up = S.osc(s(T.shake), 600, "sine", 0.68, 0.025, out, 0.5); up.frequency.exponentialRampToValueAtTime(best === "set" ? 1800 : 1300, s(T.burst));   // căng dần
  pearlBurst(S, s(T.burst), best, out);
}
// nhiều lượt: ngọc trắng rơi lần lượt vào khay → lộ màu cùng lúc → viên hiếm nhất nổ
function pearlTray(S, t, kinds, best, out) {
  const T = PEARL_T, scale = ["C6", "D6", "E6", "G6", "A6", "C7", "D7", "E7", "G7", "A7"];
  swish(S, t, 0.1, out); swish(S, t + 0.09, 0.07, out, 3800);
  kinds.slice(0, 10).forEach((k, i) => clink(S, t + (i * T.trayGap + T.trayFall) / 1000, N(scale[i]) * 0.9, 0.06, out));
  const r = t + T.reveal / 1000;
  swish(S, r - 0.25, 0.06, out, 5000, 0.3);
  S.seq("bell", r, ["C7", "E7", "G7"], 0.03, 0.5, 0.035);   // lộ màu cùng lúc
  pearlBurst(S, r + 0.08, best, out);
}

// ---- máy thường: viên nang nhựa ----
const clack = (S, t, vol, out, f = 900) => { S.noise(t, { dur: 0.04, vol: vol * 2, bp: f, out }); S.osc(t, f * 0.45, "triangle", 0.05, vol * 1.2, out, 0.001); };
function capsuleBurst(S, t, best, out) {
  const pc = S.osc(t, 300, "sine", 0.1, 0.18, out, 0.002); pc.frequency.exponentialRampToValueAtTime(900, t + 0.08);   // "pục" mở nắp
  if (best === "common") { S.seq("kalimba", t + 0.08, ["E6", "G6"], 0.08, 0.3, 0.09); return; }
  if (best === "rare") { S.seq("kalimba", t + 0.06, ["C6", "E6", "G6", "C7"], 0.06, 0.3, 0.09); S.inst("clap", t + 0.3, 0, 0, 0.09, out); S.seq("bell", t + 0.3, ["E7", "G7"], 0.08, 0.4, 0.04); return; }
  // super (rất hiếm): marimba chạy + huýt sáo "uiii" + chuông + vỗ tay
  S.seq("kalimba", t + 0.05, ["C5", "E5", "G5", "C6", "E6", "G6", "C7"], 0.05, 0.3, 0.09);
  S.inst("whistle", t + 0.4, N("G5"), 0.18, 0.08, out); S.inst("whistle", t + 0.6, N("C6"), 0.4, 0.08, out);
  S.seq("bell", t + 0.6, ["C7", "E7", "G7", "C8"], 0.07, 0.5, 0.05);
  S.seq("bass", t + 0.4, ["C3", null, "G3", "C3"], 0.1, 0.25, 0.18);
  [0.6, 0.8, 0.9].forEach((d) => S.inst("clap", t + d, 0, 0, 0.1, out));
}
function capsuleOne(S, t, best, out) {
  const T = CAPSULE_T, s = (ms) => t + ms / 1000;
  clink(S, t, 2900, 0.07, out); clink(S, t + 0.09, 3300, 0.05, out); clink(S, t + 0.15, 3100, 0.035, out); clack(S, t + 0.22, 0.08, out, 600);   // xu rơi vào khe
  for (let i = 0; i < 4; i++) clack(S, s(T.crank) + i * 0.15, 0.16, out, 800 + i * 60);           // tay quay: cạch cạch
  S.noise(s(T.drop), { dur: 0.1, vol: 0.4, hp: 80, lp: 700, out }); S.osc(s(T.drop), 140, "sine", 0.12, 0.2, out, 0.002);                                // viên nang rơi "bộp"
  for (let k = 0; k < 7; k++) clack(S, s(T.drop) + 0.12 + k * 0.07, 0.05 * (1 - k / 9), out, 1400 - k * 50);   // lăn lọc cọc ra cửa
  S.noise(s(T.open) - 0.25, { dur: 0.2, vol: 0.06, bp: 1800, a: 0.1, out });                        // vặn nắp
  capsuleBurst(S, s(T.open), best, out);
}
function capsuleTray(S, t, kinds, best, out) {
  const T = CAPSULE_T;
  for (let i = 0; i < 4; i++) clink(S, t + i * 0.06, 2800 + (i % 2) * 400, 0.05, out); clack(S, t + 0.25, 0.08, out, 600);   // nắm xu đổ vào khe
  kinds.slice(0, 10).forEach((k, i) => { const x = t + 0.3 + i * T.trayGap / 1000; clack(S, x, 0.1, out, 700 + (i % 3) * 120); });
  const r = t + T.reveal / 1000;
  for (let i = 0; i < Math.min(kinds.length, 10); i++) { const o = S.osc(r + i * 0.025, 320, "sine", 0.06, 0.06, out, 0.002); o.frequency.exponentialRampToValueAtTime(950, r + i * 0.025 + 0.05); }
  capsuleBurst(S, r + 0.3, best, out);
}

registerSounds({
  gaSpin: (t, o, S) => {
    const out = S.ctx.createGain(); out.connect(S.out); bus = out;
    const kinds = o.kinds.length ? o.kinds : ["gift"], best = bestOf(kinds), one = kinds.length === 1;
    const cap = o.machine === "capsule";
    if (one) (cap ? capsuleOne : pearlOne)(S, t, best, out);
    else (cap ? capsuleTray : pearlTray)(S, t, kinds, best, out);
  },
  gaBurst: (t, o, S) => { const out = S.ctx.createGain(); out.connect(S.out); (o.machine === "capsule" ? capsuleBurst : pearlBurst)(S, t, o.best, out); },
});

/** Phát tiếng cả lượt quay, khớp nhịp hình. machine: "pearl" | "capsule"; kinds: độ hiếm từng viên. Trả về hàm tắt (bấm bỏ qua). */
export function spinSound(machine, kinds) {
  bus = null; play("gaSpin", { i: { machine, kinds } });
  const mine = bus;
  return () => { if (mine && mine === bus) { mine.gain.setTargetAtTime(0, mine.context.currentTime, 0.04); bus = null; } };
}
/** Chỉ tiếng nổ theo độ hiếm (dùng khi bỏ qua giữa chừng, để vẫn nghe được viên mình trúng). */
export const burstSound = (machine, best) => play("gaBurst", { i: { machine, best } });
