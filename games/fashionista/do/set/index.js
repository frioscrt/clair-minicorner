// 8 set giới hạn theo sự kiện thường niên (Đợt 7 trong LO-TRINH.md) + set gacha đặc biệt (kind: "special", không gắn lễ trên lịch). Mỗi set một file, món vẽ tay từng điểm ảnh (do/pixel.js).
// kho.js gộp các món vào đúng ô; mỗi món có trường set = mã set bên dưới.
import * as lunar from "./lunar-blossom.js";
import * as splash from "./sunny-splash.js";
import * as candy from "./midnight-candy.js";
import * as holly from "./starry-holly.js";
import * as fairy from "./fairy-garden.js";
import * as mermaid from "./mermaid-lagoon.js";
import * as autumn from "./autumn-forest.js";
import * as snow from "./snow-princess.js";
import * as gala from "./lantern-tide-gala.js";
import * as virtual from "./virtual-realm.js";
import * as gothic from "./gothic-rose.js";
import * as voidS from "./void-sentinel.js";
import * as comfyMove from "./comfy-move.js";
import * as portLumi from "./port-lumi.js";

export const SETS = [
  { id: "lunar", name: "Lunar Blossom", event: "tet", ref: "tham-khao/lo-trinh/29-set-lunar-blossom.jpg", mod: lunar },
  { id: "splash", name: "Sunny Splash", event: "beach", ref: "tham-khao/lo-trinh/30-set-sunny-splash.jpg", mod: splash },
  { id: "candy", name: "Midnight Candy", event: "halloween", ref: "tham-khao/lo-trinh/31-set-midnight-candy.jpg", mod: candy },
  { id: "holly", name: "Starry Holly", event: "christmas", ref: "tham-khao/lo-trinh/32-set-starry-holly.jpg", mod: holly },
  { id: "fairy", name: "Fairy Garden", event: "spring", ref: "tham-khao/lo-trinh/33-set-fairy-garden.jpg", mod: fairy },
  { id: "mermaid", name: "Mermaid Lagoon", event: "summer", ref: "tham-khao/lo-trinh/34-set-mermaid-lagoon.jpg", mod: mermaid },
  { id: "autumn", name: "Autumn Forest", event: "autumn", ref: "tham-khao/lo-trinh/35-set-autumn-forest.jpg", mod: autumn },
  { id: "snow", name: "Snow Princess", event: "winter", ref: "tham-khao/lo-trinh/36-set-snow-princess.jpg", mod: snow },
  // set gacha đặc biệt: cách mở sự kiện chờ Clair chốt (xem LO-TRINH.md, Đợt 8)
  { id: "gala", name: "Lantern Tide Gala", kind: "special", event: null, ref: "tham-khao/lo-trinh/39-set-lantern-tide-gala.jpg", mod: gala },
  { id: "virtual", name: "Virtual Realm", kind: "special", event: null, ref: "tham-khao/lo-trinh/40-set-virtual-realm.jpg", mod: virtual },
  // 10/12: chỉ mới vẽ đồ, chưa có banner máy Pearl (Clair chốt: gắn máy ở phiên khác)
  { id: "gothic", name: "Gothic Rose", kind: "special", event: null, ref: "tham-khao/lo-trinh/75-set-gothic-rose.jpg", mod: gothic },
  { id: "void", name: "Void Sentinel", kind: "special", event: null, ref: "tham-khao/lo-trinh/76-set-void-sentinel.jpg", mod: voidS },
];
// { ô: { mã món: món } } của mọi set
export const SET_ITEMS = {};
for (const s of SETS) for (const [slot, items] of Object.entries(s.mod)) Object.assign((SET_ITEMS[slot] ||= {}), items);
// set Comfy Move (bo-di-chuyen.js): không phải set sự kiện, không vào SETS; món có hidden nên không vào CATALOG (kho.js)
for (const [slot, items] of Object.entries(comfyMove)) Object.assign((SET_ITEMS[slot] ||= {}), items);
// bộ sưu tập "Port Lumi" (Chapter 6): chỉ may mới có, không phải set sự kiện, không vào SETS; tạm hidden tới khi C6.3 nối phòng may
for (const [slot, items] of Object.entries(portLumi)) Object.assign((SET_ITEMS[slot] ||= {}), items);
