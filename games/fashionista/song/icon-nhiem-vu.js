// Icon nhiệm vụ (Đợt 4, phiên 4.1), 16 × 16, vẽ lại bằng tay theo tờ ChatGPT 26 (thư mục dự án fashionista/tham-khao-lo-trinh/26-nhiem-vu.png).
// Mỗi icon là 16 dòng chữ, mỗi chữ một điểm ảnh theo bảng màu PAL ('.' = trong suốt). Chỉ vẽ phần ruột; viền ngoài tự thêm
// (màu viền riêng từng icon, ô OUT) như khuôn icon app của điện thoại. Không có emoji.
export const PAL = {
  Y: "#ffd86b", y: "#f0a838", w: "#fff8d8",            // vàng sao, bóng, chấm sáng
  K: "#ff8fb8", k: "#e0608e", Q: "#ffd3de", q: "#ffb3c8", // hồng, hồng đậm, hồng nhạt
  G: "#5cc98a", g: "#3a9e66", F: "#ffffff",             // xanh lá (dấu tích), trắng
  P: "#fff3d6", l: "#e8a0a8", s: "#efd9b8",             // giấy kem, dòng kẻ, bóng giấy
  V: "#d9c6ff", v: "#b59ae8", L: "#8f72d0",             // tím cuộn vải / hộp quà
  C: "#c98d5e", c: "#e8b878",                           // nâu cán con dấu
};
const OUT = { star: "#b06a2a", sun: "#b06a2a", stamp: "#a8486e", note: "#a8486e", arrowR: "#a8486e", gem: "#a8486e", pin: "#a8486e", bag: "#a8486e", fabric: "#6c4ea6", gift7: "#6c4ea6", heart: "#a8486e", heartO: "#c8a0b0" };

const RAW = {
  star: [
    "................",
    ".......YY.......",
    "......YwYY......",
    "......YwYY......",
    ".YYYYYwYYYYYYYy.",
    "..YYYwwYYYYYYy..",
    "...YYwYYYYYYy...",
    "....YYYYYYYy....",
    "....YYYYYYyy....",
    "...YYYYyYYYyy...",
    "...YYYy..yYYy...",
    "..YYy......yYy..",
    "..Yy........yy..",
    "................",
    "................",
    "................",
  ],
  sun: [
    "................",
    ".......Y........",
    "..Y....Y....Y...",
    "...Y.......Y....",
    ".....YYYYY......",
    "....YYwwYYY.....",
    "YY.YYwYYYYYY.YY.",
    "...YYYYYYYYY....",
    "...YYYYYYYGGG...",
    "....YYYYYGGGGG..",
    "..Y..YYYGGGGGFG.",
    ".Y.....GGGGGFGG.",
    "......Y.GFGFGGG.",
    "........GGFGGG..",
    ".........GGG....",
    "................",
  ],
  stamp: [
    "................",
    "......KKKK......",
    ".....KQKKKk.....",
    ".....KKKKKk.....",
    "......Kkkk......",
    ".......CC.......",
    ".......Cc.......",
    "...kKKKKKKKKk...",
    "..KKQQQQQQQQKk..",
    "..KKKKKKKKKKKk..",
    "..kkkkkkkkkkkk..",
    "................",
    "....q......qq...",
    ".....q....qq....",
    "......q..qq.....",
    ".......qq.......",
  ],
  note: [
    "............KK..",
    "............KK..",
    "..PPPPPPPP..KK..",
    "..PPPPPPPPP.KK..",
    "..PllllllPP.....",
    "..PPPPPPPPP.KK..",
    "..PllllPPPP.KK..",
    "..PPPPPPPPPP....",
    "..PlllllllPP....",
    "..PPPPPPPPPP....",
    "..PllllllPPP....",
    "..PPPPPPPPPP....",
    "..ssssssssss....",
    "................",
    "................",
    "................",
  ],
  arrowR: [
    "................",
    "................",
    "........K.......",
    "........KK......",
    "........KKK.....",
    ".KKKKKKKKKKK....",
    ".KwwwwwwwKKKK...",
    ".KKKKKKKKKKKKK..",
    ".kkkkkkkkkkkk...",
    ".kkkkkkkkkkk....",
    "........kkk.....",
    "........kk......",
    "........k.......",
    "................",
    "................",
    "................",
  ],
  gem: [
    "................",
    "....qqqqqqqq....",
    "...qQQwQQQQKq...",
    "..qQwwQQQQKKKq..",
    "..KKKKKKKKKKKK..",
    "...KKwKKKKKKk...",
    "....KKKKKKKk....",
    ".....KKKKKk.....",
    "......KKKk......",
    ".......Kk.......",
    "................",
    "..Y..........Y..",
    ".YY..........YY.",
    "................",
    "................",
    "................",
  ],
  pin: [
    "................",
    ".....KKKKK......",
    "....KwKKKKK.....",
    "...KwKKYKKKk....",
    "...KKKYYYKKk....",
    "...KYYYYYYYk....",
    "...KKYYYYYKk....",
    "...KKYKKKYKk....",
    "....KKKKKKk.....",
    "....KKKKKkk.....",
    ".....KKKkk......",
    "......KKk.......",
    "......Kk........",
    ".......k........",
    "................",
    "................",
  ],
  bag: [
    "....YY..YY......",
    "...YwYYYwYY.....",
    "....YYYYYY......",
    ".....kkkkk......",
    "......KKK.......",
    ".....KKKKK......",
    "....KKKKKKKk....",
    "...KKKKYKKKKk...",
    "..KKKKYYYKKKKk..",
    "..KKKYYYYYKKKk..",
    "..KKKKYYYKKKkk..",
    "..KKKYKKKYKKkk..",
    "...KKKKKKKKkk...",
    "....kkkkkkkk....",
    "................",
    "................",
  ],
  fabric: [
    "................",
    "................",
    "...VVVVVVVVVV...",
    "..VFVVvVVvVVVV..",
    ".VvvVVvVVvVVVV..",
    ".VvLvVvVVvVVKKK.",
    ".VvvVVvVVvVKKQK.",
    "..VVVVvVVvVVKKK.",
    "...vvvvvvvvvK.K.",
    "...........K...K",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  gift7: [
    "................",
    "....KK...KK.....",
    "...KQKK.KKQK....",
    "....KKKKKKK.....",
    "..VVVVVKKVVVVV..",
    "..VVVVVKKVVVVV..",
    "..vvvvvKkvvvvv..",
    "...VVVVKKVVVPPP.",
    "...VVVVKKVVVPkP.",
    "...VVVVKKVVVPPk.",
    "...VVVVKKVVVPkP.",
    "...VVVVKKVVVPkP.",
    "...vvvvkkvvvPPP.",
    "................",
    "................",
    "................",
  ],
  heart: [
    "................",
    "................",
    "..KKK...KKK.....",
    ".KQQKK.KKKKk....",
    ".KQKKKKKKKKk....",
    ".KKKKKKKKKKk....",
    "..KKKKKKKKk.....",
    "...KKKKKKk......",
    "....KKKKk.......",
    ".....KKk........",
    "......k.........",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
};
// trái tim rỗng cho ô chưa đóng của thẻ chuỗi 7 ngày
RAW.heartO = RAW.heart.map((r) => r.replace(/[^.]/g, "."));

function outline(rows, col) {
  const g = rows.map((r) => [...r]), at = (x, y) => g[y] && g[y][x] && g[y][x] !== "." && g[y][x] !== "o";
  return g.map((row, y) => row.map((v, x) => v !== "." ? v : (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1) ? "o" : ".")).join(""));
}
const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));
export const QICONS = {};
for (const [k, rows] of Object.entries(RAW)) QICONS[k] = outline(rows, OUT[k]);
// trái tim rỗng: chỉ còn viền của trái tim đặc
QICONS.heartO = outline(RAW.heart, OUT.heart).map((r) => r.replace(/[^.o]/g, "."));
QICONS.arrowL = mirror(QICONS.arrowR);
const outOf = (k) => OUT[k] || OUT[k.replace(/L$/, "R")] || "#a8486e";

// vẽ một icon vào canvas 2D ở (x, y), mỗi điểm ảnh to s
export function drawQIcon(g, name, x = 0, y = 0, s = 1) {
  const rows = QICONS[name]; if (!rows) return;
  const pal = { ...PAL, o: name === "heartO" ? OUT.heartO : outOf(name) };
  rows.forEach((r, j) => [...r].forEach((ch, i) => { const c = pal[ch]; if (c) { g.fillStyle = c; g.fillRect(x + i * s, y + j * s, s, s); } }));
}
export function qIconURL(name, s = 4) {
  const c = document.createElement("canvas"); c.width = c.height = 16 * s;
  drawQIcon(c.getContext("2d"), name, 0, 0, s); return c.toDataURL();
}
// gắn mọi icon thành biến CSS --i-q-<tên>; lớp .ic.q-<tên> (CSS ở nhiem-vu-ui.js) dùng biến này
export function questIcons(root = document.documentElement) {
  for (const k of Object.keys(QICONS)) root.style.setProperty(`--i-q-${k}`, `url(${qIconURL(k)})`);
}
export const qic = (name) => `<i class="ic q-${name}" aria-hidden="true"></i>`;
