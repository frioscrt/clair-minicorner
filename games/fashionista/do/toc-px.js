// Tóc nam chấm tay từng điểm ảnh (08/12, Clair chọn): nhìn tờ 53 "Port Lumi Guys" mà chấm, không tự tô bằng lọn như tóc Lina.
// Mỗi kiểu là một lưới chữ số, toạ độ màn hình 72 × 144: hàng 0 của lưới nằm 10 hàng trên đỉnh đầu, cột 0 là x = 9.
// Chữ số = sắc trong ramp tóc: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 bóng lóa; "." = trống (lộ mặt / nền).
// Tóc là một mảnh nhóm "hair": mũ đội lên vẫn che được tóc như mọi kiểu tóc khác.
import { W, H, mask, paint } from "../dang.js";
import { XF, ramp } from "../hd.js";

const X0 = 9, TOP = 10;
export function pxHair(cv, c, ids, rows) {
  const top = Math.round(XF.fwd(36, 12)[1]) - TOP, m = mask(), tone = new Map();
  rows.forEach((row, r) => { for (let j = 0; j < row.length; j++) {
    const ch = row[j]; if (ch === ".") continue;
    const x = X0 + j, y = top + r; if (x < 0 || y < 0 || x >= W || y >= H) continue;
    m[y * W + x] = 1; tone.set(y * W + x, +ch);
  } });
  const id = paint(cv, m, c, { R: 3, group: "hair", noLine: true });
  for (const [i, t] of tone) cv.tone[i] = t;
  ids.push(id); return id;
}

// Kai, tờ 53 "Messy Spiky"
export const KAI = [
  "............................000.00.....................",
  "...........................044400......................",
  ".........00000............0444440............00........",
  "..........0444000000..00004444440.....00000000.........",
  "...........044040.040044454444444000003333330.....000..",
  ".000000.....00.0404444455444444444444333303320000020...",
  "..0333300000.0044454444443333335533333330.002222220....",
  "...0333330..034455444444433333333533333330..022220.....",
  "....03300..03344454444444333333333333333330..0020......",
  ".....00...0333333333333333333333333333333330...0.......",
  ".........033333333333333133333133333333333330..........",
  "........03333333333333331333331333333333333320...0000..",
  "00000..0333333333333355313333313333333333333220..022200",
  "03330.0333333333333133313333333133313333333322200222220",
  "033330333333333333313331333333313331333333332222222200.",
  "0333333333333333331333313333333133331333333322222220...",
  ".00333333333313333133331333333313333133331332222200....",
  "...0033333333133331333313333333133331333313322220......",
  ".....033333331333133333133313331333331333133222220.....",
  "....0333333313333133331333313333133331333313222222000..",
  "..00333333331333313333133331333313333133331322222222200",
  "0033333333331333133333133331333013333312221222222222220",
  "0333333333313333133333333331330.0333331222122222222200.",
  "033333333331333303330033331130...0333002221222222220...",
  "0003333333313330.030..0333130.....030..022212222200....",
  "...022222221220...00..022210......00...0222122220......",
  "....02222212220.......022210............0221222220.....",
  "...022222212220........0220.............02022222220....",
  "..022220222220.........0220.............00.022022220...",
  ".022220.020220.........0220.................00.022220..",
  "0022220..0.020..........00..................0.020000...",
  "..000020....0............0....................00.......",
  "......00...............................................",
  ".......................................................",
  ".......................................................",
  ".......................................................",
  ".......................................................",
  ".......................................................",
  ".......................................................",
  ".......................................................",
];

// ---------- đầu Kai chấm đè theo tờ 53 (08/12) ----------
// Clair cho dùng tờ 53 làm nền: thu nhỏ đầu Kai ở hàng 3 của tờ, chấm đè, đổi về bảng màu dưới đây, sửa tay mắt, miệng, băng cá nhân.
// Cả đầu (tóc + mặt) là một lưới chữ, mỗi chữ một màu trong KAI_PAL; "s" = màu da của look; "_" = da (xoá); "." = để lộ thân bên dưới.
// Hàng 0 của lưới nằm 14 hàng trên đỉnh đầu (đỉnh đầu = XF.fwd(36, 12)); cột 0 là x = 0.
// Mắt, lông mày, miệng chấm riêng (KAI_FEAT) rồi đặt lên theo nét mặt (faceParts), toạ độ cùng hệ với lưới.
export const KAI_PAL = { o: [62,32,46], h: [72,42,58], H: [94,58,76], L: [118,80,98], g: [186,128,112], b: [244,160,140], B: [236,140,124], w: [255,255,255], e: [222,214,222], l: [52,28,34], p: [64,34,30], I: [118,64,40], i: [156,92,52], a: [196,128,66], m: [150,70,70], r: [170,60,72], M: [232,120,120], t: [250,186,186], y: [255,214,110], Y: [216,150,56], c: [255,244,206], d: [132,76,66] };
export const KAI_HEAD = [
  "..................................oooooooo..............................",
  "...................................oHHHHHho.............................",
  "..............................oooooohhHHHHHo............................",
  "...................oo........ohhhhooohHHHHLho...........................",
  "...................ohooooooooHLLLHHHHHhhHLLLHo..........................",
  "...................ohHHHHHHHHLLLLLHLHHHHHLLLHo..........................",
  "....................oHHHHHHLLLLLLLLLLLLLHHHHHo.......o..................",
  ".....................ohhHHHLLLLLLLLLLLHHHhHHHhooooooooo.................",
  "...................ooHHHHLLLLLHHHHLHhhhhhhhHHhHHHHHHHhho................",
  "...............oooooHHLLLHHLLLLLLHHHHHLLHhhhHhLLLHLLHHho................",
  "...............ooohHHgLgLHHLLLLHHHHHHLLHHHHhhhHHHHHLLLLho...............",
  "................oHHHHgggggHLHHHHhHHHHHLLLHLHhhhhhhHLLLLHho..............",
  "...............oHHHLggggggLHhhHHhHHHHHHHHHLLHHHHHHHHLLLHHoo.............",
  ".............ooLLhHgggggggLhhHHhhHHHHHLLLHLHHHHHHHHHHLHHLho.............",
  "............ohHHHHLggggggLHHHHHhLHHHHHLLLLHHHHHHHHLgLHHHHHhooo..........",
  "............ohHHHLLLggggLHHgHHhHgLLLHHHHHHHHLLLHHLgggHHHHHHHhhoooooo....",
  "............ohhHLLLHHLgghhHHHHhLssHHHHHHHHhhLLLLHggggLhHHLLHHHoooooo....",
  "...........oohHLLLLHLLLHHHHHHhhsssssLHHHHHohHLLLLHgggLhHHHLHHHHHHHoo....",
  "...........ohHLLLLLLLLLhHHHHHhHsssssLHsLHhhhhHHLLHHLLHHhhhHHHHHHHHoo....",
  "........oooHHHHLLLLHLLHHLHHHhhHLsHsLHHHLHhhhhhHHHHhHHHHhhhhhhhhhHo......",
  "....oooohHHHHHHHHHHHHHhHLLHHhhHHHHsHhHHHHhhhhhhHHHhHHHhhhhhhhhhhoo......",
  "...ohhhhHHHHHHHHHhHHHHhHLLHHhhHHHHHHhHHHHHggsHhHHHHhHHhhhhhHhhoho.......",
  "...ohHHLHHHHhhhhhHHHHhHHHLHHhhLLHHHHhHHHHssssshHHLLhHHHhhhHHHhoo........",
  "....ohhHHhhhhhhhhHHHHhHHHHHhhhHHLLLHhHHHHssssghHLLLHHLHHhhHHHhho........",
  ".....oohhhhhhhhhHHLHHhHHHHhssoHHHHLHhHHHhssssssHHLLHHLLLHhHHHHho........",
  ".......ooHhhhHHhHHHHhHHHHhossoHHHHHHhHLHhssssssHhhHhhHHLLhHHHHHho.......",
  ".........ohHHHHhHHHHhHHHhoLsshHHHHHHhHHHssssssshLsHHhHHHLHHHHHHhho......",
  ".........ohHHHhHHHHHhHHHhsssshHhHHHhhHHhsssssssHsshHhHHHLHhHHHHHho......",
  ".........ohHHHhHHHHHhHHhhssssHHhLHHhhhhHsssssssssssHhHHHLLhhhhHHHHoo....",
  "........ohhHHHhHHHHHhHHHhssssLhhLLHhhhhssssssssssssHhHLLLLhhhhhhhHHho...",
  "........ohHHHHhHLLLHhHHhhsshshhLHLHhhhHssssHssssssshhHLLLLhhhhhhhhhho...",
  "......oohHHHhHhHLLHhhHLssssssshsHHHhhhssssssssssssshhhHLHHhhhhoooooo....",
  "......ohHHhhhhhHHHHhohsssssssssshHHhoHsssssssssssssshhHHHHhHHhoo........",
  "....oohHhhhhhhhHHHHhosssssssssssshHhosssssssssssssssshHHHhhHHHho........",
  ".....oohhhhhhhhhHHHhssssssssssssshhhssssssssssssssssshLLHhhhHHho........",
  "......oooooohhhhHLHHsssssssssssssshHssssssssssssssssshHLHhhhhHHho.......",
  "...........ohhhhhHHHssssssssssssssssssssssssssssssssshHHHhhhhhHHho......",
  "...........ohhhohHHHssssssssssssssssssssssssssssssssshHHhhhhhhoooo......",
  "...........ohhhsLhHHssssssssssssssssssssssssssssssssshHhssshho..........",
  "..........ohhhssshhhssssssssssssssssssssssssssssssssshhhssshho..........",
  "..........ohhhsssshhssssssssssssssssssssssssssssssssshhsssshho..........",
  "..........ooohssssHhsssssssssssssssssssssssssssssssssooooooho...........",
  ".............osssdssssssssssssssssssssssssssssssssssssd.................",
  ".................dssssssssssssssssssssssssssssssssssssd.................",
  ".................dsssssssssssssssssssssssssssssYYsssssd.................",
  ".................dsssbbbbsssssssssssssssssssssYyyYssssd.................",
  "..................dssbBbbbsssssssssssssssssssYyccyYssd..................",
  "..................dsssbbbsssssssssssssssssssYyccyYsssd..................",
  "...................dssssssssssssssssssssssssYyyyYsssd...................",
  "....................dssssssssssssssssssssssssYYYsssd....................",
  ".....................dssssssssssssssssssssssssssssd.....................",
  "......................ddssssssssssssssssssssssssdd......................",
  "........................ddssssssssssssssssssssdd........................",
  "..........................dddddddddddddddddddd..........................",
  "........................................................................",
  "........................................................................",
];
export const KAI_FEAT = {
  eye: {
    n: ["..llllllll", "llllllllll", "ewlpIIwwpl", "wwlpIIwwpl", "wwlIIIIIIl", "wwlIiiiiIl", "ewliaaaail", ".elIaaaaIl", "..._llllll"],
    h: ["..........", "...llll...", ".llllllll.", "lll....lll", "ll......ll"],
    s: ["..llllllll", "llllllllll", "ewlpIwwwpl", "wwlpIwwwpl", "wwlIIwwIIl", "wwlIiiiiIl", "wwliaaaail", "ewlIaaaaIl", ".elIIIIIIl", "..llllllll"],
    f: ["..........", "..........", "..llllllll", "llllllllll", "wwlIIIIIIl", "wwlIiiiiIl", "ewliaaaail", ".elIaaaaIl", "..llllllll"],
  },
  brow: {
    n: ["..oooooo..", "oooooooooo"],
    u: ["...oooooo.", ".oooooooo."],
  },
  mouth: {
    n: [".m.", "m_m"],
    sm: ["m...m", ".mmm."],
    op: ["mmmmmmm", "mrrrrrm", "mrrrrrm", ".mtttm.", "..mmm.."],
    o: [".mmm.", "mMMMm", "mMMMm", ".mmm."],
    fl: ["mmm"],
  },
}
const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const EYE = { smile: "h", closed: "h", sadClosed: "h", squeeze: "h", wide: "s", dot: "s", half: "f" };
const MOUTH = { small: "sm", smile: "sm", cat: "sm", grin: "sm", open: "op", laugh: "op", drool: "op", pant: "op",
  wideOpen: "o", ooh: "o", eek: "o", shout: "o", flat: "fl", wavy: "fl", tremble: "fl" };
// nét mặt của bieu-cam.js (mắt nam đã đổi thành "male") → mảnh chấm sẵn
export function faceParts(ex) {
  const e = EYE[(ex && ex.eyes) || "normal"] || "n", m = MOUTH[(ex && ex.mouth) || "neutral"] || "n";
  return { eye: e, brow: ex && ex.brows === "up" ? "u" : "n", mouth: m };
}
// Vẽ cả đầu: một mảnh nhóm "hair" (mũ đội lên vẫn che được), mỗi điểm ảnh tô màu cố định.
export function pxHead(cv, ids, head, feat, pal, skin, ex, above = 14) {
  const top = Math.round(XF.fwd(36, 12)[1]) - above, g = head.map((r) => r.split(""));
  const put = (rows, x0, y0, flip) => rows.forEach((r, j) => { const row = flip ? [...r].reverse().join("") : r;
    for (let i = 0; i < row.length; i++) if (row[i] !== ".") g[y0 + j][x0 + i] = row[i] === "_" ? "s" : row[i]; });
  const f = faceParts(ex), ey = { n: 35, h: 37, s: 34, f: 35 }[f.eye], by = f.eye === "s" ? 30 : 31;   // toạ độ trong lưới (đã cắt 2 hàng đầu)
  put(feat.eye[f.eye], 21, ey); put(feat.eye[f.eye], 42, ey, true);
  put(feat.brow[f.brow], 21, by); put(feat.brow[f.brow], 42, by, true);
  const m = feat.mouth[f.mouth]; put(m, 36 - (m[0].length >> 1), f.mouth === "op" ? 46 : 47);
  const mk = mask(), col = new Map(), sk = hexRgb(skin);
  g.forEach((row, r) => row.forEach((ch, x) => { const y = top + r; if (ch === "." || y < 0 || y >= H || x >= W) return;
    mk[y * W + x] = 1; col.set(y * W + x, ch === "s" ? sk : pal[ch]); }));
  const id = paint(cv, mk, "#4a3442", { R: 3, group: "hair", noLine: true });
  for (const [i, c] of col) cv.fixed.set(i, [c, 1]);
  ids.push(id); return id;
}
