// Bộ biểu cảm của Lina (vẽ sẵn 05/12, chưa gắn vào game).
// Ghép từ phần rời: mắt + lông mày + miệng + phụ (má hồng, nước mắt, mồ hôi, dấu hiệu trên đầu).
// Dùng: drawLina({ ...look, expr: "happy" }) hoặc expr: { eyes: "smile", mouth: "laugh", extras: ["blush", "hearts"] }.
// Không có expr thì Lina giữ mặt mặc định như cũ (ván đã lưu không đổi gì).
//
// Mắt, miệng, lông mày vẽ thẳng bằng điểm ảnh màn hình (mẫu chữ bên dưới), canh theo chỗ mắt và miệng của
// mặt mặc định. Mẫu mắt và lông mày là mắt TRÁI (bên trái màn hình), mắt phải tự lật đối xứng.
import { W, H, XF, dot, over } from "./hd.js";
import { ANH } from "./bieu-cam-anh.js";   // nét mặt lấy từ tờ ChatGPT (09/12); tên nào có ở đây thì vẽ theo ảnh

const shade = (c, k) => (k <= 1 ? c.map((v) => Math.round(v * k)) : c.map((v) => Math.round(v + (255 - v) * (k - 1))));
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const AX = 71;                                     // trục đối xứng: x -> 71 - x

// ---------- mắt (8 rộng × 12 cao; mẫu 10 rộng có dx: -1 để nở đều hai bên) ----------
// g mi · U mống trên · D con ngươi · B viền mống · k mống · S sáng · L sáng nhất · W trắng
// p/P hồng (mắt tim) · t/T nước mắt · s nếp mí (màu da tối)
export const EYES = {
  normal: { vi: "Bình thường", rows: [
    "..gggg..", ".gggggg.", "gggUUggg", "gUUUUUgg", "gUUUWWUg", "BkDDWWkB",
    "BkDDWWkB", "BkDDDDkB", "BSWSSSSB", ".SWSSSS.", ".BLLLLB.", "..BBBB.."] },
  half: { vi: "Lim dim", rows: [
    "........", "........", "........", "........", "gggggggg", "gUUUUUgg",
    "BkDDWWkB", "BkDDDDkB", "BSWSSSSB", ".SWSSSS.", ".BLLLLB.", "..BBBB.."] },
  sleepy: { vi: "Buồn ngủ", rows: [
    "........", "........", "........", "........", "........", "........",
    "ssssss..", "gggggggg", "BUDDDDUB", ".kSSSSk.", "..BBBB..", "........"] },
  closed: { vi: "Nhắm", dx: -1, rows: ["..........", "..........", "..........", "..........", "..........", "g.........", "gg......gg", "ggg....ggg", ".gggggggg.", "..gggggg.."] },
  smile: { vi: "Cười híp (^ ^)", dx: -1, rows: ["..........", "..........", "..........", "...gggg...", "..gggggg..", ".ggg..ggg.", "ggg....ggg", "gg......gg", "g........g"] },
  squeeze: { vi: "Nhắm tịt (> <)", dx: -1, rows: ["..........", "..........", "gg........", "gggg......", ".ggggg....", "....gggggg", ".ggggg....", "gggg......", "gg........"] },
  sadClosed: { vi: "Nhắm buồn", dx: -1, rows: ["..........", "..........", "..........", "..........", "..........", "..........", "..gggggg..", ".gggggggg.", "ggg....ggg", "gg......gg"] },
  wide: { vi: "Mở to (O O)", dx: -1, rows: ["..gggggg..", ".gggggggg.", "gWWUUUUWWg", "BWWkDDkWWB", "BWWkDWkWWB", "BWWkDDkWWB", "BWWSSSSWWB", ".BWWWWWWB.", "..BBBBBB.."] },
  dot: { vi: "Đờ (chấm nhỏ)", dx: -1, rows: ["..gggggg..", ".gggggggg.", "gWWWWWWWWg", "BWWWWWWWWB", "BWWWDDWWWB", "BWWWDDWWWB", "BWWWWWWWWB", ".BWWWWWWB.", "..BBBBBB.."] },
  sparkle: { vi: "Lấp lánh", rows: [
    "..gggg..", ".gggggg.", "gggUWggg", "gUUUWUgg", "gUWWWWWg", "BkkkWkkB",
    "BkDkWkkB", "BkDDDDkB", "BSSSSWSB", ".SSSWWW.", ".BLLLWL.", "..BBBB.."] },
  heart: { vi: "Mắt tim", dx: -1, rows: ["..........", ".PPP..PPP.", "PpppPPpppP", "PpWppppppP", "PWWppppppP", "PppppppppP", ".PppppppP.", "..PppppP..", "...PppP...", "....PP...."] },
  swirl: { vi: "Mắt xoáy", dx: -1, rows: ["..gggggg..", ".gWWWWWWg.", "gWWUUUUWWg", "BWUWWWWUWB", "BUWWUUWWUB", "BUWUWWUWUB", "BUWUWUUWUB", "BUWWUWWWUB", ".BUWWUUUB.", "..BBBBBB.."] },
  tearful: { vi: "Rưng rưng", rows: [
    "..gggg..", ".gggggg.", "gggUUggg", "gUUUWWgg", "gUUUWWUg", "BkDDWWkB",
    "BkDDDDkB", "BtWtttWB", "TtttttWT", "TWttttTT", ".TTTTTT.", "........"] },
  sad: { vi: "Buồn (mí xệ)", rows: [
    "........", "....ggg.", "..gggggg", ".gggUUgg", "ggUUWWUg", "gkDDWWkB",
    "BkDDWWkB", "BkDDDDkB", "BSWSSSSB", ".SWSSSS.", ".BLLLLB.", "..BBBB.."] },
  angry: { vi: "Giận (mí xếch)", rows: [
    "........", "........", "gg......", "gggg....", "gUUgggg.", "BkDDWggg",
    "BkDDWWkB", "BkDDDDkB", "BSWSSSSB", ".SWSSSS.", ".BLLLLB.", "..BBBB.."] },
  up: { vi: "Nhìn lên", rows: [
    "..gggg..", ".gggggg.", "gggDDggg", "gUDDWWUg", "gUDDWWUg", "BkkkkkkB",
    "BkkkkkkB", "BSSSSSSB", "BLLLLLLB", ".LLLLLL.", ".BLLLLB.", "..BBBB.."] },
  // liếc ngang: cả hai mắt cùng nhìn sang phải màn hình, nên mắt phải không lật
  side: { vi: "Liếc ngang", same: true, rows: [
    "........", "........", "........", "........", "gggggggg", "gUUUUUUg",
    "BkkkDDWB", "BkkkDDWB", "BSSSSSSB", ".SSSSSS.", ".BLLLLB.", "..BBBB.."] },
  stressed: { vi: "Căng thẳng (tối mí)", rows: [
    "..gggg..", ".gggggg.", "gggggggg", "gUUUUUUg", "gUUDDUUg", "BUUDDUUB",
    "BkkkkkkB", "BkkWkkkB", "BSSSSSSB", ".SSSSSS.", ".BLLLLB.", "..BBBB.."] },
};
// ---------- lông mày (6 rộng × 4 cao, nằm dưới mái nên hay bị tóc che một phần) ----------
// mặt nam cho NPC (08/12): mắt thấp, không mi cong; maleExpr đổi mắt/mày thường sang bản nam, bỏ má hồng
EYES.male = { vi: "Mắt nam", npc: true, rows: [
  "........", ".gggggg.", "gggggggg", "gUUUUUUg", "WUDDDWWB", "WkDDDWkB",
  "WkDDDDkB", "WkkSSkkB", ".BSSSSB.", "..BBBB..", "........", "........"] };
export const BROWS = {
  normal: { vi: "Bình thường", rows: ["......", "......", ".bbbb.", "......"] },
  up: { vi: "Nhướn", rows: ["......", ".bbbb.", "......", "......"] },
  angry: { vi: "Cau (đầu mày hạ)", rows: ["......", "bb....", ".bbb..", "...bbb"] },
  worried: { vi: "Chau (đầu mày nhướn)", rows: ["......", "...bbb", ".bbb..", "bb...."] },
  flat: { vi: "Phẳng thấp", rows: ["......", "......", "......", ".bbbbb"] },
  none: { vi: "Không vẽ", rows: [] },
  male: { vi: "Mày nam", npc: true, rows: ["......", "......", ".bbbbb", "bbbbbb"] },
};
// ---------- miệng (8 rộng, tối đa 4 cao, giữa mặt) ----------
// l nét môi · o trong miệng · q lưỡi · w răng · t nước dãi · up: nhích lên để khỏi chạm cằm
export const MOUTHS = {
  neutral: { vi: "Bình thường (—)", rows: ["........", "...ll..."] },
  flat: { vi: "Mím thẳng", rows: ["........", "..llll.."] },
  small: { vi: "Mỉm nhỏ (ᵕ)", rows: ["........", "..l..l..", "...ll..."] },
  smile: { vi: "Cười (∪)", rows: ["........", ".l....l.", "..llll.."] },
  open: { vi: "Cười hé (◡)", up: 1, rows: ["........", ".llllll.", "..oqqo..", "...oo..."] },
  wideOpen: { vi: "Há tròn (O)", up: 1, rows: ["...ll...", "..lool..", "..loql..", "...ll..."] },
  ooh: { vi: "Chu tròn nhỏ (o)", rows: ["........", "...ll...", "..l..l..", "...ll..."] },
  laugh: { vi: "Cười lớn (▽)", up: 1, rows: ["llllllll", "lwwwwwwl", ".looqol.", "..lqql.."] },
  grin: { vi: "Nhe răng (≥)", up: 1, rows: ["........", ".llllll.", "lwwwwwwl", ".llllll."] },
  pout: { vi: "Chu môi (3)", rows: ["...ll...", ".....l..", "...ll...", "........"] },
  tremble: { vi: "Mếu run (~~)", up: 1, rows: ["........", "..l..l..", ".l.ll.l.", "l......l"] },
  worried: { vi: "Méo (∩)", rows: ["........", "..llll..", ".l....l.", "........"] },
  shout: { vi: "Quát (Δ)", up: 1, rows: ["...ll...", "..lool..", ".loqqol.", ".llllll."] },
  eek: { vi: "Hoảng (□)", up: 1, rows: [".llllll.", ".lwwwwl.", ".looool.", ".llllll."] },
  cat: { vi: "Miệng mèo (ω)", rows: ["........", "l..ll..l", ".ll..ll."] },
  wavy: { vi: "Lượn sóng", up: 1, rows: ["........", "........", ".ll..ll.", "l..ll..l"] },
  drool: { vi: "Chảy nước miếng", up: 1, rows: ["........", ".l....l.", "..llll.t", "......tt"] },
  pant: { vi: "Thở hổn hển", up: 1, rows: ["........", "..llll..", "..loql..", "...qq..."] },
};

// ---------- mẫu vẽ tay theo tờ ChatGPT (09/12, Clair chốt cách A) ----------
// mắt mở máy chấm ra lởm chởm nên vẽ tay theo ảnh; mẫu là mắt TRÁI 8 × 12, mắt phải soi gương. Vai màu như EYES.
export const EYES_ANH = {
  mo: { vi: "Mở (nhìn thẳng)", rows: [
    "..gggg..", ".gggggg.", "gUUUUUUg", "UDDWWDDU", "UDDWWDDU", "BDDWWDDB",
    "BkkDDkkB", "BkkkkkkB", "BSSSSSSB", "BWSSSLSB", ".BLLLLB.", "..BBBB.."] },
  len: { vi: "Nhìn lên", rows: [
    "..gggg..", ".gggggg.", "gDDDDDDg", "UDWWDDDU", "UDWDDDDU", "BkkkkkkB",
    "BSSSSSSB", "BSSSSSSB", "BLLSSLLB", "BLLLLLLB", ".BLLLLB.", "..BBBB.."] },
  // tờ 2 (09/12). y vàng kem: sao trong mắt; p/P tim hồng nhạt (FP)
  lapLanh: { vi: "Lấp lánh (sao trong mắt)", rows: [
    "..gggg..", ".gggggg.", "gUUyUUUg", "UDDyDDDU", "UyyWyyDU", "BDDyDDDB",
    "BkkykkkB", "BkkkkkkB", "BSSSSSSB", "BWSSSLSB", ".BLLLLB.", "..BBBB.."] },
  to: { vi: "Mở to (chấm sáng lớn)", rows: [
    "..gggg..", ".gggggg.", "gDDWWWDg", "UDDWWWDU", "UDDWWWDU", "BDDWWDDB",
    "BkkkkkkB", "BSSSSSSB", "BSSSSSSB", "BWSSSLSB", ".BLLLLB.", "..BBBB.."] },
  quyetTam: { vi: "Quyết tâm (mí dày)", rows: [
    "........", "........", "gggggggg", "gDDWWWDg", "UDDWWWDU", "BDDDDDDB",
    "BkkDDkkB", "BSSSSSSB", "BSSSSSSB", "BWSSSLSB", ".BLLLLB.", "..BBBB.."] },
  limDim: { vi: "Lim dim (tự tin)", rows: [
    "........", "........", "........", "........", "........", "gggggggg",
    "UDDWWDDU", "BDDWWDDB", "BkSSSSkB", "BSSSSLSB", ".BBBBBB.", "........"] },
  rungRung: { vi: "Rưng rưng", rows: [
    "..gggg..", ".gggggg.", "gWWWWDDg", "UWWWWDDU", "UWWWWDDU", "BDDDDDDB",
    "BDDDDDDB", "BkkkkkkB", "BSSSSWSB", "tSWSSSSt", ".tTTTTt.", "..tttt.."] },
  tim: { vi: "Mắt tim", rows: [
    "..........", "..........", ".PPPP.PPP.", "PppppPpppP", "PpWppppppP", "PWWppppppP",
    "PppppppppP", ".PppppppP.", "..PppppP..", "...PppP...", "....PP...."] },
  // tờ 3 (09/12)
  buon: { vi: "Buồn (mí xệ)", rows: ["........", "........", "........", "........", "........", ".ggggggg", "ggDWWDDU", "gDDWWDDB", "BkSSSSkB", "BSSSSLSB", ".BBBBBB.", "........"] },
  gian: { vi: "Giận (mí xếch)", rows: ["........", "........", "........", "gg......", "ggggg...", "gWDDgggg", "UWDDDDDU", "BWDDDDDB", "BkSSSSkB", "BSSSSLSB", ".BBBBBB.", "........"] },
  liec: { vi: "Liếc ngang", same: true, rows: ["........", "........", "........", "........", "........", "gggggggg", "WWUDDWDg", "WWDDDDDB", "WWkSSSkB", ".WBBBBB.", "........", "........"] },
  tron: { vi: "Tròn trắng (hoảng)", rows: ["........", "........", "........", "........", "..gggg..", ".gggggg.", "gDWWWWDg", "DWWWWWWD", "DWWWWWWD", "BDWWWWDB", ".BDDDDB.", "..BBBB.."] },
  gianXech: { vi: "Giận (mí xếch rõ)", rows: ["........", "........", "gg......", "Uggg....", "UWWggg..", "UWWDDggg", "BWDDDDDg", "BkDDDDkB", "BSSSSSSB", "BSSSSLSB", ".BLLLLB.", "..BBBB.."] },
  gianMay: { vi: "Giận (mày dày đè mí)", rows: ["gg......", ".gggg...", "...ggggg", "......gg", "gggg....", "UWWgggg.", "UWWDDDgg", "BWDDDDDB", "BkDDDDkB", "BSSSSLSB", ".BLLLLB.", "..BBBB.."] },
  // tờ 4 (09/12)
  chamTrang: { vi: "Trắng dã (chấm nhỏ)", rows: ["........", "........", "........", "..gggg..", ".gggggg.", "gWWWWWWg", "DWWWWWWD", "DWWDDWWD", "DWWDDWWD", "BWWWWWWB", ".BWWWWB.", "..BBBB.."] },
  nhamTit: { vi: "Nhắm tịt (> <)", dx: -1, rows: ["..........", "..........", "..........", "..........", "gg........", "gggg......", ".ggggg....", "....gggggg", ".ggggg....", "gggg......", "gg........"] },
  chamDen: { vi: "Chấm đen (cạn lời)", rows: ["........", "........", "........", "........", "........", "........", "........", "..ggg...", "..ggg...", "..ggg...", "........", "........"] },
  nhamKhoc: { vi: "Nhắm khóc (∩)", dx: -1, rows: ["..........", "..........", "..........", "..........", "..........", "..gggggg..", ".gggggggg.", "gg......gg", "g........g"] },
};
// miệng: n nét mảnh · l viền miệng há · o trong miệng · q lưỡi. y: hàng trên cùng trên khung 72 × 144, giữa x = 35.5
export const MOUTH_ANH = {
  cham: { y: 50, rows: ["nn"] },
  cuoi: { y: 49, rows: ["n...n", ".nnn."] },
  ha: { y: 48, rows: ["llllll", "looool", "loqqol", ".lqql.", "..ll.."] },
  haTo: { y: 47, rows: ["llllll", "looool", "looool", "loqqol", ".lqql.", "..ll.."] },
  O: { y: 48, rows: [".ll.", "lool", "lool", ".ll."] },
  o: { y: 49, rows: [".n.", "n.n", ".n."] },
  meo: { y: 49, rows: [".nn.", "n..n"] },
  song: { y: 49, rows: [".n..n.", "n.nn.n"] },
  nhech: { y: 49, dx: 1, rows: ["....n", "n..n.", ".nn.."] },
  run: { y: 49, rows: [".n.n.", "n.n.n"] },
  meoW: { y: 49, rows: ["n..n..n", ".nn.nn."] },
  khoc: { y: 47, rows: [".llllll.", "looooool", "looooool", "loqqqqol", ".llllll."] },
  cham1: { y: 50, rows: ["n"] },
  chu: { y: 49, dx: 1, rows: ["..n", "nn.", "..n"] },
  chayDai: { y: 48, rows: ["llllll.", "looool.", "loqqol.", ".lqqlt.", "..ll.tt", ".....tt"] },
  quat: { y: 47, rows: [".llll.", "looool", "looool", "loqqol", ".llll."] },
  phang: { y: 50, rows: ["nnnn"] },
  hoNho: { y: 49, rows: [".ll.", "lqql", ".ll."] },
};

const pick = (o, k, d) => o[k] || o[d];
function stamp(cv, rows, x0, y0, pal, mirror, put = dot) {
  rows.forEach((r, j) => [...r].forEach((ch, i) => {
    const c = pal[ch]; if (!c) return;
    const x = mirror ? AX - (x0 + i) : x0 + i;
    put(cv, x, y0 + j, c[0] ? c : c.c, c.a ?? 1);
  }));
}
// điểm thuộc da đầu/mặt (không phải tóc, không phải áo)
const skinAt = (cv, x, y) => { const o = cv.owner[y * W + x]; return o >= 0 && cv.pieces[o].group === "skin"; };
function tint(cv, x0, x1, y0, y1, rgb, a, fade) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (skinAt(cv, x, y)) dot(cv, x, y, rgb, fade ? a * (1 - (y - y0) / (y1 - y0 + 1)) : a);
}

// ---------- dấu hiệu (vẽ đè lên tóc) ----------
// # màu chính, + màu phụ, viền 1 điểm ảnh tự thêm quanh hình bằng màu viền
const GLYPH = {
  excl: { c: [240, 84, 96], o: [110, 36, 52], rows: ["##", "##", "##", "##", "..", "##"] },
  quest: { c: [150, 110, 220], o: [70, 44, 120], rows: [".###.", "##.##", "...##", "..##.", ".##..", ".....", ".##.."] },
  note: { c: [168, 96, 210], o: [80, 40, 110], rows: ["..###", "..#.#", "..#.#", "..#..", "###..", "###.."] },
  sparkle: { c: [255, 226, 90], o: [190, 130, 40], d: [255, 255, 230], rows: ["...#...", "...#...", "..#+#..", "##+++##", "..#+#..", "...#...", "...#..."] },
  star: { c: [255, 214, 70], o: [190, 120, 30], d: [255, 248, 200], rows: ["...#...", "..#+#..", "###+###", ".#####.", "..###..", ".##.##.", ".#...#."] },
  heart: { c: [255, 96, 140], o: [160, 40, 80], d: [255, 200, 215], rows: [".##.##.", "#+#####", "#######", ".#####.", "..###..", "...#..."] },
  heartS: { c: [255, 96, 140], o: [160, 40, 80], rows: ["##.##", "#####", ".###.", "..#.."] },
  bulb: { c: [255, 232, 100], o: [170, 120, 40], d: [200, 200, 210], rows: [".###.", "#####", "#####", "#####", ".###.", ".+++.", ".+++."] },
  z: { c: [120, 150, 230], o: [50, 60, 120], rows: ["####", "..#.", ".#..", "####"] },
  zS: { c: [120, 150, 230], o: [50, 60, 120], rows: ["###", ".#.", "###"] },
  swirl: { c: [130, 120, 230], o: [60, 50, 120], rows: [".####.", "#....#", "#.##.#", "#.#..#", "#.#.##", "#..#..", ".##..."] },
  puff: { c: [250, 250, 255], o: [160, 165, 190], rows: ["..##..", ".####.", "######", ".####."] },
  vein: { c: [235, 50, 60], o: [255, 255, 255], rows: ["##.##", "#...#", ".....", "#...#", "##.##"] },
  veinS: { c: [235, 50, 60], o: [255, 255, 255], rows: ["#.#", "...", "#.#"] },
  shine: { c: [255, 236, 120], o: [200, 150, 40], rows: [".#.", "###", ".#."] },
  dots: { c: [90, 70, 80], o: null, rows: ["##.##.##", "##.##.##"] },
  flame: { c: [255, 120, 60], o: [170, 50, 30], d: [255, 220, 90], rows: ["..#..", ".##..", ".###.", "#####", "##+##", ".#+#."] },
  drop: { c: [150, 205, 255], o: [60, 120, 200], d: [255, 255, 255], rows: ["..#..", ".###.", "#+###", "#+###", ".###."] },
  dropS: { c: [150, 205, 255], o: [60, 120, 200], rows: [".#.", "###", "###"] },
  // bong bóng nghĩ có nắm cơm: w cơm trắng, n rong biển
  bubble: { c: [255, 236, 242], o: [170, 140, 160], cols: { w: [255, 255, 255], n: [60, 70, 70], v: [200, 190, 200] }, rows: [
    "..#######..", ".####v####.", "####vwv####", "###vwwwv###", "###vwwwwv##", "##vwnnnwv##", ".##vnnnv##.", "..#######..", "...........", "..##.......", "..##......."] },
  effort: { c: [255, 110, 70], o: null, rows: ["#...#", "##..##", ".#...#", ".##..##", "..#...#"] },
};
function glyph(cv, name, x0, y0) {
  const g = GLYPH[name], R = g.rows, at = (i, j) => (R[j] && R[j][i] && R[j][i] !== "." ? R[j][i] : null);
  if (g.o) for (let j = -1; j <= R.length; j++) for (let i = -1; i <= R[0].length; i++) {
    if (at(i, j)) continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => at(i + a, j + b))) over(cv, x0 + i, y0 + j, g.o);
  }
  R.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") over(cv, x0 + i, y0 + j, (g.cols && g.cols[ch]) || (ch === "+" && g.d ? g.d : g.c)); }));
}
// nét cong hai bên đầu: lạnh run (xanh), gật/lắc đầu (nâu)
function sideLines(cv, rgb, ys) {
  for (const [x, y] of ys) { over(cv, x, y, rgb); over(cv, AX - x, y, rgb); }
}

// ---------- phụ ----------
export const EXTRAS = {
  blush: { vi: "Đỏ mặt (má đậm + gạch)", draw: (cv, A) => {
    for (const s of [0, 1]) for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) {
      const x = A.cheekX + i, y = A.cheekY + j, xx = s ? AX - x : x;
      if (skinAt(cv, xx, y)) dot(cv, xx, y, [255, 110, 130], j === 1 ? 0.62 : 0.45);
    }
    for (const s of [0, 1]) for (const i of [1, 3, 5]) { const x = A.cheekX + i, xx = s ? AX - x : x, x2 = s ? AX - (x + 1) : x + 1; dot(cv, x2, A.cheekY, [230, 70, 100], 0.8); dot(cv, xx, A.cheekY + 1, [230, 70, 100], 0.8); }
  } },
  noBlush: { vi: "Bỏ má hồng", draw: () => {} },
  // băng cá nhân chéo trên má phải màn hình (Kai, tờ 19 và 53); chỉ NPC dùng qua look.marks
  bandage: { vi: "Băng cá nhân", npc: true, draw: (cv, A) => {
    const x0 = AX - A.cheekX - 6, y0 = A.cheekY - 3, P = [255, 200, 120], D = [196, 128, 70], M = [255, 232, 190];
    for (let i = 0; i < 7; i++) { const y = y0 + 4 - Math.floor(i / 2); dot(cv, x0 + i, y - 1, D); dot(cv, x0 + i, y, P); dot(cv, x0 + i, y + 1, P); dot(cv, x0 + i, y + 2, D); }
    dot(cv, x0 + 3, y0 + 2, M); dot(cv, x0 + 4, y0 + 2, M);   // miếng gạc giữa băng
  } },
  redFace: { vi: "Mặt đỏ bừng", under: true, draw: (cv, A) => {
    for (let y = A.eyeY; y <= A.mouthY + 2; y++) for (let x = 18; x <= 53; x++) {
      const d = ((x - 35.5) / 15) ** 2 + ((y - A.eyeY - 10) / 5.5) ** 2;
      if (d < 1 && skinAt(cv, x, y)) dot(cv, x, y, [255, 60, 70], 0.32 * (1 - d * d));
    }
  } },
  pale: { vi: "Tái (xanh nhợt)", under: true, draw: (cv, A) => tint(cv, 18, 53, A.eyeY - 6, A.eyeY + 6, [150, 170, 255], 0.45, true) },
  sick: { vi: "Xanh xao (ốm)", under: true, draw: (cv, A) => tint(cv, 18, 53, A.eyeY - 6, A.mouthY + 2, [150, 210, 150], 0.4, true) },
  gloom: { vi: "Sọc tối trên mặt", under: true, draw: (cv, A) => {
    tint(cv, 18, 53, A.eyeY - 6, A.eyeY + 2, [110, 90, 170], 0.35, true);
    for (let x = 23; x <= 48; x += 2) for (let y = A.eyeY - 6; y <= A.eyeY + 1 - (x % 4 ? 2 : 0); y++) if (skinAt(cv, x, y)) dot(cv, x, y, [90, 70, 150], 0.45);
  } },
  bags: { vi: "Quầng thâm", draw: (cv, A) => {
    for (const s of [0, 1]) for (let i = 1; i < 7; i++) { const x = s ? AX - (A.eyeX + i) : A.eyeX + i; dot(cv, x, A.eyeY + 12, [150, 110, 160], i === 1 || i === 6 ? 0.25 : 0.45); }
  } },
  tearDrop: { vi: "Giọt lệ khoé mắt", draw: (cv, A) => {
    const x = AX - A.eyeX - 1, y = A.eyeY + 10;
    for (const [dx, dy, c] of [[0, 0, [200, 235, 255]], [0, 1, [150, 205, 255]], [-1, 1, [200, 235, 255]], [0, 2, [120, 180, 240]], [-1, 2, [150, 205, 255]]]) dot(cv, x + dx, y + dy, c);
  } },
  tears: { vi: "Nước mắt chảy dài", draw: (cv, A) => {
    for (const s of [0, 1]) for (let y = A.eyeY + 11; y <= A.mouthY + 2; y++) for (const i of [2, 3]) {
      const x = A.eyeX + i - (y > A.eyeY + 15 ? 1 : 0), xx = s ? AX - x : x;
      if (skinAt(cv, xx, y)) dot(cv, xx, y, i === 2 ? [210, 240, 255] : [130, 190, 245]);
    }
  } },
  sweat: { vi: "Giọt mồ hôi to", draw: (cv, A) => glyph(cv, "drop", A.headR - 3, A.eyeY - 12) },
  sweats: { vi: "Mồ hôi lấm tấm", draw: (cv, A) => { glyph(cv, "dropS", A.headR - 2, A.eyeY - 10); glyph(cv, "dropS", AX - A.headR - 1, A.eyeY - 7); } },
  vein: { vi: "Gân giận (dấu đỏ)", draw: (cv, A) => glyph(cv, "vein", A.symX - 1, A.symY + 3) },
  veinS: { vi: "Gân giận nhỏ", draw: (cv, A) => glyph(cv, "veinS", A.symX, A.symY + 6) },
  excl: { vi: "Dấu !", draw: (cv, A) => glyph(cv, "excl", A.symX + 2, A.symY) },
  quest: { vi: "Dấu ?", draw: (cv, A) => glyph(cv, "quest", A.symX, A.symY) },
  note: { vi: "Nốt nhạc", draw: (cv, A) => glyph(cv, "note", A.symX, A.symY) },
  sparkle: { vi: "Lấp lánh ✦", draw: (cv, A) => { glyph(cv, "sparkle", A.symX - 1, A.symY); over(cv, A.symX - 4, A.symY + 9, [255, 236, 140]); } },
  star: { vi: "Ngôi sao", draw: (cv, A) => glyph(cv, "star", A.symX - 1, A.symY) },
  hearts: { vi: "Tim bay", draw: (cv, A) => { glyph(cv, "heart", A.symX - 2, A.symY + 2); glyph(cv, "heartS", A.symX + 5, A.symY - 1); } },
  heartsS: { vi: "Tim nhỏ", draw: (cv, A) => glyph(cv, "heartS", A.symX, A.symY + 2) },
  bulb: { vi: "Bóng đèn ý tưởng", draw: (cv, A) => {
    glyph(cv, "bulb", A.symX, A.symY + 1);
    for (const [x, y] of [[-3, 0], [-2, 1], [7, 0], [6, 1], [2, -2], [2, -3]]) over(cv, A.symX + x, A.symY + y + 1, [255, 220, 80]);
  } },
  zzz: { vi: "Zzz", draw: (cv, A) => { glyph(cv, "z", A.symX + 3, A.symY); glyph(cv, "zS", A.symX - 1, A.symY + 6); } },
  swirl: { vi: "Vòng xoáy (chóng mặt)", draw: (cv, A) => glyph(cv, "swirl", A.symX, A.symY) },
  puff: { vi: "Hơi thở phào", draw: (cv, A) => glyph(cv, "puff", A.symX, A.symY + 3) },
  dots: { vi: "Ba chấm …", draw: (cv, A) => glyph(cv, "dots", A.symX - 1, A.symY + 2) },
  flame: { vi: "Ngọn lửa (nóng/quyết tâm)", draw: (cv, A) => glyph(cv, "flame", A.symX, A.symY) },
  effort: { vi: "Gạch quyết tâm", draw: (cv, A) => glyph(cv, "effort", A.symX - 1, A.symY + 1) },
  bubble: { vi: "Bong bóng nghĩ (nắm cơm)", draw: (cv, A) => glyph(cv, "bubble", A.symX - 3, A.symY - 1) },
  shiver: { vi: "Run lạnh", draw: (cv, A) => {
    const c = [120, 180, 240];
    sideLines(cv, c, [[A.headL - 2, A.eyeY - 4], [A.headL - 3, A.eyeY - 3], [A.headL - 3, A.eyeY - 2], [A.headL - 2, A.eyeY - 1], [A.headL - 3, A.eyeY + 3], [A.headL - 4, A.eyeY + 4], [A.headL - 4, A.eyeY + 5], [A.headL - 3, A.eyeY + 6]]);
  } },
  // nét gật/lắc nằm ngoài viền tóc (x 1..4 và đối xứng) cho khỏi chìm vào tóc
  nod: { vi: "Nét gật đầu", draw: (cv, A) => {
    const c = [150, 90, 110];
    for (const s of [0, 1]) for (const [x, y] of [[8, 0], [7, 1], [6, 2], [6, 3], [10, 3], [9, 4], [8, 5], [8, 6]]) over(cv, s ? AX - x : x, A.top - 6 + y, c);
  } },
  shake: { vi: "Nét lắc đầu", draw: (cv, A) => {
    const c = [150, 90, 110];
    sideLines(cv, c, [[3, A.eyeY - 8], [2, A.eyeY - 7], [2, A.eyeY - 6], [2, A.eyeY - 5], [3, A.eyeY - 4], [1, A.eyeY - 2], [0, A.eyeY - 1], [0, A.eyeY], [0, A.eyeY + 1], [1, A.eyeY + 2]]);
  } },
  shine: { vi: "Sao nhỏ lấp lánh", draw: (cv, A) => { glyph(cv, "shine", A.symX, A.symY + 6); over(cv, A.symX + 4, A.symY + 3, [255, 236, 120]); } },
};

// ---------- 48 biểu cảm theo bảng tham khảo ----------
// brows mặc định "normal", mouth mặc định "neutral"; eyesR chỉ ghi khi hai mắt khác nhau
export const EXPR_GROUPS = [
  { k: "basic", name: "Basic", vi: "Cơ bản" },
  { k: "positive", name: "Positive", vi: "Tích cực" },
  { k: "negative", name: "Negative", vi: "Tiêu cực" },
  { k: "situational", name: "Situational", vi: "Tình huống" },
];
const E = (g, k, name, vi, eyes, mouth, brows, extras = [], more = {}) => ({ g, k, name, vi, eyes, mouth, brows, extras, ...more });
export const EXPRESSIONS = [
  E("basic", "neutral", "Neutral", "Bình thường", "normal", "neutral", "normal"),
  E("basic", "smile", "Smile", "Mỉm cười", "normal", "small", "normal"),
  E("basic", "happy", "Happy", "Vui", "normal", "open", "up"),
  E("basic", "laugh", "Laugh", "Cười lớn", "smile", "laugh", "up", ["blush"]),
  E("basic", "closedSmile", "Closed Smile", "Cười tươi", "smile", "smile", "normal"),
  E("basic", "wink", "Wink", "Nháy mắt", "normal", "open", "normal", ["shine"], { eyesR: "smile" }),
  E("basic", "surprised", "Surprised", "Bất ngờ", "wide", "wideOpen", "up", ["excl"]),
  E("basic", "curious", "Curious", "Tò mò", "up", "ooh", "up", ["quest"]),
  E("basic", "thinking", "Thinking", "Suy nghĩ", "up", "pout", "worried", ["dots"]),
  E("basic", "nod", "Nod", "Gật đầu", "closed", "smile", "normal", ["nod"]),
  E("basic", "shake", "Shake", "Lắc đầu", "squeeze", "worried", "worried", ["shake"]),
  E("basic", "blink", "Blink", "Chớp mắt", "closed", "neutral", "normal"),

  E("positive", "excited", "Excited", "Háo hức", "sparkle", "open", "up", ["blush", "sparkle"]),
  E("positive", "proud", "Proud", "Tự hào", "closed", "smile", "up", ["star"]),
  E("positive", "confident", "Confident", "Tự tin", "half", "small", "angry"),
  E("positive", "cheerful", "Cheerful", "Hoạt bát", "smile", "laugh", "up", ["note"]),
  E("positive", "grateful", "Grateful", "Biết ơn", "closed", "small", "worried", ["blush"]),
  E("positive", "relieved", "Relieved", "Nhẹ nhõm", "closed", "small", "worried", ["puff"]),
  E("positive", "touched", "Touched", "Cảm động", "tearful", "tremble", "worried", ["blush", "tearDrop"]),
  E("positive", "inLove", "In Love", "Đang yêu", "heart", "smile", "up", ["blush", "hearts"]),
  E("positive", "adorable", "Adorable", "Dễ thương", "sparkle", "cat", "up", ["blush", "heartsS"]),
  E("positive", "pleased", "Pleased", "Hài lòng", "closed", "smile", "normal", ["blush"]),
  E("positive", "motivated", "Motivated", "Có động lực", "sparkle", "grin", "angry", ["effort"]),
  E("positive", "idea", "Idea", "Có ý tưởng", "wide", "open", "up", ["bulb"]),

  E("negative", "sad", "Sad", "Buồn", "sad", "worried", "worried"),
  E("negative", "crying", "Crying", "Khóc", "sadClosed", "wideOpen", "worried", ["tears"]),
  E("negative", "aboutToCry", "About to Cry", "Sắp khóc", "tearful", "tremble", "worried", ["tearDrop"]),
  E("negative", "disappointed", "Disappointed", "Thất vọng", "half", "worried", "flat", ["gloom"]),
  E("negative", "hurt", "Hurt", "Tổn thương", "sad", "tremble", "worried", ["tearDrop", "sweats"]),
  E("negative", "angry", "Angry", "Tức giận", "angry", "shout", "angry", ["redFace", "vein"]),
  E("negative", "irritated", "Irritated", "Cáu kỉnh", "side", "flat", "angry", ["veinS"]),
  E("negative", "jealous", "Jealous", "Ghen tị", "side", "pout", "angry", ["gloom"]),
  E("negative", "embarrassed", "Embarrassed", "Xấu hổ", "sad", "tremble", "worried", ["blush", "sweat"]),
  E("negative", "flustered", "Flustered", "Lúng túng", "wide", "wavy", "worried", ["blush", "sweats"]),
  E("negative", "anxious", "Anxious", "Lo lắng", "stressed", "worried", "worried", ["sweat"]),
  E("negative", "scared", "Scared", "Sợ hãi", "wide", "tremble", "worried", ["pale", "gloom", "sweats"]),

  E("situational", "shocked", "Shocked", "Sốc", "dot", "eek", "up", ["pale", "gloom"]),
  E("situational", "confused", "Confused", "Bối rối", "normal", "wavy", "worried", ["quest", "sweats"]),
  E("situational", "dizzy", "Dizzy", "Chóng mặt", "swirl", "wavy", "worried", ["swirl"]),
  E("situational", "sick", "Sick", "Mệt / Ốm", "half", "wavy", "worried", ["sick", "sweats", "noBlush"]),
  E("situational", "sleepy", "Sleepy", "Buồn ngủ", "half", "small", "normal", ["zzz"]),   // Clair chọn kiểu A 05/12: lim dim, mỉm nhỏ
  E("situational", "tired", "Tired", "Mệt mỏi", "half", "flat", "worried", ["bags", "puff"]),
  E("situational", "hungry", "Hungry", "Đói", "up", "drool", "up", ["bubble"]),
  E("situational", "full", "Full", "No", "smile", "cat", "normal", ["blush"]),
  E("situational", "cold", "Cold", "Lạnh", "squeeze", "tremble", "worried", ["pale", "shiver", "noBlush"]),
  E("situational", "hot", "Hot", "Nóng", "half", "pant", "worried", ["redFace", "sweat", "flame"]),
  E("situational", "bored", "Bored", "Chán", "half", "flat", "flat", ["puff"]),
  E("situational", "speechless", "Speechless", "Cạn lời", "dot", "flat", "flat", ["dots", "sweat"]),
];
export const EXPRESSION = Object.fromEntries(EXPRESSIONS.map((e) => [e.k, e]));

// ---------- vẽ ----------
// gọi thay cho mặt mặc định khi look có expr. Phần "dưới tóc" vẽ ngay, dấu hiệu trên đầu vẽ đè tóc qua over().
const MALE_EYES = { normal: "male", sparkle: "male" };
export function maleExpr(expr, marks = []) {
  const ex = typeof expr === "string" ? EXPRESSION[expr] || EXPRESSION.neutral : { ...EXPRESSION.neutral, ...(expr || {}) };
  const out = { ...ex, extras: [...(ex.extras || []), ...(marks || [])] };   // tờ 53: nam vẫn có má hồng nhẹ
  out.eyes = MALE_EYES[ex.eyes || "normal"] || ex.eyes;
  if (ex.eyesR) out.eyesR = MALE_EYES[ex.eyesR] || ex.eyesR;
  if (!ex.brows || ex.brows === "normal") out.brows = "male";
  return out;
}
export function drawFace(cv, { eye, skin, hair }, expr) {
  const ex = typeof expr === "string" ? EXPRESSION[expr] || EXPRESSION.neutral : { ...EXPRESSION.neutral, ...expr };
  const [ecx, ecy] = XF.fwd(27.4, 34.6), [, mcy] = XF.fwd(36, 42.7), [hx] = XF.fwd(36 - 16.6, 30), [, ty] = XF.fwd(36, 12);
  const A = {
    eyeX: Math.round(ecx) - 4, eyeY: Math.round(ecy) - 7, mouthY: Math.round(mcy) - 1, browY: Math.round(ecy) - 11,
    cheekX: Math.round(ecx) - 5, cheekY: Math.round(ecy) + 6, headL: Math.round(hx), headR: AX - Math.round(hx), top: Math.round(ty),
  };
  A.symX = A.headR + 1; A.symY = Math.max(1, A.top - 12);
  const ec = hex(eye), sk = hex(skin), hc = hex(hair);
  const EP = {
    g: [74, 44, 40], U: shade(ec, 0.45), D: shade(ec, 0.3), B: shade(ec, 0.6), k: ec, S: shade(ec, 1.5), L: shade(ec, 1.75), W: [255, 255, 255],
    p: [255, 110, 150], P: [190, 50, 95], t: [200, 235, 255], T: [120, 180, 240], s: shade(sk, 0.86),
  };
  const MP = { l: [176, 86, 96], o: [150, 60, 74], q: [236, 140, 146], w: [255, 252, 250], t: [150, 205, 255] };
  const anh = typeof expr === "string" ? ANH[expr] : null;
  // vẽ theo ảnh: dấu hiệu trên đầu đã có trong ảnh, chỉ giữ màu mặt (under) và má đậm
  const KEEP = ["blush", "noBlush"];
  // anh.extras: dấu hiệu máy không lấy được (nằm thấp, lẫn nền) thì vẽ bằng code
  // anh.bo: màu mặt game mà ảnh không có (vd sọc tối trên trán) thì bỏ
  const names = [...new Set([...(ex.extras || []), ...((anh && anh.extras) || [])])].filter((k) => !(anh && anh.bo || []).includes(k));
  const extras = names.filter((k) => !anh || KEEP.includes(k) || (anh.extras || []).includes(k) || (EXTRAS[k] && EXTRAS[k].under)).map((k) => EXTRAS[k]).filter(Boolean);
  // màu mặt (đỏ, tái, sọc tối) nằm dưới mắt
  for (const x of extras) if (x.under) x.draw(cv, A);
  // má hồng nhẹ như mặt mặc định
  if (!(ex.extras || []).includes("noBlush")) for (const s of [0, 1]) for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) {
    const d = ((i - 3) / 3.6) ** 2 + ((j - 1) / 1.6) ** 2, x = s ? AX - (A.cheekX + i) : A.cheekX + i;
    if (d < 1 && skinAt(cv, x, A.cheekY + j)) dot(cv, x, A.cheekY + j, [255, 130, 140], 0.42 - d * 0.22);
  }
  // mũi
  dot(cv, Math.round(XF.fwd(36.4, 39.7)[0]), Math.round(XF.fwd(36.4, 39.7)[1]), shade(sk, 0.82));
  if (anh) {
    const FP = { ...EP, n: [122, 58, 68], l: [176, 70, 84], o: [214, 92, 104], q: [244, 150, 156], w: MP.w, y: [255, 236, 160], p: [250, 165, 190], P: [170, 45, 85] };
    stamp(cv, anh.face.rows, anh.face.x, anh.face.y, FP, false);
    const brw = pick(BROWS, ex.brows, "normal");
    for (const s of [false, true]) stamp(cv, brw.rows, A.eyeX + 2, A.browY, { b: shade(hc, 0.6) }, s);
    const eL = EYES_ANH[anh.eyes || anh.eyesL], eR = EYES_ANH[anh.eyes || anh.eyesR];
    if (eL) stamp(cv, eL.rows, A.eyeX + (eL.dx || 0), A.eyeY, FP, false);
    if (eR && eR.same) stamp(cv, eR.rows, AX - A.eyeX - (eR.dx || 0) - eR.rows[0].length + 1, A.eyeY, FP, false);   // liếc: hai mắt cùng hướng
    else if (eR) stamp(cv, eR.rows, A.eyeX + (eR.dx || 0), A.eyeY, FP, true);
    const mo = MOUTH_ANH[anh.mouth];
    if (mo) stamp(cv, mo.rows, Math.round(35.5 - (mo.rows[0].length - 1) / 2) + (mo.dx || 0), mo.y, FP, false);
    if (anh.sym) { const P = Object.fromEntries(Object.entries(anh.sym.pal).map(([k, v]) => [k, hex(v)])); anh.sym.rows.forEach((r, j) => [...r].forEach((ch, i) => { if (P[ch]) over(cv, anh.sym.x + i, anh.sym.y + j, P[ch]); })); }
    for (const x of extras) if (!x.under) x.draw(cv, A);
    return;
  }
  // lông mày, mắt
  const br = pick(BROWS, ex.brows, "normal");
  for (const s of [false, true]) stamp(cv, br.rows, A.eyeX + 2, A.browY, { b: shade(hc, 0.6) }, s);
  const eL = pick(EYES, ex.eyes, "normal"), eR = pick(EYES, ex.eyesR || ex.eyes, "normal");
  stamp(cv, eL.rows, A.eyeX + (eL.dx || 0), A.eyeY, EP, false);
  if (eR.same) stamp(cv, eR.rows, AX - A.eyeX - (eR.dx || 0) - eR.rows[0].length + 1, A.eyeY, EP, false);
  else stamp(cv, eR.rows, A.eyeX + (eR.dx || 0), A.eyeY, EP, true);
  // miệng
  const mo = pick(MOUTHS, ex.mouth, "neutral");                      // miệng to nhích lên 1 điểm để khỏi chạm cằm
  stamp(cv, mo.rows, 32, A.mouthY - (mo.up || 0), MP, false);
  // phần còn lại (nước mắt, má đậm, dấu hiệu)
  for (const x of extras) if (!x.under) x.draw(cv, A);
}
export { W, H };
