// Tiếng và nhạc riêng của Lumis Café (bộ chơi chung ở ../chung/am-thanh.js; phong cách Clair 06/12: vui tươi, dễ thương, không 8-bit).
// Tiếng thu sẵn và tiếng tự tạo đều là file trong ../chung/tieng/lumis-cafe/ (nguồn ở NGUON.md trong đó):
//   máy pha (bơm rì rì + cà phê nhỏ giọt), rót sữa / trà (cao độ lên dần khi ly đầy), xúc cacao, chuông đồng trên cửa
//   = tự tạo bằng script; đá leng keng, cốc sứ, ly nhựa, tách khoá máy = Kenney CC0.
// Máy pha mới (nâng cấp rót nhanh gấp đôi) có bản tiếng ngắn riêng: tiếng khớp với lúc rót xong.
// Nhạc "cafe": kiểu bossa nhẹ, piano điện + huýt sáo, đàn gảy, mõ gỗ. Ở chế độ ca (?shift=1) bộ chung tự không phát nhạc.
import { registerSounds, registerSongs, play, music } from "../chung/am-thanh.js";

const F = (...names) => names.map((n) => "lumis-cafe/" + n);
const five = (base) => F(...[0, 1, 2, 3, 4].map((i) => `${base}_00${i}`));
registerSounds({
  "cafe-machine": F("may-pha"), "cafe-machine-fast": F("may-pha-nhanh"),
  "cafe-milk": F("rot-sua"), "cafe-milk-fast": F("rot-sua-nhanh"),
  "cafe-tea": F("rot-tra"), "cafe-tea-fast": F("rot-tra-nhanh"),
  "cafe-scoop": F("xuc-cacao"), "cafe-bell": F("chuong-cua"), "cafe-click": F("metalClick"),
  "cafe-ice": five("impactGlass_light"), "cafe-mug": five("impactPlate_light"), "cafe-soft": five("impactSoft_medium"),
}, {
  vol: { "cafe-machine": 0.32, "cafe-machine-fast": 0.32, "cafe-milk": 0.4, "cafe-milk-fast": 0.4, "cafe-tea": 0.36, "cafe-tea-fast": 0.36,
    "cafe-scoop": 0.3, "cafe-bell": 0.22, "cafe-click": 0.35, "cafe-ice": 0.3, "cafe-mug": 0.3, "cafe-soft": 0.45 },
  preload: ["cafe-machine", "cafe-machine-fast", "cafe-milk", "cafe-milk-fast", "cafe-tea", "cafe-tea-fast", "cafe-scoop", "cafe-bell", "cafe-click", "cafe-ice", "cafe-mug", "cafe-soft"],
});

/** Tiếng khi cho một thứ vào ly. fast = máy pha mới (rót nhanh gấp đôi). */
export function partSound(part, fast) {
  const f = fast ? "-fast" : "";
  if (part === "shot") { play("cafe-click"); play("cafe-machine" + f, { at: 0.08 }); }
  else if (part === "milk") play("cafe-milk" + f);
  else if (part === "tea") play("cafe-tea" + f);
  else if (part === "cocoa") play("cafe-scoop", { rate: fast ? 1.4 : 1 });
  else if (part === "ice") [0, 0.07, 0.16].forEach((at, i) => play("cafe-ice", { at: fast ? at * 0.6 : at, rate: 0.9 + i * 0.12, vol: 1 - i * 0.2 }));
}
/** Cầm cốc sứ / ly nhựa / đĩa bánh lên, vứt ly vào thùng rác. */
export const take = (kind) => kind === "iced" ? play("cafe-soft", { rate: 1.5, vol: 0.7 }) : play("cafe-mug", { rate: kind === "plate" ? 0.9 : 1.1 });
export const toss = () => play("cafe-soft", { rate: 0.8 });
export const doorBell = () => play("cafe-bell");
export const startMusic = () => music("cafe");

registerSongs({
  cafe: {
    bpm: 96, swing: 0.1, lead: "epiano", leadB: "whistle", double: "bell", comp: { inst: "pluck", pat: "x..x..x." }, bass: "1..8..3.",
    drums: { kick: "x.......", block: "x..x..x.", shaker: "x.x.x.x." }, vol: { lead: 0.1, comp: 0.035, bass: 0.2, drums: 0.08 },
    chords: [["F3", "A3", "C4", "E4"], ["D4", "F4", "A4", "C5"], ["G3", "Bb3", "D4", "F4"], ["C4", "E4", "G4", "Bb4"],
      ["F3", "A3", "C4", "E4"], ["A3", "C4", "E4", "G4"], ["Bb3", "D4", "F4", "A4"], ["C4", "E4", "G4", "Bb4"],
      ["Bb3", "D4", "F4", "A4"], ["C4", "E4", "G4", "Bb4"], ["A3", "C4", "E4", "G4"], ["D4", "F4", "A4", "C5"],
      ["G3", "Bb3", "D4", "F4"], ["C4", "E4", "G4", "Bb4"], ["F3", "A3", "C4", "E4"], ["C4", "E4", "G4", "Bb4"]],
    melody: ["A5 . C6 . A5 G5 F5 .", "D5 - F5 . A5 - . .", "Bb5 . A5 G5 F5 . D5 .", "E5 - - G5 . . . .",
      "A5 . C6 . E6 - C6 A5", "G5 - E5 . C5 . E5 .", "F5 . D5 F5 A5 - G5 F5", "G5 - - - . . . .",
      "D6 . C6 . A5 . F5 .", "G5 . Bb5 . C6 - . .", "E6 . C6 . A5 . G5 .", "F5 - A5 - D6 . . .",
      "D6 . Bb5 . G5 . F5 G5", "E5 - G5 - C6 . Bb5 .", "A5 . G5 . F5 - C5 .", "E5 - G5 - . . . ."],
  },
});
