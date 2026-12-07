// Tạo icon app (màn hình chính + tab) cho 6 game từ hình có sẵn trong game, không vẽ mới.
// Chạy: node thiet-ke/icon-game/tao-icon.mjs   (cần Playwright; đọc file thẳng từ repo, không cần máy chủ)
// Ra mỗi game: icon-512.png, icon-192.png (Android), icon-180.png (iPhone/iPad), icon-32.png (tab), và bảng xem-truoc.png ở thư mục này.
// Đổi hình / màu nền: sửa bảng GAMES dưới đây rồi chạy lại.
import { createRequire } from "module";
import { fileURLToPath } from "url";
import fs from "fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = fileURLToPath(new URL("../../", import.meta.url));

// Clair chốt 07/12: Fashionista mặt Lina, Your Idol tim đôi, Café ly latte, Boutique túi mua sắm, Sparkle máy ảnh, Curl máy sấy.
// src: lấy hình gì. bg: màu nền, sh: màu bóng đổ (cùng sắc nền, đậm hơn).
const GAMES0 = {
  "fashionista":   { src: { lina: true },                                              bg: "#ffd3de", sh: "#f0a8bc" },
  "your-idol":     { src: { mod: "/games/lumi-sparkle/icon-trend.js", key: "TAG_ICONS", id: "date" }, bg: "#fff0b8", sh: "#f0cf78" },
  "lumis-cafe":    { src: { drink: "latte" },                                          bg: "#cdeff0", sh: "#8fd0d4" },
  "lumi-boutique": { src: { mod: "/games/lumi-boutique/icon.js", key: "ICONS", id: "prettyBags" }, bg: "#ffe3ec", sh: "#f2b6c8" },
  "lumi-sparkle":  { src: { mod: "/games/lumi-sparkle/icon-trend.js", key: "TAG_ICONS", id: "vintage" }, bg: "#e6dcff", sh: "#c2b0f0" },
  "lumi-curl":     { src: { mod: "/games/lumi-curl/icon.js", key: "ICONS", id: "dry" },  bg: "#d6f5e8", sh: "#9edcc4" },
};

// Thử phương án khác mà không ghi đè icon: XEM=/duong/dan.png GAMES='{"lumi-curl":{...}}' node tao-icon.mjs
export const GAMES = process.env.GAMES ? { ...GAMES0, ...JSON.parse(process.env.GAMES) } : GAMES0;
const b = await chromium.launch();
const p = await b.newPage();
p.on("pageerror", (e) => console.log("Lỗi trang:", e.message));
await p.route("http://g.local/**", (r) => {
  const f = ROOT + decodeURIComponent(new URL(r.request().url()).pathname).slice(1);
  if (!fs.existsSync(f)) return r.fulfill({ status: 404 });
  r.fulfill({ path: f, contentType: /\.m?js$/.test(f) ? "text/javascript" : undefined });
});
await p.route("**/*", (r) => (r.request().url().startsWith("http://g.local/") ? r.fallback() : r.abort()));
await p.goto("http://g.local/index.html");
const out = await p.evaluate(async (GAMES) => {
  document.body.innerHTML = "";
  const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  // Hình gốc nhỏ (từng điểm ảnh) của mỗi game.
  async function source(s) {
    if (s.lina) {
      const L = await import("/games/fashionista/lina-hd.js");
      const full = canvas(72, 144);
      full.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(L.drawLina()), 72, 144), 0, 0);
      const { HEAD } = await import("/games/your-idol/js/lina-ava.js"); // cùng khung cắt đầu như ảnh đại diện Your Idol
      const c = canvas(HEAD[2], HEAD[3]); c.getContext("2d").drawImage(full, -HEAD[0], -HEAD[1]); return crop(c);
    }
    if (s.drink) {
      const V = await import("/games/lumis-cafe/ve-mon.js");
      const c = canvas(V.DW, V.DH); V.drinkIcon(c.getContext("2d"), s.drink, 0, 0); return c;
    }
    const m = await import(s.mod), rows = m[s.key][s.id];
    let pal = s.pal === "own" ? m.PAL : (await import("/games/lumi-curl/icon.js")).PAL;
    if (s.key === "TAG_ICONS") { // nhãn trend có thêm vài màu riêng (MORE, P2) không xuất ra ngoài: đọc từ ảnh của chính file
      const img = new Image(); img.src = m.tagIconURL(s.id); await img.decode();
      const c = canvas(img.width, img.height); c.getContext("2d").drawImage(img, 0, 0);
      return trim(c, rows.length);
    }
    const c = canvas(rows[0].length, rows.length), g = c.getContext("2d");
    rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) { g.fillStyle = pal[ch]; g.fillRect(i, j, 1, 1); } }));
    return c;
  }
  // Cắt sát phần có hình.
  function crop(c) {
    const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const o = canvas(x1 - x0 + 1, y1 - y0 + 1); o.getContext("2d").drawImage(c, -x0, -y0); return o;
  }
  // Ảnh của tagIconURL có thể đã phóng to: thu về đúng n × n điểm ảnh.
  function trim(c, n) { if (c.width === n) return c; const o = canvas(n, n), g = o.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, n, n); return o; }
  function silhouette(src, color) {
    const c = canvas(src.width, src.height), g = c.getContext("2d");
    g.drawImage(src, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); return c;
  }
  // Ô vuông kín nền (iOS và Android tự bo/cắt tròn), hình phóng nguyên lần, chiếm ~55% để lọt vùng an toàn khi Android cắt tròn.
  // Chân dung (bust): hình to hơn, đặt sát đáy như ảnh đại diện, không bóng đổ.
  function tile(src, S, bg, sh, bust) {
    const c = canvas(S, S), g = c.getContext("2d"); g.imageSmoothingEnabled = false;
    g.fillStyle = bg; g.fillRect(0, 0, S, S);
    if (bust) {
      const k = Math.max(1, Math.floor((S * 0.72) / src.width)), w = src.width * k, h = src.height * k;
      g.drawImage(src, Math.round((S - w) / 2), S - h, w, h); return c;
    }
    const k = Math.max(1, Math.floor((S * 0.56) / Math.max(src.width, src.height)));
    const w = src.width * k, h = src.height * k, x = Math.round((S - w) / 2), y = Math.round((S - h) / 2);
    g.drawImage(silhouette(src, sh), x + k, y + k, w, h);
    g.drawImage(src, x, y, w, h);
    return c;
  }
  // Icon tab 32: chỉ hình, nền trong suốt; hình lớn hơn 32 thì thu nhỏ mượt.
  function fav(src) {
    const c = canvas(32, 32), g = c.getContext("2d"), m = Math.max(src.width, src.height);
    const k = m <= 16 ? 2 : m <= 32 ? 1 : 32 / m; g.imageSmoothingEnabled = k < 1; g.imageSmoothingQuality = "high";
    const w = src.width * k, h = src.height * k; g.drawImage(src, (32 - w) / 2, (32 - h) / 2, w, h); return c;
  }
  const res = {}, prev = canvas(6 * 220 + 20, 260), pg = prev.getContext("2d");
  pg.fillStyle = "#f4f0f6"; pg.fillRect(0, 0, prev.width, prev.height); pg.font = "14px sans-serif"; pg.fillStyle = "#5a4a5e";
  let i = 0;
  for (const [id, G] of Object.entries(GAMES)) {
    const src = await source(G.src);
    const t512 = tile(src, 512, G.bg, G.sh, G.src.lina);
    res[id] = { 512: t512.toDataURL(), 192: tile(src, 192, G.bg, G.sh, G.src.lina).toDataURL(), 180: tile(src, 180, G.bg, G.sh, G.src.lina).toDataURL(), 32: fav(src).toDataURL() };
    // Bảng xem trước: icon bo góc như iPhone + bản cắt tròn như Android + icon tab.
    const x = 20 + i * 220; pg.save(); pg.beginPath(); pg.roundRect(x, 20, 96, 96, 22); pg.clip(); pg.drawImage(t512, x, 20, 96, 96); pg.restore();
    pg.save(); pg.beginPath(); pg.arc(x + 150, 68, 48, 0, 7); pg.clip(); pg.drawImage(t512, x + 102, 20, 96, 96); pg.restore();
    pg.drawImage(fav(src), x, 132); pg.fillText(id, x, 200); i++;
  }
  res.preview = prev.toDataURL();
  return res;
}, GAMES);
const png = (u) => Buffer.from(u.split(",")[1], "base64");
if (process.env.XEM) { fs.writeFileSync(process.env.XEM, png(out.preview)); await b.close(); process.exit(0); }
for (const [id, r] of Object.entries(out)) {
  if (id === "preview") continue;
  for (const s of [512, 192, 180, 32]) fs.writeFileSync(`${ROOT}games/${id}/icon-${s}.png`, png(r[s]));
}
fs.writeFileSync(`${ROOT}thiet-ke/icon-game/xem-truoc.png`, png(out.preview));
await b.close();
console.log("Xong:", Object.keys(GAMES).join(", "));
