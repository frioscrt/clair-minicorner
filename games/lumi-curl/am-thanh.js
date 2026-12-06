// Âm thanh riêng của salon Lumi Curl (bộ chơi tiếng + công tắc dùng chung ở ../chung/am-thanh.js).
// Theo hướng Clair chốt 06/12: vui tươi, dễ thương, không 8-bit; trộn tiếng tự tạo và file thu sẵn CC0.
// - Tự tạo: kéo cắt "xoẹt xoẹt", bình xịt nước "xì xì", bọt gội lụp bụp, máy sấy ù ù (to lên khi kéo nhanh),
//   uốn xoăn "boing", duỗi "xèo", chuông cửa khi khách vào.
// - File thu sẵn (Kenney Foley Sounds, CC0, ../chung/tieng/lumi-curl/): nước xả khi gội xong, giọt nước, tiếng hất tóc.
// - Nhạc salon: đàn gảy kiểu ukulele + kalimba đệm nhún, nửa sau hộp nhạc; vỗ tay, mõ gỗ, lắc nhẹ.
//   Ở chế độ ca (?shift=1, mở trong Fashionista) bộ chung tự không phát bài này: nhạc Fashionista vẫn chạy, tiếng lẻ vẫn kêu.
import { registerSounds, registerSongs, play } from "../chung/am-thanh.js";

const snip = (t, S, up = 1) => {        // một nhát kéo: hai lưỡi kim loại chạm nhau
  S.noise(t, { dur: 0.035, vol: 0.45, bp: 4600 * up, out: S.out }); S.noise(t + 0.012, { dur: 0.02, vol: 0.25, bp: 7000 * up, out: S.out });
  S.osc(t, 3300 * up, "sine", 0.07, 0.07, S.out); S.osc(t + 0.004, 4950 * up, "sine", 0.04, 0.04, S.out);
};
const psst = (t, S, vol = 0.14) => S.noise(t, { dur: 0.12, vol, hp: 3800, lp: 11000, a: 0.012, out: S.out });

registerSounds({
  "curl-rinse": ["lumi-curl/sinkWater1", "lumi-curl/sinkWater2", "lumi-curl/sinkWater3"],
  "curl-drip": ["lumi-curl/drip1", "lumi-curl/drip2"],
  "curl-swish": ["lumi-curl/woosh1", "lumi-curl/woosh4"],
  // khách mở cửa: chuông gió nhỏ treo cửa
  "curl-door": (t, i, S) => { S.seq("bell", t, ["E6", "C6"], 0.16, 0.6, 0.07); S.seq("bell", t + 0.05, ["B6", "G6"], 0.16, 0.4, 0.025); },
  // kéo: xoẹt xoẹt, rồi tóc rơi lả tả
  "curl-snip": (t, i, S) => { snip(t, S); snip(t + 0.13, S, 1.08); S.noise(t + 0.26, { dur: 0.3, vol: 0.025, hp: 2500, lp: 7000, a: 0.08, out: S.out }); },
  // bình xịt: xì xì + một giọt nước
  "curl-spray": (t, i, S) => { psst(t, S); psst(t + 0.19, S, 0.12); S.file("curl-drip", { vol: 0.5, at: 0.42 }); },
  // bọt gội: bong bóng lụp bụp (gọi liên tục khi xoa, có giãn nhịp)
  "curl-foam": (t, i, S) => {
    const f = 520 + Math.random() * 520, o = S.osc(t, f, "sine", 0.06, 0.045, S.out, 0.004);
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.7, t + 0.045);
    S.noise(t, { dur: 0.04, vol: 0.02, bp: 900, out: S.out });
  },
  // uốn xoăn/gợn sóng: "boing" lò xo + chuông nhỏ
  "curl-boing": (t, i, S) => {
    const o = S.osc(t, 240, "sine", 0.42, 0.1, S.out, 0.008), q = S.ctx.createOscillator(), qg = S.ctx.createGain();
    o.frequency.setValueAtTime(240, t); o.frequency.exponentialRampToValueAtTime(i ? 820 : 620, t + 0.2);
    q.frequency.value = 16; qg.gain.value = 40; q.connect(qg); qg.connect(o.frequency); q.start(t); q.stop(t + 0.45);
    S.seq("kalimba", t + 0.22, i ? ["G6", "B6", "D7"] : ["G6", "D7"], 0.06, 0.25, 0.06);
  },
  // duỗi thẳng: kẹp duỗi "xèo" nhẹ rồi trượt xuống mượt
  "curl-straight": (t, i, S) => { S.noise(t, { dur: 0.38, vol: 0.06, hp: 4500, a: 0.03, out: S.out }); S.seq("kalimba", t + 0.12, ["D7", "B6", "G6"], 0.07, 0.25, 0.06); },
  // nhuộm: xịt + chuông đổi màu lấp lánh
  "curl-dye": (t, i, S) => { psst(t, S, 0.1); S.seq("bell", t + 0.16, ["C6", "E6", "G6", "C7"], 0.05, 0.4, 0.045); },
  // búi/tết: hất tóc + kalimba nảy lên
  "curl-updo": (t, i, S) => { S.file("curl-swish", { vol: 0.55 }); S.seq("kalimba", t + 0.12, ["E6", "G6", "C7"], 0.07, 0.25, 0.07); },
  // gỡ búi / thả tóc
  "curl-undo": (t, i, S) => { S.file("curl-swish", { vol: 0.4, rate: 0.85 }); S.seq("kalimba", t + 0.08, ["G6", "C6"], 0.07, 0.2, 0.05); },
  // gắn kẹp, nơ: tách + "ting"
  "curl-clip": (t, i, S) => { S.osc(t, 1800, "square", 0.015, 0.03, S.out); S.inst("bell", t + 0.04, "A6", 0.4, 0.07); },
  // sấy xong: tóc bồng bềnh lấp lánh
  "curl-fluffy": (t, i, S) => { S.seq("bell", t, ["G6", "B6", "D7", "G7"], 0.055, 0.4, 0.04); S.seq("kalimba", t, ["G5", "D6"], 0.11, 0.3, 0.06); },
  // máy sấy: bấm công tắc; tiếng ù chạy riêng (dryerOn/dryerMove/dryerOff bên dưới)
  "curl-dryer": (t, i, S) => {
    S.osc(t, 900, "sine", 0.03, 0.06, S.out);
    const c = S.ctx, n = c.createBufferSource(), bp = c.createBiquadFilter(), lp = c.createBiquadFilter(), g = c.createGain(), air = c.createGain();
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    let b = 0; for (let k = 0; k < len; k++) { b = 0.94 * b + 0.06 * (Math.random() * 2 - 1); d[k] = b * 3; }   // tiếng gió êm (đã lọc bớt tiếng rít)
    n.buffer = buf; n.loop = true; bp.type = "bandpass"; bp.frequency.value = 900; bp.Q.value = 0.6; lp.type = "lowpass"; lp.frequency.value = 3200;
    air.gain.value = 0.5; n.connect(bp); bp.connect(lp); lp.connect(air); air.connect(g);
    const m1 = c.createOscillator(), m2 = c.createOscillator(), mg = c.createGain();   // mô-tơ quay nhỏ
    m1.type = "triangle"; m1.frequency.value = 196; m2.type = "sine"; m2.frequency.value = 392; mg.gain.value = 0.06;
    m1.connect(mg); m2.connect(mg); mg.connect(g);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.25); g.connect(S.out);
    n.start(t); m1.start(t); m2.start(t);
    dryer = { c, g, air, bp, m1, nodes: [n, m1, m2] };
  },
}, { vol: { "curl-rinse": 0.42, "curl-drip": 0.45, "curl-swish": 0.5 }, preload: ["curl-rinse", "curl-drip", "curl-swish"] });

let dryer = null;
export function dryerOn() { dryerOff(); play("curl-dryer"); }
/** Gọi mỗi lần kéo máy sấy trên tóc: amount = quãng đường vừa kéo (điểm gương). Kéo nhanh thì gió mạnh, mô-tơ rít lên. */
export function dryerMove(amount) {
  if (!dryer) return;
  const { c, air, bp, m1 } = dryer, t = c.currentTime, k = Math.min(1, amount / 8);
  air.gain.cancelScheduledValues(t); air.gain.setTargetAtTime(0.5 + k * 0.9, t, 0.03); air.gain.setTargetAtTime(0.5, t + 0.12, 0.2);
  bp.frequency.setTargetAtTime(900 + k * 700, t, 0.05); bp.frequency.setTargetAtTime(900, t + 0.12, 0.25);
  m1.frequency.setTargetAtTime(196 * (1 + k * 0.06), t, 0.05); m1.frequency.setTargetAtTime(196, t + 0.12, 0.3);
}
export function dryerOff() {
  if (!dryer) return;
  const { c, g, nodes } = dryer, t = c.currentTime; dryer = null;
  g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0.0001, t, 0.08);
  nodes[1].frequency.setTargetAtTime(120, t, 0.15);
  for (const x of nodes) x.stop(t + 0.5);
}
let lastFoam = 0;
/** Bọt gội khi xoa: tối đa khoảng 9 tiếng mỗi giây cho khỏi rối. */
export function foam() { const n = performance.now(); if (n - lastFoam < 110) return; lastFoam = n; play("curl-foam"); }

// Nhạc salon: Sol trưởng, nhún nhảy. Ô 1–8 đàn gảy hát giai điệu, ô 9–16 hộp nhạc + kalimba chồng quãng tám.
registerSongs({
  salon: {
    bpm: 112, swing: 0.15, lead: "pluck", leadB: "bell", double: "kalimba", comp: { inst: "kalimba", pat: ".x.x.x.x" }, bass: "1..3.2..",
    drums: { kick: "x...x...", clap: "....x...", block: "..x....x", shaker: "x.xxx.xx" }, vol: { lead: 0.1, comp: 0.03, bass: 0.2, drums: 0.09 },
    chords: [["G3", "B3", "D4", "F#4"], ["E3", "G3", "B3", "D4"], ["C4", "E4", "G4", "B4"], ["D4", "F#4", "A4"],
      ["G3", "B3", "D4", "F#4"], ["B3", "D4", "F#4", "A4"], ["C4", "E4", "G4"], ["D4", "F#4", "A4", "C5"],
      ["C4", "E4", "G4", "B4"], ["D4", "F#4", "A4"], ["B3", "D4", "F#4", "A4"], ["E3", "G3", "B3", "D4"],
      ["A3", "C4", "E4", "G4"], ["D4", "F#4", "A4"], ["G3", "B3", "D4", "G4"], ["D4", "F#4", "A4", "C5"]],
    melody: ["D5 . G5 . B5 - A5 G5", "E5 . G5 . B5 - . .", "C6 . B5 A5 G5 . E5 .", "F#5 - A5 - D5 . . .",
      "D5 . G5 . B5 - D6 B5", "D6 - B5 - F#5 . A5 .", "G5 . E5 . C5 . E5 G5", "A5 - - - F#5 . . .",
      "E5 E5 . G5 . C6 . .", "F#5 F#5 . A5 . D6 . .", "B5 . A5 . F#5 . D5 .", "G5 - - - E5 . . .",
      "C6 . B5 . A5 . E5 .", "F#5 . A5 . D6 - C6 .", "B5 . G5 . D5 . G5 B5", "A5 - - - C6 . F#5 ."],
  },
});
