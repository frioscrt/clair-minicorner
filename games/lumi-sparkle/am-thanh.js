// Âm thanh Lumi Sparkle (Âm thanh PR 4). Dùng bộ chung ../chung/am-thanh.js (công tắc Tiếng/Nhạc chung mọi game).
// Clair 06/12: vui tươi, nhộn, dễ thương, KHÔNG 8-bit; tiếng giao diện + nhạc tự tạo, tiếng đời thường là file CC0 thu sẵn.
// - Tiếng thu sẵn của tiệm (lật thẻ, úp thẻ, xào thẻ) nằm ở games/chung/tieng/lumi-sparkle/ (nguồn ở NGUON.md cùng chỗ).
// - Tiếng tự tạo ghép từ bộ tiếng chung (đúng/sai, ghép cặp, chụp ảnh, hoá đơn), không sửa file chung.
// - Hai bài nhạc riêng: "sparkle" trong tiệm và ở kệ quiz (piano điện + kalimba, nhún kiểu street), "chup" ở phòng chụp
//   (hộp nhạc, nhanh hơn, vỗ tay). Ở chế độ ca (?shift=1) bộ chung tự không phát nhạc: nhạc Fashionista vẫn chạy.
import * as SND from "../chung/am-thanh.js";

const F = (n) => "lumi-sparkle/" + n;
SND.registerSounds({
  flip: [1, 2, 3, 4].map((i) => F("lat" + i)),     // lật thẻ lên
  unflip: [1, 2, 3].map((i) => F("up" + i)),      // hai thẻ không khớp, úp lại
  deal: [F("tron")],                               // xào và chia thẻ đầu màn chụp
}, { vol: { flip: 0.5, unflip: 0.38, deal: 0.5 }, preload: ["flip", "unflip", "deal"] });

export const settings = SND.settings;
export const music = SND.music;

/** Tiếng của tiệm. Tên lạ thì chuyển thẳng cho bộ chung (tap, open, buy, coin…). */
export function sfx(name, o = {}) {
  const p = SND.play, at = o.at || 0;
  switch (name) {
    case "flip": return p("flip", { at, rate: 0.95 + Math.random() * 0.12 });
    case "unflip": p("draw", { at }); return p("unflip", { at: at + 0.12 });
    // ghép đúng một cặp: chuông cao dần theo số cặp đã tìm (o.i = 0, 1, 2…)
    case "pair": p("pop", { at }); return p("star", { at: at + 0.05, i: Math.min(2, Math.floor((o.i || 0) / 2)) });
    case "deal": return p("deal", { at });
    case "right": p("star", { at, i: 2 }); return p("sparkle", { at: at + 0.16 });
    case "wrong": return p("err", { at });
    case "pass": return p("win", { at });          // bộ sưu tập đạt
    case "fail": return p("lose", { at });         // bộ sưu tập không đạt
    case "adWin": p("camera", { at }); p("sparkle", { at: at + 0.25 }); return p("win", { at: at + 0.5 });
    case "adLose": return p("lose", { at });
    case "board": return p("notify", { at });      // bảng trend mới trên tường
    case "pay": return p("buy", { at });           // hoá đơn cuối ngày
    case "lvup": return p("lvup", { at });
    default: return p(name, o);
  }
}

SND.registerSongs({
  // trong tiệm + kệ quiz: La trưởng, hợp âm maj7 cho "lấp lánh", bè trầm nhún kiểu street; nửa sau đổi sang hộp nhạc
  sparkle: {
    bpm: 112, swing: 0.18, lead: "kalimba", leadB: "bell", comp: { inst: "epiano", pat: "x..x.x.." }, bass: "1..1.3.8",
    drums: { kick: "x..x..x.", snap: "..x...x.", shaker: "x.xxx.xx" }, vol: { lead: 0.11, comp: 0.035, bass: 0.2, drums: 0.09 },
    chords: [["A3", "C#4", "E4", "G#4"], ["F#3", "A3", "C#4", "E4"], ["D4", "F#4", "A4", "C#5"], ["E4", "G#4", "B4", "D5"],
      ["A3", "C#4", "E4", "G#4"], ["C#4", "E4", "G#4", "B4"], ["D4", "F#4", "A4", "C#5"], ["E4", "G#4", "B4"],
      ["D4", "F#4", "A4", "C#5"], ["E4", "G#4", "B4", "D5"], ["C#4", "E4", "G#4", "B4"], ["F#3", "A3", "C#4", "E4"],
      ["B3", "D4", "F#4", "A4"], ["E4", "G#4", "B4", "D5"], ["A3", "C#4", "E4", "G#4"], ["E4", "G#4", "B4", "D5"]],
    melody: ["E5 . A5 . C#6 . B5 A5", "C#6 - A5 - F#5 . . .", "F#5 . A5 . D6 . C#6 B5", "B5 - G#5 - E5 . . .",
      "E5 . A5 . C#6 - E6 .", "D6 . C#6 B5 G#5 - . .", "A5 . F#5 . D5 . E5 F#5", "E5 - - - . . . .",
      "F#5 . F#5 A5 . F#5 E5 .", "G#5 . G#5 B5 . G#5 F#5 .", "E5 . G#5 . B5 . C#6 .", "A5 - - - . . C#6 .",
      "D6 . C#6 . B5 . A5 .", "G#5 . B5 . E6 - D6 .", "C#6 . E6 . A5 . C#6 .", "B5 - - - G#5 . . ."],
  },
  // phòng chụp quảng cáo: Đô trưởng, nhanh, hộp nhạc + đàn gảy, vỗ tay như buổi chụp hình vui
  chup: {
    bpm: 126, swing: 0.1, lead: "bell", leadB: "kalimba", double: "bell", comp: { inst: "pluck", pat: "x.x.x.x." }, bass: "1.8.1.8.",
    drums: { kick: "x...x...", clap: "....x...", shaker: "xxxxxxxx" }, vol: { lead: 0.09, comp: 0.035, bass: 0.2, drums: 0.1 },
    chords: [["C4", "E4", "G4"], ["A3", "C4", "E4", "G4"], ["F3", "A3", "C4", "E4"], ["G3", "B3", "D4"],
      ["C4", "E4", "G4"], ["E4", "G4", "B4", "D5"], ["F3", "A3", "C4"], ["G3", "B3", "D4", "F4"],
      ["A3", "C4", "E4"], ["F3", "A3", "C4"], ["C4", "E4", "G4"], ["G3", "B3", "D4"],
      ["A3", "C4", "E4"], ["F3", "A3", "C4"], ["D4", "F4", "A4", "C5"], ["G3", "B3", "D4", "F4"]],
    melody: ["G5 . C6 . E6 . C6 .", "A5 . C6 . E6 - D6 .", "C6 . A5 . F5 . A5 C6", "B5 - D6 - G5 . . .",
      "G5 . C6 . E6 . G6 .", "E6 - D6 B5 G5 - . .", "A5 . C6 . F6 . E6 D6", "D6 - - - B5 . . .",
      "E6 . E6 . D6 . C6 .", "C6 . A5 . C6 - . .", "G5 . C6 . E6 . G6 .", "F6 - E6 - D6 . . .",
      "C6 . E6 . A6 - G6 .", "F6 . E6 . C6 . A5 .", "D6 . F6 . A5 . C6 .", "B5 - - - G5 . . ."],
  },
});
