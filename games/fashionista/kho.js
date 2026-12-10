// Kho đồ: danh sách ô mặc và mọi món đã vẽ, kèm nhãn. Game và trang xem kho đều đọc từ đây.
// Thêm món mới: vẽ trong file đúng nhóm ở do/, kho tự nhận. Thêm ô mới: thêm một dòng vào SLOTS.
import { hair } from "./do/toc.js";
import { top } from "./do/ao.js";
import { bottom } from "./do/quan.js";
import { skirts } from "./do/chan-vay.js";
import { dress } from "./do/vay-lien.js";
import { socks } from "./do/tat.js";
import { shoes } from "./do/giay.js";
import { hat, headband, clip, bow, tie } from "./do/dau.js";
import { earrings, necklace, bracelet, glasses, bag, other, back } from "./do/phu-kien.js";
export { RARITY, STYLES, THEMES } from "./the.js";
import { XF, W, H } from "./hd.js";
import { statsOf, isDreamy } from "./chi-so.js";
import { SET_ITEMS } from "./do/set/index.js";

// nhóm để gom tab trong game; vi = tên tiếng Việt cho trang kho
export const GROUPS = [
  { k: "hair", name: "Hair", vi: "Tóc" },
  { k: "clothes", name: "Clothes", vi: "Quần áo" },
  { k: "legs", name: "Legs & feet", vi: "Tất, giày" },
  { k: "head", name: "Head", vi: "Trên đầu" },
  { k: "jewelry", name: "Jewelry", vi: "Trang sức" },
  { k: "extras", name: "Extras", vi: "Phụ kiện khác" },
];
// crop: khung cắt ảnh nhỏ [x, y, rộng, cao] trên hình Lina 72×144 ("tie" = quanh chỗ buộc của kiểu tóc).
// need: luôn phải mặc (không có nút bỏ); quần và chân váy thay nhau, mặc cái này thì cởi cái kia (ONE_OF). target: số món theo hình tham khảo, để trang kho đếm tiến độ.
export const SLOTS = [
  { k: "hair", g: "hair", name: "Hair", vi: "Tóc", set: hair, need: true, target: 36, crop: [8, 0, 56, 56] },
  { k: "top", g: "clothes", name: "Tops", vi: "Áo", set: top, need: true, target: 60, crop: [8, 44, 56, 56] },
  { k: "bottom", g: "clothes", name: "Pants", vi: "Quần", set: bottom, need: true, target: 44, crop: [8, 66, 56, 56] },
  { k: "skirt", g: "clothes", name: "Skirts", vi: "Chân váy", set: skirts, need: true, target: 46, crop: [6, 64, 60, 60] },
  { k: "dress", g: "clothes", name: "One-pieces", vi: "Váy liền, yếm, jumpsuit", set: dress, target: 55, crop: [4, 46, 64, 64] },
  { k: "socks", g: "legs", name: "Socks", vi: "Tất", set: socks, target: 59, crop: [12, 88, 48, 52] },
  { k: "shoes", g: "legs", name: "Shoes", vi: "Giày", set: shoes, target: 60, crop: [16, 112, 40, 32] },
  { k: "hat", g: "head", name: "Hats & crowns", vi: "Mũ, vương miện", set: hat, target: 23, crop: [6, 0, 60, 40] },
  { k: "headband", g: "head", name: "Headbands", vi: "Băng đô", set: headband, target: 12, crop: [10, 2, 52, 36] },
  { k: "clip", g: "head", name: "Clips", vi: "Kẹp tóc", set: clip, target: 11, crop: [36, 6, 28, 28] },
  { k: "bow", g: "head", name: "Bows", vi: "Nơ", set: bow, target: 11, crop: [31, 0, 32, 32] },
  { k: "tie", g: "head", name: "Hair ties", vi: "Dây buộc tóc", set: tie, target: 12, crop: "tie" },
  { k: "earrings", g: "jewelry", name: "Earrings", vi: "Khuyên tai", set: earrings, target: 14, crop: [8, 26, 26, 26] },
  { k: "necklace", g: "jewelry", name: "Necklaces", vi: "Dây chuyền", set: necklace, target: 14, crop: [22, 44, 28, 24] },
  { k: "bracelet", g: "jewelry", name: "Bracelets & rings", vi: "Vòng tay, nhẫn", set: bracelet, target: 14, crop: [8, 76, 26, 22] },
  { k: "glasses", g: "extras", name: "Glasses", vi: "Kính", set: glasses, target: 14, crop: [14, 20, 44, 26] },
  { k: "bag", g: "extras", name: "Bags", vi: "Túi", set: bag, target: 14, crop: [12, 46, 40, 48] },
  { k: "other", g: "extras", name: "Other", vi: "Khác (khăn, găng, ô…)", set: other, target: 13, crop: [18, 40, 36, 40] },
  { k: "back", g: "extras", name: "Back", vi: "Sau lưng (áo choàng, cánh)", set: back, target: 2, crop: [0, 8, 72, 120] },
];
for (const s of SLOTS) Object.assign(s.set, SET_ITEMS[s.k]);   // 8 set giới hạn (do/set/) nằm cuối mỗi ô
export const ONE_OF = { bottom: "skirt", skirt: "bottom" };
export const SLOT = Object.fromEntries(SLOTS.map((s) => [s.k, s]));

// mỗi món một dòng: mã "ô/tên" là duy nhất trong cả kho
// stats { sweet, chic, cool } + dreamy (nhãn ✨): thêm ở phiên 3.2 (chi-so.js); các trường cũ giữ nguyên để game khác đọc được
const entries = (keep) => SLOTS.flatMap((s) => Object.entries(s.set).filter(([, it]) => keep(it)).map(([id, it]) => ({
  code: `${s.k}/${id}`, slot: s.k, group: s.g, id, name: it.name, colors: it.colors || [], ...it.tags,
  stats: statsOf(`${s.k}/${id}`, it.tags), dreamy: isDreamy(it.tags.styles, it.tags.themes), ...(it.sewOnly ? { sewOnly: true } : {}), ...(it.set ? { set: it.set } : {}),
  ...(it.hairColor ? { hairColor: it.hairColor } : {}), ...(it.hairAlt ? { hairAlt: it.hairAlt } : {}),   // tóc Limited: màu riêng của set (nhuộm tóc, 10/12)
})));
export const CATALOG = entries((it) => !it.hidden);   // hidden: món chỉ mặc qua set Comfy Move, món chỉ may mới có (Port Lumi)
// C6.3 (09/12): bộ sưu tập Port Lumi (sewOnly) không nằm trong CATALOG để tiệm, gacha, rương, quà, đấu giá, 4 tiệm nhỏ không bốc trúng.
// Fashionista tra món Lina đang mặc / may bằng CAT_ALL = CATALOG + SEW_ONLY (index.html).
export const SEW_ONLY = entries((it) => it.sewOnly);
export const item = (slot, id) => SLOT[slot] && SLOT[slot].set[id];
// khung cắt ghi theo toạ độ gốc, đổi sang điểm ảnh thật theo dáng hiện tại
export function cropFor(slot, look) {
  const own = look && look[slot] && item(slot, look[slot].id);
  let c = (own && own.crop) || SLOT[slot].crop;                     // món có khung riêng (kẹp tóc cài bên trái...)
  if (c === "tie") { const h = hair[look && look.hair && look.hair.id] || hair.long, [x, y] = h.ties[0]; c = [x - 14, y - 14, 28, 28]; }
  const P = [[c[0], c[1]], [c[0] + c[2], c[1]], [c[0], c[1] + c[3]], [c[0] + c[2], c[1] + c[3]]].map(([x, y]) => XF.fwd(x, y));
  const x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0])), y0 = P[0][1], y1 = P[3][1];
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const w = Math.min(W, Math.round(x1 - x0)), h = Math.min(H, Math.round(y1 - y0));
  return [Math.max(0, Math.min(W - w, Math.round(cx - w / 2))), Math.max(0, Math.min(H - h, Math.round(cy - h / 2))), w, h];
}
