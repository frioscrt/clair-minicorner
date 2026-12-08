// 8 set giới hạn theo sự kiện (Đợt 7 trong LO-TRINH.md). Mỗi set một file, món vẽ tay từng điểm ảnh (do/pixel.js).
// kho.js gộp các món vào đúng ô; mỗi món có trường set = mã set bên dưới.
import * as lunar from "./lunar-blossom.js";

export const SETS = [
  { id: "lunar", name: "Lunar Blossom", event: "tet", ref: "tham-khao/lo-trinh/29-set-lunar-blossom.jpg", mod: lunar },
];
// { ô: { mã món: món } } của mọi set
export const SET_ITEMS = {};
for (const s of SETS) for (const [slot, items] of Object.entries(s.mod)) Object.assign((SET_ITEMS[slot] ||= {}), items);
