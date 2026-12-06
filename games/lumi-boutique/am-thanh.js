// Âm thanh Lumi Boutique (bộ chung ở ../chung/am-thanh.js). Clair 06/12: vui tươi, dễ thương, không 8-bit.
// Tiếng thu sẵn riêng của tiệm nằm trong ../chung/tieng/lumi-boutique/ (Kenney, CC0, xem NGUON.md ở đó):
//   móc áo chạm thanh treo, da (giày, túi), leng keng (phụ kiện). Vải dùng file chung "cloth".
// Nhạc tiệm "boutique": đàn gảy kiểu ukulele + hộp nhạc, đệm piano điện, nhún kiểu bossa nhẹ.
// Ở chế độ ca (?shift=1, mở trong Fashionista) bộ chung tự không phát nhạc: nhạc tiệm của Fashionista vẫn chạy.
import * as SND from "../chung/am-thanh.js";

const OWN = "lumi-boutique/";   // thư mục con của games/chung/tieng/
const f = (...names) => names.map((n) => OWN + n);
SND.registerSounds({
  hanger: f(...[0, 1, 2, 3, 4].map((i) => "impactMetal_light_00" + i)),
  leather: f("dropLeather", "handleSmallLeather", "handleSmallLeather2"),
  trinket: f("beltHandle1", "beltHandle2"),
}, { vol: { hanger: 0.2, leather: 0.5, trinket: 0.32 }, preload: ["hanger", "leather", "trinket", "step-carpet"] });

const hanger = (at = 0) => SND.play("hanger", { at, rate: 1.55 + Math.random() * 0.35 });
const SFX = {
  // khách đẩy cửa: chuông treo cửa leng keng
  bell: () => SND.play("notify"),
  // lướt qua một dãy móc áo (đổi kệ trong bảng phối đồ)
  rack: () => { hanger(0); hanger(0.06); hanger(0.13); SND.play("cloth", { vol: 0.35, rate: 1.3 }); },
  // nhấc một món khỏi móc
  top: () => { hanger(0); SND.play("cloth", { at: 0.03 }); },
  shoes: () => SND.play("leather"),
  acc: () => SND.play("trinket"),
  // bỏ món đang mặc
  off: () => SND.play("cloth", { vol: 0.45, rate: 1.2 }),
  // đủ bộ (lần đầu nút Xong sáng lên)
  ready: () => SND.play("sparkle"),
  // khách soi gương rồi chấm sao, sau đó quẹt két
  pay: (stars) => {
    for (let i = 0; i < stars; i++) SND.play("star", { at: 0.15 + i * 0.22, i });
    SND.play("buy", { at: 0.25 + stars * 0.22 });
    if (stars === 3) SND.play("sparkle", { at: 0.9 });
  },
  // gỡ khăn phủ kệ mới mua
  unveil: () => { SND.play("buy"); SND.play("cloth", { at: 0.15, rate: 0.85 }); hanger(0.3); },
};
/** Tiếng riêng của tiệm theo tên ở trên, còn lại chuyển sang bộ chung (tap, open, close, buy, win, lvup…). */
export function sfx(name, arg) { (SFX[name] || ((a) => SND.play(name, a)))(arg); }
/** Tiếng cho món vừa chọn theo ô: quần áo = móc + vải, giày = da, phụ kiện = leng keng. */
export const pickSound = (slot) => (slot === "shoes" ? "shoes" : slot === "acc" ? "acc" : "top");

SND.registerSongs({
  boutique: {
    bpm: 118, swing: 0.14, lead: "pluck", leadB: "kalimba", double: "bell", comp: { inst: "epiano", pat: "x..x..x." }, bass: "1..3.2..",
    drums: { kick: "x..x..x.", snap: "....x...", shaker: "x.x.x.x.", block: ".......x" }, vol: { lead: 0.085, comp: 0.035, drums: 0.09 },
    chords: [["G3", "B3", "D4", "F#4"], ["E3", "G3", "B3", "D4"], ["A3", "C4", "E4", "G4"], ["D4", "F#4", "A4", "C5"],
      ["G3", "B3", "D4", "F#4"], ["B3", "D4", "F#4", "A4"], ["C4", "E4", "G4", "B4"], ["D4", "F#4", "A4", "C5"],
      ["C4", "E4", "G4", "B4"], ["D4", "F#4", "A4", "C5"], ["B3", "D4", "F#4", "A4"], ["E3", "G3", "B3", "D4"],
      ["A3", "C4", "E4", "G4"], ["D4", "F#4", "A4", "C5"], ["G3", "B3", "D4", "E4"], ["D4", "F#4", "A4", "C5"]],
    melody: ["B5 . D6 . B5 A5 G5 .", "E5 - G5 . B5 - . .", "C6 . B5 A5 . G5 E5 .", "F#5 - A5 - D5 . . .",
      "B5 . D6 . B5 A5 G5 D5", "F#5 - A5 . D6 - B5 .", "E6 . D6 C6 B5 . G5 .", "A5 - - - . . D5 .",
      "E5 G5 . E5 G5 C6 . .", "F#5 A5 . F#5 A5 D6 . .", "D6 . B5 . A5 . F#5 .", "G5 - E5 - B4 . D5 E5",
      "G5 . E5 . C6 - A5 .", "F#5 . A5 . C6 - B5 A5", "G5 . B5 . D6 . E6 .", "D6 - - - C6 . A5 ."],
  },
});

export const { settings, step, music, SHIFT } = SND;
