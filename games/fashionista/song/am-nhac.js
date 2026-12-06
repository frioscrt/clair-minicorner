// Nhạc nền Fashionista (bộ chơi nhạc ở games/chung/am-thanh.js). Ba bài, mỗi bài 8 ô nhịp lặp lại:
// nha  = căn hộ, Maple House, phòng may, phòng trưng bày: chậm, êm, hợp âm ngân (lofi).
// pho  = phố chính, Maple Lane: tươi, có trống nhẹ.
// tiem = trong tiệm và sảnh Runway: kiểu bossa nhún nhảy.
// Buổi tối (19:00–6:00) cùng bài nhưng chậm hơn, mờ tiếng cao (mood "night").
import { registerSongs, music } from "../../chung/am-thanh.js";

registerSongs({
  nha: {
    bpm: 82, swing: 0.12, pad: "hold", lead: "triangle", leadVol: 0.09, bass: "R...5...",
    chords: [["C4", "E4", "G4", "B4"], ["A3", "C4", "E4", "G4"], ["D4", "F4", "A4", "C5"], ["G3", "B3", "D4", "F4"],
      ["E4", "G4", "B4", "D5"], ["A3", "C4", "E4", "G4"], ["F3", "A3", "C4", "E4"], ["G3", "B3", "D4", "F4"]],
    melody: ["E5 - G5 - B4 - C5 -", "A4 - - - C5 - E5 -", "F5 - E5 D5 C5 - A4 -", "B4 - D5 - G4 - - -",
      "G4 - B4 - E5 - D5 -", "C5 - - - A4 - G4 -", "A4 - C5 - E5 - F5 E5", "D5 - - - - - . ."],
  },
  pho: {
    bpm: 112, swing: 0.08, pad: "arp", lead: 25, leadVol: 0.06, bass: "R.5.R.58", drums: "k.h.s.khs",
    chords: [["G3", "B3", "D4"], ["E3", "G3", "B3"], ["C4", "E4", "G4"], ["D4", "F#4", "A4"],
      ["G3", "B3", "D4"], ["B3", "D4", "F#4"], ["C4", "E4", "G4"], ["D4", "F#4", "A4"]],
    melody: ["B4 . D5 . G5 - F#5 G5", "E5 - D5 B4 - - G4 .", "E5 . E5 . D5 C5 B4 C5", "D5 - - - A4 - . .",
      "B4 . D5 . G5 - A5 G5", "F#5 - D5 - B4 - D5 .", "E5 D5 C5 E5 D5 C5 B4 A4", "D5 - - - F#5 - . ."],
  },
  tiem: {
    bpm: 100, swing: 0.1, pad: "arp", lead: 12, leadVol: 0.065, bass: "R..5R..5", drums: "k.hsk.hh",
    chords: [["D4", "F4", "A4", "C5"], ["G3", "B3", "D4", "F4"], ["C4", "E4", "G4", "B4"], ["A3", "C4", "E4", "G4"],
      ["D4", "F4", "A4", "C5"], ["G3", "B3", "D4", "F4"], ["E4", "G4", "B4", "D5"], ["A3", "C#4", "E4", "G4"]],
    melody: ["F5 - E5 - D5 . C5 D5", "B4 - - - G4 . A4 B4", "C5 - E5 - G5 - E5 .", "A4 - - - . . C5 B4",
      "A4 - F5 - E5 . D5 C5", "D5 - B4 - G4 . F4 G4", "E5 - - - D5 - B4 -", "C#5 - - - E5 - . ."],
  },
});

const SONG_OF = { home: "nha", house: "nha", sewing: "nha", gallery: "nha", street: "pho", lane: "pho", boutique: "tiem", homeshop: "tiem", shoeshop: "tiem", salon: "tiem", runway: "tiem" };
/** Gọi mỗi khung hình: chọn bài theo nơi Lina đứng và giờ trong game (phút từ 0:00). */
export function musicFor(place, min) {
  const m = ((min % 1440) + 1440) % 1440;
  music(SONG_OF[place] || "nha", m >= 19 * 60 || m < 6 * 60 ? "night" : "day");
}
// mặt đường dưới chân Lina
const FLOOR = { street: "concrete", lane: "concrete", boutique: "carpet", runway: "carpet" };
export const floorOf = (place, season) => (place === "street" || place === "lane") && season === "winter" ? "snow" : FLOOR[place] || "wood";
const INDOOR = new Set(["home", "house", "sewing", "gallery", "boutique", "homeshop", "shoeshop", "salon", "runway"]);
/** Đi qua cửa (trong nhà ↔ ngoài phố) thì có tiếng mở/đóng cửa. */
export const throughDoor = (from, to) => INDOOR.has(from) !== INDOOR.has(to);
