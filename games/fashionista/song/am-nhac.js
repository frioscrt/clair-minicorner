// Nhạc nền Fashionista (bộ chơi nhạc ở games/chung/am-thanh.js). Clair 06/12: vui tươi, nhộn, dễ thương, không 8-bit.
// Ba bài, mỗi bài 16 ô nhịp (đoạn A 8 ô + đoạn B 8 ô, nửa sau đổi nhạc cụ giai điệu):
// nha  = căn hộ, Maple House, phòng may, phòng trưng bày: kalimba + piano điện, nhún nhẹ, ấm cúng.
// pho  = phố chính, Maple Lane: huýt sáo + đàn gảy kiểu ukulele, vỗ tay, đi dạo vui.
// tiem = trong tiệm và sảnh Runway: hộp nhạc + piano điện kiểu jazz nhẹ, búng tay.
// Buổi tối (19:00–6:00) cùng bài nhưng chậm hơn, mờ tiếng cao (mood "night").
import { registerSongs, registerSounds, music } from "../../chung/am-thanh.js";

// phiên 3.4b: búa đấu giá gõ gỗ (i = số lần gõ)
// phiên 3.5b: xúc cát đào rương (tiếng sột soạt mềm, trầm)
// máy sấy tóc ở Lumi Curl (cảnh nhuộm tóc): tiếng gió rít đều ~1,5 giây, phập phồng nhẹ
registerSounds({ dryer: (t, i, S) => { for (let k = 0; k < 6; k++) S.noise(t + k * 0.25, { dur: 0.32, vol: 0.07 + (k % 2) * 0.02, bp: 1800 + (k % 3) * 300, a: 0.08 }); } });
registerSounds({ dig: (t, i, S) => { for (let k = 0; k < 3; k++) S.noise(t + k * 0.13, { dur: 0.09, vol: 0.22, hp: 300, lp: 1800 }); } });
// 08/12: kim máy hát chạm đĩa (cảnh mở đầu Chapter 2): tiếng "cạch" nhỏ rồi rè lách tách của đĩa than
registerSounds({ needle: (t, i, S) => { S.noise(t, { dur: 0.04, vol: 0.25, bp: 1800 }); for (let k = 0; k < 9; k++) S.noise(t + 0.08 + k * 0.11 + Math.random() * 0.05, { dur: 0.012, vol: 0.12, hp: 2500 }); } });
// 10/12: bà Doris gõ cửa (ba tiếng cốc gỗ)
registerSounds({ knock: (t, i, S) => { for (let k = 0; k < 3; k++) { const a = t + k * 0.2 + (k === 2 ? 0.08 : 0); S.noise(a, { dur: 0.05, vol: 0.45, hp: 120, lp: 900 }); S.osc(a, 140, "sine", 0.12, 0.09, S.out); } } });
registerSounds({ gavel: (t, i, S) => { for (let k = 0; k < (i || 1); k++) { S.noise(t + k * 0.32, { dur: 0.05, vol: 0.4, hp: 80, lp: 1100 }); const o = S.osc(t + k * 0.32, 180, "sine", 0.08, 0.25, S.out); o.frequency.exponentialRampToValueAtTime(90, t + k * 0.32 + 0.07); } } });

registerSongs({
  nha: {
    bpm: 104, swing: 0.12, lead: "kalimba", leadB: "bell", comp: { inst: "epiano", pat: "x..x..x." }, bass: "1..3..2.",
    drums: { kick: "x.....x.", snap: "....x...", shaker: "x.x.x.x." }, vol: { lead: 0.12, comp: 0.035, drums: 0.09 },
    chords: [["C4", "E4", "G4", "B4"], ["A3", "C4", "E4", "G4"], ["D4", "F4", "A4", "C5"], ["G3", "B3", "D4", "F4"],
      ["C4", "E4", "G4", "B4"], ["E4", "G4", "B4", "D5"], ["F3", "A3", "C4", "E4"], ["G3", "B3", "D4", "G4"],
      ["F3", "A3", "C4", "E4"], ["G3", "B3", "D4", "G4"], ["E4", "G4", "B4", "D5"], ["A3", "C4", "E4", "G4"],
      ["D4", "F4", "A4", "C5"], ["G3", "B3", "D4", "G4"], ["C4", "E4", "G4", "C5"], ["G3", "B3", "D4", "F4"]],
    melody: ["E5 G5 . E5 D5 . C5 .", "A4 . C5 . E5 - . .", "F5 . E5 D5 . C5 D5 .", "B4 - G4 - . . . .",
      "E5 G5 . E5 D5 . C5 .", "B4 . D5 . G5 - E5 .", "F5 . A5 . G5 F5 E5 D5", "D5 - - - . . . .",
      "A5 . G5 . E5 . C5 .", "B4 . D5 . G5 - . .", "G5 . E5 . B4 . E5 G5", "A5 - - - . . . .",
      "F5 . E5 . D5 . A4 .", "B4 . C5 . D5 - G5 .", "E5 . G5 . C6 - . .", "B5 - . . G5 . . ."],
  },
  pho: {
    bpm: 124, swing: 0.16, lead: "whistle", leadB: "kalimba", double: "bell", comp: { inst: "pluck", pat: "x.xx.xx." }, bass: "1.3.8.3.",
    drums: { kick: "x...x...", clap: "..x...x.", shaker: "xxxxxxxx" }, vol: { lead: 0.1, comp: 0.04, drums: 0.11 },
    chords: [["F3", "A3", "C4"], ["F3", "A3", "C4"], ["Bb3", "D4", "F4"], ["C4", "E4", "G4"],
      ["F3", "A3", "C4"], ["D4", "F4", "A4"], ["G3", "Bb3", "D4", "F4"], ["C4", "E4", "G4", "Bb4"],
      ["Bb3", "D4", "F4"], ["C4", "E4", "G4"], ["A3", "C4", "E4"], ["D4", "F4", "A4"],
      ["G3", "Bb3", "D4"], ["C4", "E4", "G4"], ["F3", "A3", "C4"], ["C4", "E4", "G4", "Bb4"]],
    melody: ["C5 . F5 . A5 - G5 F5", "A5 . G5 F5 G5 - . .", "D5 . F5 . Bb5 - A5 G5", "A5 - G5 - . . C5 D5",
      "C5 . F5 . A5 - C6 A5", "F5 - D5 - . . F5 G5", "A5 . A5 G5 F5 - D5 .", "E5 - . . G5 . . .",
      "D6 - C6 Bb5 A5 - F5 .", "G5 . A5 Bb5 C6 - . .", "A5 . C6 . E6 - D6 C6", "D6 - A5 - F5 . . .",
      "Bb5 - A5 G5 F5 . G5 A5", "G5 - E5 - C5 . . .", "F5 . A5 . C6 . A5 F5", "G5 - - - Bb5 - . ."],
  },
  tiem: {
    bpm: 116, swing: 0.2, lead: "bell", leadB: "kalimba", double: "bell", comp: { inst: "epiano", pat: "x..x.x.." }, bass: "1.2.3.8.",
    drums: { kick: "x...x...", snap: "..x...x.", shaker: "xxxxxxxx" }, vol: { lead: 0.09, comp: 0.04, drums: 0.1 },
    chords: [["D4", "F#4", "A4", "C#5"], ["B3", "D4", "F#4", "A4"], ["E4", "G4", "B4", "D5"], ["A3", "C#4", "E4", "G4"],
      ["D4", "F#4", "A4", "C#5"], ["F#3", "A3", "C#4", "E4"], ["G3", "B3", "D4", "F#4"], ["A3", "C#4", "E4", "G4"],
      ["G3", "B3", "D4", "F#4"], ["A3", "C#4", "E4", "G4"], ["F#3", "A3", "C#4", "E4"], ["B3", "D4", "F#4", "A4"],
      ["E4", "G4", "B4", "D5"], ["A3", "C#4", "E4", "G4"], ["D4", "F#4", "A4", "B4"], ["A3", "C#4", "E4", "G4"]],
    melody: ["F#5 . A5 . C#6 - A5 .", "B5 - F#5 - D5 . . .", "E5 . G5 . B5 . A5 G5", "A5 - - - E5 . G5 .",
      "F#5 . A5 . D6 - C#6 .", "A5 - F#5 - C#5 . E5 .", "D5 . F#5 . B5 . A5 G5", "E5 - - - . . . .",
      "B5 . A5 . G5 . F#5 G5", "A5 - E5 - C#5 . . .", "A5 . F#5 . C#6 . A5 .", "B5 - - - D6 . . .",
      "G5 . B5 . E6 - D6 B5", "C#6 - A5 - G5 . E5 .", "F#5 . A5 . D6 . F#6 .", "E6 - - - C#6 . . ."],
  },
  // 08/12: cảnh mở đầu Chapter 2 (Vintage Market buổi sáng): jazz đu đưa kiểu đĩa than cũ, piano điện rồi hộp nhạc,
  // gõ mõ tích tắc như đồng hồ quả lắc, búng tay; vẫn vui và nhẹ, không 8-bit
  cho: {
    bpm: 108, swing: 0.26, lead: "epiano", leadB: "bell", double: "kalimba", comp: { inst: "pluck", pat: "x..x.x.." }, bass: "1.3.2.3.",
    drums: { block: "x...x...", snap: "..x...x.", shaker: "x.x.x.x." }, vol: { lead: 0.11, comp: 0.035, drums: 0.08 },
    chords: [["F3", "A3", "C4", "E4"], ["D4", "F4", "A4", "C5"], ["G3", "Bb3", "D4", "F4"], ["C4", "E4", "G4", "Bb4"],
      ["F3", "A3", "C4", "E4"], ["D4", "F#4", "A4", "C5"], ["G3", "Bb3", "D4", "F4"], ["C4", "E4", "G4", "Bb4"],
      ["Bb3", "D4", "F4", "A4"], ["Bb3", "Db4", "F4", "G4"], ["A3", "C4", "E4", "G4"], ["D4", "F#4", "A4", "C5"],
      ["G3", "Bb3", "D4", "F4"], ["C4", "E4", "G4", "Bb4"], ["F3", "A3", "C4", "D4"], ["C4", "E4", "G4", "Bb4"]],
    melody: ["A4 . C5 . F5 - E5 .", "D5 . F5 . A5 - . .", "G5 . F5 . D5 . Bb4 .", "C5 - E5 - G5 . . .",
      "A4 . C5 . F5 - A5 .", "F#5 . A5 . C6 - . .", "Bb5 . A5 G5 F5 . D5 .", "E5 - - - . . . .",
      "D5 . F5 . A5 - G5 F5", "Db5 . F5 . G5 - . .", "E5 . G5 . C6 - A5 .", "F#5 - A5 - D6 . . .",
      "Bb5 . A5 . G5 . F5 .", "E5 . G5 . Bb5 - . .", "A5 . F5 . D5 . C5 .", "F5 - - - . . . ."],
  },
  // 08/12: cảnh mở đầu Chapter 3 (bình minh ở Boho Beach): thong thả kiểu bossa bên biển, đàn gảy như ukulele, kalimba rồi huýt sáo,
  // lắc cát nhẹ, gõ mõ thưa; chậm hơn hai bài mở đầu trước cho hợp chuyện "sống chậm", vẫn vui, không 8-bit
  bien: {
    bpm: 96, swing: 0.2, lead: "kalimba", leadB: "whistle", double: "bell", comp: { inst: "pluck", pat: "x..x..x." }, bass: "1..2.3..",
    drums: { kick: "x.....x.", shaker: "x.xxx.xx", block: "...x...." }, vol: { lead: 0.11, comp: 0.04, drums: 0.08 },
    chords: [["D4", "F#4", "A4"], ["B3", "D4", "F#4"], ["G3", "B3", "D4"], ["A3", "C#4", "E4"],
      ["D4", "F#4", "A4"], ["F#3", "A3", "C#4"], ["G3", "B3", "D4"], ["A3", "C#4", "E4"],
      ["E3", "G3", "B3"], ["A3", "C#4", "E4"], ["D4", "F#4", "A4"], ["B3", "D4", "F#4"],
      ["G3", "B3", "D4"], ["A3", "C#4", "E4"], ["D4", "F#4", "A4"], ["A3", "C#4", "E4", "G4"]],
    melody: ["F#5 . A5 . D6 - A5 .", "B5 . F#5 . D5 - . .", "G5 . B5 . D6 . B5 G5", "A5 - - - E5 . . .",
      "F#5 . A5 . D6 - E6 .", "C#6 . A5 . F#5 - . .", "B5 . A5 G5 . D5 G5 .", "A5 - - - . . . .",
      "G5 . E5 . B4 . E5 G5", "A5 . C#6 . E6 - . .", "D6 . A5 . F#5 . A5 .", "B5 - F#5 - D5 . . .",
      "D6 . B5 . G5 . B5 D6", "C#6 . E6 . A5 - . .", "F#5 . E5 . D5 . F#5 .", "E5 - - - . . . ."],
  },
  // 08/12: cảnh mở đầu Chapter 4 (bình minh ở phố kính Glass Office): city-pop buổi sáng, piano điện nảy rồi chuông,
  // búng tay + lắc nhẹ như tiếng giày gõ vỉa hè, hợp âm maj7 sáng bóng kiểu kính; nhanh hơn bài biển, vẫn vui, không 8-bit
  kinh: {
    bpm: 112, swing: 0.1, lead: "epiano", leadB: "bell", double: "kalimba", comp: { inst: "pluck", pat: "x.x..x.x" }, bass: "1.1.3.2.",
    drums: { kick: "x...x...", snap: "..x...x.", shaker: "xxxxxxxx" }, vol: { lead: 0.11, comp: 0.04, drums: 0.09 },
    chords: [["G3", "B3", "D4", "F#4"], ["E3", "G3", "B3", "D4"], ["C4", "E4", "G4", "B4"], ["D4", "F#4", "A4", "C5"],
      ["G3", "B3", "D4", "F#4"], ["B3", "D4", "F#4", "A4"], ["C4", "E4", "G4", "B4"], ["D4", "F#4", "A4", "C5"],
      ["C4", "E4", "G4", "B4"], ["B3", "D4", "F#4", "A4"], ["A3", "C4", "E4", "G4"], ["D4", "F#4", "A4", "C5"],
      ["E3", "G3", "B3", "D4"], ["A3", "C4", "E4", "G4"], ["C4", "E4", "G4", "B4"], ["D4", "F#4", "A4", "C5"]],
    melody: ["B4 . D5 . F#5 - E5 D5", "E5 . G5 . B5 - . .", "C6 . B5 . G5 . E5 G5", "A5 - - - F#5 . . .",
      "B4 . D5 . F#5 - A5 G5", "F#5 . D5 . B4 - . .", "E5 . G5 . B5 - C6 B5", "A5 - - - . . . .",
      "G5 . B5 . E6 - D6 B5", "F#5 . A5 . D6 - . .", "E5 . G5 . C6 - B5 A5", "F#5 - A5 - D6 . . .",
      "B5 . G5 . E5 . G5 B5", "C6 . A5 . E5 - . .", "G5 . B5 . E6 . D6 .", "F#5 - - - A5 . . ."],
  },
  // 09/12: cảnh mở đầu Chapter 5 (đêm ở phố Neon Y2K): pop Y2K về đêm, chuông rồi piano điện, đàn gảy nảy kiểu synth,
  // trống đều tay + vỗ tay như sân khấu thử âm; hợp âm thứ maj7 lấp lánh như neon, vẫn dễ thương, không 8-bit
  dem: {
    bpm: 120, swing: 0.06, lead: "bell", leadB: "epiano", double: "kalimba", comp: { inst: "pluck", pat: "x.xx.x.x" }, bass: "1.1.8.1.",
    drums: { kick: "x...x...", clap: "..x...x.", shaker: "x.xxx.xx" }, vol: { lead: 0.1, comp: 0.04, drums: 0.1 },
    chords: [["F3", "A3", "C4", "E4"], ["G3", "B3", "D4", "F4"], ["E3", "G3", "B3", "D4"], ["A3", "C4", "E4", "G4"],
      ["F3", "A3", "C4", "E4"], ["G3", "B3", "D4", "F4"], ["A3", "C4", "E4", "G4"], ["A3", "C#4", "E4", "G4"],
      ["D4", "F4", "A4", "C5"], ["G3", "B3", "D4", "F4"], ["C4", "E4", "G4", "B4"], ["A3", "C4", "E4", "G4"],
      ["F3", "A3", "C4", "E4"], ["G3", "B3", "D4", "F4"], ["E3", "G#3", "B3", "D4"], ["A3", "C4", "E4", "G4"]],
    melody: ["A5 . C6 . E6 - C6 A5", "B5 . D6 . G5 - . .", "G5 . B5 . E6 - D6 B5", "C6 - - - A5 . . .",
      "A5 . C6 . E6 - G6 E6", "D6 . B5 . G5 - . .", "C6 . E6 . A6 - G6 E6", "E6 - - - C#6 . . .",
      "D6 . F6 . A6 - G6 F6", "D6 . B5 . G5 - . .", "E6 . G6 . B6 - A6 G6", "E6 - C6 - A5 . . .",
      "C6 . A5 . F5 . A5 C6", "B5 . D6 . G6 - . .", "G#5 . B5 . E6 - D6 B5", "A5 - - - . . . ."],
  },
  // 07/12: cảnh mở đầu Chapter 1 (xe tải chạy đường biển): ukulele gảy rộn, kalimba rồi huýt sáo, vỗ tay nhẹ, kiểu đi chơi xa vui vẻ
  duong: {
    bpm: 128, swing: 0.14, lead: "kalimba", leadB: "whistle", double: "bell", comp: { inst: "pluck", pat: "x.xxx.x." }, bass: "1.3.8.3.",
    drums: { kick: "x...x...", clap: "..x...x.", shaker: "xxxxxxxx" }, vol: { lead: 0.12, comp: 0.04, drums: 0.1 },
    chords: [["G3", "B3", "D4"], ["E3", "G3", "B3"], ["C4", "E4", "G4"], ["D4", "F#4", "A4"],
      ["G3", "B3", "D4"], ["B3", "D4", "F#4"], ["C4", "E4", "G4"], ["D4", "F#4", "A4"],
      ["C4", "E4", "G4"], ["D4", "F#4", "A4"], ["B3", "D4", "F#4"], ["E3", "G3", "B3"],
      ["A3", "C4", "E4"], ["D4", "F#4", "A4"], ["G3", "B3", "D4"], ["D4", "F#4", "A4", "C5"]],
    melody: ["B4 . D5 . G5 - F#5 G5", "E5 - . . B4 . E5 G5", "A5 . G5 . E5 . C5 E5", "D5 - - - A4 . B4 .",
      "B4 . D5 . G5 - B5 A5", "F#5 - D5 - B4 . D5 F#5", "E5 . G5 . C6 - B5 A5", "A5 - - - . . . .",
      "G5 . E5 . C5 . E5 G5", "A5 . F#5 . D5 . F#5 A5", "B5 - A5 - F#5 . D5 .", "E5 . G5 . B5 - . .",
      "C6 . B5 A5 G5 . E5 .", "F#5 . G5 . A5 - D6 .", "B5 . A5 . G5 . D5 .", "G5 - - - F#5 . . ."],
  },
});

const SONG_OF = { home: "nha", house: "nha", sewing: "nha", gallery: "nha", street: "pho", lane: "pho", boutique: "tiem", homeshop: "tiem", shoeshop: "tiem", salon: "tiem", runway: "tiem",
  vmarket: "pho", vclothes: "tiem", vshoes: "tiem", auction: "tiem", wren: "tiem", cafein: "tiem",   // phiên 3.4: Vintage Market dùng tạm nhạc phố, hai tiệm dùng nhạc tiệm
  bbeach: "pho", bclothes: "tiem", bshoes: "tiem",                    // phiên 3.5a: Boho Beach cũng vậy (nhạc riêng để sau)
  goffice: "pho", gclothes: "tiem", neon: "pho", nclothes: "tiem", fweek: "pho", fwhall: "tiem" };                   // phiên 3.5a: Boho Beach cũng vậy (nhạc riêng để sau)
/** Gọi mỗi khung hình: chọn bài theo nơi Lina đứng và giờ trong game (phút từ 0:00). */
export function musicFor(place, min) {
  const m = ((min % 1440) + 1440) % 1440;
  music(SONG_OF[place] || "nha", m >= 19 * 60 || m < 6 * 60 ? "night" : "day");
}
// mặt đường dưới chân Lina
const FLOOR = { street: "concrete", lane: "concrete", vmarket: "concrete", goffice: "concrete", gclothes: "carpet", neon: "concrete", nclothes: "carpet", fweek: "concrete", fwhall: "wood", boutique: "carpet", vclothes: "carpet", runway: "carpet" };   // Boho Beach: lối đi gỗ, hai tiệm sàn gỗ
export const floorOf = (place, season) => (place === "street" || place === "lane" || place === "vmarket" || place === "bbeach" || place === "goffice" || place === "neon" || place === "fweek") && season === "winter" ? "snow" : FLOOR[place] || "wood";
const INDOOR = new Set(["home", "house", "sewing", "gallery", "boutique", "homeshop", "shoeshop", "salon", "runway", "vclothes", "vshoes", "auction", "bclothes", "bshoes", "gclothes", "nclothes", "fwhall", "cafein"]);
/** Đi qua cửa (trong nhà ↔ ngoài phố) thì có tiếng mở/đóng cửa. */
export const throughDoor = (from, to) => INDOOR.has(from) !== INDOOR.has(to);
